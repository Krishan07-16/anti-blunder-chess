/* Anti-Blunder Chess - 30-Day Studio App Logic (100% Client-Side) */
(function (root) {
  'use strict';

  const Chess =
    root.ChessCore || (typeof require !== 'undefined' ? require('./chess-core.js') : null);
  const Pieces =
    root.ChessPieces || (typeof require !== 'undefined' ? require('./pieces.js') : null);
  const Curriculum =
    root.CurriculumData || (typeof require !== 'undefined' ? require('./curriculum.js') : null);
  const Icons =
    root.UiIcons || (typeof require !== 'undefined' ? require('./icons.js') : {});
  const AudioManifest =
    root.AUDIO_MANIFEST || (typeof require !== 'undefined' ? require('./audio/manifest.js') : {});
  const ReviewAudioManifest =
    root.REVIEW_AUDIO_MANIFEST || (typeof require !== 'undefined' ? require('./audio/review-manifest.js') : {});

  const STORAGE_KEY = 'anti_blunder_course_v2';
  const VOICE_DB_NAME = 'anti_blunder_voice_v1';
  const VOICE_STORE_NAME = 'clips';

  const DEFAULT_STATE = {
    settings: {
      pauseEnabled: true,
      helperNotes: false,
      explorerMode: true,
      sound: true,
      aiVoiceFallback: false,
      reviewAutoVoice: true,
      unlockAllDays: true,
      boardTheme: 'green'
    },
    currentDay: 1,
    activePhaseFilter: 1,
    completedDays: {},
    dayGameChecks: {},
    masteredDrills: {},
    examStats: {},
    srs: {},
    streak: { count: 0, lastDate: '', cleanGames: 0 },
    placementLevel: 1,
    customDrills: [],
    focusChecklist: {
      center: false,
      rush: false,
      firstBlunder: false,
      note: 'Pause 3 seconds after every opponent move, then scan Checks -> Captures -> Threats.'
    },
    reviewSite: 'chesscom',
    reviewUsername: ''
  };

  let appState = loadState();
  let dailyTab = 'lesson'; // 'lesson' | 'exercises' | 'mission'
  let dailyLessonBoard = { flipped: false };
  let lessonStepIdx = 0;
  let lessonRuleMode = 'sync'; // 'sync' (0/1/2 follows step or user click) | 'all'
  let lessonRuleIdx = 0;
  let lessonAutoTimer = null;
  let lessonVoiceActive = false;
  let lessonChainTimer = null;
  let pinnedRefState = { daily: null, drills: null, review: null };
  let activePreviewBoard = null;
  let audioCtx = null;
  let activeAudioEl = null;
  let activeAudioRanges = [];
  let reviewVoiceActive = false;
  let reviewVoiceToken = 0;
  let reviewVoiceChainTimer = null;
  let reviewAudioSources = [];
  let reviewAudioEl = null;
  const reviewBufferCache = new Map();
  const voiceClipMap = new Map(); // key ('d01-s1') -> { key, blob, mime, filename, url, updatedAt }

  // -------------------- Persistence --------------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredFallback(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredFallback(DEFAULT_STATE),
        ...parsed,
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
        focusChecklist: { ...DEFAULT_STATE.focusChecklist, ...(parsed.focusChecklist || {}) },
        streak: { ...DEFAULT_STATE.streak, ...(parsed.streak || {}) },
        completedDays: parsed.completedDays || {},
        dayGameChecks: parsed.dayGameChecks || {},
        masteredDrills: parsed.masteredDrills || {},
        examStats: parsed.examStats || {},
        srs: parsed.srs || {},
        customDrills: Array.isArray(parsed.customDrills) ? parsed.customDrills : []
      };
    } catch (_) {
      return structuredFallback(DEFAULT_STATE);
    }
  }

  function structuredFallback(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (_) {
      // Ignore storage quota errors cleanly
    }
  }

  // -------------------- Helpers & Sound --------------------
  function $(id) {
    return typeof document !== 'undefined' ? document.getElementById(id) : null;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isPureChessToken(raw) {
    const s = String(raw || '').trim();
    if (/^[a-h][1-8](?:\s*(?:→|->|–|-)\s*[a-h][1-8])+$/i.test(s)) return true;
    if (/^(?:[a-h]-files?|[1-8](?:st|nd|rd|th)[- ]ranks?|rank [1-8])$/i.test(s)) return true;
    if (
      /^(?:\d+\.{1,3}\s*|\.{3}\s*)?(?:O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8](?:=[QRNB])?|[a-h]x[a-h][1-8](?:=[QRNB])?|[a-h][1-8](?:=[QRNB])?)(?:[+#]{1,2})?(?:[?!]{1,2})?$/.test(
        s
      )
    ) {
      return true;
    }
    return false;
  }

  function buildRefChip(displayText, refVal, noSpoiler) {
    const ns = noSpoiler ? ' data-nospoiler="1"' : '';
    return `<span class="sq-ref" tabindex="0" data-ref="${escapeHtml(refVal)}"${ns}>${escapeHtml(displayText)}</span>`;
  }

  function tokenizePlainChess(str, opts) {
    const noSpoiler = !!(opts && opts.noSpoiler);
    const rx =
      /(?<![A-Za-z0-9_])([a-h][1-8](?:\s*(?:→|->|–|-)\s*[a-h][1-8])+)(?![A-Za-z0-9_/-])|(?<![A-Za-z0-9_])([a-h]-files?|[1-8](?:st|nd|rd|th)[- ][rR]anks?|[rR]ank [1-8])(?![A-Za-z0-9_])|(?<![A-Za-z0-9_-])((?:\d+\.{1,3}\s*|\.{3}\s*)?(?:O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8](?:=[QRNB])?|[a-h]x[a-h][1-8](?:=[QRNB])?|[a-h][1-8](?:=[QRNB])?)(?:[+#]{1,2})?(?:[?!]{1,2})?)(?![A-Za-z0-9_/-])/g;
    let out = '';
    let lastIdx = 0;
    let m;
    while ((m = rx.exec(str)) !== null) {
      if (m.index > lastIdx) {
        out += escapeHtml(str.slice(lastIdx, m.index));
      }
      const token = m[0];
      out += buildRefChip(token, token, noSpoiler);
      lastIdx = rx.lastIndex;
    }
    if (lastIdx < str.length) {
      out += escapeHtml(str.slice(lastIdx));
    }
    return out;
  }

  function formatInlineText(str, opts) {
    const raw = String(str || '');
    const noSpoiler = !!(opts && opts.noSpoiler);
    const btRx = /`([^`]+)`/g;
    let out = '';
    let lastIdx = 0;
    let m;
    while ((m = btRx.exec(raw)) !== null) {
      if (m.index > lastIdx) {
        out += tokenizePlainChess(raw.slice(lastIdx, m.index), opts);
      }
      const inner = m[1];
      if (isPureChessToken(inner)) {
        out += buildRefChip(inner, inner, noSpoiler);
      } else {
        out += `<code class="inline-sq">${tokenizePlainChess(inner, opts)}</code>`;
      }
      lastIdx = btRx.lastIndex;
    }
    if (lastIdx < raw.length) {
      out += tokenizePlainChess(raw.slice(lastIdx), opts);
    }
    return out;
  }

  function findMoveForSanToken(state, sanRaw, preferBlack) {
    if (!state || !sanRaw) return null;
    const clean = sanRaw
      .replace(/^(?:\d+\.{1,3}\s*|\.{3}\s*)/, '')
      .replace(/[+#?!]+$/g, '')
      .replace(/=[QRNB]$/i, '')
      .trim();
    const colors = preferBlack ? ['b', 'w'] : [state.turn || 'w', state.turn === 'w' ? 'b' : 'w'];

    if (clean === 'O-O' || clean === 'O-O-O') {
      const targetKing = clean === 'O-O' ? 'g' : 'c';
      for (const col of colors) {
        const tmp = Chess.cloneState(state);
        tmp.turn = col;
        const legal = Chess.getLegalMoves(tmp, col);
        const found = legal.find((lm) => lm.isCastle && lm.to.startsWith(targetKing));
        if (found) return found;
      }
      const backRank = preferBlack ? '8' : '1';
      return { from: 'e' + backRank, to: targetKing + backRank };
    }

    const match = clean.match(/^([KQRBN])?([a-h])?([1-8])?x?([a-h][1-8])$/);
    if (!match) return null;
    const pieceType = match[1] ? match[1].toLowerCase() : 'p';
    const fromFile = match[2] || null;
    const fromRank = match[3] || null;
    const toSq = match[4];

    for (const col of colors) {
      const tmp = Chess.cloneState(state);
      tmp.turn = col;
      const legal = Chess.getLegalMoves(tmp, col);
      const found = legal.find((lm) => {
        if (lm.to !== toSq || lm.piece !== pieceType) return false;
        if (fromFile && lm.from[0] !== fromFile) return false;
        if (fromRank && lm.from[1] !== fromRank) return false;
        return true;
      });
      if (found) return found;
    }
    return { from: null, to: toSq };
  }

  function resolveChessRef(rawRef, state, allowArrow) {
    const raw = String(rawRef || '').trim();
    if (!raw) return { squares: [], arrows: [] };

    const fileMatch = raw.match(/^([a-h])-files?$/i);
    if (fileMatch) {
      const f = fileMatch[1].toLowerCase();
      return {
        squares: ['1', '2', '3', '4', '5', '6', '7', '8'].map((r) => f + r),
        arrows: []
      };
    }

    const rankMatch = raw.match(/^(?:([1-8])(?:st|nd|rd|th)[- ]ranks?|rank ([1-8]))$/i);
    if (rankMatch) {
      const rk = rankMatch[1] || rankMatch[2];
      return {
        squares: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((f) => f + rk),
        arrows: []
      };
    }

    if (/^[a-h][1-8](?:\s*(?:→|->|–|-)\s*[a-h][1-8])+$/i.test(raw)) {
      const sqs = [...raw.matchAll(/[a-h][1-8]/gi)].map((m) => m[0].toLowerCase());
      const uniq = [...new Set(sqs)];
      const arrows = [];
      if (allowArrow && sqs.length >= 2 && sqs.length <= 4) {
        for (let i = 0; i < sqs.length - 1; i++) {
          arrows.push({ from: sqs[i], to: sqs[i + 1], color: 'cyan' });
        }
      }
      return { squares: uniq, arrows };
    }

    const cleanTok = raw.replace(/^(?:\d+\.{1,3}\s*|\.{3}\s*)/, '').replace(/[+#?!]+$/g, '').trim();
    if (/^[a-h][1-8](?:=[QRNB])?$/i.test(cleanTok)) {
      return { squares: [cleanTok.slice(0, 2).toLowerCase()], arrows: [] };
    }

    const preferBlack = raw.includes('...');
    const mv = findMoveForSanToken(state, raw, preferBlack);
    if (mv && mv.to) {
      if (allowArrow && mv.from) {
        return {
          squares: mv.from === mv.to ? [mv.to] : [mv.from, mv.to],
          arrows: [{ from: mv.from, to: mv.to, color: 'cyan' }]
        };
      }
      return { squares: [mv.to], arrows: [] };
    }

    const fallbackSq = raw.match(/[a-h][1-8]/i);
    return fallbackSq ? { squares: [fallbackSq[0].toLowerCase()], arrows: [] } : { squares: [], arrows: [] };
  }

  function getBoardContextForScope(scope) {
    if (scope === 'daily') {
      if (dailyTab === 'exercises') {
        const ctx = dailyRunner.getContext();
        return {
          boardId: 'daily-board',
          arrowsId: 'daily-arrows',
          state: ctx.state,
          baseArrows: ctx.arrows || [],
          flipped: ctx.flipped,
          stepDone: !!ctx.stepDone
        };
      }
      const step = getActiveLessonStep();
      const dayObj = getDayObj(appState.currentDay);
      const l = dayObj.lesson;
      const fen = step ? step.fen : l.demoFen;
      const color = (step && step.color) || l.demoColor || 'w';
      const baseArr = (step && step.arrows) || l.demoArrows || [];
      return {
        boardId: 'daily-board',
        arrowsId: 'daily-arrows',
        state: Chess.parseFEN(fen),
        baseArrows: baseArr,
        flipped: dailyLessonBoard.flipped || color === 'b',
        stepDone: true
      };
    }
    if (scope === 'drills') {
      const ctx = libRunner.getContext();
      return {
        boardId: 'lib-board',
        arrowsId: 'lib-arrows',
        state: ctx.state,
        baseArrows: ctx.arrows || [],
        flipped: ctx.flipped,
        stepDone: !!ctx.stepDone
      };
    }
    if (scope === 'review') {
      if (!reviewState.parsed) return null;
      const frames = reviewState.parsed.frames;
      const f = frames[Math.max(0, Math.min(reviewState.ply, frames.length - 1))];
      const calloutHere = reviewState.callouts.find((c) => c.ply === reviewState.ply);
      return {
        boardId: 'review-board',
        arrowsId: 'review-arrows',
        state: f ? f.state : null,
        baseArrows: calloutHere ? calloutHere.arrows || [] : [],
        flipped: reviewState.flipped,
        stepDone: true
      };
    }
    return null;
  }

  function applyRefPreview(scope, refEl) {
    const meta = getBoardContextForScope(scope);
    if (!meta || !meta.state) return;
    const boardEl = $(meta.boardId);
    const arrowsEl = $(meta.arrowsId);
    if (!boardEl) return;

    boardEl.querySelectorAll('.square.mark-ref').forEach((sqEl) => {
      if (!sqEl.dataset.lessonRef) sqEl.classList.remove('mark-ref');
    });

    if (!refEl) {
      drawArrows(arrowsEl, meta.baseArrows, meta.flipped);
      activePreviewBoard = null;
      return;
    }

    const spoilerLocked = refEl.dataset.nospoiler === '1' && !meta.stepDone;
    const resolved = resolveChessRef(refEl.dataset.ref, meta.state, !spoilerLocked);
    for (const sq of resolved.squares) {
      const sqEl = boardEl.querySelector(`.square[data-sq="${sq}"]`);
      if (sqEl) sqEl.classList.add('mark-ref');
    }
    if (arrowsEl) {
      const combined = resolved.arrows.length ? [...meta.baseArrows, ...resolved.arrows] : meta.baseArrows;
      drawArrows(arrowsEl, combined, meta.flipped);
    }
    activePreviewBoard = scope;
  }

  function clearRefPreviewForScope(scope) {
    document.querySelectorAll(`#view-${scope} .sq-ref.active-ref`).forEach((el) => el.classList.remove('active-ref'));
    pinnedRefState[scope] = null;
    applyRefPreview(scope, null);
  }

  function bindBoardRefInteractions() {
    const scopes = ['daily', 'drills', 'review'];
    for (const scope of scopes) {
      const viewEl = $(`view-${scope}`);
      if (!viewEl) continue;

      viewEl.addEventListener('mouseover', (e) => {
        const refEl = e.target.closest('.sq-ref');
        if (!refEl) return;
        applyRefPreview(scope, refEl);
      });

      viewEl.addEventListener('mouseout', (e) => {
        const refEl = e.target.closest('.sq-ref');
        if (!refEl) return;
        const related = e.relatedTarget ? e.relatedTarget.closest('.sq-ref') : null;
        if (related === refEl) return;
        if (pinnedRefState[scope]) {
          applyRefPreview(scope, pinnedRefState[scope]);
        } else {
          applyRefPreview(scope, null);
        }
      });

      viewEl.addEventListener('focusin', (e) => {
        const refEl = e.target.closest('.sq-ref');
        if (refEl) applyRefPreview(scope, refEl);
      });

      viewEl.addEventListener('focusout', (e) => {
        const refEl = e.target.closest('.sq-ref');
        if (!refEl) return;
        if (pinnedRefState[scope]) {
          applyRefPreview(scope, pinnedRefState[scope]);
        } else {
          applyRefPreview(scope, null);
        }
      });

      viewEl.addEventListener('click', (e) => {
        const refEl = e.target.closest('.sq-ref');
        if (!refEl) {
          if (pinnedRefState[scope] && !e.target.closest('.board-shell')) {
            clearRefPreviewForScope(scope);
          }
          return;
        }
        // Inside an option button, let click submit the quiz choice cleanly
        if (refEl.closest('.option-btn')) return;
        e.stopPropagation();
        if (pinnedRefState[scope] === refEl) {
          clearRefPreviewForScope(scope);
        } else {
          document.querySelectorAll(`#view-${scope} .sq-ref.active-ref`).forEach((el) => el.classList.remove('active-ref'));
          refEl.classList.add('active-ref');
          pinnedRefState[scope] = refEl;
          applyRefPreview(scope, refEl);
        }
      });
    }
  }

  function iconHtml(name) {
    return Icons[name] ? `<span class="ui-icon">${Icons[name]}</span>` : '';
  }

  function hydrateStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const key = el.dataset.icon;
      if (Icons[key]) el.innerHTML = Icons[key];
    });
  }

  const sfxBufferCache = new Map();
  const localSfxFiles = {
    move: 'audio/Move.mp3',
    capture: 'audio/Capture.mp3'
  };
  const localSfxPools = {};
  const localSfxFailed = {};

  function buildChessSfxSamples(kind, sampleRate) {
    const sr = Number(sampleRate) || 44100;
    const isCapture = kind === 'capture';
    const isGood = kind === 'good';
    const isBad = kind === 'bad';
    const isCheckPing = kind === 'check_ping';
    const dur = isGood ? 0.22 : isBad ? 0.14 : isCheckPing ? 0.14 : isCapture ? 0.105 : 0.065;
    const len = Math.max(256, Math.floor(sr * dur));
    const samples = new Float32Array(len);

    // Deterministic LCG PRNG for crisp consistent wooden contact noise
    let seed = isCapture ? 13371 : isBad ? 9921 : 48271;
    let prevNoise = 0;
    let lpState = 0;
    const nextHpNoise = () => {
      seed = (seed * 16807) % 2147483647;
      const white = (seed / 1073741823.5) - 1.0;
      // High-pass wooden snap without sub-300Hz muddy thump
      const hp = white - 0.84 * prevNoise;
      prevNoise = white;
      return hp;
    };
    const nextBandNoise = () => {
      const hp = nextHpNoise();
      lpState += 0.42 * (hp - lpState);
      return lpState;
    };

    for (let i = 0; i < len; i++) {
      const t = i / sr;
      let val = 0;

      if (kind === 'move') {
        // Classic crisp dry wooden "TAK" (attack < 1ms, dry hardwood body 740/1520/2420 Hz, fast 8ms decay)
        const attEnv = 1 - Math.exp(-t / 0.0004);
        const snap = nextHpNoise() * Math.exp(-t / 0.0024) * 0.9;
        const woodBody =
          Math.exp(-t / 0.0072) * (
            0.55 * Math.sin(2 * Math.PI * 740 * t) +
            0.35 * Math.sin(2 * Math.PI * 1520 * t) +
            0.22 * Math.sin(2 * Math.PI * 2420 * t)
          );
        val = attEnv * (snap + woodBody);
        // Subtle 14ms felt-weighted settle
        if (t >= 0.014) {
          const tau = t - 0.014;
          val += 0.22 * Math.exp(-tau / 0.0036) * Math.sin(2 * Math.PI * 980 * tau);
        }
        val = Math.tanh(val * 1.35) * 0.48;
      } else if (isCapture) {
        // Crisp two-stage sliding capture "CHHAT": bright wood-brush slide + sharp hardwood clack
        const slideEnv = (1 - Math.exp(-t / 0.0008)) * Math.exp(-t / 0.012);
        const brush = nextBandNoise() * slideEnv * 1.15;
        const clackBody =
          slideEnv * (
            0.42 * Math.sin(2 * Math.PI * 1180 * t) +
            0.36 * Math.sin(2 * Math.PI * 2480 * t) +
            0.26 * Math.sin(2 * Math.PI * 3850 * t)
          );
        val = brush + clackBody;
        if (t >= 0.016) {
          const tau = t - 0.016;
          const hitEnv = 1 - Math.exp(-tau / 0.00035);
          const snap2 = nextHpNoise() * Math.exp(-tau / 0.003) * 1.05;
          const landBody = Math.exp(-tau / 0.0068) * (0.58 * Math.sin(2 * Math.PI * 860 * tau) + 0.34 * Math.sin(2 * Math.PI * 1760 * tau));
          val += hitEnv * (snap2 + landBody);
        }
        val = Math.tanh(val * 1.4) * 0.52;
      } else if (isCheckPing) {
        // Crisp soft wooden chime accent on Check
        const env = (1 - Math.exp(-t / 0.002)) * Math.exp(-t / 0.042);
        val = env * (0.65 * Math.sin(2 * Math.PI * 1046.5 * t) + 0.35 * Math.sin(2 * Math.PI * 1568 * t)) * 0.24;
      } else if (isGood) {
        // Warm wooden marimba two-note chime
        const n1 = Math.exp(-t / 0.045) * (1 - Math.exp(-t / 0.0015)) * Math.sin(2 * Math.PI * 523.25 * t) * 0.45;
        let n2 = 0;
        if (t >= 0.065) {
          const tau = t - 0.065;
          n2 = Math.exp(-tau / 0.065) * (1 - Math.exp(-tau / 0.0015)) * Math.sin(2 * Math.PI * 783.99 * tau) * 0.5;
        }
        val = Math.tanh((n1 + n2) * 1.2) * 0.32;
      } else {
        // Soft muted wooden double knock (never buzzy sawtooth)
        const k1 = Math.exp(-t / 0.007) * (0.5 * Math.sin(2 * Math.PI * 360 * t) + 0.35 * nextHpNoise());
        let k2 = 0;
        if (t >= 0.065) {
          const tau = t - 0.065;
          k2 = Math.exp(-tau / 0.008) * (0.5 * Math.sin(2 * Math.PI * 300 * tau) + 0.3 * nextHpNoise());
        }
        val = Math.tanh((k1 + k2) * 1.1) * 0.28;
      }

      samples[i] = val;
    }
    return samples;
  }

  function playLocalSfxFile(kind, delaySec, gainScale) {
    const url = localSfxFiles[kind];
    if (!url || typeof Audio === 'undefined' || localSfxFailed[kind]) return false;
    const start = () => {
      try {
        let pool = localSfxPools[kind];
        if (!pool) pool = localSfxPools[kind] = [];
        let el = pool.find((a) => a.paused || a.ended || a.currentTime === 0);
        if (!el) {
          if (pool.length < 4) {
            el = new Audio(url);
            el.preload = 'auto';
            pool.push(el);
          } else {
            el = pool.shift();
            pool.push(el);
          }
        }
        try { el.currentTime = 0; } catch (_) {}
        el.volume = Math.max(0, Math.min(1, gainScale === undefined ? 1 : gainScale));
        const p = el.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err) => {
            if (err && err.name === 'NotAllowedError') return;
            localSfxFailed[kind] = true;
            playSynthSfxBuffer(kind, 0, gainScale);
          });
        }
        return true;
      } catch (_) {
        localSfxFailed[kind] = true;
        return false;
      }
    };
    if (delaySec > 0) {
      setTimeout(start, Math.round(delaySec * 1000));
      return true;
    }
    return start();
  }

  function playSfxBuffer(kind, delaySec, gainScale) {
    if (!appState.settings.sound) return;
    if (localSfxFiles[kind] && playLocalSfxFile(kind, delaySec, gainScale)) return;
    playSynthSfxBuffer(kind, delaySec, gainScale);
  }

  function playSynthSfxBuffer(kind, delaySec, gainScale) {
    if (!appState.settings.sound) return;
    try {
      const AudioCtor = root.AudioContext || root.webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const cacheKey = `${kind}@${audioCtx.sampleRate}`;
      let buf = sfxBufferCache.get(cacheKey);
      if (!buf) {
        const samples = buildChessSfxSamples(kind, audioCtx.sampleRate);
        buf = audioCtx.createBuffer(1, samples.length, audioCtx.sampleRate);
        buf.copyToChannel(samples, 0);
        sfxBufferCache.set(cacheKey, buf);
      }
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const g = audioCtx.createGain();
      g.gain.value = gainScale !== undefined ? gainScale : 1.0;
      src.connect(g);
      g.connect(audioCtx.destination);
      src.start(audioCtx.currentTime + (delaySec || 0));
    } catch (_) {
      // Ignore audio failures cleanly
    }
  }

  function playTone(kind) {
    if (!appState.settings.sound) return;
    if (kind === 'castle') {
      playSfxBuffer('move', 0, 1.0);
      playSfxBuffer('move', 0.088, 0.78);
      return;
    }
    if (kind === 'check') {
      playSfxBuffer('move', 0, 0.95);
      playSfxBuffer('check_ping', 0.012, 1.0);
      return;
    }
    if (kind === 'capture_check') {
      playSfxBuffer('capture', 0, 1.0);
      playSfxBuffer('check_ping', 0.018, 1.0);
      return;
    }
    playSfxBuffer(kind === 'capture' || kind === 'good' || kind === 'bad' ? kind : 'move', 0, 1.0);
  }

  function playMoveSound(moveObj, nextState, san) {
    if (!moveObj) {
      playTone('move');
      return;
    }
    const isCap = !!(moveObj.captured || (san && san.includes('x')));
    const isChk = !!(
      (san && /[+#]/.test(san)) ||
      (nextState && Chess.isInCheck(nextState, nextState.turn))
    );
    if (isChk) {
      playTone(isCap ? 'capture_check' : 'check');
    } else if (isCap) {
      playTone('capture');
    } else if (moveObj.isCastle) {
      playTone('castle');
    } else {
      playTone('move');
    }
  }

  function getAllDrillsMap() {
    const map = new Map();
    for (const d of Curriculum.DRILLS || []) map.set(d.id, d);
    for (const d of Curriculum.LIBRARY_DRILLS || []) map.set(d.id, d);
    for (const d of appState.customDrills || []) map.set(d.id, d);
    return map;
  }

  // -------------------- Board & Arrow Rendering --------------------
  function renderBoard(boardEl, opts) {
    if (!boardEl || !opts || !opts.state) return;
    const state = opts.state;
    const flipped = !!opts.flipped;
    const selectedSq = opts.selectedSq || null;
    const lastMove = opts.lastMove || null;
    const squareMarks = opts.squareMarks || {};
    const legalMoves = Array.isArray(opts.legalMoves) ? opts.legalMoves : [];

    const targetsBySq = new Map();
    if (selectedSq && appState.settings.explorerMode) {
      for (const m of legalMoves) {
        if (m.from === selectedSq) targetsBySq.set(m.to, m);
      }
    }

    const whiteCheck = Chess.isInCheck(state, 'w') ? Chess.findKing(state, 'w') : null;
    const blackCheck = Chess.isInCheck(state, 'b') ? Chess.findKing(state, 'b') : null;
    const checkSq =
      whiteCheck && state.turn === 'w'
        ? Chess.coordToSq(whiteCheck.r, whiteCheck.c)
        : blackCheck && state.turn === 'b'
          ? Chess.coordToSq(blackCheck.r, blackCheck.c)
          : null;

    boardEl.innerHTML = '';
    const ranks = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const files = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    let dragFromSq = null;
    let dragStartX = 0;
    let dragStartY = 0;
    let suppressNextClickUntil = 0;

    for (let ri = 0; ri < 8; ri++) {
      const r = ranks[ri];
      for (let fi = 0; fi < 8; fi++) {
        const c = files[fi];
        const sq = Chess.coordToSq(r, c);
        const isLight = (r + c) % 2 === 0;
        const div = document.createElement('div');
        div.className = 'square ' + (isLight ? 'light' : 'dark');
        div.dataset.sq = sq;

        if (lastMove && (lastMove.from === sq || lastMove.to === sq)) {
          div.classList.add('last-move');
        }
        if (selectedSq === sq) {
          div.classList.add('selected');
        }
        if (checkSq === sq) {
          div.classList.add('in-check');
        }
        if (squareMarks[sq]) {
          div.classList.add(squareMarks[sq]);
        }

        if (fi === 0) {
          const rankSpan = document.createElement('span');
          rankSpan.className = 'coord-rank';
          rankSpan.textContent = String(8 - r);
          div.appendChild(rankSpan);
        }
        if (ri === 7) {
          const fileSpan = document.createElement('span');
          fileSpan.className = 'coord-file';
          fileSpan.textContent = Chess.FILES[c];
          div.appendChild(fileSpan);
        }

        const piece = state.board[r][c];
        const pieceDesc = piece
          ? `${piece.color === 'w' ? 'White' : 'Black'} ${Chess.PIECE_NAMES[piece.type]}`
          : '';
        div.setAttribute('role', 'button');
        div.setAttribute('tabindex', opts.onSquareClick ? '0' : '-1');
        div.setAttribute('aria-label', piece ? `${sq} ${pieceDesc}` : sq);

        if (piece) {
          const pw = document.createElement('div');
          pw.className = 'piece-wrap';
          pw.innerHTML = Pieces.getPieceSvg(piece.color, piece.type);
          div.appendChild(pw);
        }

        const lm = targetsBySq.get(sq);
        if (lm) {
          const hintEl = document.createElement('div');
          hintEl.className = piece || lm.isEnPassant ? 'legal-capture-ring' : 'legal-dot';
          div.appendChild(hintEl);
        }

        if (opts.onSquareClick) {
          div.addEventListener('pointerdown', (e) => {
            if (e.button !== undefined && e.button !== 0) return;
            dragFromSq = sq;
            dragStartX = e.clientX || 0;
            dragStartY = e.clientY || 0;
          });
          div.addEventListener('pointerup', (e) => {
            if (!dragFromSq || dragFromSq === sq && Math.hypot((e.clientX || 0) - dragStartX, (e.clientY || 0) - dragStartY) < 8) {
              dragFromSq = null;
              return;
            }
            const srcSq = dragFromSq;
            dragFromSq = null;
            if (typeof document.elementFromPoint === 'function') {
              const hit = document.elementFromPoint(e.clientX, e.clientY);
              const dstEl = hit && hit.closest ? hit.closest('.square[data-sq]') : null;
              const dstSq = dstEl && dstEl.dataset ? dstEl.dataset.sq : null;
              if (dstSq && dstSq !== srcSq) {
                suppressNextClickUntil = Date.now() + 120;
                opts.onSquareClick(srcSq);
                opts.onSquareClick(dstSq);
              }
            }
          });
          div.addEventListener('click', () => {
            if (Date.now() < suppressNextClickUntil) return;
            opts.onSquareClick(sq);
          });
          div.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              opts.onSquareClick(sq);
            }
          });
        }

        boardEl.appendChild(div);
      }
    }
  }

  function sqCenter(sq, flipped) {
    const coord = Chess.sqToCoord(sq);
    const x = flipped ? 7 - coord.c : coord.c;
    const y = flipped ? 7 - coord.r : coord.r;
    return { x: x * 100 + 50, y: y * 100 + 50 };
  }

  function drawArrows(svgEl, arrows, flipped) {
    if (!svgEl) return;
    svgEl.innerHTML = '';
    if (!arrows || !arrows.length) return;

    const colors = {
      green: '#81b64c',
      amber: '#e59f3c',
      red: '#e04f4f',
      blue: '#3692e7',
      cyan: '#38bdf8'
    };

    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    for (const [key, hex] of Object.entries(colors)) {
      const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
      marker.setAttribute('id', `arr-${svgEl.id}-${key}`);
      marker.setAttribute('markerWidth', '4.2');
      marker.setAttribute('markerHeight', '4.2');
      marker.setAttribute('refX', '2.4');
      marker.setAttribute('refY', '2.1');
      marker.setAttribute('orient', 'auto');
      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      poly.setAttribute('points', '0 0, 4.2 2.1, 0 4.2');
      poly.setAttribute('fill', hex);
      marker.appendChild(poly);
      defs.appendChild(marker);
    }
    svgEl.appendChild(defs);

    for (const a of arrows) {
      if (!a || !a.from || !a.to) continue;
      const p1 = sqCenter(a.from, flipped);
      const p2 = sqCenter(a.to, flipped);
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const shrink = 18;
      const x2 = p2.x - (dx / len) * shrink;
      const y2 = p2.y - (dy / len) * shrink;
      const x1 = p1.x + (dx / len) * 10;
      const y1 = p1.y + (dy / len) * 10;
      const colorKey = colors[a.color] ? a.color : 'amber';

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x1.toFixed(1));
      line.setAttribute('y1', y1.toFixed(1));
      line.setAttribute('x2', x2.toFixed(1));
      line.setAttribute('y2', y2.toFixed(1));
      line.setAttribute('stroke', colors[colorKey]);
      line.setAttribute('stroke-width', '13');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('stroke-opacity', '0.82');
      line.setAttribute('marker-end', `url(#arr-${svgEl.id}-${colorKey})`);
      svgEl.appendChild(line);
    }
  }

  function updateTurnAndMaterialBadges(turnEl, matEl, state, perspectiveColor) {
    if (turnEl && state) {
      const isWhite = state.turn === 'w';
      turnEl.innerHTML = `<span class="turn-dot ${isWhite ? 'white' : 'black'}"></span><span>${isWhite ? 'White to move' : 'Black to move'}</span>`;
    }
    if (matEl && state) {
      const m = Chess.analyzeMaterial(state);
      const rel = perspectiveColor === 'b' ? -m.diff : m.diff;
      if (rel > 0) matEl.textContent = `Material: +${rel} ahead`;
      else if (rel < 0) matEl.textContent = `Material: ${rel} behind`;
      else matEl.textContent = 'Material: Even';
    }
  }

  // -------------------- Topbar, Streak, SRS & Backup --------------------
  function dateKeyOffset(daysOffset) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + (daysOffset || 0));
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function bumpStreakActivity(cleanGameWon) {
    const today = dateKeyOffset(0);
    const yesterday = dateKeyOffset(-1);
    const st = appState.streak || (appState.streak = { count: 0, lastDate: '', cleanGames: 0 });
    if (st.lastDate !== today) {
      st.count = st.lastDate === yesterday ? (st.count || 0) + 1 : 1;
      st.lastDate = today;
    }
    if (cleanGameWon) {
      st.cleanGames = (st.cleanGames || 0) + 1;
    }
  }

  function updateSrsProgress(drillId, cleanFirstTry) {
    if (!drillId) return;
    if (!appState.srs) appState.srs = {};
    const prev = appState.srs[drillId] || { reps: 0, interval: 0, dueDate: dateKeyOffset(0) };
    if (cleanFirstTry) {
      const nextReps = (prev.reps || 0) + 1;
      const nextInterval = nextReps <= 1 ? 1 : nextReps === 2 ? 3 : Math.min(21, Math.round((prev.interval || 3) * 2));
      appState.srs[drillId] = {
        reps: nextReps,
        interval: nextInterval,
        dueDate: dateKeyOffset(nextInterval)
      };
    } else {
      appState.srs[drillId] = {
        reps: 0,
        interval: 0,
        dueDate: dateKeyOffset(0)
      };
    }
  }

  function getDueReviewDrills() {
    const today = dateKeyOffset(0);
    const allMap = getAllDrillsMap();
    const due = [];
    const seen = new Set();
    for (const cd of appState.customDrills || []) {
      const rec = (appState.srs || {})[cd.id];
      if (!appState.masteredDrills[cd.id] || (rec && rec.dueDate <= today)) {
        due.push(cd);
        seen.add(cd.id);
      }
    }
    for (const [id, rec] of Object.entries(appState.srs || {})) {
      if (seen.has(id) || !rec || !rec.dueDate) continue;
      if (rec.dueDate <= today) {
        const d = allMap.get(id);
        if (d) {
          due.push(d);
          seen.add(id);
        }
      }
    }
    return due;
  }

  function estimateHabitRating() {
    const masteredCount = (Curriculum.DRILLS || []).filter((d) => appState.masteredDrills && appState.masteredDrills[d.id]).length;
    const totalDrills = Math.max(1, (Curriculum.DRILLS || []).length);
    const drillBoost = Math.round((masteredCount / totalDrills) * 650);
    const cleanBoost = Math.min(120, ((appState.streak && appState.streak.cleanGames) || 0) * 20);
    const placedFloor =
      Number(appState.placementLevel) >= 23
        ? 820
        : Number(appState.placementLevel) >= 15
          ? 620
          : Number(appState.placementLevel) >= 8
            ? 420
            : 100;
    return Math.min(1000, Math.max(placedFloor, 100 + drillBoost + cleanBoost));
  }

  function applyImportedProgress(parsed) {
    if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
      throw new Error('Not a valid Anti-Blunder Progress payload.');
    }
    appState = {
      ...structuredFallback(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
      focusChecklist: { ...DEFAULT_STATE.focusChecklist, ...(parsed.focusChecklist || {}) },
      streak: { ...DEFAULT_STATE.streak, ...(parsed.streak || {}) },
      completedDays: parsed.completedDays || {},
      dayGameChecks: parsed.dayGameChecks || {},
      masteredDrills: parsed.masteredDrills || {},
      examStats: parsed.examStats || {},
      srs: parsed.srs || {},
      customDrills: Array.isArray(parsed.customDrills) ? parsed.customDrills : []
    };
    saveState();
    syncSettingsUI();
    updateTopStats();
    renderDayView();
    renderLibraryCategories();
    syncFocusChecklistUI();
  }

  function encodeProgressSyncCode(stateObj) {
    const raw = JSON.stringify(stateObj || appState);
    if (typeof btoa === 'function') {
      return 'ABC1:' + btoa(unescape(encodeURIComponent(raw)));
    }
    return 'ABC1:' + Buffer.from(raw, 'utf8').toString('base64');
  }

  function decodeProgressSyncCode(codeStr) {
    const s = String(codeStr || '').trim();
    if (!s.startsWith('ABC1:')) throw new Error('Sync code must start with ABC1:');
    const b64 = s.slice(5);
    let jsonStr = '';
    if (typeof atob === 'function') {
      jsonStr = decodeURIComponent(escape(atob(b64)));
    } else {
      jsonStr = Buffer.from(b64, 'base64').toString('utf8');
    }
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
      throw new Error('Invalid Anti-Blunder sync code data.');
    }
    return parsed;
  }

  function showSettingsStatus(message, isError) {
    const el = $('backup-status');
    if (!el) return;
    el.textContent = message || '';
    el.classList.toggle('err', !!isError);
    el.classList.toggle('hidden', !message);
  }

  function setSyncStatus(id, message, isError) {
    const el = $(id);
    if (!el) return;
    el.textContent = message || '';
    el.classList.toggle('err', !!isError);
    el.classList.toggle('hidden', !message);
  }

  function openSyncModal() {
    const exportEl = $('sync-export-code');
    const importEl = $('sync-import-code');
    if (exportEl) {
      exportEl.value = encodeProgressSyncCode(appState);
      exportEl.scrollLeft = 0;
      exportEl.scrollTop = 0;
    }
    if (importEl) {
      importEl.value = '';
      importEl.scrollLeft = 0;
      importEl.scrollTop = 0;
    }
    setSyncStatus('sync-copy-status', '', false);
    setSyncStatus('sync-load-status', '', false);
    const copyLbl = $('sync-copy-label');
    if (copyLbl) copyLbl.textContent = 'Copy Sync Code';
    $('sync-modal')?.classList.remove('hidden');
  }

  function closeSyncModal() {
    $('sync-modal')?.classList.add('hidden');
    setSyncStatus('sync-copy-status', '', false);
    setSyncStatus('sync-load-status', '', false);
    const copyLbl = $('sync-copy-label');
    if (copyLbl) copyLbl.textContent = 'Copy Sync Code';
  }

  async function copySyncCode() {
    const area = $('sync-export-code');
    const code = (area && area.value) || encodeProgressSyncCode(appState);
    const copyLbl = $('sync-copy-label');
    const markCopied = () => {
      if (copyLbl) copyLbl.textContent = 'Copied!';
      setSyncStatus('sync-copy-status', 'Sync code copied. Paste it on your other device.', false);
      setTimeout(() => {
        if (copyLbl) copyLbl.textContent = 'Copy Sync Code';
      }, 2200);
    };
    let copied = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
        copied = true;
      }
    } catch (_) {}
    if (!copied && area) {
      try {
        area.focus();
        area.select();
        copied = typeof document.execCommand === 'function' && document.execCommand('copy');
      } catch (_) {}
    }
    if (copied) {
      markCopied();
      return;
    }
    if (area) {
      area.focus();
      area.select();
    }
    setSyncStatus('sync-copy-status', 'Auto-copy was blocked. The code is selected — press Ctrl+C to copy.', true);
  }

  function loadSyncCode() {
    const area = $('sync-import-code');
    const raw = area ? area.value.trim() : '';
    if (!raw) {
      setSyncStatus('sync-load-status', 'Paste a sync code first.', true);
      area?.focus();
      return;
    }
    try {
      const parsed = decodeProgressSyncCode(raw);
      applyImportedProgress(parsed);
      const exportEl = $('sync-export-code');
      if (exportEl) exportEl.value = encodeProgressSyncCode(appState);
      setSyncStatus('sync-load-status', 'Progress loaded — course, streak, and Blunder Deck updated.', false);
      showSettingsStatus('Sync complete — your progress was restored on this device.', false);
    } catch (err) {
      setSyncStatus('sync-load-status', (err && err.message) || 'Invalid sync code. Paste the full code beginning with ABC1:', true);
    }
  }

  function bindSyncModalControls() {
    $('open-sync-modal-btn')?.addEventListener('click', openSyncModal);
    $('sync-close-btn')?.addEventListener('click', closeSyncModal);
    $('sync-close-foot-btn')?.addEventListener('click', closeSyncModal);
    $('sync-copy-btn')?.addEventListener('click', copySyncCode);
    $('sync-load-btn')?.addEventListener('click', loadSyncCode);
    $('sync-modal')?.addEventListener('click', (e) => {
      if (e.target === $('sync-modal')) closeSyncModal();
    });
  }

  function getActiveStreakDays() {
    const st = appState.streak || {};
    const today = dateKeyOffset(0);
    const yest = dateKeyOffset(-1);
    return st.lastDate === today || st.lastDate === yest ? st.count || 0 : 0;
  }

  function updateTopStats() {
    const drillsDone = (Curriculum.DRILLS || []).filter((d) => appState.masteredDrills && appState.masteredDrills[d.id]).length;
    const totalDrills = Curriculum.DRILLS.length;
    const estElo = estimateHabitRating();
    const el = $('top-progress');
    if (el) {
      const days = Curriculum.DAYS || [];
      const nextUnfinished = days.find((d) => !(appState.completedDays && appState.completedDays[d.day]));
      const shownDay = nextUnfinished ? nextUnfinished.day : appState.currentDay;
      el.textContent = `Day ${shownDay}/30 · ${drillsDone}/${totalDrills}`;
      el.title = `Estimated Habit Rating: ~${estElo} Elo (100 to 1000 scale)`;
    }
    const stEl = $('top-streak-num');
    const stBadge = $('top-streak');
    const st = appState.streak || {};
    const activeStreak = getActiveStreakDays();
    if (stEl) stEl.textContent = `${activeStreak}d`;
    if (stBadge) stBadge.title = `Daily streak: ${activeStreak}d · Blunder-Free Spar Wins: ${st.cleanGames || 0} · Est. ~${estElo} Elo`;

    const dueCount = getDueReviewDrills().length;
    const libBadge = $('nav-lib-badge');
    if (libBadge) {
      libBadge.textContent = String(dueCount);
      libBadge.classList.toggle('hidden', dueCount <= 0);
    }
    const placeBtn = $('open-placement-btn');
    if (placeBtn) {
      placeBtn.innerHTML =
        drillsDone >= 5 || Number(appState.placementLevel) > 1
          ? `${iconHtml('target')} ~${estElo} Elo`
          : `${iconHtml('target')} Level Check`;
    }
    renderHomeCourse();
  }

  function applyBoardTheme() {
    const theme = appState.settings.boardTheme === 'wood' ? 'wood' : 'green';
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-board-theme', theme);
    document.querySelectorAll('[data-board-theme-choice]').forEach((btn) => {
      const active = btn.dataset.boardThemeChoice === theme;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function syncSettingsUI() {
    const s = appState.settings;
    const apply = (rowId, valId, val) => {
      const span = $(valId);
      if (span) {
        span.textContent = val ? 'ON' : 'OFF';
        span.classList.toggle('on', !!val);
      }
      const row = $(rowId);
      if (row) row.setAttribute('aria-pressed', val ? 'true' : 'false');
    };
    apply('toggle-pause', 'state-pause', s.pauseEnabled);
    apply('toggle-helper', 'state-helper', s.helperNotes);
    apply('toggle-explorer', 'state-explorer', s.explorerMode);
    apply('toggle-sound', 'state-sound', s.sound);
    apply('toggle-ai-voice', 'state-ai-voice', !!s.aiVoiceFallback);
    const autoRev = s.reviewAutoVoice !== false;
    apply('toggle-review-voice', 'state-review-voice', autoRev);
    apply('toggle-unlock-all', 'state-unlock-all', s.unlockAllDays !== false);
    const revAutoBtn = $('review-auto-voice-btn');
    const revAutoLbl = $('review-auto-voice-label');
    if (revAutoBtn) {
      revAutoBtn.classList.toggle('on', autoRev);
      revAutoBtn.setAttribute('aria-pressed', autoRev ? 'true' : 'false');
    }
    if (revAutoLbl) revAutoLbl.textContent = autoRev ? 'Auto-Voice: ON' : 'Auto-Voice: OFF';
    applyBoardTheme();
    updateVoiceCountUI();
  }

  function bindGlobalChrome() {
    // Tab switching
    document.querySelectorAll('.tab-btn[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchMainTab(btn.dataset.tab));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const syncModal = $('sync-modal');
      if (syncModal && !syncModal.classList.contains('hidden')) {
        closeSyncModal();
        return;
      }
      const vsModal = $('voice-studio-modal');
      if (vsModal && !vsModal.classList.contains('hidden')) {
        closeVoiceStudio();
        return;
      }
      const placeModal = $('placement-modal');
      if (placeModal && !placeModal.classList.contains('hidden')) closePlacementModal();
    });

    // Board theme picker
    document.querySelectorAll('[data-board-theme-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.boardThemeChoice === 'wood' ? 'wood' : 'green';
        appState.settings.boardTheme = theme;
        saveState();
        applyBoardTheme();
      });
    });

    const bindSetting = (id, key) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('click', () => {
        appState.settings[key] = !appState.settings[key];
        saveState();
        syncSettingsUI();
        dailyRunner.refreshSettings();
        libRunner.refreshSettings();
        if (key === 'aiVoiceFallback') {
          if (!appState.settings.aiVoiceFallback && lessonVoiceActive) stopLessonMedia();
          syncLessonMediaButtons();
        }
        if (key === 'reviewAutoVoice' && !appState.settings.reviewAutoVoice) {
          stopReviewVoice();
        }
      });
    };
    bindSetting('toggle-pause', 'pauseEnabled');
    bindSetting('toggle-helper', 'helperNotes');
    bindSetting('toggle-explorer', 'explorerMode');
    bindSetting('toggle-sound', 'sound');
    bindSetting('toggle-ai-voice', 'aiVoiceFallback');
    bindSetting('toggle-review-voice', 'reviewAutoVoice');
    bindSetting('toggle-unlock-all', 'unlockAllDays');

    $('toggle-unlock-all')?.addEventListener('click', () => {
      renderDayDrawer();
      renderDayView();
      renderHomeCourse();
    });

    $('export-progress-btn')?.addEventListener('click', () => {
      const payload = JSON.stringify(appState, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `anti-blunder-progress-${dateKeyOffset(0)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 3000);
      showSettingsStatus('Backup downloaded — keep the .json file somewhere safe.', false);
    });

    $('import-progress-btn')?.addEventListener('click', () => $('import-progress-input')?.click());
    $('import-progress-input')?.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        applyImportedProgress(JSON.parse(text));
        showSettingsStatus(`Restored progress from ${file.name}.`, false);
      } catch (err) {
        showSettingsStatus((err && err.message) || 'Could not import that backup JSON file.', true);
      }
    });

    $('open-voice-studio-btn')?.addEventListener('click', () => {
      openVoiceStudio(appState.currentDay, lessonStepIdx);
    });

    const resetAllBtn = $('reset-all-btn');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', () => {
        if (!root.confirm || root.confirm('Reset all 30-day progress, mastered drills, and Blunder Deck?')) {
          localStorage.removeItem(STORAGE_KEY);
          appState = structuredFallback(DEFAULT_STATE);
          saveState();
          syncSettingsUI();
          updateTopStats();
          renderDayView();
          renderLibraryCategories();
          syncFocusChecklistUI();
          showSettingsStatus('', false);
        }
      });
    }
  }

  const RAIL_TAB_MAP = {
    home: 'home',
    daily: 'home',
    drills: 'drills',
    spar: 'spar',
    review: 'review',
    settings: 'settings',
    card: 'settings'
  };

  function switchMainTab(tabName) {
    if (tabName !== 'daily') {
      stopLessonMedia();
      $('day-drawer')?.classList.add('hidden');
    }
    if (tabName !== 'review') stopReviewVoice();
    clearRefPreviewForScope('daily');
    clearRefPreviewForScope('drills');
    clearRefPreviewForScope('review');
    const railTab = RAIL_TAB_MAP[tabName] || tabName;
    document.querySelectorAll('.tab-btn[data-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === railTab);
    });
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === `view-${tabName}`);
    });
    if (tabName === 'home') {
      renderHomeCourse();
    } else if (tabName === 'daily') {
      renderDayView();
    } else if (tabName === 'drills') {
      renderLibraryCategories();
      libRunner.render();
    } else if (tabName === 'spar') {
      if (!sparState.frames.length) startSparGame();
      else renderSparAll();
    } else if (tabName === 'review') {
      renderReviewBoard();
    } else if (tabName === 'card') {
      syncFocusChecklistUI();
    } else if (tabName === 'settings') {
      syncSettingsUI();
    }
  }

  // -------------------- Shared Drill Runner Factory --------------------
  function createDrillContext(cfg) {
    const ctx = {
      drills: [],
      index: 0,
      examMode: false,
      examDay: null,
      examFirstTry: {}, // idx -> true | false
      drill: null,
      state: null,
      initialState: null,
      history: [],
      lastMove: null,
      selectedSq: null,
      flipped: false,
      arrows: [],
      squareMarks: {},
      pauseRemaining: 0,
      pauseTimer: null,
      scanSolved: false,
      stepDone: false,
      hintLevel: 0,
      scannerFound: new Set(),
      scannerTargets: [],
      multiBotBusy: false,
      multiFailed: false
    };

    function el(suffix) {
      return $(`${cfg.prefix}-${suffix}`);
    }

    function clearTimer() {
      if (ctx.pauseTimer) {
        clearInterval(ctx.pauseTimer);
        ctx.pauseTimer = null;
      }
    }

    function startPauseGate() {
      clearTimer();
      const wrap = el('pause-wrap');
      const fill = el('pause-fill');
      const lbl = el('pause-label');
      if (!wrap || !appState.settings.pauseEnabled || ctx.stepDone) {
        if (wrap) wrap.classList.add('hidden');
        ctx.pauseRemaining = 0;
        return;
      }
      ctx.pauseRemaining = 3.0;
      wrap.classList.remove('hidden');
      if (lbl) lbl.textContent = 'Habit Pause: Scan the board first (3s)…';
      if (fill) fill.style.width = '100%';
      const started = Date.now();
      const durationMs = 3000;
      ctx.pauseTimer = setInterval(() => {
        const elapsed = Date.now() - started;
        const pct = Math.max(0, 100 - (elapsed / durationMs) * 100);
        if (fill) fill.style.width = `${pct.toFixed(1)}%`;
        const secsLeft = Math.ceil((durationMs - elapsed) / 1000);
        if (lbl && secsLeft > 0) lbl.textContent = `Habit Pause: Scan the board (${secsLeft}s)…`;
        if (elapsed >= durationMs) {
          clearTimer();
          ctx.pauseRemaining = 0;
          wrap.classList.add('hidden');
          updateGateLockState();
        }
      }, 60);
    }

    function updateGateLockState() {
      const optsEl = el('gate-opts');
      if (!optsEl) return;
      const locked = ctx.pauseRemaining > 0 && appState.settings.pauseEnabled && !ctx.scanSolved;
      optsEl.querySelectorAll('.option-btn').forEach((b) => {
        if (!ctx.scanSolved && !b.classList.contains('wrong')) {
          b.disabled = locked;
        }
      });
    }

    function setFeedback(msg, kind) {
      const box = el('feedback');
      if (!box) return;
      if (!msg) {
        box.className = 'feedback-box hidden';
        box.innerHTML = '';
        return;
      }
      box.className = `feedback-box ${kind || ''}`.trim();
      box.innerHTML = formatInlineText(msg);
    }

    function updateHelperNote() {
      const noteEl = el('helper-note');
      if (!noteEl) return;
      if (appState.settings.helperNotes && ctx.drill && ctx.drill.helperNote) {
        noteEl.innerHTML = formatInlineText(`Coach Note: ${ctx.drill.helperNote}`);
        noteEl.classList.remove('hidden');
      } else {
        noteEl.classList.add('hidden');
      }
    }

    function closePromo() {
      const overlay = el('promo-overlay');
      if (overlay) overlay.classList.add('hidden');
    }

    function promptPromotion(fromSq, toSq) {
      const overlay = el('promo-overlay');
      const choices = el('promo-choices');
      if (!overlay || !choices) {
        attemptMove({ from: fromSq, to: toSq, promotion: 'q' });
        return;
      }
      choices.innerHTML = '';
      for (const pieceType of ['q', 'r', 'b', 'n']) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'promo-choice';
        btn.title = `Promote to ${Chess.PIECE_NAMES[pieceType]}`;
        btn.innerHTML = Pieces.getPieceSvg(ctx.state.turn, pieceType);
        btn.addEventListener('click', () => {
          closePromo();
          attemptMove({ from: fromSq, to: toSq, promotion: pieceType });
        });
        choices.appendChild(btn);
      }
      overlay.classList.remove('hidden');
    }

    function recordMastery(passedFirstTry) {
      if (!ctx.drill) return;
      appState.masteredDrills[ctx.drill.id] = true;
      updateSrsProgress(ctx.drill.id, !!passedFirstTry);
      bumpStreakActivity(false);
      if (ctx.examMode && ctx.examFirstTry[ctx.index] === undefined) {
        ctx.examFirstTry[ctx.index] = !!passedFirstTry;
      }
      if (ctx.examMode && ctx.examDay) {
        const vals = Object.values(ctx.examFirstTry);
        const score = vals.filter(Boolean).length;
        appState.examStats[ctx.examDay] = {
          score,
          total: ctx.drills.length,
          passed: vals.length === ctx.drills.length && score >= 7
        };
      }
      saveState();
      updateTopStats();
      renderDots();
      if (cfg.onMasteryChange) cfg.onMasteryChange();
    }

    function recordAttemptMiss() {
      if (ctx.drill) {
        updateSrsProgress(ctx.drill.id, false);
        saveState();
      }
      if (ctx.examMode && ctx.examFirstTry[ctx.index] === undefined) {
        ctx.examFirstTry[ctx.index] = false;
        if (ctx.examDay) {
          const vals = Object.values(ctx.examFirstTry);
          const score = vals.filter(Boolean).length;
          appState.examStats[ctx.examDay] = {
            score,
            total: ctx.drills.length,
            passed: vals.length === ctx.drills.length && score >= 7
          };
        }
        saveState();
        renderDots();
        if (cfg.onMasteryChange) cfg.onMasteryChange();
      }
    }

    function handleScannerClick(sq) {
      if (!ctx.drill || ctx.stepDone) return;
      const coord = Chess.sqToCoord(sq);
      const piece = ctx.state.board[coord.r][coord.c];

      if (ctx.scannerTargets.includes(sq)) {
        if (ctx.scannerFound.has(sq)) return;
        ctx.scannerFound.add(sq);
        ctx.squareMarks[sq] = 'mark-good';
        playTone('move');
        const remain = ctx.scannerTargets.length - ctx.scannerFound.size;
        if (remain === 0) {
          ctx.stepDone = true;
          playTone('good');
          setFeedback(
            `All ${ctx.scannerTargets.length} targets found! Great board vision across all 64 squares.`,
            'success'
          );
          recordMastery(true);
        } else {
          setFeedback(
            `Found ${ctx.scannerFound.size}/${ctx.scannerTargets.length} — ${remain} more target${remain === 1 ? '' : 's'} remaining.`,
            'warn'
          );
        }
        renderBoardUI();
        return;
      }

      // Wrong square clicked
      playTone('bad');
      recordAttemptMiss();
      ctx.squareMarks[sq] = 'mark-warn';
      if (!piece) {
        setFeedback(`${sq} is empty — click a piece that matches the scan rule.`, 'error');
        ctx.arrows = [];
      } else if (ctx.drill.targetRule === 'undefended_major_minor') {
        if (piece.color !== ctx.drill.targetColor) {
          setFeedback(`Focus on scanning ${ctx.drill.targetColor === 'w' ? 'White' : 'Black'} pieces right now.`, 'error');
          ctx.arrows = [];
        } else if (piece.type === 'p' || piece.type === 'k') {
          setFeedback('Skip Pawns and Kings for this scan — check Knights, Bishops, Rooks, and Queens with 0 defenders.', 'warn');
          ctx.arrows = [];
        } else {
          const defs = Chess.getLegalDefendersOfSquare(ctx.state, sq);
          if (defs.length > 0) {
            ctx.arrows = defs.map((d) => ({ from: d, to: sq, color: 'green' }));
            setFeedback(`${Chess.PIECE_NAMES[piece.type]} on ${sq} IS defended by ${defs.join(', ')}! Keep scanning for 0-defender pieces.`, 'warn');
          } else {
            ctx.arrows = [];
            setFeedback(`Check ${sq} carefully against the scan rule.`, 'warn');
          }
        }
      } else {
        // attacked_any
        const opp = ctx.drill.targetColor === 'w' ? 'b' : 'w';
        const attackers = Chess.getSquareAttackers(ctx.state, sq, opp);
        if (piece.color !== ctx.drill.targetColor) {
          setFeedback(`Click your own ${ctx.drill.targetColor === 'w' ? 'White' : 'Black'} pieces under attack.`, 'error');
        } else if (attackers.length === 0) {
          setFeedback(`${Chess.PIECE_NAMES[piece.type]} on ${sq} is NOT currently attacked by any enemy piece.`, 'warn');
        }
        ctx.arrows = [];
      }
      renderBoardUI();
    }

    function attemptMove(moveInput) {
      if (!ctx.drill || ctx.stepDone || ctx.multiBotBusy) return;
      if (ctx.drill.kind === 'choice_then_move' && !ctx.scanSolved) {
        setFeedback('Answer Step 1 above first — no rushing!', 'warn');
        playTone('bad');
        return;
      }

      const res = Chess.makeMove(ctx.state, moveInput);
      if (!res) return;

      const uci = res.move.from + res.move.to + (res.move.promotion || '');
      const baseUci = res.move.from + res.move.to;

      // Multi-move interactive bot mode
      if (ctx.drill.kind === 'multi_move') {
        ctx.history.push({ state: ctx.state, lastMove: ctx.lastMove, arrows: [...ctx.arrows] });
        ctx.state = res.state;
        ctx.lastMove = { from: res.move.from, to: res.move.to };
        ctx.selectedSq = null;
        ctx.arrows = [];
        playMoveSound(res.move, res.state, res.san);

        if (Chess.isCheckmate(ctx.state)) {
          ctx.stepDone = true;
          playTone('good');
          setFeedback(`Checkmate (${res.san})! Clean conversion without losing pieces or stalemating.`, 'success');
          recordMastery(!ctx.multiFailed);
          renderBoardUI();
          return;
        }
        if (Chess.isStalemate(ctx.state)) {
          ctx.multiFailed = true;
          recordAttemptMiss();
          playTone('bad');
          setFeedback(`STALEMATE (${res.san})! Your opponent has 0 legal moves and 0 Check — Draw! Click Undo or Reset to retry.`, 'error');
          renderBoardUI();
          return;
        }
        if (Chess.isInsufficientMaterial(ctx.state)) {
          ctx.multiFailed = true;
          recordAttemptMiss();
          playTone('bad');
          setFeedback('Draw by insufficient material! Click Reset to retry.', 'error');
          renderBoardUI();
          return;
        }

        // Bot reply
        ctx.multiBotBusy = true;
        renderBoardUI();
        setTimeout(() => {
          ctx.multiBotBusy = false;
          if (!ctx.drill || ctx.drill.kind !== 'multi_move') return;
          const botMove = Chess.chooseEndgameBotMove(ctx.state, ctx.drill.botType);
          if (!botMove) {
            renderBoardUI();
            return;
          }
          const botRes = Chess.makeMove(ctx.state, botMove);
          if (!botRes) {
            renderBoardUI();
            return;
          }
          ctx.state = botRes.state;
          ctx.lastMove = { from: botRes.move.from, to: botRes.move.to };
          playMoveSound(botRes.move, botRes.state, botRes.san);

          if (Chess.isInsufficientMaterial(ctx.state)) {
            ctx.multiFailed = true;
            recordAttemptMiss();
            playTone('bad');
            setFeedback(`Oops! Black played ${botRes.san} capturing your piece (Draw)! Click Undo or Reset to try again.`, 'error');
            renderBoardUI();
            return;
          }
          if (Chess.isStalemate(ctx.state)) {
            ctx.multiFailed = true;
            recordAttemptMiss();
            playTone('bad');
            setFeedback(`Stalemate after ${botRes.san}! Click Reset to retry.`, 'error');
            renderBoardUI();
            return;
          }

          // Special win condition for kp_race: promoted a Queen safely after bot reply!
          if (ctx.drill.botType === 'kp_race') {
            const pColor = ctx.drill.playerColor || 'w';
            const oppColor = pColor === 'w' ? 'b' : 'w';
            let safeQueen = false;
            for (let r = 0; r < 8; r++) {
              for (let c = 0; c < 8; c++) {
                const pc = ctx.state.board[r][c];
                if (pc && pc.color === pColor && pc.type === 'q') {
                  if (!Chess.isSquareAttacked(ctx.state, Chess.coordToSq(r, c), oppColor)) {
                    safeQueen = true;
                  }
                }
              }
            }
            if (safeQueen) {
              ctx.stepDone = true;
              playTone('good');
              setFeedback('Pawn promoted safely to a Queen! King + Pawn Endgame converted cleanly!', 'success');
              recordMastery(!ctx.multiFailed);
              renderBoardUI();
              return;
            }
          }

          setFeedback(`Black replied ${botRes.san}. Keep squeezing cleanly toward victory!`, 'warn');
          renderBoardUI();
        }, 280);
        return;
      }

      // Single-move / choice_then_move verification
      const accepted = (ctx.drill.acceptedMoves || []).some((acc) => {
        if (acc.length > 4) return acc === uci;
        if (uci.length > 4) return baseUci === acc && res.move.promotion === 'q';
        return baseUci === acc;
      });

      ctx.history.push({ state: ctx.state, lastMove: ctx.lastMove, arrows: [...ctx.arrows] });
      ctx.state = res.state;
      ctx.lastMove = { from: res.move.from, to: res.move.to };
      ctx.selectedSq = null;

      if (accepted) {
        ctx.stepDone = true;
        ctx.arrows = ctx.drill.successArrows ? [...ctx.drill.successArrows] : [];
        playMoveSound(res.move, res.state, res.san);
        setTimeout(() => playTone('good'), 90);
        setFeedback(ctx.drill.successMessage || `Clean habit move (${res.san})!`, 'success');
        recordMastery(true);
      } else {
        recordAttemptMiss();
        playTone('bad');
        const trap = (ctx.drill.trapFeedback || {})[baseUci] || (ctx.drill.trapFeedback || {})[uci];
        if (trap) {
          ctx.arrows = trap.arrows ? [...trap.arrows] : [];
          setFeedback(trap.message, 'error');
        } else {
          ctx.arrows = [];
          setFeedback(`${res.san} misses today’s key idea. Click Undo / Retry or Hint to find the stronger habit move!`, 'error');
        }
      }
      renderBoardUI();
    }

    function handleBoardSquareClick(sq) {
      if (!ctx.drill || ctx.stepDone || ctx.multiBotBusy) return;
      if (ctx.drill.kind === 'scanner') {
        handleScannerClick(sq);
        return;
      }
      if (ctx.drill.kind === 'choice_then_move' && !ctx.scanSolved) {
        setFeedback('Complete Step 1 (Scan Question) first!', 'warn');
        playTone('bad');
        return;
      }

      const legal = Chess.getLegalMoves(ctx.state);
      const coord = Chess.sqToCoord(sq);
      const piece = ctx.state.board[coord.r][coord.c];

      if (ctx.selectedSq) {
        if (ctx.selectedSq === sq) {
          ctx.selectedSq = null;
          renderBoardUI();
          return;
        }
        const candidates = legal.filter((m) => m.from === ctx.selectedSq && m.to === sq);
        if (candidates.length > 0) {
          if (candidates.some((m) => m.promotion)) {
            promptPromotion(ctx.selectedSq, sq);
          } else {
            attemptMove(candidates[0]);
          }
          return;
        }
      }

      if (piece && piece.color === ctx.state.turn) {
        ctx.selectedSq = sq;
      } else {
        ctx.selectedSq = null;
      }
      renderBoardUI();
    }

    function renderBoardUI() {
      const boardEl = el('board');
      const arrowsEl = el('arrows');
      if (!boardEl || !ctx.state) return;

      const legal = ctx.drill && ctx.drill.kind !== 'scanner' ? Chess.getLegalMoves(ctx.state) : [];
      renderBoard(boardEl, {
        state: ctx.state,
        flipped: ctx.flipped,
        selectedSq: ctx.selectedSq,
        lastMove: ctx.lastMove,
        squareMarks: ctx.squareMarks,
        legalMoves: legal,
        onSquareClick: handleBoardSquareClick
      });
      drawArrows(arrowsEl, ctx.arrows, ctx.flipped);
      updateTurnAndMaterialBadges(
        el('turn-badge'),
        el('material-badge'),
        ctx.state,
        ctx.drill ? ctx.drill.playerColor : 'w'
      );
    }

    function renderDots() {
      const dotsEl = el('ex-dots');
      if (!dotsEl) return;
      dotsEl.innerHTML = '';
      ctx.drills.forEach((d, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ex-dot';
        if (idx === ctx.index) b.classList.add('active');
        const mastered = !!appState.masteredDrills[d.id];
        if (ctx.examMode && ctx.examFirstTry[idx] === false) {
          b.classList.add('missed');
        } else if (mastered) {
          b.classList.add('done');
        }
        const label = ctx.examMode ? `${idx + 1}` : `Ex ${idx + 1}`;
        b.innerHTML = mastered ? `${iconHtml('check')}${label}` : label;
        b.addEventListener('click', () => loadIndex(idx));
        dotsEl.appendChild(b);
      });
    }

    function renderGate() {
      const gateBox = el('gate-box');
      const actionBox = el('action-box');
      const actionLabel = el('action-label');
      const actionText = el('action-text');
      const qEl = el('gate-q');
      const optsEl = el('gate-opts');

      if (!ctx.drill) return;

      if (ctx.drill.kind === 'scanner') {
        if (gateBox) gateBox.classList.add('hidden');
        if (actionBox) actionBox.classList.remove('hidden');
        if (actionLabel) actionLabel.textContent = 'Board Scan Task';
        if (actionText) {
          const ruleText =
            ctx.drill.targetRule === 'undefended_major_minor'
              ? `Click all ${ctx.scannerTargets.length} undefended non-pawn piece(s) on the board (${ctx.scannerFound.size}/${ctx.scannerTargets.length} found).`
              : `Click all ${ctx.scannerTargets.length} attacked piece(s) on the board (${ctx.scannerFound.size}/${ctx.scannerTargets.length} found).`;
          actionText.textContent = ruleText;
        }
        return;
      }

      if (ctx.drill.kind === 'choice_then_move') {
        if (gateBox) gateBox.classList.remove('hidden');
        if (qEl) qEl.innerHTML = formatInlineText(ctx.drill.scanQuestion || '', { noSpoiler: true });
        if (optsEl) {
          optsEl.innerHTML = '';
          (ctx.drill.scanOptions || []).forEach((optText, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-btn';
            btn.innerHTML = formatInlineText(optText, { noSpoiler: true });
            if (ctx.scanSolved && i === ctx.drill.correctScanIndex) {
              btn.classList.add('correct');
              btn.disabled = true;
            } else if (ctx.scanSolved) {
              btn.disabled = true;
            }
            btn.addEventListener('click', () => {
              if (ctx.scanSolved) return;
              if (i === ctx.drill.correctScanIndex) {
                ctx.scanSolved = true;
                clearTimer();
                const pw = el('pause-wrap');
                if (pw) pw.classList.add('hidden');
                btn.classList.add('correct');
                optsEl.querySelectorAll('.option-btn').forEach((ob) => {
                  ob.disabled = true;
                });
                playTone('good');
                if (ctx.drill.scanExplain) setFeedback(ctx.drill.scanExplain, 'success');
                if (actionBox) actionBox.classList.remove('hidden');
                if (actionLabel) actionLabel.textContent = 'Step 2 — Make the Habit Move on the Board';
                if (actionText) actionText.textContent = 'Click your piece, then click its destination square.';
              } else {
                recordAttemptMiss();
                playTone('bad');
                btn.classList.add('wrong');
                btn.disabled = true;
                setFeedback('Not quite — scan the board carefully and pick the accurate answer above!', 'error');
              }
            });
            optsEl.appendChild(btn);
          });
        }
        if (actionBox) actionBox.classList.toggle('hidden', !ctx.scanSolved);
        if (actionLabel) actionLabel.textContent = 'Step 2 — Make the Habit Move on the Board';
        if (actionText) actionText.textContent = 'Click your piece, then click its destination square.';
        updateGateLockState();
        return;
      }

      // 'move' or 'multi_move'
      if (gateBox) gateBox.classList.add('hidden');
      if (actionBox) actionBox.classList.remove('hidden');
      if (ctx.drill.kind === 'multi_move') {
        if (actionLabel) actionLabel.textContent = 'Interactive Endgame Practice (Live Bot)';
        if (actionText) actionText.textContent = ctx.drill.goalText || 'Finish cleanly without blunder or stalemate.';
      } else {
        if (actionLabel) actionLabel.textContent = 'Find the Best Move on the Board';
        if (actionText) actionText.textContent = 'Click your piece and then click its destination square.';
      }
    }

    function loadIndex(idx) {
      clearTimer();
      closePromo();
      if (!ctx.drills.length) {
        ctx.drill = null;
        ctx.state = null;
        ctx.initialState = null;
        ctx.history = [];
        ctx.lastMove = null;
        ctx.selectedSq = null;
        ctx.arrows = [];
        ctx.squareMarks = {};
        const dotsEl = el('ex-dots');
        if (dotsEl) dotsEl.innerHTML = '';
        el('pause-wrap')?.classList.add('hidden');
        el('reveal-btn')?.classList.add('hidden');
        el('gate-box')?.classList.add('hidden');
        el('action-box')?.classList.add('hidden');
        el('hint-box')?.classList.add('hidden');
        el('helper-note')?.classList.add('hidden');
        el('feedback')?.classList.add('hidden');
        if (el('ex-prev')) el('ex-prev').disabled = true;
        if (el('ex-next')) el('ex-next').disabled = true;
        return;
      }
      ctx.index = Math.max(0, Math.min(idx, ctx.drills.length - 1));
      ctx.drill = ctx.drills[ctx.index];
      ctx.initialState = Chess.parseFEN(ctx.drill.fen);
      ctx.state = Chess.cloneState(ctx.initialState);
      ctx.history = [];
      ctx.lastMove = ctx.drill.lastMove || null;
      ctx.selectedSq = null;
      ctx.flipped = ctx.drill.playerColor === 'b';
      ctx.arrows = [];
      ctx.squareMarks = {};
      ctx.scanSolved = ctx.drill.kind !== 'choice_then_move';
      ctx.stepDone = false;
      ctx.hintLevel = 0;
      ctx.multiBotBusy = false;
      ctx.multiFailed = false;
      ctx.scannerFound = new Set();
      ctx.scannerTargets =
        ctx.drill.kind === 'scanner'
          ? Chess.computeScannerTargets(ctx.state, ctx.drill.targetColor, ctx.drill.targetRule)
          : [];

      const titleEl = el('ex-title');
      const storyEl = el('ex-story');
      const hintBox = el('hint-box');
      const revealBtn = el('reveal-btn');

      if (titleEl) titleEl.textContent = ctx.drill.title || 'Exercise';
      if (storyEl) storyEl.innerHTML = formatInlineText(ctx.drill.story || '', { noSpoiler: true });
      const scopeKey = cfg.prefix === 'lib' ? 'drills' : cfg.prefix;
      if (pinnedRefState[scopeKey]) pinnedRefState[scopeKey] = null;
      if (hintBox) {
        hintBox.classList.add('hidden');
        hintBox.textContent = '';
      }
      if (revealBtn) revealBtn.classList.toggle('hidden', ctx.drill.kind !== 'scanner');

      setFeedback('', '');
      updateHelperNote();
      renderDots();
      renderGate();
      renderBoardUI();

      if (ctx.drill.kind === 'choice_then_move') {
        startPauseGate();
      } else {
        const pw = el('pause-wrap');
        if (pw) pw.classList.add('hidden');
      }

      const prevBtn = el('ex-prev');
      const nextBtn = el('ex-next');
      if (prevBtn) prevBtn.disabled = ctx.index === 0;
      if (nextBtn) {
        nextBtn.disabled = false;
        if (ctx.index === ctx.drills.length - 1 && cfg.finishNextLabel) {
          nextBtn.innerHTML = cfg.finishNextLabel;
        } else {
          nextBtn.innerHTML = `Next ${iconHtml('chevronRight')}`;
        }
      }

      if (cfg.onDrillLoaded) cfg.onDrillLoaded(ctx.drill);
    }

    // Bind control buttons once
    function bindControls() {
      const undoBtn = el('undo-btn');
      if (undoBtn) {
        undoBtn.addEventListener('click', () => {
          if (cfg.isActive && !cfg.isActive()) return;
          if (!ctx.drill) return;
          closePromo();
          if (ctx.drill.kind === 'scanner') {
            ctx.scannerFound.clear();
            ctx.squareMarks = {};
            ctx.arrows = [];
            ctx.stepDone = false;
            setFeedback('Scan cleared — click each matching piece cleanly.', 'warn');
            renderGate();
            renderBoardUI();
            return;
          }
          if (ctx.history.length > 0) {
            const snap = ctx.history.pop();
            ctx.state = Chess.cloneState(snap.state);
            ctx.lastMove = snap.lastMove;
            ctx.arrows = snap.arrows || [];
            ctx.selectedSq = null;
            ctx.stepDone = false;
            ctx.multiFailed = false;
            setFeedback('', '');
            renderBoardUI();
          } else {
            ctx.state = Chess.cloneState(ctx.initialState);
            ctx.selectedSq = null;
            ctx.stepDone = false;
            setFeedback('', '');
            renderBoardUI();
          }
        });
      }

      const resetBtn = el('reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (cfg.isActive && !cfg.isActive()) return;
          loadIndex(ctx.index);
        });
      }

      const flipBtn = el('flip-btn');
      if (flipBtn) {
        flipBtn.addEventListener('click', () => {
          if (cfg.isActive && !cfg.isActive()) return;
          ctx.flipped = !ctx.flipped;
          renderBoardUI();
        });
      }

      const hintBtn = el('hint-btn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          if (cfg.isActive && !cfg.isActive()) return;
          if (!ctx.drill) return;
          const hintBox = el('hint-box');
          if (!hintBox) return;
          ctx.hintLevel = ctx.hintLevel < 2 ? ctx.hintLevel + 1 : 2;
          const txt = ctx.hintLevel === 1 ? ctx.drill.hint1 : ctx.drill.hint2 || ctx.drill.hint1;
          if (txt) {
            hintBox.innerHTML = formatInlineText(`Hint ${ctx.hintLevel}: ${txt}`);
            hintBox.classList.remove('hidden');
          }
        });
      }

      const revealBtn = el('reveal-btn');
      if (revealBtn) {
        revealBtn.addEventListener('click', () => {
          if (cfg.isActive && !cfg.isActive()) return;
          if (!ctx.drill || ctx.drill.kind !== 'scanner') return;
          ctx.scannerTargets.forEach((sq) => {
            ctx.scannerFound.add(sq);
            ctx.squareMarks[sq] = 'mark-good';
          });
          ctx.stepDone = true;
          ctx.arrows = [];
          setFeedback(`Targets revealed: ${ctx.scannerTargets.join(', ')}.`, 'warn');
          renderGate();
          renderBoardUI();
        });
      }

      const skipBtn = el('pause-skip');
      if (skipBtn) {
        skipBtn.addEventListener('click', () => {
          clearTimer();
          ctx.pauseRemaining = 0;
          const wrap = el('pause-wrap');
          if (wrap) wrap.classList.add('hidden');
          updateGateLockState();
        });
      }

      const prevBtn = el('ex-prev');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (ctx.index > 0) loadIndex(ctx.index - 1);
        });
      }

      const nextBtn = el('ex-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (ctx.index < ctx.drills.length - 1) {
            loadIndex(ctx.index + 1);
          } else if (cfg.onReachEnd) {
            cfg.onReachEnd();
          }
        });
      }
    }

    if (typeof document !== 'undefined') {
      bindControls();
    }

    return {
      setDrills(drills, opts = {}) {
        ctx.drills = drills || [];
        ctx.examMode = !!opts.examMode;
        ctx.examDay = opts.examDay || null;
        ctx.examFirstTry = {};
        loadIndex(opts.startIndex || 0);
      },
      render() {
        renderBoardUI();
        renderDots();
      },
      refreshSettings() {
        updateHelperNote();
        if (ctx.pauseRemaining > 0 && !appState.settings.pauseEnabled) {
          clearTimer();
          ctx.pauseRemaining = 0;
          const pw = el('pause-wrap');
          if (pw) pw.classList.add('hidden');
        }
        updateGateLockState();
        renderBoardUI();
      },
      getContext() {
        return ctx;
      }
    };
  }

  // -------------------- 30-Day Course Controller --------------------
  const dailyRunner = createDrillContext({
    prefix: 'daily',
    finishNextLabel: `To Mission ${iconHtml('chevronRight')}`,
    isActive() {
      return dailyTab === 'exercises';
    },
    onMasteryChange() {
      updateDailyHeaderAndTabs();
    },
    onReachEnd() {
      setDailyTab('mission');
    }
  });

  function getDayObj(dayNum) {
    return Curriculum.DAYS.find((d) => d.day === dayNum) || Curriculum.DAYS[0];
  }

  function updateDailyHeaderAndTabs() {
    const dayObj = getDayObj(appState.currentDay);
    const doneCount = dayObj.drillIds.filter((id) => appState.masteredDrills[id]).length;
    const total = dayObj.drillIds.length;
    const segEx = $('seg-exercises');
    if (segEx) {
      segEx.textContent = `2. Exercises (${doneCount}/${total})`;
    }

    const examBanner = $('daily-exam-banner');
    if (examBanner) {
      if (dayObj.practiceType === 'exam') {
        const st = appState.examStats[dayObj.day] || { score: 0, total, passed: false };
        const attempted = Object.keys(dailyRunner.getContext().examFirstTry).length;
        examBanner.classList.remove('hidden');
        examBanner.innerHTML = `<strong>${dayObj.phase === 1 ? 'Phase 1 Graduation Exam' : 'Day 30 Final 1000-Elo Exam'}:</strong> First-Try Score <strong>${st.score} / ${total}</strong> (${attempted}/${total} attempted · Need ${dayObj.examPassScore || 7}/${total} to pass)`;
      } else {
        examBanner.classList.add('hidden');
      }
    }

    const compBtn = $('daily-complete-btn');
    if (compBtn) {
      const isDone = !!appState.completedDays[dayObj.day];
      compBtn.innerHTML = isDone
        ? `${iconHtml('check')} Day ${dayObj.day} Completed`
        : `${iconHtml('check')} Mark Day ${dayObj.day} Complete`;
      compBtn.className = isDone ? 'btn btn-success' : 'btn btn-primary';
    }
  }

  function isDayUnlocked(dayNum) {
    if (appState.settings.unlockAllDays !== false) return true;
    const d = Number(dayNum) || 1;
    const placedMax = Number(appState.placementLevel) || 1;
    if (d <= 1 || d <= placedMax || d <= appState.currentDay) return true;
    return !!appState.completedDays[d - 1] || !!appState.completedDays[d];
  }

  function renderDayDrawer() {
    const drawer = $('day-drawer');
    if (!drawer) return;
    drawer.innerHTML = '';

    for (const ph of Curriculum.PHASES) {
      const group = document.createElement('div');
      group.className = 'drawer-phase-group';

      const heading = document.createElement('div');
      heading.className = 'drawer-phase-title';
      heading.textContent = `${ph.title} (${ph.rating} Elo · Days ${ph.days[0]}–${ph.days[1]})`;
      group.appendChild(heading);

      const grid = document.createElement('div');
      grid.className = 'day-grid';

      const phaseDays = Curriculum.DAYS.filter((d) => d.phase === ph.id);
      for (const d of phaseDays) {
        const unlocked = isDayUnlocked(d.day);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'day-cell';
        if (d.day === appState.currentDay) cell.classList.add('active');
        if (appState.completedDays[d.day]) cell.classList.add('done');
        cell.disabled = !unlocked;

        const doneEx = d.drillIds.filter((id) => appState.masteredDrills[id]).length;
        const badge = !unlocked
          ? iconHtml('lock')
          : appState.completedDays[d.day]
            ? iconHtml('check')
            : `${doneEx}/${d.drillIds.length}`;
        cell.innerHTML = `
          <div class="day-cell-top"><span>Day ${d.day}</span><span>${badge}</span></div>
          <div class="day-cell-sub">${escapeHtml(d.title)}</div>
        `;
        cell.addEventListener('click', () => {
          if (!isDayUnlocked(d.day)) return;
          selectDay(d.day);
          drawer.classList.add('hidden');
        });
        grid.appendChild(cell);
      }

      group.appendChild(grid);
      drawer.appendChild(group);
    }
  }

  function setDailyTab(tab) {
    if (tab !== 'lesson') stopLessonMedia();
    clearRefPreviewForScope('daily');
    dailyTab = tab;
    $('seg-lesson')?.classList.toggle('active', tab === 'lesson');
    $('seg-exercises')?.classList.toggle('active', tab === 'exercises');
    $('seg-mission')?.classList.toggle('active', tab === 'mission');
    $('panel-lesson')?.classList.toggle('hidden', tab !== 'lesson');
    $('panel-exercises')?.classList.toggle('hidden', tab !== 'exercises');
    $('panel-mission')?.classList.toggle('hidden', tab !== 'mission');

    const inExercises = tab === 'exercises';
    $('daily-undo-btn')?.classList.toggle('hidden', !inExercises);
    $('daily-reset-btn')?.classList.toggle('hidden', !inExercises);
    $('daily-hint-btn')?.classList.toggle('hidden', !inExercises);
    if (!inExercises) {
      $('daily-reveal-btn')?.classList.add('hidden');
      $('daily-promo-overlay')?.classList.add('hidden');
    } else {
      const activeDrill = dailyRunner.getContext().drill;
      $('daily-reveal-btn')?.classList.toggle('hidden', !activeDrill || activeDrill.kind !== 'scanner');
    }

    if (tab === 'lesson') {
      renderLessonPlayer();
    } else if (tab === 'exercises') {
      dailyRunner.render();
    } else {
      renderDailyLessonBoard();
    }
  }

  function getActiveLessonSteps() {
    const dayObj = getDayObj(appState.currentDay);
    const l = dayObj.lesson || {};
    if (Array.isArray(l.steps) && l.steps.length > 0) return l.steps;
    return [
      {
        title: l.headline || 'Lesson Overview',
        caption: (l.points && l.points[0]) || '',
        fen: l.demoFen || Chess.INITIAL_FEN,
        color: l.demoColor || 'w',
        lastMove: l.demoLastMove || null,
        arrows: l.demoArrows || [],
        highlight: []
      }
    ];
  }

  function getActiveLessonStep() {
    const steps = getActiveLessonSteps();
    const idx = Math.max(0, Math.min(lessonStepIdx, steps.length - 1));
    return steps[idx];
  }

  function humanizeChessSpeech(tok) {
    let s = String(tok || '').trim();
    s = s.replace(/^(?:\d+\.{1,3}\s*|\.{3}\s*)/, '');
    if (/^([a-h])-files?$/i.test(s)) return s.replace(/-/g, ' ');
    if (/^rank\s+([1-8])$/i.test(s)) return s;
    if (/^([1-8])(?:st|nd|rd|th)[- ]ranks?$/i.test(s)) return s.replace(/-/g, ' ');
    if (/^[a-h][1-8](?:\s*(?:→|->|–|-)\s*[a-h][1-8])+$/i.test(s)) {
      return s.replace(/\s*(?:→|->|–|-)\s*/g, ' to ');
    }
    const clean = s.replace(/[?!]+$/g, '');
    const isCheckmate = /#$/.test(clean);
    const isCheck = !isCheckmate && /\+/.test(clean);
    let body = clean.replace(/[+#]+$/g, '');
    body = body.replace(/=Q/i, ' promotes to Queen').replace(/=R/i, ' promotes to Rook').replace(/=B/i, ' promotes to Bishop').replace(/=N/i, ' promotes to Knight');
    if (body === 'O-O-O') body = 'castle queenside';
    else if (body === 'O-O') body = 'castle kingside';
    else {
      body = body
        .replace(/^K/, 'King ')
        .replace(/^Q/, 'Queen ')
        .replace(/^R/, 'Rook ')
        .replace(/^B/, 'Bishop ')
        .replace(/^N/, 'Knight ')
        .replace(/x/g, ' takes ');
    }
    if (isCheckmate) body += ', checkmate';
    else if (isCheck) body += ', check';
    return body.replace(/\s+/g, ' ').trim();
  }

  function pickNaturalVoice() {
    if (!root.speechSynthesis) return null;
    const voices = root.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const enVoices = voices.filter((v) => /^en[-_]?/i.test(v.lang));
    const pool = enVoices.length ? enVoices : voices;
    const preferred = ['natural', 'neural', 'google us english', 'google uk english', 'aria', 'jenny', 'samantha', 'daniel'];
    for (const kw of preferred) {
      const hit = pool.find((v) => v.name.toLowerCase().includes(kw));
      if (hit) return hit;
    }
    return pool[0];
  }

  function buildLessonSpeechPlan() {
    const titleEl = $('lesson-step-title');
    const capEl = $('lesson-step-caption');
    let fullText = '';
    const ranges = [];

    const appendText = (txt) => {
      const norm = String(txt || '')
        .replace(/→/g, ' to ')
        .replace(/–/g, ', ')
        .replace(/\.{3}/g, '')
        .replace(/\(\s*/g, ', ')
        .replace(/\s*\)/g, ', ');
      fullText += norm;
    };

    if (titleEl && titleEl.textContent) {
      appendText(titleEl.textContent + '. ');
    }
    if (capEl) {
      capEl.childNodes.forEach((node) => {
        if (node.nodeType === 3) {
          appendText(node.nodeValue);
        } else if (node.nodeType === 1) {
          if (node.classList.contains('sq-ref')) {
            const start = fullText.length;
            const spoken = humanizeChessSpeech(node.textContent);
            fullText += spoken;
            ranges.push({ start, end: fullText.length, el: node });
          } else {
            const innerRefs = node.querySelectorAll('.sq-ref');
            if (innerRefs.length > 0) {
              node.childNodes.forEach((sub) => {
                if (sub.nodeType === 1 && sub.classList.contains('sq-ref')) {
                  const start = fullText.length;
                  fullText += humanizeChessSpeech(sub.textContent);
                  ranges.push({ start, end: fullText.length, el: sub });
                } else {
                  appendText(sub.textContent);
                }
              });
            } else {
              appendText(node.textContent);
            }
          }
        }
      });
    }
    return { fullText: fullText.trim(), ranges };
  }

  function lessonStepKey(dayNum, stepIdx) {
    return `d${String(dayNum).padStart(2, '0')}-s${stepIdx + 1}`;
  }

  function isLocalAuthoringHost() {
    try {
      const proto = (root.location && root.location.protocol) || '';
      const host = (root.location && root.location.hostname) || '';
      return proto === 'file:' || host === '127.0.0.1' || host === 'localhost';
    } catch (_) {
      return false;
    }
  }

  function getAllLessonStepsMeta() {
    const out = [];
    for (const d of Curriculum.DAYS) {
      const steps = Array.isArray(d.lesson?.steps) ? d.lesson.steps : [];
      steps.forEach((st, idx) => {
        out.push({
          key: lessonStepKey(d.day, idx),
          day: d.day,
          stepIdx: idx,
          stepCount: steps.length,
          dayTitle: d.title,
          step: st
        });
      });
    }
    return out;
  }

  function getClipSourceForStep(dayNum, stepIdx) {
    const key = lessonStepKey(dayNum, stepIdx);
    const local = voiceClipMap.get(key);
    if (local && local.blob) {
      if (!local.url) local.url = URL.createObjectURL(local.blob);
      return {
        kind: 'local',
        key,
        url: local.url,
        blob: local.blob,
        mime: local.mime,
        filename: local.filename
      };
    }
    const entry = AudioManifest && AudioManifest[key];
    if (entry) {
      const urlStr = typeof entry === 'string' ? entry : entry.url;
      const cues = typeof entry === 'object' && Array.isArray(entry.cues) ? entry.cues : null;
      if (urlStr) {
        return {
          kind: 'static',
          key,
          url: urlStr,
          cues,
          filename: urlStr.split('/').pop()
        };
      }
    }
    return null;
  }

  function countRecordedVoiceSteps() {
    const meta = getAllLessonStepsMeta();
    let count = 0;
    for (const item of meta) {
      if (voiceClipMap.has(item.key) || (AudioManifest && AudioManifest[item.key])) count++;
    }
    return { count, total: meta.length };
  }

  function updateVoiceCountUI() {
    const { count, total } = countRecordedVoiceSteps();
    const stateEl = $('state-voice-count');
    if (stateEl) {
      stateEl.textContent = `${count}/${total}`;
      stateEl.classList.toggle('on', count > 0);
    }
    const badgeEl = $('vs-progress');
    if (badgeEl) {
      badgeEl.textContent = `${count} / ${total} Recorded`;
    }
  }

  function openVoiceDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        resolve(null);
        return;
      }
      const req = indexedDB.open(VOICE_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(VOICE_STORE_NAME)) {
          db.createObjectStore(VOICE_STORE_NAME, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadSavedVoiceClips() {
    try {
      const db = await openVoiceDB();
      if (!db) return;
      const rows = await new Promise((resolve, reject) => {
        const tx = db.transaction(VOICE_STORE_NAME, 'readonly');
        const store = tx.objectStore(VOICE_STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      for (const r of rows) {
        if (r && r.key && r.blob) {
          voiceClipMap.set(r.key, r);
        }
      }
      updateVoiceCountUI();
      syncLessonMediaButtons();
    } catch (_) {
      // Ignore IndexedDB unavailability in restricted modes
    }
  }

  async function saveVoiceClipToDB(record) {
    const existing = voiceClipMap.get(record.key);
    if (existing && existing.url) {
      try { URL.revokeObjectURL(existing.url); } catch (_) {}
    }
    const entry = {
      ...record,
      url: typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(record.blob) : ''
    };
    voiceClipMap.set(record.key, entry);
    try {
      const db = await openVoiceDB();
      if (db) {
        await new Promise((resolve, reject) => {
          const tx = db.transaction(VOICE_STORE_NAME, 'readwrite');
          const store = tx.objectStore(VOICE_STORE_NAME);
          const toStore = {
            key: entry.key,
            blob: entry.blob,
            mime: entry.mime,
            filename: entry.filename,
            updatedAt: entry.updatedAt
          };
          const req = store.put(toStore);
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        });
      }
    } catch (_) {}
    updateVoiceCountUI();
    syncLessonMediaButtons();
  }

  async function deleteVoiceClipFromDB(key) {
    const existing = voiceClipMap.get(key);
    if (existing && existing.url) {
      try { URL.revokeObjectURL(existing.url); } catch (_) {}
    }
    voiceClipMap.delete(key);
    try {
      const db = await openVoiceDB();
      if (db) {
        await new Promise((resolve, reject) => {
          const tx = db.transaction(VOICE_STORE_NAME, 'readwrite');
          const store = tx.objectStore(VOICE_STORE_NAME);
          const req = store.delete(key);
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        });
      }
    } catch (_) {}
    updateVoiceCountUI();
    syncLessonMediaButtons();
  }

  // Zero-dependency pure-JS ZIP (STORE method) for exporting Vercel audio/ pack
  let crcTableCache = null;
  function getCrc32Table() {
    if (crcTableCache) return crcTableCache;
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      t[n] = c >>> 0;
    }
    crcTableCache = t;
    return t;
  }

  function computeCrc32(bytes) {
    const table = getCrc32Table();
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = table[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function encodeUtf8(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str);
    return new Uint8Array(Buffer.from(str, 'utf8'));
  }

  function buildZipArchive(files) {
    // files: [{ name: string, data: Uint8Array }]
    const localParts = [];
    const cdParts = [];
    let offset = 0;

    for (const f of files) {
      const nameBytes = encodeUtf8(f.name);
      const data = f.data instanceof Uint8Array ? f.data : new Uint8Array(f.data);
      const crc = computeCrc32(data);

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 filename
      lv.setUint16(8, 0, true); // STORE (no compression needed for compressed audio)
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, data);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);

      cdParts.push(ch);
      offset += lh.length + data.length;
    }

    const cdSize = cdParts.reduce((a, b) => a + b.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalSize = offset + cdSize + eocd.length;
    const out = new Uint8Array(totalSize);
    let pos = 0;
    for (const part of localParts) {
      out.set(part, pos);
      pos += part.length;
    }
    for (const part of cdParts) {
      out.set(part, pos);
      pos += part.length;
    }
    out.set(eocd, pos);
    return out;
  }

  function generateManifestJs(manifestMap) {
    const sortedKeys = Object.keys(manifestMap).sort();
    const cleanObj = {};
    for (const k of sortedKeys) cleanObj[k] = manifestMap[k];
    return `/* Anti-Blunder Chess - Static Human Voice Audio Manifest */\n(function (root) {\n  'use strict';\n  const AUDIO_MANIFEST = ${JSON.stringify(cleanObj, null, 2)};\n\n  if (typeof module !== 'undefined' && module.exports) {\n    module.exports = AUDIO_MANIFEST;\n  } else {\n    root.AUDIO_MANIFEST = AUDIO_MANIFEST;\n  }\n})(typeof window !== 'undefined' ? window : globalThis);\n`;
  }

  function syncLessonMediaButtons() {
    const playBtn = $('lesson-play-btn');
    const voiceBtn = $('lesson-voice-btn');
    if (playBtn) {
      const active = !!lessonAutoTimer;
      playBtn.innerHTML = `${iconHtml(active ? 'pause' : 'play')} <span id="lesson-play-label">${active ? 'Pause' : 'Auto-Play'}</span>`;
    }
    if (voiceBtn) {
      const clip = getClipSourceForStep(appState.currentDay, lessonStepIdx);
      const aiEnabled = !!(appState.settings.aiVoiceFallback && root.speechSynthesis);
      const canRecordHere = isLocalAuthoringHost() || voiceClipMap.size > 0;

      if (clip) {
        voiceBtn.classList.remove('hidden');
        voiceBtn.classList.toggle('speaking', lessonVoiceActive);
        voiceBtn.title = 'Play recorded human coach voice with synced board highlights';
        voiceBtn.innerHTML = `${iconHtml(lessonVoiceActive ? 'volumeOff' : 'volume')} <span id="lesson-voice-label">${lessonVoiceActive ? 'Stop Voice' : 'Listen'}</span>`;
      } else if (aiEnabled) {
        voiceBtn.classList.remove('hidden');
        voiceBtn.classList.toggle('speaking', lessonVoiceActive);
        voiceBtn.title = 'No human recording yet — using Browser Voice Fallback';
        voiceBtn.innerHTML = `${iconHtml(lessonVoiceActive ? 'volumeOff' : 'volume')} <span id="lesson-voice-label">${lessonVoiceActive ? 'Stop Voice' : 'Listen (Browser)'}</span>`;
      } else if (canRecordHere) {
        voiceBtn.classList.remove('hidden');
        voiceBtn.classList.remove('speaking');
        voiceBtn.title = 'Record or upload your own human voice for this step';
        voiceBtn.innerHTML = `${iconHtml('mic')} <span id="lesson-voice-label">Add Voice</span>`;
      } else {
        voiceBtn.classList.add('hidden');
      }
    }
  }

  function stopLessonMedia(opts) {
    const keepAuto = !!(opts && opts.keepAuto);
    if (!keepAuto && lessonAutoTimer) {
      clearInterval(lessonAutoTimer);
      lessonAutoTimer = null;
    }
    if (lessonChainTimer) {
      clearTimeout(lessonChainTimer);
      lessonChainTimer = null;
    }
    if (!(opts && opts.keepVoiceFlag)) {
      lessonVoiceActive = false;
    }
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
        activeAudioEl.ontimeupdate = null;
        activeAudioEl.onended = null;
        activeAudioEl.onerror = null;
      } catch (_) {}
      activeAudioEl = null;
      activeAudioRanges = [];
    }
    if (root.speechSynthesis) {
      try {
        root.speechSynthesis.cancel();
      } catch (_) {
        // Ignore platform speech cancel errors
      }
    }
    document.querySelectorAll('#panel-lesson .sq-ref.speaking').forEach((el) => el.classList.remove('speaking'));
    syncLessonMediaButtons();
  }

  function speakActiveLessonStep() {
    if (!lessonVoiceActive || dailyTab !== 'lesson') return;
    stopLessonMedia({ keepVoiceFlag: true });
    document.querySelectorAll('#panel-lesson .sq-ref.speaking').forEach((el) => el.classList.remove('speaking'));

    const clip = getClipSourceForStep(appState.currentDay, lessonStepIdx);
    const { fullText, ranges } = buildLessonSpeechPlan();

    const finishOrChainNext = () => {
      document.querySelectorAll('#panel-lesson .sq-ref.speaking').forEach((el) => el.classList.remove('speaking'));
      if (!lessonVoiceActive || dailyTab !== 'lesson') return;
      const steps = getActiveLessonSteps();
      const hasNextVoice =
        lessonStepIdx + 1 < steps.length &&
        (!!getClipSourceForStep(appState.currentDay, lessonStepIdx + 1) ||
          (appState.settings.aiVoiceFallback && !!root.speechSynthesis));
      if (hasNextVoice) {
        lessonChainTimer = setTimeout(() => {
          if (!lessonVoiceActive || dailyTab !== 'lesson') return;
          lessonStepIdx++;
          renderLessonPlayer();
          speakActiveLessonStep();
        }, 700);
      } else {
        lessonVoiceActive = false;
        syncLessonMediaButtons();
        renderDailyLessonBoard();
      }
    };

    if (clip && typeof Audio !== 'undefined') {
      const audio = new Audio(clip.url);
      activeAudioEl = audio;
      const hasExactCues = Array.isArray(clip.cues) && clip.cues.length > 0;
      const capRefs = Array.from(document.querySelectorAll('#lesson-step-caption .sq-ref'));

      if (hasExactCues && capRefs.length) {
        let refCursor = 0;
        activeAudioRanges = [];
        for (const c of clip.cues) {
          let foundEl = null;
          for (let j = refCursor; j < capRefs.length; j++) {
            if ((capRefs[j].dataset.ref || '').toLowerCase() === String(c.ref || '').toLowerCase()) {
              foundEl = capRefs[j];
              refCursor = j + 1;
              break;
            }
          }
          if (foundEl) {
            activeAudioRanges.push({ t: c.t, e: c.e, el: foundEl });
          }
        }
      } else {
        const totalChars = Math.max(1, fullText.length);
        activeAudioRanges = ranges.map((r) => ({
          startFrac: r.start / totalChars,
          endFrac: Math.min(1, (r.end + 4) / totalChars),
          el: r.el
        }));
      }

      audio.ontimeupdate = () => {
        if (!lessonVoiceActive) return;
        let match = null;
        if (hasExactCues) {
          const cur = audio.currentTime;
          match = activeAudioRanges.find((r) => cur >= r.t && cur <= r.e);
        } else if (audio.duration && !isNaN(audio.duration)) {
          const frac = audio.currentTime / audio.duration;
          match = activeAudioRanges.find((r) => frac >= r.startFrac && frac <= r.endFrac);
        }
        if (match) {
          document.querySelectorAll('#panel-lesson .sq-ref.speaking').forEach((el) => el.classList.remove('speaking'));
          match.el.classList.add('speaking');
          applyRefPreview('daily', match.el);
        }
      };

      audio.onended = finishOrChainNext;
      audio.onerror = () => {
        lessonVoiceActive = false;
        syncLessonMediaButtons();
      };
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          lessonVoiceActive = false;
          syncLessonMediaButtons();
        });
      }
      return;
    }

    if (!appState.settings.aiVoiceFallback || !root.speechSynthesis || !fullText) {
      lessonVoiceActive = false;
      syncLessonMediaButtons();
      return;
    }

    const utter = new SpeechSynthesisUtterance(fullText);
    const v = pickNaturalVoice();
    if (v) utter.voice = v;
    utter.rate = 0.96;
    utter.pitch = 1.0;

    utter.onboundary = (ev) => {
      if (!lessonVoiceActive) return;
      const idx = typeof ev.charIndex === 'number' ? ev.charIndex : -1;
      const match = ranges.find((r) => idx >= r.start && idx <= r.end);
      if (match) {
        document.querySelectorAll('#panel-lesson .sq-ref.speaking').forEach((el) => el.classList.remove('speaking'));
        match.el.classList.add('speaking');
        applyRefPreview('daily', match.el);
      }
    };

    utter.onend = finishOrChainNext;
    utter.onerror = () => {
      lessonVoiceActive = false;
      syncLessonMediaButtons();
    };

    root.speechSynthesis.speak(utter);
  }

  function renderLessonPlayer() {
    const steps = getActiveLessonSteps();
    if (lessonStepIdx >= steps.length) lessonStepIdx = steps.length - 1;
    if (lessonStepIdx < 0) lessonStepIdx = 0;
    const step = steps[lessonStepIdx];

    const dotsEl = $('lesson-step-dots');
    if (dotsEl) {
      dotsEl.innerHTML = '';
      steps.forEach((st, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lesson-step-dot';
        if (idx === lessonStepIdx) btn.classList.add('active');
        else if (idx < lessonStepIdx) btn.classList.add('done');
        btn.textContent = `Step ${idx + 1}`;
        btn.addEventListener('click', () => {
          const wasVoice = lessonVoiceActive;
          stopLessonMedia({ keepVoiceFlag: wasVoice });
          lessonStepIdx = idx;
          renderLessonPlayer();
          if (wasVoice) speakActiveLessonStep();
        });
        dotsEl.appendChild(btn);
      });
    }

    const titleEl = $('lesson-step-title');
    const capEl = $('lesson-step-caption');
    if (titleEl) titleEl.innerHTML = formatInlineText(step.title || '');
    if (capEl) capEl.innerHTML = formatInlineText(step.caption || '');

    const prevBtn = $('lesson-prev-step');
    const nextBtn = $('lesson-next-step');
    if (prevBtn) prevBtn.disabled = lessonStepIdx <= 0;
    if (nextBtn) {
      const atEnd = lessonStepIdx >= steps.length - 1;
      nextBtn.innerHTML = atEnd
        ? `To Exercises ${iconHtml('chevronRight')}`
        : `Next Step ${iconHtml('chevronRight')}`;
    }

    syncLessonMediaButtons();
    renderDailyLessonBoard();
    if (lessonRuleMode === 'sync') {
      const pts = getDayObj(appState.currentDay)?.lesson?.points || [];
      if (pts.length) lessonRuleIdx = Math.min(lessonStepIdx, pts.length - 1);
      renderLessonRules();
    }
  }

  function renderLessonRules() {
    const dayObj = getDayObj(appState.currentDay);
    const pts = (dayObj.lesson && dayObj.lesson.points) || [];
    const pillsEl = $('lesson-rule-pills');
    const bodyEl = $('daily-lesson-points');
    if (!bodyEl) return;

    if (pillsEl) {
      pillsEl.innerHTML = '';
      pts.forEach((_, idx) => {
        const p = document.createElement('button');
        p.type = 'button';
        p.className = `lesson-rule-pill${lessonRuleMode !== 'all' && lessonRuleIdx === idx ? ' active' : ''}`;
        p.textContent = `0${idx + 1}`;
        p.title = `Show Key Rule ${idx + 1}`;
        p.addEventListener('click', () => {
          lessonRuleMode = 'manual';
          lessonRuleIdx = idx;
          renderLessonRules();
        });
        pillsEl.appendChild(p);
      });
      if (pts.length > 1) {
        const allBtn = document.createElement('button');
        allBtn.type = 'button';
        allBtn.className = `lesson-rule-pill${lessonRuleMode === 'all' ? ' active' : ''}`;
        allBtn.textContent = 'All';
        allBtn.title = 'Expand all 3 key takeaways';
        allBtn.addEventListener('click', () => {
          lessonRuleMode = lessonRuleMode === 'all' ? 'sync' : 'all';
          if (lessonRuleMode === 'sync') lessonRuleIdx = Math.min(lessonStepIdx, pts.length - 1);
          renderLessonRules();
        });
        pillsEl.appendChild(allBtn);
      }
    }

    bodyEl.innerHTML = '';
    if (!pts.length) return;
    const indices = lessonRuleMode === 'all' ? pts.map((_, i) => i) : [Math.max(0, Math.min(lessonRuleIdx, pts.length - 1))];
    for (const i of indices) {
      const card = document.createElement('div');
      card.className = 'lesson-rule-item';
      card.innerHTML = `<span class="lesson-rule-num">0${i + 1}</span><span>${formatInlineText(pts[i])}</span>`;
      bodyEl.appendChild(card);
    }
  }

  function renderDailyLessonBoard() {
    const dayObj = getDayObj(appState.currentDay);
    const l = dayObj.lesson;
    const step = dailyTab === 'lesson' ? getActiveLessonStep() : null;
    const fen = step ? step.fen : l.demoFen;
    const color = (step && step.color) || l.demoColor || 'w';
    const lastMove = step ? step.lastMove || null : l.demoLastMove || null;
    const arrows = step ? step.arrows || [] : l.demoArrows || [];
    const squareMarks = {};
    if (step && Array.isArray(step.highlight)) {
      for (const sq of step.highlight) squareMarks[sq] = 'mark-ref';
    }
    const state = Chess.parseFEN(fen);
    const flipped = dailyLessonBoard.flipped || color === 'b';
    const boardEl = $('daily-board');
    renderBoard(boardEl, {
      state,
      flipped,
      lastMove,
      squareMarks
    });
    if (boardEl && step && Array.isArray(step.highlight)) {
      for (const sq of step.highlight) {
        const sqEl = boardEl.querySelector(`.square[data-sq="${sq}"]`);
        if (sqEl) sqEl.dataset.lessonRef = '1';
      }
    }
    drawArrows($('daily-arrows'), arrows, flipped);
    updateTurnAndMaterialBadges($('daily-turn-badge'), $('daily-material-badge'), state, color);
  }

  function selectDay(dayNum) {
    stopLessonMedia();
    const clamped = Math.max(1, Math.min(30, dayNum));
    if (!isDayUnlocked(clamped)) return;
    appState.currentDay = clamped;
    lessonStepIdx = 0;
    const dayObj = getDayObj(clamped);
    appState.activePhaseFilter = dayObj.phase;
    dailyLessonBoard.flipped = false;
    saveState();
    updateTopStats();
    renderDayView();
  }

  function renderDayView() {
    stopLessonMedia();
    lessonStepIdx = 0;
    lessonRuleMode = 'sync';
    lessonRuleIdx = 0;
    const dayObj = getDayObj(appState.currentDay);

    // Phase tabs active highlight
    document.querySelectorAll('#phase-tabs .phase-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.phase) === dayObj.phase);
    });

    const lbl = $('drawer-btn-label');
    if (lbl) lbl.textContent = `Day ${dayObj.day} of 30`;
    const crumb = $('focus-crumb');
    if (crumb) crumb.textContent = `Day ${dayObj.day} of 30 · ${dayObj.title}`;

    const prevDayBtn = $('prev-day-btn');
    const nextDayBtn = $('next-day-btn');
    if (prevDayBtn) prevDayBtn.disabled = dayObj.day <= 1;
    if (nextDayBtn) nextDayBtn.disabled = dayObj.day >= 30;

    $('daily-eyebrow').textContent = `Phase ${dayObj.phase} · Week ${dayObj.week} · ${dayObj.ratingRange} Elo`;
    $('daily-est-time').textContent = `~${dayObj.estMinutes} min`;
    $('daily-title').textContent = `Day ${dayObj.day}: ${dayObj.title}`;

    // Lesson tab
    $('daily-greeting').innerHTML = formatInlineText(dayObj.greeting);
    $('daily-lesson-headline').innerHTML = formatInlineText(dayObj.lesson.headline);
    renderLessonRules();
    const startBtn = $('daily-start-btn');
    if (startBtn) {
      startBtn.innerHTML = `Start Today’s Exercises (${dayObj.drillIds.length}) ${iconHtml('chevronRight')}`;
    }

    // Review Day callout inside Exercises
    const revDayBox = $('daily-review-day-box');
    if (revDayBox) {
      revDayBox.classList.toggle('hidden', dayObj.practiceType !== 'review_day');
    }

    // Mission tab
    $('daily-mission-text').innerHTML = formatInlineText(dayObj.mission);
    renderDayPostGameCheck(false);

    // Load drills for today
    const allMap = getAllDrillsMap();
    const drills = dayObj.drillIds.map((id) => allMap.get(id)).filter(Boolean);
    dailyRunner.setDrills(drills, {
      examMode: dayObj.practiceType === 'exam',
      examDay: dayObj.practiceType === 'exam' ? dayObj.day : null
    });

    updateDailyHeaderAndTabs();
    renderDayDrawer();
    setDailyTab('lesson');
  }

  function renderDayPostGameCheck(justCompleted) {
    const siteEl = $('mission-api-site');
    const userEl = $('mission-api-username');
    if (siteEl && appState.reviewSite) siteEl.value = appState.reviewSite;
    if (userEl && appState.reviewUsername && !userEl.value) userEl.value = appState.reviewUsername;

    const sparBtn = $('mission-review-spar-btn');
    if (sparBtn) {
      const hasSpar = sparState && sparState.frames && sparState.frames.length >= 4;
      sparBtn.disabled = false;
      sparBtn.title = hasSpar ? 'Review your current Coach Spar session against today’s habit goal' : 'Play at least 2 moves in Coach Spar first';
    }

    const resBox = $('day-postgame-result');
    if (!resBox) return;
    const saved = appState.dayGameChecks && appState.dayGameChecks[appState.currentDay];
    if (saved) {
      resBox.className = `feedback-box ${saved.clean ? 'success' : 'warn'}`;
      resBox.classList.remove('hidden');
      resBox.innerHTML = `
        <div><strong>${escapeHtml(saved.label || 'Game Checked')}:</strong> ${escapeHtml(saved.summary)}</div>
        <div class="row-inline" style="margin-top:7px;">
          <button type="button" class="btn btn-compact btn-primary js-day-open-review">${iconHtml('sparkles')} Open in Game Review</button>
          ${saved.added > 0 ? '<button type="button" class="btn btn-compact js-day-open-due">Practice Saved Mistakes</button>' : ''}
        </div>
      `;
      resBox.querySelector('.js-day-open-review')?.addEventListener('click', () => {
        if (saved.pgn) {
          if ($('pgn-input')) $('pgn-input').value = saved.pgn;
          switchMainTab('review');
          loadPgnIntoReview(saved.pgn, saved.perspective, { userAction: true });
        }
      });
      resBox.querySelector('.js-day-open-due')?.addEventListener('click', () => {
        activeLibStage = 'due';
        renderLibraryCategories();
        loadActiveLibraryStage();
        switchMainTab('drills');
      });
    } else if (justCompleted) {
      resBox.className = 'feedback-box success';
      resBox.classList.remove('hidden');
      resBox.innerHTML = `Day ${appState.currentDay} Complete! Check one real game (Chess.com/Lichess) or Coach Spar game above — any mistakes are saved into <strong>Due Today</strong>.`;
    } else {
      resBox.classList.add('hidden');
      resBox.innerHTML = '';
    }
  }

  function applyDayPostGameCheck(gameObj) {
    if (!gameObj || !gameObj.pgn) return;
    let parsed = null;
    try {
      parsed = Chess.parsePGN(gameObj.pgn);
    } catch (_) {
      return;
    }
    if (!parsed || !parsed.frames || parsed.frames.length < 4) return;
    const callouts = detectGameCallouts(parsed, gameObj.perspective, { skipTimeline: true });
    const serious = callouts.filter((c) => c.severity === 'danger' || c.severity === 'warn');

    const existingFens = new Set((appState.customDrills || []).map((cd) => cd.fen));
    let added = 0;
    for (const c of serious) {
      if (added >= 3 || !c.blunderMove || c.ply < 1) continue;
      const beforeFen = parsed.frames[c.ply - 1]?.fen;
      if (!beforeFen || existingFens.has(beforeFen)) continue;
      const drill = buildBlunderDrillFromFrame(parsed.frames, c.ply, c, `Day ${appState.currentDay} · ${gameObj.label || 'Game'}`);
      if (drill) {
        existingFens.add(drill.fen);
        appState.customDrills.unshift(drill);
        updateSrsProgress(drill.id, false);
        added++;
      }
    }

    const dayObj = getDayObj(appState.currentDay);
    const hungCount = serious.filter((c) => /Hung|Left .* Hanging|Material/.test(c.title)).length;
    const summary =
      serious.length === 0
        ? `Clean habit game for Day ${dayObj.day}! 0 blunders detected.`
        : `${serious.length} habit issue${serious.length > 1 ? 's' : ''} (${hungCount} material/hanging) — saved ${added} new puzzle${added === 1 ? '' : 's'} to Due Today.`;

    if (!appState.dayGameChecks) appState.dayGameChecks = {};
    appState.dayGameChecks[appState.currentDay] = {
      label: gameObj.label || `Day ${dayObj.day} Game`,
      clean: serious.length === 0,
      issues: serious.length,
      added,
      summary,
      pgn: gameObj.pgn,
      perspective: gameObj.perspective,
      ts: Date.now()
    };
    if (serious.length === 0) bumpStreakActivity(true);
    saveState();
    updateTopStats();
    renderLibraryCategories();
    loadActiveLibraryStage();
    renderDayPostGameCheck(false);
  }

  async function scanLatestGameForDayCheck() {
    const site = $('mission-api-site')?.value || 'chesscom';
    const username = ($('mission-api-username')?.value || '').trim();
    const resBox = $('day-postgame-result');
    if (!username) {
      if (resBox) {
        resBox.className = 'feedback-box error';
        resBox.classList.remove('hidden');
        resBox.textContent = 'Enter your Chess.com or Lichess username first (or click Check Last Coach Spar).';
      }
      return;
    }
    appState.reviewSite = site;
    appState.reviewUsername = username;
    if ($('api-site')) $('api-site').value = site;
    if ($('api-username')) $('api-username').value = username;
    saveState();

    if (resBox) {
      resBox.className = 'feedback-box';
      resBox.classList.remove('hidden');
      resBox.textContent = `Checking latest ${site === 'chesscom' ? 'Chess.com' : 'Lichess'} game for ${username}…`;
    }
    try {
      const games = await fetchGamesFromSite(site, username, 4);
      if (!games.length) throw new Error('No recent standard public games found.');
      const todayIso = new Date().toISOString().slice(0, 10).replace(/-/g, '.');
      const todaysGame = games.find((g) => (g.pgn || '').includes(todayIso)) || games[0];
      applyDayPostGameCheck(todaysGame);
    } catch (err) {
      if (resBox) {
        resBox.className = 'feedback-box error';
        resBox.classList.remove('hidden');
        resBox.textContent = `Could not fetch game: ${err.message || 'Check username & try again.'}`;
      }
    }
  }

  function bindDailyControls() {
    document.querySelectorAll('#phase-tabs .phase-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const phaseId = Number(btn.dataset.phase);
        const phaseMeta = Curriculum.PHASES.find((p) => p.id === phaseId);
        if (!phaseMeta) return;
        const cur = getDayObj(appState.currentDay);
        if (cur.phase !== phaseId) {
          selectDay(phaseMeta.days[0]);
        }
      });
    });

    $('prev-day-btn')?.addEventListener('click', () => selectDay(appState.currentDay - 1));
    $('next-day-btn')?.addEventListener('click', () => selectDay(appState.currentDay + 1));

    const drawerBtn = $('drawer-toggle-btn');
    const drawer = $('day-drawer');
    if (drawerBtn && drawer) {
      drawerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        renderDayDrawer();
        drawer.classList.toggle('hidden');
      });
      document.addEventListener('click', (e) => {
        if (!drawer.classList.contains('hidden') && !drawer.contains(e.target) && !drawerBtn.contains(e.target)) {
          drawer.classList.add('hidden');
        }
      });
    }

    $('seg-lesson')?.addEventListener('click', () => setDailyTab('lesson'));
    $('seg-exercises')?.addEventListener('click', () => setDailyTab('exercises'));
    $('seg-mission')?.addEventListener('click', () => setDailyTab('mission'));
    $('daily-start-btn')?.addEventListener('click', () => setDailyTab('exercises'));
    $('daily-open-review-btn')?.addEventListener('click', () => switchMainTab('review'));

    $('lesson-prev-step')?.addEventListener('click', () => {
      if (lessonStepIdx > 0) {
        const wasVoice = lessonVoiceActive;
        stopLessonMedia({ keepVoiceFlag: wasVoice });
        lessonStepIdx--;
        renderLessonPlayer();
        if (wasVoice) speakActiveLessonStep();
      }
    });

    $('lesson-next-step')?.addEventListener('click', () => {
      const steps = getActiveLessonSteps();
      if (lessonStepIdx < steps.length - 1) {
        const wasVoice = lessonVoiceActive;
        stopLessonMedia({ keepVoiceFlag: wasVoice });
        lessonStepIdx++;
        renderLessonPlayer();
        if (wasVoice) speakActiveLessonStep();
      } else {
        setDailyTab('exercises');
      }
    });

    $('lesson-play-btn')?.addEventListener('click', () => {
      if (lessonAutoTimer) {
        stopLessonMedia();
        return;
      }
      stopLessonMedia();
      const steps = getActiveLessonSteps();
      if (lessonStepIdx >= steps.length - 1) {
        lessonStepIdx = 0;
        renderLessonPlayer();
      }
      lessonAutoTimer = setInterval(() => {
        if (dailyTab !== 'lesson') {
          stopLessonMedia();
          return;
        }
        const curSteps = getActiveLessonSteps();
        if (lessonStepIdx + 1 < curSteps.length) {
          lessonStepIdx++;
          renderLessonPlayer();
        } else {
          stopLessonMedia();
        }
      }, 3600);
      syncLessonMediaButtons();
    });

    $('lesson-voice-btn')?.addEventListener('click', () => {
      const clip = getClipSourceForStep(appState.currentDay, lessonStepIdx);
      const aiEnabled = !!(appState.settings.aiVoiceFallback && root.speechSynthesis);
      if (!clip && !aiEnabled) {
        openVoiceStudio(appState.currentDay, lessonStepIdx);
        return;
      }
      if (lessonVoiceActive) {
        stopLessonMedia();
      } else {
        stopLessonMedia();
        lessonVoiceActive = true;
        syncLessonMediaButtons();
        speakActiveLessonStep();
      }
    });

    $('daily-flip-btn')?.addEventListener('click', () => {
      if (dailyTab === 'lesson' || dailyTab === 'mission') {
        dailyLessonBoard.flipped = !dailyLessonBoard.flipped;
        renderDailyLessonBoard();
      }
    });

    $('daily-complete-btn')?.addEventListener('click', () => {
      const d = appState.currentDay;
      appState.completedDays[d] = !appState.completedDays[d];
      if (appState.completedDays[d]) {
        playTone('good');
        bumpStreakActivity(false);
      }
      saveState();
      updateTopStats();
      updateDailyHeaderAndTabs();
      renderDayDrawer();
      renderDayPostGameCheck(!!appState.completedDays[d]);
    });

    $('mission-scan-game-btn')?.addEventListener('click', scanLatestGameForDayCheck);
    $('mission-api-username')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        scanLatestGameForDayCheck();
      }
    });
    $('mission-review-spar-btn')?.addEventListener('click', () => {
      if (!sparState || !sparState.frames || sparState.frames.length < 4) {
        const resBox = $('day-postgame-result');
        if (resBox) {
          resBox.className = 'feedback-box warn';
          resBox.classList.remove('hidden');
          resBox.textContent = 'Play at least 2 full turns in Coach Spar first, or click "Play 1 Spar Game".';
        }
        return;
      }
      const pgn = Chess.framesToPGN(sparState.frames, {
        White: sparState.playerColor === 'w' ? 'You' : `Coach Bot (${sparState.elo})`,
        Black: sparState.playerColor === 'b' ? 'You' : `Coach Bot (${sparState.elo})`
      });
      applyDayPostGameCheck({
        label: `Coach Spar (${SPAR_PRESETS[sparState.preset]?.label || 'Game'})`,
        pgn,
        perspective: sparState.playerColor
      });
    });
    $('mission-play-spar-btn')?.addEventListener('click', () => {
      switchMainTab('spar');
    });
  }

  // -------------------- Course Home (30-Day Map) --------------------
  let homeContinueDay = 1;

  function renderHomeCourse() {
    const phaseList = $('home-phase-list');
    const days = Curriculum.DAYS || [];
    const phases = Curriculum.PHASES || [];
    const completedCount = days.filter((d) => appState.completedDays && appState.completedDays[d.day]).length;
    const totalDays = days.length || 30;
    const nextUnfinished = days.find((d) => !(appState.completedDays && appState.completedDays[d.day]));
    const continueDayObj = nextUnfinished || getDayObj(appState.currentDay);
    homeContinueDay = continueDayObj.day;

    const drillsDone = (Curriculum.DRILLS || []).filter((d) => appState.masteredDrills && appState.masteredDrills[d.id]).length;
    const totalDrills = (Curriculum.DRILLS || []).length;
    const dueCount = getDueReviewDrills().length;
    const activeStreak = getActiveStreakDays();
    const estElo = estimateHabitRating();

    const setText = (id, text) => {
      const node = $(id);
      if (node) node.textContent = text;
    };
    setText('home-continue-label', nextUnfinished ? `Continue Day ${continueDayObj.day}` : `Review Day ${continueDayObj.day}`);
    setText(
      'home-upnext',
      nextUnfinished ? `Up next · Day ${continueDayObj.day}: ${continueDayObj.title}` : 'Course complete — revisit any day from the map'
    );
    setText('home-streak', `${activeStreak}d`);
    setText('home-elo', `~${estElo}`);
    setText('home-due', String(dueCount));
    setText('home-drills', `${drillsDone}/${totalDrills}`);
    setText('home-progress-label', `${completedCount} of ${totalDays} days complete`);
    const fill = $('home-progress-fill');
    if (fill) fill.style.width = `${totalDays ? Math.round((completedCount / totalDays) * 100) : 0}%`;

    if (!phaseList) return;
    phaseList.innerHTML = '';
    for (const ph of phases) {
      const phaseDays = days.filter((d) => d.phase === ph.id);
      const phaseDone = phaseDays.filter((d) => appState.completedDays && appState.completedDays[d.day]).length;
      const pct = phaseDays.length ? Math.round((phaseDone / phaseDays.length) * 100) : 0;
      const shortTitle = String(ph.title || '').includes('·')
        ? ph.title.split('·').slice(1).join('·').trim()
        : ph.title;

      const card = document.createElement('section');
      card.className = 'home-phase';
      card.innerHTML = `
        <div class="home-phase-head">
          <div class="home-phase-title-row">
            <span class="home-phase-badge">Phase ${ph.id}</span>
            <h3 class="home-phase-title">${escapeHtml(shortTitle)}</h3>
          </div>
          <div class="home-phase-meta">${escapeHtml(ph.rating)} Elo · Days ${ph.days[0]}–${ph.days[1]} · ${phaseDone}/${phaseDays.length} done</div>
        </div>
        <p class="home-phase-summary">${escapeHtml(ph.summary)}</p>
        <div class="home-phase-progress"><div class="home-phase-fill" style="width:${pct}%"></div></div>
        <div class="home-day-grid"></div>
      `;
      const grid = card.querySelector('.home-day-grid');
      for (const d of phaseDays) {
        const unlocked = isDayUnlocked(d.day);
        const isDone = !!(appState.completedDays && appState.completedDays[d.day]);
        const isCurrent = d.day === homeContinueDay;
        const doneEx = d.drillIds.filter((id) => appState.masteredDrills && appState.masteredDrills[id]).length;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className =
          'home-day' + (isDone ? ' is-done' : '') + (isCurrent ? ' is-current' : '') + (!unlocked ? ' is-locked' : '');
        btn.disabled = !unlocked;
        const statusHtml = !unlocked
          ? `${iconHtml('lock')} Locked`
          : isDone
            ? `${iconHtml('check')} Done`
            : `${doneEx}/${d.drillIds.length} drills`;
        const metaHtml =
          d.practiceType === 'review_day'
            ? `Game Review day · ~${d.estMinutes} min`
            : d.practiceType === 'exam'
              ? `Phase exam · ~${d.estMinutes} min`
              : `~${d.estMinutes} min · ${d.drillIds.length} drills`;
        btn.innerHTML = `
          <span class="home-day-top">
            <span class="home-day-num">Day ${d.day}</span>
            <span class="home-day-status">${statusHtml}</span>
          </span>
          <span class="home-day-title">${escapeHtml(d.title)}</span>
          <span class="home-day-meta">${escapeHtml(metaHtml)}</span>
        `;
        btn.addEventListener('click', () => openDayInFocus(d.day));
        grid.appendChild(btn);
      }
      phaseList.appendChild(card);
    }
  }

  function openDayInFocus(dayNum) {
    const day = Math.max(1, Math.min(30, Number(dayNum) || 1));
    if (!isDayUnlocked(day)) return;
    const dayObj = getDayObj(day);
    appState.currentDay = day;
    appState.activePhaseFilter = dayObj.phase;
    lessonStepIdx = 0;
    dailyLessonBoard.flipped = false;
    saveState();
    switchMainTab('daily');
    updateTopStats();
  }

  function bindHomeControls() {
    $('home-continue-btn')?.addEventListener('click', () => openDayInFocus(homeContinueDay));
    $('home-due-tile')?.addEventListener('click', () => {
      activeLibStage = 'due';
      renderLibraryCategories();
      loadActiveLibraryStage();
      switchMainTab('drills');
    });
    $('rail-home-link')?.addEventListener('click', () => switchMainTab('home'));
    $('back-to-course-btn')?.addEventListener('click', () => switchMainTab('home'));
    $('settings-open-dna-btn')?.addEventListener('click', () => {
      switchMainTab('review');
      setReviewSubTab('import');
    });
    document.querySelectorAll('[data-goto-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchMainTab(btn.dataset.gotoTab));
    });
  }

  // -------------------- Practice Library, Spaced Repetition & Blunder Deck --------------------
  let activeLibStage = 'vision';
  let libIncludeCourse = false;

  function getStageLibraryDrills(stageId) {
    const bonus = (Curriculum.LIBRARY_DRILLS || []).filter((d) => d.stage === stageId);
    if (!libIncludeCourse && bonus.length > 0) return bonus;
    const course = (Curriculum.DRILLS || []).filter((d) => d.stage === stageId);
    return [...bonus, ...course];
  }

  const libRunner = createDrillContext({
    prefix: 'lib',
    onMasteryChange() {
      renderLibraryCategories();
    },
    onDrillLoaded(drill) {
      const delBtn = $('lib-delete-custom-btn');
      if (delBtn) {
        delBtn.classList.toggle('hidden', activeLibStage !== 'custom' || !drill);
      }
    }
  });

  function renderLibraryCategories() {
    const bar = $('library-bar');
    if (!bar) return;
    bar.innerHTML = '';

    const dueDrills = getDueReviewDrills();
    const SHORT_STAGE_LABELS = {
      vision: '1. Vision',
      defense: '2. Defense',
      opening: '3. Openings',
      tactics: '4. Tactics',
      midgame: '5. Planning',
      endgame: '6. Endgames'
    };
    const categories = [
      {
        id: 'due',
        label: 'Due Today',
        drills: dueDrills
      },
      ...Curriculum.STAGES.map((st) => ({
        id: st.id,
        label: SHORT_STAGE_LABELS[st.id] || st.label,
        drills: getStageLibraryDrills(st.id)
      })),
      {
        id: 'custom',
        label: 'Blunder Deck',
        drills: appState.customDrills
      }
    ];

    if (!categories.some((c) => c.id === activeLibStage)) {
      activeLibStage = 'vision';
    }

    for (const cat of categories) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lib-cat-btn';
      if (cat.id === activeLibStage) btn.classList.add('active');
      const countText =
        cat.id === 'due'
          ? `(${cat.drills.length})`
          : `(${cat.drills.filter((d) => appState.masteredDrills[d.id]).length}/${cat.drills.length})`;
      const ico = cat.id === 'custom' ? iconHtml('bookmark') : cat.id === 'due' ? iconHtml('sparkles') : '';
      btn.innerHTML = `${ico}<span>${escapeHtml(cat.label)}</span><span class="badge-count">${countText}</span>`;
      btn.addEventListener('click', () => {
        activeLibStage = cat.id;
        renderLibraryCategories();
        loadActiveLibraryStage();
      });
      bar.appendChild(btn);
    }

    const toggleCourseBtn = document.createElement('button');
    toggleCourseBtn.type = 'button';
    toggleCourseBtn.className = `lib-filter-pill${libIncludeCourse ? ' on' : ''}`;
    toggleCourseBtn.title = 'Toggle between Fresh Bonus Library drills (default) or including Days 1–30 Course drills';
    toggleCourseBtn.textContent = libIncludeCourse ? 'Showing: Bonus + Course' : '+ Course Drills (241)';
    toggleCourseBtn.addEventListener('click', () => {
      libIncludeCourse = !libIncludeCourse;
      renderLibraryCategories();
      if (activeLibStage !== 'due' && activeLibStage !== 'custom') {
        loadActiveLibraryStage();
      }
    });
    bar.appendChild(toggleCourseBtn);

    if (!libRunner.getContext().drills.length && activeLibStage !== 'custom' && activeLibStage !== 'due') {
      loadActiveLibraryStage();
    }
  }

  function loadActiveLibraryStage() {
    const delBtn = $('lib-delete-custom-btn');
    if (activeLibStage === 'due') {
      const dueList = getDueReviewDrills();
      if (dueList.length === 0) {
        libRunner.setDrills([]);
        $('lib-ex-title').textContent = 'Due Today (0 pending reviews!)';
        $('lib-ex-story').textContent =
          'Your Spaced Repetition queue is clear! Missed drills and saved blunders from your games automatically appear here on a +1, +3, and +7 day schedule until you lock them in.';
        if ($('lib-turn-badge')) $('lib-turn-badge').innerHTML = '<span class="turn-dot white"></span><span>Review Queue Clear</span>';
        if ($('lib-material-badge')) $('lib-material-badge').textContent = '0 due today';
        if (delBtn) delBtn.classList.add('hidden');
        renderBoard($('lib-board'), { state: Chess.parseFEN(Chess.INITIAL_FEN), flipped: false });
        drawArrows($('lib-arrows'), [], false);
      } else {
        libRunner.setDrills(dueList);
      }
      return;
    }

    if (activeLibStage === 'custom') {
      if (appState.customDrills.length === 0) {
        libRunner.setDrills([]);
        $('lib-ex-title').textContent = 'My Blunder Deck (0 saved drills yet)';
        $('lib-ex-story').textContent =
          'Open Game Review, run a 15-Game Blunder Scan or load any Chess.com/Lichess game, and save your mistakes straight here to turn them into daily habit drills!';
        if ($('lib-turn-badge')) $('lib-turn-badge').innerHTML = '<span class="turn-dot white"></span><span>My Blunder Deck (Empty)</span>';
        if ($('lib-material-badge')) $('lib-material-badge').textContent = '0 saved drills';
        if (delBtn) delBtn.classList.add('hidden');
        renderBoard($('lib-board'), { state: Chess.parseFEN(Chess.INITIAL_FEN), flipped: false });
        drawArrows($('lib-arrows'), [], false);
      } else {
        libRunner.setDrills(appState.customDrills);
      }
      return;
    }

    const list = getStageLibraryDrills(activeLibStage);
    libRunner.setDrills(list);
  }

  function bindLibraryControls() {
    $('lib-delete-custom-btn')?.addEventListener('click', () => {
      const ctx = libRunner.getContext();
      if (activeLibStage !== 'custom' || !ctx.drill) return;
      appState.customDrills = appState.customDrills.filter((d) => d.id !== ctx.drill.id);
      delete appState.masteredDrills[ctx.drill.id];
      saveState();
      updateTopStats();
      renderLibraryCategories();
      loadActiveLibraryStage();
    });
  }

  // -------------------- Game Review & Blunder-to-Drill Generator --------------------
  const reviewState = {
    parsed: null,
    ply: 0,
    flipped: false,
    callouts: [], // { ply, severity, title, message, arrows, blunderMove, betterMove, tag }
    timeline: null,
    previewBestForPly: null,
    headers: {}
  };
  let reviewSubTab = 'report'; // 'report' | 'import' | 'log'

  function setReviewSubTab(subTab) {
    reviewSubTab = subTab || 'report';
    $('rev-seg-report')?.classList.toggle('active', reviewSubTab === 'report');
    $('rev-seg-import')?.classList.toggle('active', reviewSubTab === 'import');
    $('rev-seg-log')?.classList.toggle('active', reviewSubTab === 'log');
    $('review-panel-report')?.classList.toggle('hidden', reviewSubTab !== 'report');
    $('review-panel-import')?.classList.toggle('hidden', reviewSubTab !== 'import');
    $('review-panel-log')?.classList.toggle('hidden', reviewSubTab !== 'log');
  }

  function renderReviewSummary() {
    const bar = $('review-summary-bar');
    if (!bar) return;
    if (!reviewState.parsed || !reviewState.parsed.frames || reviewState.parsed.frames.length < 2) {
      bar.innerHTML = '<span class="rev-pill">Load a game to view your Anti-Blunder breakdown</span>';
      return;
    }
    const callouts = reviewState.callouts || [];
    const totalMoves = Math.ceil((reviewState.parsed.frames.length - 1) / 2);
    const dangers = callouts.filter((c) => c.severity === 'danger').length;
    const warns = callouts.filter((c) => c.severity === 'warn').length;
    const side = reviewState.perspective === 'b' ? 'Black' : 'White';

    const playerTags = (reviewState.timeline && reviewState.timeline.moveTags ? reviewState.timeline.moveTags : [])
      .filter((t) => t && t.mover === reviewState.perspective);
    const avgCpLoss = playerTags.length
      ? playerTags.reduce((acc, t) => acc + Math.min(400, t.cpLoss || 0), 0) / playerTags.length
      : 0;
    const estAcc = Math.max(12, Math.min(99, Math.round(100 - avgCpLoss * 0.16)));

    if (dangers === 0 && warns === 0) {
      bar.innerHTML =
        `<span class="rev-pill good">100% Habit Clean · ${estAcc}% Acc</span>` +
        `<span class="rev-pill">0 Hung Pieces</span>` +
        `<span class="rev-pill">${totalMoves} Moves · ${side}</span>`;
    } else {
      const parts = [];
      if (dangers > 0) parts.push(`<span class="rev-pill danger">${dangers} Blunder${dangers > 1 ? 's' : ''}</span>`);
      if (warns > 0) parts.push(`<span class="rev-pill warn">${warns} Mistake${warns > 1 ? 's' : ''}</span>`);
      parts.push(`<span class="rev-pill">~${estAcc}% Acc</span>`);
      parts.push(`<span class="rev-pill">${totalMoves} Moves · ${side}</span>`);
      bar.innerHTML = parts.join('');
    }
  }

  function getOpponentOf(c) {
    return c === 'w' ? 'b' : 'w';
  }

  function joinSquaresVoice(sqs) {
    const uniq = [...new Set((sqs || []).filter(Boolean))];
    const keys = [];
    uniq.forEach((sq, idx) => {
      if (idx > 0 && idx === uniq.length - 1) keys.push('ph_and');
      keys.push('sq_' + sq);
    });
    return keys;
  }

  function moveToVoiceKeys(san, moveObj) {
    if (!moveObj) return [];
    const keys = [];
    if (moveObj.isCastle === 'K') {
      keys.push('act_oo');
    } else if (moveObj.isCastle === 'Q') {
      keys.push('act_ooo');
    } else {
      const p = moveObj.piece || 'p';
      if (p === 'p') {
        if (moveObj.captured || (san && san.includes('x'))) {
          keys.push('file_' + moveObj.from[0], 'act_takes');
        }
        keys.push('sq_' + moveObj.to);
      } else {
        keys.push('pc_' + p);
        const stripped = String(san || '').replace(/[+#!?]+$/g, '').replace(/=[NBRQ]/i, '');
        const dis = stripped.match(/^[NBRQK]([a-h])?[1-8]?x?[a-h][1-8]$/);
        if (dis && dis[1]) keys.push('file_' + dis[1]);
        if (moveObj.captured || stripped.includes('x')) keys.push('act_takes');
        keys.push('sq_' + moveObj.to);
      }
      if (moveObj.promotion) {
        keys.push('act_promo_' + moveObj.promotion.toLowerCase());
      }
    }
    if (/#/.test(san || '')) keys.push('act_mate');
    else if (/\+/.test(san || '')) keys.push('act_check');
    return keys;
  }

  function resolveBetterMoveForCallout(beforeState, playedMove, tagInfo) {
    if (!beforeState) return null;
    const playedUci = playedMove ? playedMove.from + playedMove.to + (playedMove.promotion || '') : '';
    const tryCandidate = (m) => {
      if (!m || !m.from || !m.to) return null;
      const u = m.from + m.to + (m.promotion || '');
      if (u === playedUci) return null;
      if (Chess.checkPlayerMoveForBlunder(beforeState, m)) return null;
      const san = Chess.moveToSAN(beforeState, m);
      return san ? { from: m.from, to: m.to, promotion: m.promotion || '', san, uci: u } : null;
    };

    if (tagInfo && tagInfo.bestMoveBefore) {
      const first = tryCandidate(tagInfo.bestMoveBefore);
      if (first) return first;
    }
    const coachRec = Chess.chooseCoachBotMove(beforeState, 800, { deterministic: true });
    const sec = tryCandidate(coachRec);
    if (sec) return sec;
    const legal = Chess.getLegalMoves(beforeState);
    for (const lm of legal) {
      const alt = tryCandidate(lm);
      if (alt) return alt;
    }
    return null;
  }

  function detectGameCallouts(parsed, perspective, opts) {
    const out = [];
    const frames = parsed.frames || [];
    if (frames.length < 2) return out;

    let timeline = parsed._timeline || null;
    if (!timeline && !(opts && opts.skipTimeline)) {
      timeline = Chess.evaluateGameTimeline(frames);
      parsed._timeline = timeline;
    }

    let firstBlunderSeen = false;
    let castledPly = null;

    for (let i = 1; i < frames.length; i++) {
      const prev = frames[i - 1];
      const cur = frames[i];
      const mover = cur.turnColor;
      if (mover !== perspective) continue;

      if (cur.move && (cur.move.isCastle === 'K' || cur.move.isCastle === 'Q')) {
        castledPly = i;
      }

      const tagInfo = timeline && timeline.moveTags ? timeline.moveTags[i] : null;
      const findBetter = () => resolveBetterMoveForCallout(prev.state, cur.move, tagInfo);

      const matBefore = Chess.analyzeMaterial(prev.state);
      const matNow = Chess.analyzeMaterial(cur.state);
      const oppMatBefore = perspective === 'w' ? matBefore.diff : -matBefore.diff;

      // Check time spent vs remaining clock
      let clockMsg = '';
      if (cur.clock) {
        const curSec = Chess.parseClockSeconds(cur.clock);
        let prevSelfClock = null;
        for (let k = i - 1; k >= 1; k--) {
          if (frames[k].turnColor === mover && frames[k].clock) {
            prevSelfClock = Chess.parseClockSeconds(frames[k].clock);
            break;
          }
        }
        if (curSec !== null && prevSelfClock !== null) {
          const spent = Math.round((prevSelfClock - curSec) * 10) / 10;
          if (spent >= 0 && spent <= 4 && curSec >= 240) {
            const dispSpent = Number.isInteger(spent) ? spent : spent.toFixed(1);
            clockMsg = ` (Moved in ${dispSpent}s with ${Math.floor(curSec / 60)}m+ left!)`;
          }
        }
      }

      // 1) Did mover allow mate on the next turn?
      const oppMoves = Chess.getLegalMoves(cur.state, getOpponentOf(mover));
      const mateMove = oppMoves.find((om) => {
        const nxt = Chess.makeMove(cur.state, om);
        return nxt && Chess.isCheckmate(nxt.state);
      });
      if (mateMove) {
        const mateSan = Chess.moveToSAN(cur.state, mateMove);
        const better = findBetter();
        out.push({
          ply: i,
          severity: 'danger',
          tag: 'blunder',
          betterMove: better,
          title: `Move ${cur.moveNumber}${mover === 'w' ? '.' : '...'} ${cur.san} — Allowed Checkmate!`,
          message: `After ${cur.san}, opponent has Checkmate on the very next move (${mateSan})!${clockMsg}${better ? ` Better move was ${better.san}.` : ''}`,
          arrows: [{ from: mateMove.from, to: mateMove.to, color: 'red' }],
          blunderMove: cur.move,
          voiceKeys: [
            'ph_after',
            ...moveToVoiceKeys(cur.san, cur.move),
            'ph_mate_next',
            ...moveToVoiceKeys(mateSan, mateMove),
            ...(clockMsg ? ['ph_clock_rush'] : [])
          ]
        });
        firstBlunderSeen = true;
        continue;
      }

      // 2) Did mover place a non-pawn piece onto an attacked square with 0 defenders?
      const destSq = cur.move.to;
      const oppAtt = Chess.getSquareAttackers(cur.state, destSq, getOpponentOf(mover));
      const oppSqs = oppAtt.map((a) => a.sq);
      const selfDef = Chess.getLegalDefendersOfSquare(cur.state, destSq);
      const movedVal = Chess.PIECE_VALUES[cur.move.piece] || 0;
      const capturedVal = cur.move.captured ? Chess.PIECE_VALUES[cur.move.captured] || 0 : 0;

      if (movedVal >= 3 && oppAtt.length > 0 && selfDef.length === 0 && capturedVal < movedVal) {
        const better = findBetter();
        out.push({
          ply: i,
          severity: 'danger',
          tag: 'blunder',
          betterMove: better,
          title: `Move ${cur.moveNumber}${mover === 'w' ? '.' : '...'} ${cur.san} — Hung ${Chess.PIECE_NAMES[cur.move.piece]}!`,
          message: `Placed ${Chess.PIECE_NAMES[cur.move.piece]} onto attacked ${destSq} with 0 defenders (attacked by ${oppSqs.join(', ')}).${clockMsg}${better ? ` Better move was ${better.san}.` : ''}`,
          arrows: oppSqs.map((sq) => ({ from: sq, to: destSq, color: 'red' })),
          blunderMove: cur.move,
          voiceKeys: [
            'ph_hung_intro',
            'pc_' + cur.move.piece,
            'ph_on',
            'sq_' + destSq,
            'ph_zero_def',
            ...joinSquaresVoice(oppSqs),
            ...(clockMsg ? ['ph_clock_rush'] : [])
          ]
        });
        firstBlunderSeen = true;
        continue;
      }

      // 3) Did another non-pawn piece stand completely undefended AND attacked by opponent?
      const threatened = Chess.findThreatenedPieces(cur.state, mover).filter(
        (t) => (t.value || 0) >= 3 && t.defenders.length === 0
      );
      if (threatened.length > 0 && !firstBlunderSeen) {
        const top = threatened.sort((a, b) => (b.value || 0) - (a.value || 0))[0];
        const attSqs = (top.attackers || []).map((a) => a.sq || a);
        const better = findBetter();
        out.push({
          ply: i,
          severity: 'warn',
          tag: 'mistake',
          betterMove: better,
          title: `Move ${cur.moveNumber}${mover === 'w' ? '.' : '...'} ${cur.san} — Left ${Chess.PIECE_NAMES[top.piece]} Hanging on ${top.sq}`,
          message: `Your ${Chess.PIECE_NAMES[top.piece]} on ${top.sq} stayed undefended and attacked by ${attSqs.join(', ')}.${clockMsg}${better ? ` Better move was ${better.san}.` : ''}`,
          arrows: attSqs.map((sq) => ({ from: sq, to: top.sq, color: 'amber' })),
          blunderMove: cur.move,
          voiceKeys: [
            'ph_left_intro',
            'pc_' + top.piece,
            'ph_on',
            'sq_' + top.sq,
            'ph_stayed_undef',
            ...joinSquaresVoice(attSqs),
            ...(clockMsg ? ['ph_clock_rush'] : [])
          ]
        });
        continue;
      }

      // 4) Immediate negative capture evaluation next turn
      let flaggedMaterial = false;
      if (i + 1 < frames.length) {
        const replyFrame = frames[i + 1];
        const afterReply = Chess.analyzeMaterial(replyFrame.state);
        let relAfter = perspective === 'w' ? afterReply.diff : -afterReply.diff;

        // If the opponent's reply captured and we recapture on that same square on
        // the very next ply, judge the material after the completed trade instead.
        // Equal trades (e.g. queen for queen) must never read as a material drop.
        let adjustedForRecapture = false;
        if (replyFrame.move && replyFrame.move.captured && i + 2 < frames.length) {
          const recapture = frames[i + 2];
          if (
            recapture.move &&
            recapture.move.captured &&
            recapture.turnColor === mover &&
            recapture.move.to === replyFrame.move.to
          ) {
            const afterRecapture = Chess.analyzeMaterial(recapture.state);
            const relAfterRecapture = perspective === 'w' ? afterRecapture.diff : -afterRecapture.diff;
            if (relAfterRecapture > relAfter) {
              relAfter = relAfterRecapture;
              adjustedForRecapture = true;
            }
          }
        }

        // A sacrifice that ends in our own checkmate on the next move is a win,
        // not a material drop.
        const playerMatedNext =
          i + 2 < frames.length &&
          frames[i + 2].turnColor === mover &&
          Chess.isCheckmate(frames[i + 2].state);

        if (relAfter - oppMatBefore <= -3 && !playerMatedNext && out[out.length - 1]?.ply !== i) {
          const lossPts = Math.abs(relAfter - oppMatBefore);
          const lossNumKey = 'num_' + Math.max(1, Math.min(15, lossPts));
          const better = findBetter();
          out.push({
            ply: i,
            severity: 'danger',
            tag: 'blunder',
            betterMove: better,
            title: `Move ${cur.moveNumber}${mover === 'w' ? '.' : '...'} ${cur.san} — Material Drop`,
            message: `This sequence lost ${lossPts} points of material ${adjustedForRecapture ? 'after the exchange' : 'on the reply'} (${replyFrame.san}).${clockMsg}${better ? ` Better move was ${better.san}.` : ''}`,
            arrows: frames[i + 1].move ? [{ from: frames[i + 1].move.from, to: frames[i + 1].move.to, color: 'red' }] : [],
            blunderMove: cur.move,
            voiceKeys: [
              'ph_drop_intro',
              lossNumKey,
              'ph_points_reply',
              ...moveToVoiceKeys(frames[i + 1].san, frames[i + 1].move),
              ...(clockMsg ? ['ph_clock_rush'] : [])
            ]
          });
          firstBlunderSeen = true;
          flaggedMaterial = true;
        }
      }

      // 5) Tactical mistake or missed capture spotted by tactical lookahead
      if (!flaggedMaterial && tagInfo && (tagInfo.tag === 'blunder' || tagInfo.tag === 'mistake')) {
        const better = findBetter();
        if (better) {
          const dropPawns = (Math.min(1500, tagInfo.cpLoss || 150) / 100).toFixed(1);
          const dropNumKey = 'num_' + Math.max(1, Math.min(15, Math.round((tagInfo.cpLoss || 150) / 100)));
          out.push({
            ply: i,
            severity: tagInfo.tag === 'blunder' ? 'danger' : 'warn',
            tag: tagInfo.tag,
            betterMove: better,
            title: `Move ${cur.moveNumber}${mover === 'w' ? '.' : '...'} ${cur.san} — ${tagInfo.tag === 'blunder' ? 'Tactical Blunder' : 'Missed Stronger Move'}`,
            message: `Lost ~${dropPawns} pawns of advantage compared to your strongest option.${clockMsg} Better move was ${better.san}.`,
            arrows: [{ from: cur.move.from, to: cur.move.to, color: 'amber' }],
            blunderMove: cur.move,
            voiceKeys: [
              'ph_drop_intro',
              dropNumKey,
              'ph_points_reply',
              ...moveToVoiceKeys(cur.san, cur.move),
              ...(clockMsg ? ['ph_clock_rush'] : [])
            ]
          });
          if (tagInfo.tag === 'blunder') firstBlunderSeen = true;
        }
      }
    }

    if (out.length === 0) {
      out.push({
        ply: Math.min(frames.length - 1, 10),
        severity: 'good',
        title: 'Clean Game — Zero 1-Move Hanging Pieces Detected!',
        message: 'Great anti-blunder discipline! Keep scanning 2 plies deep and saving tricky positions into My Blunder Deck.',
        arrows: [],
        voiceKeys: ['ph_clean_game']
      });
    } else if (!castledPly && frames.length > 20) {
      out.push({
        ply: Math.min(frames.length - 1, 18),
        severity: 'warn',
        title: 'Opening Check: Late or Missing Castling',
        message: 'Try to castle within your first 10 moves next game to keep your King off central files.',
        arrows: [],
        voiceKeys: ['ph_late_castle']
      });
    }
    return out;
  }

  function syncReviewVoiceButton() {
    const btn = $('review-voice-btn');
    if (!btn) return;
    const hasClips = Object.keys(ReviewAudioManifest || {}).length > 0;
    btn.classList.toggle('hidden', !hasClips || !reviewState.callouts.length);
    btn.classList.toggle('speaking', reviewVoiceActive);
    btn.innerHTML = `${iconHtml(reviewVoiceActive ? 'volumeOff' : 'volume')} <span id="review-voice-label">${reviewVoiceActive ? 'Stop Voice' : 'Listen to Review'}</span>`;
  }

  function stopReviewVoice() {
    reviewVoiceToken++;
    reviewVoiceActive = false;
    if (reviewVoiceChainTimer) {
      clearTimeout(reviewVoiceChainTimer);
      reviewVoiceChainTimer = null;
    }
    for (const src of reviewAudioSources) {
      try {
        src.onended = null;
        src.stop();
      } catch (_) {}
    }
    reviewAudioSources = [];
    if (reviewAudioEl) {
      try {
        reviewAudioEl.pause();
        reviewAudioEl.onended = null;
        reviewAudioEl.onerror = null;
      } catch (_) {}
      reviewAudioEl = null;
    }
    document.querySelectorAll('#review-callouts .callout-item.speaking-callout').forEach((el) => {
      el.classList.remove('speaking-callout');
    });
    syncReviewVoiceButton();
  }

  async function playSequentialHtmlAudio(urls, tok, onDone) {
    let idx = 0;
    const next = () => {
      if (tok !== reviewVoiceToken || !reviewVoiceActive) return;
      if (idx >= urls.length) {
        onDone();
        return;
      }
      const a = new Audio(urls[idx++]);
      reviewAudioEl = a;
      a.onended = next;
      a.onerror = next;
      a.play().catch(() => {
        if (tok === reviewVoiceToken) onDone();
      });
    };
    next();
  }

  async function playReviewVoiceKeys(keys, onDone) {
    const urls = (keys || []).map((k) => ReviewAudioManifest && ReviewAudioManifest[k]).filter(Boolean);
    const tok = ++reviewVoiceToken;
    if (!urls.length || typeof Audio === 'undefined') {
      onDone();
      return;
    }

    const proto = (root.location && root.location.protocol) || '';
    const canWebAudioFetch = proto !== 'file:' && typeof fetch === 'function' && (root.AudioContext || root.webkitAudioContext);
    if (canWebAudioFetch) {
      try {
        const Ctor = root.AudioContext || root.webkitAudioContext;
        if (!audioCtx) audioCtx = new Ctor();
        if (audioCtx.state === 'suspended') await audioCtx.resume();

        const bufs = await Promise.all(
          urls.map(async (u) => {
            if (reviewBufferCache.has(u)) return reviewBufferCache.get(u);
            const resp = await fetch(u);
            const ab = await resp.arrayBuffer();
            const decoded = await audioCtx.decodeAudioData(ab);
            reviewBufferCache.set(u, decoded);
            return decoded;
          })
        );

        if (tok !== reviewVoiceToken || !reviewVoiceActive) return;

        let tCur = audioCtx.currentTime + 0.03;
        reviewAudioSources = [];
        bufs.forEach((buf, idx) => {
          const src = audioCtx.createBufferSource();
          src.buffer = buf;
          src.connect(audioCtx.destination);
          src.start(tCur);
          reviewAudioSources.push(src);
          tCur += Math.max(0.08, buf.duration - 0.045);
          if (idx === bufs.length - 1) {
            src.onended = () => {
              if (tok === reviewVoiceToken && reviewVoiceActive) onDone();
            };
          }
        });
        return;
      } catch (_) {
        // Fallback smoothly to HTMLAudio sequence if WebAudio decode fails
      }
    }

    if (tok === reviewVoiceToken && reviewVoiceActive) {
      playSequentialHtmlAudio(urls, tok, onDone);
    }
  }

  function speakReviewCalloutAt(idx, chainNext) {
    const c = reviewState.callouts[idx];
    if (!c) {
      stopReviewVoice();
      return;
    }
    reviewVoiceActive = true;
    reviewState.ply = c.ply;
    renderReviewBoard();
    document.querySelectorAll('#review-callouts .callout-item.speaking-callout').forEach((el) => {
      el.classList.remove('speaking-callout');
    });
    const activeRow = document.querySelector(`#review-callouts .callout-item[data-cidx="${idx}"]`);
    if (activeRow) activeRow.classList.add('speaking-callout');
    syncReviewVoiceButton();

    playReviewVoiceKeys(c.voiceKeys || [], () => {
      if (!reviewVoiceActive) return;
      if (chainNext && idx + 1 < reviewState.callouts.length) {
        reviewVoiceChainTimer = setTimeout(() => {
          if (reviewVoiceActive) speakReviewCalloutAt(idx + 1, true);
        }, 650);
      } else {
        stopReviewVoice();
      }
    });
  }

  function loadPgnIntoReview(pgnText, perspectiveOverride, opts) {
    stopReviewVoice();
    const errEl = $('pgn-error');
    if (errEl) {
      errEl.className = 'hidden';
      errEl.style.color = '';
      errEl.textContent = '';
    }
    let parsed = null;
    try {
      parsed = Chess.parsePGN(pgnText);
    } catch (err) {
      if (errEl) {
        errEl.className = 'feedback-box error';
        errEl.style.color = '';
        errEl.textContent = err.message || 'Could not parse that PGN. Paste a complete Chess.com/Lichess PGN and try again.';
        errEl.classList.remove('hidden');
      }
      setReviewSubTab('import');
      return;
    }
    if (!parsed || !parsed.frames || parsed.frames.length < 2) {
      if (errEl) {
        errEl.className = 'feedback-box error';
        errEl.style.color = '';
        errEl.textContent = 'Could not parse valid chess moves from that PGN. Paste a complete Chess.com/Lichess PGN and try again.';
        errEl.classList.remove('hidden');
      }
      setReviewSubTab('import');
      return;
    }

    reviewState.parsed = parsed;
    reviewState.headers = parsed.headers || {};
    const trimmed = String(pgnText || '').trim();
    const matchedSample = Curriculum.SAMPLE_PGNS.find((sp) => sp.pgn.trim() === trimmed);
    const selectedPersp = $('review-perspective')?.value || 'auto';

    let pColor = perspectiveOverride;
    if (!pColor) {
      if (selectedPersp === 'w' || selectedPersp === 'b') {
        pColor = selectedPersp;
      } else if (
        appState.reviewUsername &&
        reviewState.headers.Black &&
        reviewState.headers.Black.toLowerCase() === appState.reviewUsername.trim().toLowerCase()
      ) {
        pColor = 'b';
      } else if (matchedSample) {
        pColor = matchedSample.perspective;
      } else {
        pColor = 'w';
      }
    }
    if (perspectiveOverride && $('review-perspective')) {
      $('review-perspective').value = 'auto';
    }
    reviewState.perspective = pColor;
    reviewState.flipped = pColor === 'b';
    reviewState.previewBestForPly = null;
    reviewState.callouts = detectGameCallouts(parsed, pColor);
    reviewState.timeline = parsed._timeline || Chess.evaluateGameTimeline(parsed.frames);
    reviewState.ply = reviewState.callouts[0] ? reviewState.callouts[0].ply : parsed.frames.length - 1;

    renderReviewAll();

    if (opts && opts.userAction) {
      setReviewSubTab('report');
      if (typeof document !== 'undefined' && document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      $('review-board-wrap')?.focus({ preventScroll: true });
      if (appState.settings.reviewAutoVoice !== false && reviewState.callouts.length > 0) {
        speakReviewCalloutAt(0, false);
      }
    }
  }

  function stepReviewToPly(newPly, opts) {
    if (!reviewState.parsed || !reviewState.parsed.frames) return;
    const maxPly = reviewState.parsed.frames.length - 1;
    const targetPly = Math.max(0, Math.min(maxPly, newPly));
    stopReviewVoice();
    reviewState.previewBestForPly = null;
    reviewState.ply = targetPly;
    renderReviewBoard();

    const landed = reviewState.parsed.frames[targetPly];
    if (targetPly > 0 && landed && landed.move) {
      playMoveSound(landed.move, landed.state, landed.san);
    }

    if (!(opts && opts.silent) && appState.settings.reviewAutoVoice !== false) {
      const cIdx = reviewState.callouts.findIndex((c) => c.ply === targetPly);
      if (cIdx !== -1) {
        speakReviewCalloutAt(cIdx, false);
      }
    }
  }

  function previewBetterMoveAtPly(targetPly) {
    if (!reviewState.parsed || !reviewState.parsed.frames || targetPly < 1) return;
    stopReviewVoice();
    if (reviewState.previewBestForPly === targetPly) {
      reviewState.previewBestForPly = null;
      reviewState.ply = targetPly;
    } else {
      reviewState.previewBestForPly = targetPly;
      reviewState.ply = targetPly - 1;
    }
    setReviewSubTab('report');
    renderReviewBoard();
  }

  function renderEvalBar(evalObj, flipped) {
    const bar = $('eval-bar');
    const fill = $('eval-bar-fill');
    const scoreEl = $('eval-bar-score');
    if (!bar || !fill || !scoreEl) return;

    const whitePct = evalObj && typeof evalObj.winPct === 'number' ? evalObj.winPct : 50;
    const whiteCp = evalObj && typeof evalObj.whiteCp === 'number' ? evalObj.whiteCp : 0;
    const evalText = (evalObj && evalObj.evalText) || '0.0';

    bar.classList.toggle('flipped', !!flipped);
    fill.style.height = `${Math.max(0, Math.min(100, whitePct))}%`;
    bar.title = `Evaluation: ${evalText} (${whiteCp >= 0 ? 'White' : 'Black'} edge)`;

    const whiteLeads = whiteCp >= 0;
    const onWhite = whiteLeads;
    const placeTop = flipped ? whiteLeads : !whiteLeads;
    scoreEl.textContent = evalText;
    scoreEl.className = `eval-bar-score ${placeTop ? 'pos-top' : 'pos-bottom'} ${onWhite ? 'on-white' : 'on-black'}`;
  }

  function getCalloutOrTagForPly(ply) {
    const callout = (reviewState.callouts || []).find((c) => c.ply === ply);
    const tagInfo = reviewState.timeline && reviewState.timeline.moveTags ? reviewState.timeline.moveTags[ply] : null;
    if (!callout && !tagInfo) return null;
    let better = callout && callout.betterMove ? callout.betterMove : null;
    if (!better && tagInfo && tagInfo.bestMoveBefore && reviewState.parsed && reviewState.parsed.frames[ply - 1]) {
      const before = reviewState.parsed.frames[ply - 1];
      const played = reviewState.parsed.frames[ply]?.move;
      better = resolveBetterMoveForCallout(before.state, played, tagInfo);
    }
    return { callout, tagInfo, better };
  }

  function renderReviewMoveFeedback() {
    const strip = $('review-move-feedback');
    const textEl = $('review-move-feedback-text');
    const previewBtn = $('review-preview-best-btn');
    if (!strip || !textEl || !previewBtn) return;

    if (!reviewState.parsed || !reviewState.parsed.frames || reviewState.parsed.frames.length < 2) {
      strip.classList.add('hidden');
      return;
    }

    // If previewing the "before mistake" better move, explain what we are showing
    if (reviewState.previewBestForPly) {
      const p = reviewState.previewBestForPly;
      const frames = reviewState.parsed.frames;
      const playedF = frames[p];
      const info = getCalloutOrTagForPly(p);
      const bSan = info && info.better ? info.better.san : '';
      strip.className = 'move-feedback-strip best';
      strip.classList.remove('hidden');
      textEl.innerHTML = `<span class="tag-pill best">Better Idea</span> <span>Before <strong>${escapeHtml(playedF?.san || '')}</strong>, Coach recommends <strong>${formatInlineText(bSan)}</strong> (green arrow).</span>`;
      previewBtn.classList.remove('hidden');
      previewBtn.textContent = `Back to ${playedF?.san || 'Played'}`;
      previewBtn.dataset.targetPly = String(p);
      return;
    }

    if (reviewState.ply < 1) {
      strip.className = 'move-feedback-strip';
      strip.classList.remove('hidden');
      textEl.innerHTML = '<span class="tag-pill good">Start</span> <span>Step forward with Next / Right Arrow (→) to review moves and evaluation.</span>';
      previewBtn.classList.add('hidden');
      return;
    }

    const f = reviewState.parsed.frames[reviewState.ply];
    const evalObj = reviewState.timeline && reviewState.timeline.evals ? reviewState.timeline.evals[reviewState.ply] : null;
    const info = getCalloutOrTagForPly(reviewState.ply);
    const callout = info && info.callout;
    const tagInfo = info && info.tagInfo;
    const better = info && info.better;

    let tag = (callout && callout.tag) || (tagInfo && tagInfo.tag) || 'good';
    if (callout && callout.severity === 'danger') tag = 'blunder';
    else if (callout && callout.severity === 'warn' && tag !== 'blunder') tag = 'mistake';

    const tagLabels = {
      best: 'Best',
      good: 'Good',
      inaccuracy: 'Inaccuracy',
      mistake: 'Mistake',
      blunder: 'Blunder'
    };
    const isWeak = tag === 'blunder' || tag === 'mistake' || tag === 'inaccuracy';
    const evalTxt = evalObj ? evalObj.evalText : '0.0';
    const moveLbl = `${f.moveNumber}${f.turnColor === 'w' ? '.' : '...'} ${f.san}`;
    const betterHtml =
      isWeak && better
        ? ` · <strong>Better move: ${formatInlineText(better.san)}</strong>`
        : tag === 'best'
          ? ' · Top choice!'
          : '';

    strip.className = `move-feedback-strip ${tag === 'blunder' ? 'blunder' : tag === 'mistake' || tag === 'inaccuracy' ? 'mistake' : tag === 'best' ? 'best' : ''}`;
    strip.classList.remove('hidden');
    textEl.innerHTML = `<span class="tag-pill ${tag}">${tagLabels[tag] || 'Good'}</span> <strong>${escapeHtml(moveLbl)}</strong> <span class="brand-sub">(Eval ${escapeHtml(evalTxt)})</span><span>${betterHtml}</span>`;

    if (isWeak && better) {
      previewBtn.classList.remove('hidden');
      previewBtn.textContent = `Show ${better.san}`;
      previewBtn.dataset.targetPly = String(reviewState.ply);
    } else {
      previewBtn.classList.add('hidden');
    }
  }

  function renderReviewBoard() {
    if (!reviewState.parsed) {
      const init = Chess.parseFEN(Chess.INITIAL_FEN);
      renderBoard($('review-board'), { state: init, flipped: reviewState.flipped });
      drawArrows($('review-arrows'), [], reviewState.flipped);
      renderEvalBar({ whiteCp: 0, winPct: 50, evalText: '0.0' }, reviewState.flipped);
      renderReviewMoveFeedback();
      const saveBtn = $('save-blunder-btn');
      if (saveBtn) saveBtn.disabled = true;
      return;
    }

    const frames = reviewState.parsed.frames;
    const f = frames[reviewState.ply] || frames[0];
    const calloutHere = reviewState.callouts.find((c) => c.ply === reviewState.ply);
    const evalHere =
      reviewState.timeline && reviewState.timeline.evals
        ? reviewState.timeline.evals[reviewState.ply]
        : null;

    let arrowsToDraw = calloutHere ? calloutHere.arrows || [] : [];
    if (reviewState.previewBestForPly) {
      const prevInfo = getCalloutOrTagForPly(reviewState.previewBestForPly);
      if (prevInfo && prevInfo.better) {
        arrowsToDraw = [{ from: prevInfo.better.from, to: prevInfo.better.to, color: 'green' }];
      }
    }

    renderBoard($('review-board'), {
      state: f.state,
      flipped: reviewState.flipped,
      lastMove: f.move ? { from: f.move.from, to: f.move.to } : null
    });
    drawArrows($('review-arrows'), arrowsToDraw, reviewState.flipped);
    renderEvalBar(evalHere, reviewState.flipped);
    renderReviewMoveFeedback();

    const playersLbl = $('review-players-label');
    if (playersLbl) {
      const w = reviewState.headers.White || 'White';
      const b = reviewState.headers.Black || 'Black';
      const sideTag = reviewState.perspective === 'b' ? 'Black' : 'White';
      playersLbl.textContent = `${w} vs ${b} (${sideTag} Review) · Move ${reviewState.ply}/${frames.length - 1}`;
    }

    const clkBadge = $('rev-clock-badge');
    if (clkBadge) {
      clkBadge.textContent = f.clock ? `Clock: ${f.clock} · ← / →` : `Ply ${reviewState.ply}/${frames.length - 1} · ← / →`;
    }

    const moveList = $('review-move-list');
    if (moveList) {
      moveList.classList.toggle('hidden', frames.length < 2);
      moveList.querySelectorAll('.move-chip').forEach((chip) => {
        const isActive = Number(chip.dataset.ply) === reviewState.ply;
        chip.classList.toggle('active', isActive);
        if (isActive && typeof chip.scrollIntoView === 'function') {
          try {
            chip.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          } catch (_) {}
        }
      });
    }

    const evalGraph = $('review-eval-graph');
    if (evalGraph) {
      evalGraph.querySelectorAll('.eval-col').forEach((col) => {
        col.classList.toggle('active', Number(col.dataset.ply) === reviewState.ply);
      });
    }

    const saveBtn = $('save-blunder-btn');
    if (saveBtn) {
      saveBtn.classList.remove('hidden');
      saveBtn.disabled = reviewState.ply < 1;
    }
  }

  function renderReviewAll() {
    renderReviewSummary();
    if (!reviewState.parsed) {
      $('review-eval-graph')?.classList.add('hidden');
      renderReviewBoard();
      return;
    }
    const frames = reviewState.parsed.frames;
    const timeline = reviewState.timeline;

    const evalGraph = $('review-eval-graph');
    if (evalGraph && timeline && Array.isArray(timeline.evals) && frames.length >= 2) {
      evalGraph.innerHTML = '';
      evalGraph.classList.remove('hidden');
      for (let i = 1; i < frames.length; i++) {
        const ev = timeline.evals[i] || { winPct: 50, evalText: '0.0' };
        const tagInfo = timeline.moveTags ? timeline.moveTags[i] : null;
        const callout = reviewState.callouts.find((c) => c.ply === i);
        const isBlunder = (callout && callout.severity === 'danger') || (tagInfo && tagInfo.tag === 'blunder');
        const isMistake = !isBlunder && ((callout && callout.severity === 'warn') || (tagInfo && tagInfo.tag === 'mistake'));
        const col = document.createElement('button');
        col.type = 'button';
        col.className = `eval-col${isBlunder ? ' blunder' : isMistake ? ' mistake' : ''}`;
        col.dataset.ply = String(i);
        const f = frames[i];
        col.title = `${f.moveNumber}${f.turnColor === 'w' ? '.' : '...'} ${f.san} (${ev.evalText})`;
        const fill = document.createElement('span');
        fill.className = 'eval-col-fill';
        fill.style.height = `${Math.max(6, Math.min(96, ev.winPct || 50))}%`;
        col.appendChild(fill);
        col.addEventListener('click', () => {
          stepReviewToPly(i);
        });
        evalGraph.appendChild(col);
      }
    } else if (evalGraph) {
      evalGraph.classList.add('hidden');
    }

    const moveList = $('review-move-list');
    if (moveList) {
      moveList.innerHTML = '';
      for (let i = 1; i < frames.length; i++) {
        const f = frames[i];
        const callout = reviewState.callouts.find((c) => c.ply === i);
        const tagInfo = timeline && timeline.moveTags ? timeline.moveTags[i] : null;
        const chip = document.createElement('button');
        chip.type = 'button';
        let cls = 'move-chip';
        if ((callout && callout.severity === 'danger') || (tagInfo && tagInfo.tag === 'blunder')) cls += ' has-blunder';
        else if ((callout && callout.severity === 'warn') || (tagInfo && tagInfo.tag === 'mistake')) cls += ' has-mistake';
        chip.className = cls;
        chip.dataset.ply = String(i);
        const prefix = f.turnColor === 'w' ? `${f.moveNumber}. ` : '';
        chip.textContent = `${prefix}${f.san}`;
        chip.addEventListener('click', () => {
          stepReviewToPly(i);
        });
        moveList.appendChild(chip);
      }
    }

    const calloutsEl = $('review-callouts');
    if (calloutsEl) {
      calloutsEl.innerHTML = '';
      reviewState.callouts.forEach((c, idx) => {
        const item = document.createElement('div');
        item.className = `callout-item ${c.severity || ''}`;
        item.dataset.cidx = String(idx);
        const textWrap = document.createElement('div');
        textWrap.style.flex = '1';
        textWrap.style.minWidth = '180px';
        textWrap.innerHTML = `<strong>${escapeHtml(c.title)}</strong><div style="font-size:12px;color:var(--text-dim);margin-top:3px;">${formatInlineText(c.message)}</div>`;

        const btns = document.createElement('div');
        btns.className = 'row-inline';
        if (Object.keys(ReviewAudioManifest || {}).length > 0 && Array.isArray(c.voiceKeys) && c.voiceKeys.length) {
          const listenBtn = document.createElement('button');
          listenBtn.type = 'button';
          listenBtn.className = 'btn btn-compact';
          listenBtn.title = 'Listen to coach explanation';
          listenBtn.innerHTML = iconHtml('volume');
          listenBtn.addEventListener('click', () => {
            stopReviewVoice();
            speakReviewCalloutAt(idx, false);
          });
          btns.appendChild(listenBtn);
        }

        if (c.betterMove && c.ply >= 1) {
          const bestBtn = document.createElement('button');
          bestBtn.type = 'button';
          bestBtn.className = 'btn btn-compact';
          bestBtn.title = `See why ${c.betterMove.san} was better on the board`;
          bestBtn.textContent = `Best: ${c.betterMove.san}`;
          bestBtn.addEventListener('click', () => {
            previewBetterMoveAtPly(c.ply);
          });
          btns.appendChild(bestBtn);
        }

        const jumpBtn = document.createElement('button');
        jumpBtn.type = 'button';
        jumpBtn.className = 'btn btn-compact';
        jumpBtn.textContent = `Jump (${c.ply})`;
        jumpBtn.addEventListener('click', () => {
          stepReviewToPly(c.ply);
        });
        btns.appendChild(jumpBtn);

        item.appendChild(textWrap);
        item.appendChild(btns);
        calloutsEl.appendChild(item);
      });
    }

    syncReviewVoiceButton();
    renderReviewBoard();
  }

  function buildBlunderDrillFromFrame(frames, targetPly, callout, sourceTag) {
    if (!frames || targetPly < 1) return null;
    const before = frames[targetPly - 1];
    const played = frames[targetPly];
    if (!before || !played || !played.move) return null;

    const blunderUci = played.move.from + played.move.to + (played.move.promotion || '');
    const legal = Chess.getLegalMoves(before.state, before.state.turn);
    const opp = getOpponentOf(before.state.turn);

    const safeMoves = legal.filter((lm) => {
      const u = lm.from + lm.to + (lm.promotion || '');
      if (u === blunderUci) return false;
      const nxt = Chess.makeMove(before.state, lm);
      if (!nxt) return false;
      const attackers = Chess.getSquareAttackers(nxt.state, lm.to, opp);
      const defs = Chess.getLegalDefendersOfSquare(nxt.state, lm.to);
      const val = Chess.PIECE_VALUES[lm.piece] || 1;
      if (val >= 3 && attackers.length > 0 && defs.length === 0) return false;
      const oppReplies = Chess.getLegalMoves(nxt.state, opp);
      if (oppReplies.some((om) => {
        const afterOm = Chess.makeMove(nxt.state, om);
        return afterOm && Chess.isCheckmate(afterOm.state);
      })) {
        return false;
      }
      return true;
    });

    const accepted = safeMoves.slice(0, 6).map((m) => m.from + m.to + (m.promotion || ''));
    if (accepted.length === 0) {
      const alt = legal.find((lm) => (lm.from + lm.to) !== (played.move.from + played.move.to));
      if (alt) accepted.push(alt.from + alt.to + (alt.promotion || ''));
    }
    if (accepted.length === 0) return null;

    const customId = `custom-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const hintMoveSan = Chess.moveToSAN(before.state, Chess.makeMove(before.state, accepted[0]).move);
    return {
      id: customId,
      stage: 'custom',
      kind: 'move',
      title: `Blunder Fix: Avoid ${played.moveNumber}${played.turnColor === 'w' ? '.' : '...'} ${played.san}`,
      fen: before.fen,
      playerColor: before.state.turn,
      lastMove: before.move ? { from: before.move.from, to: before.move.to } : null,
      story: callout
        ? `${sourceTag ? sourceTag + ': ' : ''}You played ${played.san}: ${callout.message} Find a safe move instead!`
        : `${sourceTag ? sourceTag + ': ' : ''}Before playing ${played.san}, run CCT and choose a safe move!`,
      acceptedMoves: accepted,
      successMessage: `Clean save! You avoided ${played.san} and found a solid habit move.`,
      successArrows: [],
      trapFeedback: {
        [blunderUci]: {
          message: `That’s what happened in your game (${played.san})! ${callout ? callout.message : 'Spot the danger and pick a safe move.'}`,
          arrows: callout ? callout.arrows : [{ from: played.move.from, to: played.move.to, color: 'red' }]
        }
      },
      hint1: `Pause 3 seconds and avoid ${played.san} — check attacked or unguarded pieces.`,
      hint2: `Try a safe habit move like ${hintMoveSan}.`,
      helperNote: 'Generated from your real games and queued in Spaced Repetition!'
    };
  }

  function saveCurrentPlyToBlunderDeck() {
    if (!reviewState.parsed) return;
    const targetPly = reviewState.previewBestForPly || reviewState.ply;
    if (targetPly < 1) return;
    const callout = reviewState.callouts.find((c) => c.ply === targetPly);
    const w = reviewState.headers.White || 'White';
    const b = reviewState.headers.Black || 'Black';
    const newDrill = buildBlunderDrillFromFrame(reviewState.parsed.frames, targetPly, callout, `${w} vs ${b}`);
    if (!newDrill) return;

    appState.customDrills.unshift(newDrill);
    updateSrsProgress(newDrill.id, false);
    saveState();
    activeLibStage = 'custom';
    renderLibraryCategories();
    loadActiveLibraryStage();
    const saveBtn = $('save-blunder-btn');
    if (saveBtn) {
      saveBtn.classList.add('btn-success');
      saveBtn.innerHTML = `${iconHtml('check')} Saved to Blunder Deck!`;
      setTimeout(() => {
        saveBtn.classList.remove('btn-success');
        saveBtn.innerHTML = `${iconHtml('bookmark')} Save Move to Blunder Deck`;
      }, 2400);
    }
    const msg = $('pgn-error');
    if (msg) {
      msg.className = 'feedback-box success';
      msg.style.color = '';
      msg.textContent = 'Saved! Open Practice Library → My Blunder Deck or Due Today anytime.';
    }
  }

  async function fetchGamesFromSite(site, username, maxGames) {
    const games = [];
    const cap = Math.max(1, Number(maxGames) || 6);
    if (site === 'chesscom') {
      const archRes = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(username.toLowerCase())}/games/archives`);
      if (!archRes.ok) throw new Error('User not found on Chess.com');
      const archJson = await archRes.json();
      const archives = archJson.archives || [];
      if (!archives.length) throw new Error('No public Chess.com games found');
      const rawGames = [];
      for (let idx = archives.length - 1; idx >= Math.max(0, archives.length - 4) && rawGames.length < cap; idx--) {
        const gamesRes = await fetch(archives[idx]);
        if (!gamesRes.ok) continue;
        const gamesJson = await gamesRes.json();
        const list = (gamesJson.games || []).filter((g) => g.pgn && (!g.rules || g.rules === 'chess')).reverse();
        for (const g of list) {
          rawGames.push(g);
          if (rawGames.length >= cap) break;
        }
      }
      for (const g of rawGames) {
        const w = g.white?.username || 'White';
        const b = g.black?.username || 'Black';
        games.push({
          label: `${w} vs ${b} (${g.time_class || 'game'})`,
          pgn: g.pgn,
          perspective: b.toLowerCase() === username.toLowerCase() ? 'b' : 'w'
        });
      }
    } else {
      const liRes = await fetch(
        `https://lichess.org/api/games/user/${encodeURIComponent(username)}?max=${cap}&pgnInJson=true&clocks=true`,
        { headers: { Accept: 'application/x-ndjson' } }
      );
      if (!liRes.ok) throw new Error('User not found on Lichess');
      const text = await liRes.text();
      for (const line of text.split(/\r?\n/)) {
        if (!line.trim()) continue;
        const obj = JSON.parse(line);
        if (!obj.pgn) continue;
        if (obj.variant && obj.variant !== 'standard') continue;
        const w = obj.players?.white?.user?.name || 'White';
        const b = obj.players?.black?.user?.name || 'Black';
        games.push({
          label: `${w} vs ${b} (${obj.speed || 'game'})`,
          pgn: obj.pgn,
          perspective: b.toLowerCase() === username.toLowerCase() ? 'b' : 'w'
        });
      }
    }
    return games;
  }

  function computeBlunderDnaReport(gamesList) {
    const stats = {
      scanned: 0,
      cleanGames: 0,
      hungMoves: 0,
      leftHanging: 0,
      allowedMates: 0,
      rushMoves: 0,
      lateCastles: 0,
      phaseCounts: { opening: 0, midgame: 0, endgame: 0 },
      worstGame: null,
      candidates: []
    };

    for (const g of gamesList || []) {
      let parsed = null;
      try {
        parsed = Chess.parsePGN(g.pgn);
      } catch (_) {
        continue;
      }
      if (!parsed || !parsed.frames || parsed.frames.length < 2) continue;
      stats.scanned++;
      const callouts = detectGameCallouts(parsed, g.perspective, { skipTimeline: true });
      const serious = callouts.filter((c) => c.severity === 'danger' || c.severity === 'warn');
      if (serious.length === 0) stats.cleanGames++;
      if (!stats.worstGame || serious.length > stats.worstGame.issueCount) {
        stats.worstGame = {
          label: g.label,
          pgn: g.pgn,
          perspective: g.perspective,
          issueCount: serious.length
        };
      }

      for (const c of callouts) {
        if (/Hung /.test(c.title)) stats.hungMoves++;
        if (/Left .* Hanging/.test(c.title)) stats.leftHanging++;
        if (/Allowed Checkmate/.test(c.title)) stats.allowedMates++;
        if (/Late or Missing Castling/.test(c.title)) stats.lateCastles++;
        if (/\(Moved in /.test(c.message || '')) stats.rushMoves++;

        if (c.severity === 'danger' || c.severity === 'warn') {
          if (c.ply <= 20) stats.phaseCounts.opening++;
          else if (c.ply <= 50) stats.phaseCounts.midgame++;
          else stats.phaseCounts.endgame++;
        }

        if ((c.severity === 'danger' || c.severity === 'warn') && c.ply >= 1 && c.blunderMove) {
          stats.candidates.push({
            frames: parsed.frames,
            ply: c.ply,
            callout: c,
            label: g.label,
            beforeFen: parsed.frames[c.ply - 1]?.fen || ''
          });
        }
      }
    }
    return stats;
  }

  async function scanPublicBlunderDna() {
    const site = $('api-site')?.value || 'chesscom';
    const username = ($('api-username')?.value || '').trim();
    const dnaBox = $('api-dna-box');
    const errEl = $('pgn-error');
    if (errEl) errEl.classList.add('hidden');
    if (!username) {
      if (errEl) {
        errEl.className = 'feedback-box error';
        errEl.textContent = 'Enter your Chess.com or Lichess username first.';
        errEl.classList.remove('hidden');
      }
      return;
    }

    appState.reviewSite = site;
    appState.reviewUsername = username;
    saveState();

    if (dnaBox) {
      dnaBox.classList.remove('hidden');
      dnaBox.innerHTML = '<div class="stat-summary">Scanning up to 15 games for recurring blunder habits…</div>';
    }

    try {
      const games = await fetchGamesFromSite(site, username, 15);
      if (!games.length) throw new Error('No recent standard PGN games found.');
      const dna = computeBlunderDnaReport(games);

      const priorityMsg =
        dna.allowedMates > 0
          ? `Priority #1: ${dna.allowedMates} Mate-in-1 blunders detected — run Step 1 Check/Mate scan every turn!`
          : dna.hungMoves >= dna.leftHanging && dna.hungMoves > 0
            ? `Priority #1: ${dna.hungMoves} 1-move Hung Pieces — count defenders BEFORE clicking a square.`
            : dna.leftHanging > 0
              ? `Priority #1: ${dna.leftHanging} undefended pieces ignored — check what opponent attacked last!`
              : dna.rushMoves > 2
                ? `Priority #1: ${dna.rushMoves} rush mistakes (<4s) — keep 3s Pre-Move Scan Pause ON.`
                : 'Great discipline! Very low 1-move blunder rate across recent games.';

      const pc = dna.phaseCounts || { opening: 0, midgame: 0, endgame: 0 };
      const phaseEntries = [
        ['Opening (Moves 1–10)', pc.opening],
        ['Middlegame (Moves 11–25)', pc.midgame],
        ['Endgame (Moves 26+)', pc.endgame]
      ].sort((a, b) => b[1] - a[1]);
      const weakestPhaseText = phaseEntries[0][1] > 0
        ? `Weakest Phase: ${phaseEntries[0][0]} (${phaseEntries[0][1]} mistakes)`
        : 'Phase Health: Strong across Opening, Middlegame & Endgame';

      if (dnaBox) {
        dnaBox.innerHTML = `
          <div class="feedback-box warn" style="margin-bottom:6px;">
            <strong>${escapeHtml(username)} — 15-Game Blunder DNA (${dna.scanned} games)</strong>
            <div style="margin-top:2px;">${escapeHtml(priorityMsg)}</div>
            <div style="margin-top:2px;font-size:11.5px;opacity:0.9;">${escapeHtml(weakestPhaseText)}</div>
          </div>
          <div class="dna-grid">
            <div class="dna-stat"><div class="dna-stat-val good">${dna.cleanGames}/${dna.scanned}</div><div class="dna-stat-lbl">Clean Games</div></div>
            <div class="dna-stat"><div class="dna-stat-val danger">${dna.hungMoves}</div><div class="dna-stat-lbl">Hung on Move</div></div>
            <div class="dna-stat"><div class="dna-stat-val warn">${dna.leftHanging}</div><div class="dna-stat-lbl">Ignored Threats</div></div>
            <div class="dna-stat"><div class="dna-stat-val danger">${dna.allowedMates}</div><div class="dna-stat-lbl">Allowed Mates</div></div>
            <div class="dna-stat"><div class="dna-stat-val warn">${dna.rushMoves}</div><div class="dna-stat-lbl">Rush Moves (&le;4s)</div></div>
            <div class="dna-stat"><div class="dna-stat-val">${dna.lateCastles}</div><div class="dna-stat-lbl">Uncastled Games</div></div>
          </div>
          <div class="row-inline" style="margin-top:8px;">
            <button type="button" class="btn btn-primary btn-compact js-dna-add-btn" ${dna.candidates.length ? '' : 'disabled'}>
              ${iconHtml('bookmark')} Auto-Build Blunder Deck (${Math.min(8, dna.candidates.length)})
            </button>
            <button type="button" class="btn btn-compact js-dna-worst-btn" ${dna.worstGame ? '' : 'disabled'}>
              ${iconHtml('sparkles')} Review Worst Game
            </button>
            <span class="brand-sub js-dna-add-msg" style="color:var(--green-soft);"></span>
          </div>
        `;

        dnaBox.querySelector('.js-dna-add-btn')?.addEventListener('click', () => {
          const existingFens = new Set((appState.customDrills || []).map((cd) => cd.fen));
          let added = 0;
          for (const cand of dna.candidates) {
            if (added >= 8) break;
            if (!cand.beforeFen || existingFens.has(cand.beforeFen)) continue;
            const drill = buildBlunderDrillFromFrame(cand.frames, cand.ply, cand.callout, cand.label);
            if (drill) {
              existingFens.add(drill.fen);
              appState.customDrills.unshift(drill);
              updateSrsProgress(drill.id, false);
              added++;
            }
          }
          saveState();
          updateTopStats();
          activeLibStage = 'custom';
          renderLibraryCategories();
          loadActiveLibraryStage();
          const msgEl = dnaBox.querySelector('.js-dna-add-msg');
          if (msgEl) {
            msgEl.textContent = added > 0 ? `Added ${added} drills to Blunder Deck & Due Today!` : 'All top mistakes are already in your deck!';
          }
        });

        dnaBox.querySelector('.js-dna-worst-btn')?.addEventListener('click', () => {
          if (!dna.worstGame || !dna.worstGame.pgn) return;
          if ($('pgn-input')) $('pgn-input').value = dna.worstGame.pgn;
          loadPgnIntoReview(dna.worstGame.pgn, dna.worstGame.perspective, { userAction: true });
        });
      }
    } catch (err) {
      if (dnaBox) {
        dnaBox.classList.remove('hidden');
        dnaBox.innerHTML = `<div class="feedback-box error">Scan note: ${escapeHtml(err.message || 'Could not scan games.')}</div>`;
      }
    }
  }

  async function fetchPublicGames() {
    const site = $('api-site')?.value || 'chesscom';
    const username = ($('api-username')?.value || '').trim();
    const listEl = $('api-games-list');
    const errEl = $('pgn-error');
    if (errEl) errEl.classList.add('hidden');
    if (!username) {
      if (errEl) {
        errEl.className = 'feedback-box error';
        errEl.style.color = '';
        errEl.textContent = 'Enter your Chess.com or Lichess username first.';
        errEl.classList.remove('hidden');
      }
      return;
    }

    appState.reviewSite = site;
    appState.reviewUsername = username;
    saveState();

    if (listEl) {
      listEl.classList.remove('hidden');
      listEl.innerHTML = '<div class="stat-summary">Fetching recent public games…</div>';
    }

    try {
      const games = await fetchGamesFromSite(site, username, 6);
      if (!games.length) throw new Error('No recent public PGN games available for that username.');
      if (listEl) {
        listEl.innerHTML = '';
        games.forEach((g) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn';
          btn.style.cssText = 'width:100%; justify-content:space-between; margin-bottom:4px;';
          btn.innerHTML = `<span>${escapeHtml(g.label)}</span><span>Analyze</span>`;
          btn.addEventListener('click', () => {
            const pgnInput = $('pgn-input');
            if (pgnInput) pgnInput.value = g.pgn;
            loadPgnIntoReview(g.pgn, g.perspective, { userAction: true });
          });
          listEl.appendChild(btn);
        });
      }
    } catch (err) {
      if (listEl) listEl.classList.add('hidden');
      if (errEl) {
        errEl.className = 'feedback-box error';
        errEl.textContent = `Lookup note: ${err.message || 'Could not load public games'}. You can still paste any PGN directly below.`;
        errEl.classList.remove('hidden');
      }
    }
  }

  // -------------------- Coach Sparring Arena & Endgame Lab --------------------
  const SPAR_PRESETS = {
    full: {
      id: 'full',
      label: 'Full Game vs Coach Bot',
      fen: Chess.INITIAL_FEN,
      goal: 'Play cleanly with your 3-Second Scan. Blunder Shield watches for hanging pieces and mate threats!',
      allowSidePick: true
    },
    open_white: {
      id: 'open_white',
      label: 'Safe Italian / Center (White)',
      fen: Chess.INITIAL_FEN,
      goal: 'Control the center (e4/d4), develop Nf3 + Bc4, stay safe vs early Queen attacks, and castle within 10 moves.',
      forceColor: 'w',
      openingStyle: 'italian_test'
    },
    open_black_e4: {
      id: 'open_black_e4',
      label: 'Solid Black vs 1.e4 Traps',
      fen: Chess.INITIAL_FEN,
      goal: 'Defend against Scholar’s Mate (Qh5/Bc4) and Fried Liver traps, develop pieces, and castle safely.',
      forceColor: 'b',
      openingStyle: 'scholars_probe'
    },
    open_black_d4: {
      id: 'open_black_d4',
      label: 'Solid Black vs 1.d4 Setup',
      fen: Chess.INITIAL_FEN,
      goal: 'Stop d4 center steamrollers: play ...d5, ...Nf6, ...e6, develop Bishops, and castle cleanly.',
      forceColor: 'b',
      openingStyle: 'queen_pawn_setup'
    },
    kq_mate: {
      id: 'kq_mate',
      label: 'Endgame: Deliver Q+K Mate',
      fen: '6k1/8/6K1/8/8/8/8/3Q4 w - - 0 1',
      goal: 'Push the enemy King to the edge and deliver Queen+King Checkmate — never allow Stalemate!',
      forceColor: 'w',
      botType: 'kq_mate'
    },
    ladder_mate: {
      id: 'ladder_mate',
      label: 'Endgame: Ladder Mate (2 Rooks)',
      fen: '4k3/8/8/8/8/8/R7/1R4K1 w - - 0 1',
      goal: 'Alternate your two Rooks rank by rank to drive the Black King to the 8th rank for Checkmate.',
      forceColor: 'w',
      botType: 'ladder_mate'
    },
    kr_mate: {
      id: 'kr_mate',
      label: 'Endgame: Deliver R+K Mate',
      fen: '6k1/8/5K2/8/8/8/8/R7 w - - 0 1',
      goal: 'Cut off the King with your Rook, bring your King opposite, and deliver Check.',
      forceColor: 'w',
      botType: 'kr_mate'
    },
    kp_race: {
      id: 'kp_race',
      label: 'Endgame: Promote Pawn Race (K+P)',
      fen: '8/7k/8/6K1/6P1/8/8/8 w - - 0 1',
      goal: 'Use King Opposition to escort your g4 Pawn to g8 safely as a Queen!',
      forceColor: 'w',
      botType: 'kp_race'
    },
    up_rook: {
      id: 'up_rook',
      label: 'Conversion: Win Up a Rook (+5)',
      fen: '2r3k1/ppp2ppp/2np1n2/8/3PP3/2NB1N2/PPP2PPP/R1BQR1K1 w - - 0 9',
      goal: 'You are up a full Rook (+5). Trade pieces cleanly when ahead, avoid back-rank mates, and convert!',
      forceColor: 'w'
    }
  };

  const sparState = {
    preset: 'full',
    elo: 600,
    playerColor: 'w',
    shieldOn: true,
    voiceOn: true,
    flipped: false,
    selectedSq: null,
    arrows: [],
    frames: [],
    blunderCount: 0,
    pendingBlunder: null,
    botTimer: null,
    busy: false,
    finished: null
  };

  function getOpeningRepertoireProgress(frames, presetId, playerColor) {
    const presetObj = SPAR_PRESETS[presetId];
    if (!presetObj || !presetObj.openingStyle) return null;
    const playerFrames = (frames || []).filter((f) => f && f.move && f.turnColor === playerColor);
    const curState = frames && frames.length ? frames[frames.length - 1].state : Chess.parseFEN(Chess.INITIAL_FEN);

    const movedCenter = playerFrames.some((f) =>
      f.move.piece === 'p' && (f.move.to === 'e4' || f.move.to === 'd4' || f.move.to === 'e5' || f.move.to === 'd5')
    );
    const devKnight = playerFrames.some((f) => f.move.piece === 'n');
    const devBishop = playerFrames.some((f) => f.move.piece === 'b');
    const castled = playerFrames.some((f) => !!f.move.isCastle);

    if (presetId === 'open_white') {
      return [
        { label: '1. Center (e4/d4)', done: movedCenter },
        { label: '2. Knight Out', done: devKnight },
        { label: '3. Bishop Out', done: devBishop },
        { label: '4. Castle O-O', done: castled }
      ];
    }
    if (presetId === 'open_black_e4') {
      const f7Safe = !curState.board[1]?.[5] || curState.board[1][5].color === 'b';
      return [
        { label: '1. Guard e5 (..e5/..d6)', done: movedCenter || playerFrames.length >= 1 },
        { label: '2. Knight (..Nc6/..Nf6)', done: devKnight },
        { label: '3. Stop f7 Traps', done: f7Safe && playerFrames.length >= 2 },
        { label: '4. Castle Safely', done: castled }
      ];
    }
    return [
      { label: '1. Strike Center (..d5)', done: movedCenter },
      { label: '2. Develop Knight', done: devKnight },
      { label: '3. Develop Bishop', done: devBishop },
      { label: '4. Castle Safely', done: castled }
    ];
  }

  function buildSparBlunderVoiceKeys(blunder) {
    if (!blunder) return [];
    if (blunder.kind === 'mate' && blunder.mateMove) {
      return [
        'ph_after',
        'sq_' + blunder.mateMove.from,
        'ph_mate_next',
        ...moveToVoiceKeys(blunder.mateSan, blunder.mateMove)
      ];
    }
    if (blunder.kind === 'hung_move') {
      return [
        'ph_hung_intro',
        'pc_' + blunder.piece,
        'ph_on',
        'sq_' + blunder.destSq,
        'ph_zero_def',
        ...joinSquaresVoice(blunder.oppSqs)
      ];
    }
    if (blunder.kind === 'left_hanging') {
      return [
        'ph_left_intro',
        'pc_' + blunder.piece,
        'ph_on',
        'sq_' + blunder.targetSq,
        'ph_stayed_undef',
        ...joinSquaresVoice(blunder.attSqs)
      ];
    }
    return [];
  }

  function speakSparKeys(keys) {
    if (!sparState.voiceOn || !keys || !keys.length) return;
    stopReviewVoice();
    reviewVoiceActive = true;
    playReviewVoiceKeys(keys, () => {
      reviewVoiceActive = false;
    });
  }

  function pickSparBookMoves(state, presetObj) {
    const plyCount = Math.max(0, sparState.frames.length - 1);
    if (!presetObj || !presetObj.openingStyle) return null;
    if (presetObj.openingStyle === 'scholars_probe') {
      if (plyCount === 0) return ['e4', 'd4'];
      if (plyCount === 2) return ['Qh5', 'Bc4', 'Nf3'];
      if (plyCount === 4) return ['Bc4', 'Qh5', 'Ng5'];
    } else if (presetObj.openingStyle === 'italian_test') {
      if (plyCount === 1) return ['e5', 'c5', 'd5'];
      if (plyCount === 3) return ['Nc6', 'Bc5', 'Nf6'];
      if (plyCount === 5) return ['Bc5', 'Nf6', 'd6'];
    } else if (presetObj.openingStyle === 'queen_pawn_setup') {
      if (plyCount === 0) return ['d4'];
      if (plyCount === 2) return ['Bf4', 'c4', 'Nf3'];
      if (plyCount === 4) return ['e3', 'Nc3', 'Nf3'];
    }
    return null;
  }

  function finishSparGame(type, title, reason) {
    sparState.finished = { type, title, reason };
    sparState.busy = false;
    if (type === 'win') {
      playTone('good');
      const isCleanWin = sparState.blunderCount === 0;
      bumpStreakActivity(isCleanWin);
      saveState();
      updateTopStats();
      if (isCleanWin) {
        sparState.finished.reason += ' (Clean Blunder-Free Victory!)';
      }
    } else if (type === 'loss') {
      playTone('bad');
    }
    renderSparAll();
  }

  function executeSparBotReply() {
    if (sparState.finished || !sparState.frames.length) {
      sparState.busy = false;
      return;
    }
    try {
      const cur = sparState.frames[sparState.frames.length - 1];
      if (!cur || cur.state.turn === sparState.playerColor) {
        sparState.busy = false;
        return;
      }

      const presetObj = SPAR_PRESETS[sparState.preset] || SPAR_PRESETS.full;
      let botMove = null;
      if (presetObj.botType) {
        botMove = Chess.chooseEndgameBotMove(cur.state, presetObj.botType);
      } else {
        const bookSanList = pickSparBookMoves(cur.state, presetObj);
        botMove = Chess.chooseCoachBotMove(cur.state, sparState.elo, { bookSanList });
      }
      if (!botMove) {
        sparState.busy = false;
        renderSparAll();
        return;
      }

      const res = Chess.makeMove(cur.state, botMove);
      if (!res) {
        sparState.busy = false;
        renderSparAll();
        return;
      }

      sparState.frames.push({
        ply: sparState.frames.length,
        moveNumber: cur.state.fullmove,
        turnColor: cur.state.turn,
        san: res.san,
        move: res.move,
        fen: Chess.toFEN(res.state),
        state: res.state
      });
      sparState.busy = false;
      playMoveSound(res.move, res.state, res.san);

      if (Chess.isCheckmate(res.state)) {
        finishSparGame('loss', `Checkmate (${res.san})!`, 'Coach Bot delivered Checkmate. Open Game Review to see which turning point caused it!');
        return;
      }
      if (Chess.isStalemate(res.state)) {
        finishSparGame('draw', 'Draw by Stalemate', 'Stalemate reached — no legal moves left.');
        return;
      }
      if (Chess.isInsufficientMaterial(res.state)) {
        finishSparGame('draw', 'Draw — Insufficient Material', 'Neither side has enough pieces to checkmate.');
        return;
      }
      if (presetObj.botType === 'kp_race') {
        const oppColor = sparState.playerColor === 'w' ? 'b' : 'w';
        let safeQueen = false;
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const pc = res.state.board[r][c];
            if (pc && pc.color === sparState.playerColor && pc.type === 'q') {
              if (!Chess.isSquareAttacked(res.state, Chess.coordToSq(r, c), oppColor)) {
                safeQueen = true;
              }
            }
          }
        }
        if (safeQueen) {
          finishSparGame('win', 'Pawn Promoted Safely!', 'You used Opposition to escort a Pawn safely into a Queen!');
          return;
        }
      }

      const playerKingDanger = Chess.isInCheck(res.state, sparState.playerColor);
      const coachBox = $('spar-coach-box');
      const titleEl = $('spar-coach-title');
      const msgEl = $('spar-coach-msg');
      if (titleEl && msgEl && coachBox) {
        coachBox.className = 'spar-coach-box';
        titleEl.textContent = playerKingDanger ? `Check! (${res.san})` : `Coach Bot played ${res.san}`;
        msgEl.textContent = playerKingDanger
          ? 'Your King is in Check — resolve the check safely!'
          : 'Run CCT: did that move attack any of your pieces or create a new threat?';
      }
      renderSparAll();
    } catch (_) {
      sparState.busy = false;
      renderSparAll();
    }
  }

  function scheduleSparBotReply() {
    if (sparState.botTimer) {
      clearTimeout(sparState.botTimer);
      sparState.botTimer = null;
    }
    sparState.busy = true;
    sparState.botTimer = setTimeout(() => {
      sparState.botTimer = null;
      executeSparBotReply();
    }, 320);
  }

  function startSparGame() {
    if (sparState.botTimer) {
      clearTimeout(sparState.botTimer);
      sparState.botTimer = null;
    }
    stopReviewVoice();
    const presetObj = SPAR_PRESETS[sparState.preset] || SPAR_PRESETS.full;
    if (presetObj.forceColor) {
      sparState.playerColor = presetObj.forceColor;
      if ($('spar-color')) $('spar-color').value = presetObj.forceColor;
    }
    if ($('spar-color')) $('spar-color').disabled = !!presetObj.forceColor;

    const initState = Chess.parseFEN(presetObj.fen);
    sparState.flipped = sparState.playerColor === 'b';
    sparState.selectedSq = null;
    sparState.arrows = [];
    sparState.blunderCount = 0;
    sparState.pendingBlunder = null;
    sparState.busy = false;
    sparState.finished = null;
    sparState.frames = [
      {
        ply: 0,
        moveNumber: initState.fullmove,
        turnColor: initState.turn,
        san: null,
        move: null,
        fen: presetObj.fen,
        state: initState
      }
    ];

    const coachBox = $('spar-coach-box');
    const titleEl = $('spar-coach-title');
    const msgEl = $('spar-coach-msg');
    if (coachBox && titleEl && msgEl) {
      coachBox.className = 'spar-coach-box';
      titleEl.textContent = presetObj.label;
      msgEl.textContent = presetObj.goal;
    }
    $('spar-blunder-actions')?.classList.add('hidden');
    $('spar-result-box')?.classList.add('hidden');

    renderSparAll();
    if (initState.turn !== sparState.playerColor) {
      scheduleSparBotReply();
    }
  }

  function attemptSparMove(moveInput) {
    if (sparState.finished || sparState.busy || sparState.pendingBlunder) return;
    const cur = sparState.frames[sparState.frames.length - 1];
    if (!cur || cur.state.turn !== sparState.playerColor) return;

    const beforeState = cur.state;
    const res = Chess.makeMove(beforeState, moveInput);
    if (!res) return;

    sparState.frames.push({
      ply: sparState.frames.length,
      moveNumber: beforeState.fullmove,
      turnColor: beforeState.turn,
      san: res.san,
      move: res.move,
      fen: Chess.toFEN(res.state),
      state: res.state
    });
    sparState.selectedSq = null;
    sparState.arrows = [];
    playMoveSound(res.move, res.state, res.san);

    if (Chess.isCheckmate(res.state)) {
      finishSparGame('win', `Checkmate (${res.san})!`, 'Clean victory! Review your game or play a harder tier.');
      return;
    }
    if (Chess.isStalemate(res.state)) {
      finishSparGame('draw', `Stalemate (${res.san})!`, 'Careful — you left your opponent 0 legal moves without Check. Click Rematch to practice finishing cleanly!');
      return;
    }
    if (Chess.isInsufficientMaterial(res.state)) {
      finishSparGame('draw', 'Draw — Insufficient Material', 'Insufficient pieces left to deliver Checkmate.');
      return;
    }

    if (sparState.shieldOn) {
      const blunder = Chess.checkPlayerMoveForBlunder(beforeState, res.move);
      if (blunder) {
        sparState.blunderCount++;
        sparState.pendingBlunder = blunder;
        sparState.arrows = blunder.arrows || [];
        playTone('bad');
        const coachBox = $('spar-coach-box');
        if (coachBox) coachBox.className = 'spar-coach-box blunder';
        if ($('spar-coach-title')) $('spar-coach-title').innerHTML = formatInlineText(blunder.title);
        if ($('spar-coach-msg')) $('spar-coach-msg').innerHTML = formatInlineText(blunder.message);
        $('spar-blunder-actions')?.classList.remove('hidden');
        renderSparAll();
        speakSparKeys(buildSparBlunderVoiceKeys(blunder));
        return;
      }
    }

    const coachBox = $('spar-coach-box');
    if (coachBox) coachBox.className = 'spar-coach-box safe';
    if ($('spar-coach-title')) $('spar-coach-title').textContent = `Clean move (${res.san})`;
    if ($('spar-coach-msg')) $('spar-coach-msg').textContent = 'No 1-move hanging pieces or mate threats detected. Bot thinking…';
    $('spar-blunder-actions')?.classList.add('hidden');
    renderSparAll();
    scheduleSparBotReply();
  }

  function promptSparPromotion(fromSq, toSq) {
    const overlay = $('spar-promo-overlay');
    const choices = $('spar-promo-choices');
    const cur = sparState.frames[sparState.frames.length - 1];
    if (!overlay || !choices || !cur) {
      attemptSparMove({ from: fromSq, to: toSq, promotion: 'q' });
      return;
    }
    choices.innerHTML = '';
    for (const pt of ['q', 'r', 'b', 'n']) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'promo-choice';
      btn.title = `Promote to ${Chess.PIECE_NAMES[pt]}`;
      btn.innerHTML = Pieces.getPieceSvg(cur.state.turn, pt);
      btn.addEventListener('click', () => {
        overlay.classList.add('hidden');
        attemptSparMove({ from: fromSq, to: toSq, promotion: pt });
      });
      choices.appendChild(btn);
    }
    overlay.classList.remove('hidden');
  }

  function handleSparSquareClick(sq) {
    if (sparState.finished || sparState.busy) return;
    if (sparState.pendingBlunder) {
      // Allow clicking a piece directly on the board to automatically undo the caught blunder and rethink
      stopReviewVoice();
      if (sparState.frames.length >= 2) sparState.frames.pop();
      sparState.pendingBlunder = null;
      sparState.arrows = [];
      $('spar-blunder-actions')?.classList.add('hidden');
      const coachBox = $('spar-coach-box');
      if (coachBox) coachBox.className = 'spar-coach-box';
      if ($('spar-coach-title')) $('spar-coach-title').textContent = 'Blunder Taken Back — Pick a Safer Move';
      if ($('spar-coach-msg')) $('spar-coach-msg').textContent = 'Scan Checks, Captures, and Threats before confirming your next move.';
    }
    const cur = sparState.frames[sparState.frames.length - 1];
    if (!cur || cur.state.turn !== sparState.playerColor) return;

    const legal = Chess.getLegalMoves(cur.state);
    const coord = Chess.sqToCoord(sq);
    const piece = cur.state.board[coord.r][coord.c];

    if (sparState.selectedSq) {
      if (sparState.selectedSq === sq) {
        sparState.selectedSq = null;
        renderSparAll();
        return;
      }
      const cands = legal.filter((m) => m.from === sparState.selectedSq && m.to === sq);
      if (cands.length > 0) {
        if (cands.some((m) => m.promotion)) {
          promptSparPromotion(sparState.selectedSq, sq);
        } else {
          attemptSparMove(cands[0]);
        }
        return;
      }
    }

    sparState.selectedSq = piece && piece.color === sparState.playerColor ? sq : null;
    renderSparAll();
  }

  function renderSparAll() {
    const cur = sparState.frames[sparState.frames.length - 1];
    if (!cur) return;
    const legal =
      !sparState.finished && !sparState.busy && !sparState.pendingBlunder && cur.state.turn === sparState.playerColor
        ? Chess.getLegalMoves(cur.state)
        : [];

    renderBoard($('spar-board'), {
      state: cur.state,
      flipped: sparState.flipped,
      selectedSq: sparState.selectedSq,
      lastMove: cur.move ? { from: cur.move.from, to: cur.move.to } : null,
      legalMoves: legal,
      onSquareClick: handleSparSquareClick
    });
    drawArrows($('spar-arrows'), sparState.arrows, sparState.flipped);
    updateTurnAndMaterialBadges($('spar-turn-badge'), $('spar-material-badge'), cur.state, sparState.playerColor);

    const moveList = $('spar-move-list');
    if (moveList) {
      moveList.innerHTML = '';
      for (let i = 1; i < sparState.frames.length; i++) {
        const f = sparState.frames[i];
        const chip = document.createElement('span');
        chip.className = i === sparState.frames.length - 1 ? 'move-chip active' : 'move-chip';
        const prefix = f.turnColor === 'w' ? `${f.moveNumber}. ` : '';
        chip.textContent = `${prefix}${f.san}`;
        moveList.appendChild(chip);
      }
      moveList.scrollTop = moveList.scrollHeight;
    }

    const resBox = $('spar-result-box');
    const resText = $('spar-result-text');
    if (resBox && resText) {
      if (sparState.finished) {
        resBox.classList.remove('hidden');
        resBox.className =
          sparState.finished.type === 'win'
            ? 'feedback-box success'
            : sparState.finished.type === 'loss'
              ? 'feedback-box error'
              : 'feedback-box warn';
        resText.textContent = `${sparState.finished.title} — ${sparState.finished.reason}`;
      } else {
        resBox.classList.add('hidden');
      }
    }

    const shBtn = $('spar-shield-btn');
    const shLbl = $('spar-shield-label');
    if (shBtn) shBtn.classList.toggle('on', sparState.shieldOn);
    if (shLbl) shLbl.textContent = sparState.shieldOn ? 'Blunder Shield: ON' : 'Blunder Shield: OFF';

    const vBtn = $('spar-voice-btn');
    const vLbl = $('spar-voice-label');
    if (vBtn) vBtn.classList.toggle('on', sparState.voiceOn);
    if (vLbl) vLbl.textContent = sparState.voiceOn ? 'Voice: ON' : 'Voice: OFF';

    const undoBtn = $('spar-undo-btn');
    if (undoBtn) undoBtn.disabled = sparState.frames.length < 2 || sparState.busy;

    const tagEl = $('spar-mode-tag');
    if (tagEl) {
      const cleanWins = (appState.streak && appState.streak.cleanGames) || 0;
      tagEl.textContent = `Blunder Shield · ${cleanWins} Clean Win${cleanWins === 1 ? '' : 's'}`;
    }

    const planEl = $('spar-opening-plan');
    if (planEl) {
      const steps = getOpeningRepertoireProgress(sparState.frames, sparState.preset, sparState.playerColor);
      if (steps && steps.length) {
        planEl.classList.remove('hidden');
        planEl.innerHTML = steps
          .map((s) => `<span class="plan-chip ${s.done ? 'done' : ''}">${s.done ? '✓ ' : ''}${escapeHtml(s.label)}</span>`)
          .join('');
      } else {
        planEl.classList.add('hidden');
        planEl.innerHTML = '';
      }
    }
  }

  function bindSparControls() {
    $('spar-preset')?.addEventListener('change', (e) => {
      sparState.preset = e.target.value || 'full';
      startSparGame();
    });
    $('spar-elo')?.addEventListener('change', (e) => {
      sparState.elo = Number(e.target.value) || 600;
    });
    $('spar-color')?.addEventListener('change', (e) => {
      sparState.playerColor = e.target.value === 'b' ? 'b' : 'w';
      startSparGame();
    });
    $('spar-new-btn')?.addEventListener('click', startSparGame);
    $('spar-again-btn')?.addEventListener('click', startSparGame);
    $('spar-flip-btn')?.addEventListener('click', () => {
      sparState.flipped = !sparState.flipped;
      renderSparAll();
    });
    $('spar-shield-btn')?.addEventListener('click', () => {
      sparState.shieldOn = !sparState.shieldOn;
      renderSparAll();
    });
    $('spar-voice-btn')?.addEventListener('click', () => {
      sparState.voiceOn = !sparState.voiceOn;
      if (!sparState.voiceOn) stopReviewVoice();
      renderSparAll();
    });
    $('spar-undo-btn')?.addEventListener('click', () => {
      if (sparState.busy || sparState.frames.length < 2) return;
      stopReviewVoice();
      sparState.finished = null;
      if (sparState.pendingBlunder) {
        sparState.pendingBlunder = null;
        sparState.frames.pop();
      } else {
        while (sparState.frames.length > 1) {
          sparState.frames.pop();
          const top = sparState.frames[sparState.frames.length - 1];
          if (top && top.state.turn === sparState.playerColor) break;
        }
      }
      sparState.arrows = [];
      $('spar-blunder-actions')?.classList.add('hidden');
      renderSparAll();
    });
    $('spar-rethink-btn')?.addEventListener('click', () => {
      if (!sparState.pendingBlunder || sparState.frames.length < 2) return;
      stopReviewVoice();
      sparState.frames.pop();
      sparState.pendingBlunder = null;
      sparState.arrows = [];
      $('spar-blunder-actions')?.classList.add('hidden');
      const coachBox = $('spar-coach-box');
      if (coachBox) coachBox.className = 'spar-coach-box';
      if ($('spar-coach-title')) $('spar-coach-title').textContent = 'Good Pause! Choose a Safer Move';
      if ($('spar-coach-msg')) $('spar-coach-msg').textContent = 'Check undefended pieces and opponent replies, then play your safer alternative.';
      renderSparAll();
    });
    $('spar-ignore-btn')?.addEventListener('click', () => {
      if (!sparState.pendingBlunder) return;
      stopReviewVoice();
      sparState.pendingBlunder = null;
      sparState.arrows = [];
      $('spar-blunder-actions')?.classList.add('hidden');
      renderSparAll();
      scheduleSparBotReply();
    });
    $('spar-hint-btn')?.addEventListener('click', () => {
      if (sparState.finished || sparState.busy) return;
      const cur = sparState.frames[sparState.frames.length - 1];
      if (!cur || cur.state.turn !== sparState.playerColor) return;
      const coachMove = Chess.chooseCoachBotMove(cur.state, 800, { deterministic: true });
      if (!coachMove) return;
      const san = Chess.moveToSAN(cur.state, coachMove);
      sparState.arrows = [{ from: coachMove.from, to: coachMove.to, color: 'green' }];
      const coachBox = $('spar-coach-box');
      if (coachBox) coachBox.className = 'spar-coach-box safe';
      if ($('spar-coach-title')) $('spar-coach-title').textContent = `Coach Suggestion: ${san}`;
      if ($('spar-coach-msg')) $('spar-coach-msg').textContent = `Look at ${san} (${coachMove.from} → ${coachMove.to}) — highlighted in green on the board.`;
      renderSparAll();
    });
    $('spar-to-review-btn')?.addEventListener('click', () => {
      if (sparState.frames.length < 2) return;
      const resStr =
        sparState.finished && sparState.finished.type === 'win'
          ? sparState.playerColor === 'w' ? '1-0' : '0-1'
          : sparState.finished && sparState.finished.type === 'loss'
            ? sparState.playerColor === 'w' ? '0-1' : '1-0'
            : sparState.finished && sparState.finished.type === 'draw'
              ? '1/2-1/2'
              : '*';
      const pgn = Chess.framesToPGN(sparState.frames, {
        Event: SPAR_PRESETS[sparState.preset]?.label || 'Coach Spar',
        White: sparState.playerColor === 'w' ? 'You' : `Coach Bot ${sparState.elo}`,
        Black: sparState.playerColor === 'b' ? 'You' : `Coach Bot ${sparState.elo}`,
        Result: resStr
      });
      if ($('pgn-input')) $('pgn-input').value = pgn;
      switchMainTab('review');
      loadPgnIntoReview(pgn, sparState.playerColor, { userAction: true });
    });
  }

  // -------------------- 2-Minute Diagnostic Level Placement Check --------------------
  const PLACEMENT_TESTS = [
    {
      phase: 1,
      tierLabel: 'Checkpoint 1 · 100–400 Elo (Board Vision)',
      fen: 'r1bqkbnr/pppp1ppp/8/4p1q1/4P3/2NP4/PPP2PPP/R1BQKBNR w KQkq - 0 4',
      color: 'w',
      question: 'Spot the FREE undefended piece across the board — what should White play?',
      acceptedMoves: ['c1g5']
    },
    {
      phase: 1,
      tierLabel: 'Checkpoint 2 · 100–400 Elo (Checkmate Pattern)',
      fen: '6k1/5ppp/8/8/8/8/8/2R3K1 w - - 0 1',
      color: 'w',
      question: 'Deliver Checkmate in 1 move cleanly.',
      acceptedMoves: ['c1c8']
    },
    {
      phase: 1,
      tierLabel: 'Checkpoint 3 · 400–600 Elo (Stop Early Traps)',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
      color: 'b',
      question: 'White threatens Qxf7#! Play the accurate defense that saves f7 AND hits the Queen.',
      acceptedMoves: ['g7g6']
    },
    {
      phase: 2,
      tierLabel: 'Checkpoint 4 · 600–800 Elo (Knight Fork)',
      fen: 'r3k3/pp3ppp/8/1N6/8/8/PPP2PPP/4K3 w - - 0 1',
      color: 'w',
      question: 'Win material with a double attack (King + Rook fork)!',
      acceptedMoves: ['b5c7']
    },
    {
      phase: 2,
      tierLabel: 'Checkpoint 5 · 600–800 Elo (Remove the Defender / Pin)',
      fen: '2r3k1/5ppp/2n5/8/B7/8/2R5/6K1 w - - 0 1',
      color: 'w',
      question: 'Black’s Knight on c6 is pinned by your c2 Rook! Win material immediately.',
      acceptedMoves: ['a4c6']
    },
    {
      phase: 3,
      tierLabel: 'Checkpoint 6 · 800–1000 Elo (King & Pawn Opposition)',
      fen: '8/7k/8/6K1/6P1/8/8/8 w - - 0 1',
      color: 'w',
      question: 'Shoulder the Black King away and secure promotion! What is White’s best King move?',
      acceptedMoves: ['g5f6']
    }
  ];

  const placeState = {
    open: false,
    idx: 0,
    score: 0,
    selectedSq: null,
    recommendedDay: 1,
    timer: null
  };

  function gradePlacementScore(score) {
    if (score >= 6) {
      return { day: 23, elo: '800–1000 Elo', title: 'Phase 3 Ready (Day 23 Start)', desc: 'Sharp calculation and endgame instincts! Start directly at Day 23 for Rook strategy & endgames (all earlier days remain available).' };
    }
    if (score >= 5) {
      return { day: 15, elo: '600–800 Elo', title: 'Phase 2 Recommended (Day 15 Start)', desc: 'Clean 1-move safety! Start at Day 15 to master 2-move calculation, overloads, and K+Q conversion.' };
    }
    if (score >= 3) {
      return { day: 8, elo: '400–600 Elo', title: 'Phase 1 Week 2 (Day 8 Start)', desc: 'You catch basic threats, and now need Knight forks, pins, and ladder mate consistency. Start at Day 8!' };
    }
    return { day: 1, elo: '100–400 Elo', title: 'Phase 1 Foundation (Day 1 Start)', desc: 'Starting on Day 1 gives you the highest ROI: edge-to-edge scanning, defender counting, and eliminating 1-move blunders fast.' };
  }

  function advancePlacementOrFinish() {
    if (placeState.timer) {
      clearTimeout(placeState.timer);
      placeState.timer = null;
    }
    placeState.selectedSq = null;
    if (placeState.idx + 1 < PLACEMENT_TESTS.length) {
      placeState.idx++;
      renderPlacementTest();
      return;
    }
    const res = gradePlacementScore(placeState.score);
    placeState.recommendedDay = res.day;
    $('place-body')?.classList.add('hidden');
    $('place-finish-box')?.classList.remove('hidden');
    if ($('place-progress')) $('place-progress').textContent = `Completed (${placeState.score}/${PLACEMENT_TESTS.length})`;
    if ($('place-result-title')) $('place-result-title').textContent = res.title;
    if ($('place-score-badge')) $('place-score-badge').textContent = `${placeState.score}/6 · Est. ${res.elo}`;
    if ($('place-result-desc')) $('place-result-desc').textContent = res.desc;
    if ($('place-apply-btn')) $('place-apply-btn').textContent = `Jump to Day ${res.day} & Unlock Earlier Days`;
  }

  function handlePlacementSqClick(sq) {
    if (placeState.timer) return;
    const q = PLACEMENT_TESTS[placeState.idx];
    if (!q) return;
    const st = Chess.parseFEN(q.fen);
    const legal = Chess.getLegalMoves(st);
    const coord = Chess.sqToCoord(sq);
    const piece = st.board[coord.r][coord.c];

    if (placeState.selectedSq) {
      if (placeState.selectedSq === sq) {
        placeState.selectedSq = null;
        renderPlacementTest();
        return;
      }
      const cand = legal.find((m) => m.from === placeState.selectedSq && m.to === sq);
      if (cand) {
        const uci = cand.from + cand.to + (cand.promotion || '');
        const ok = q.acceptedMoves.includes(uci);
        if (ok) placeState.score++;
        const statusEl = $('place-status');
        if (statusEl) {
          statusEl.className = ok ? 'feedback-box success' : 'feedback-box warn';
          statusEl.textContent = ok
            ? `Correct (${Chess.moveToSAN(st, cand)})! Next checkpoint…`
            : `Not the top idea (${Chess.moveToSAN(st, cand)}) — advancing to next checkpoint…`;
          statusEl.classList.remove('hidden');
        }
        playTone(ok ? 'good' : 'bad');
        placeState.timer = setTimeout(advancePlacementOrFinish, 800);
        return;
      }
    }

    placeState.selectedSq = piece && piece.color === st.turn ? sq : null;
    renderPlacementTest();
  }

  function renderPlacementTest() {
    const q = PLACEMENT_TESTS[placeState.idx];
    if (!q) return;
    $('place-body')?.classList.remove('hidden');
    $('place-finish-box')?.classList.add('hidden');
    $('place-status')?.classList.add('hidden');
    if ($('place-progress')) $('place-progress').textContent = `Question ${placeState.idx + 1} / ${PLACEMENT_TESTS.length}`;
    if ($('place-phase-tag')) $('place-phase-tag').textContent = q.tierLabel;
    if ($('place-question')) $('place-question').innerHTML = formatInlineText(q.question);

    const st = Chess.parseFEN(q.fen);
    const flipped = q.color === 'b';
    renderBoard($('place-board'), {
      state: st,
      flipped,
      selectedSq: placeState.selectedSq,
      legalMoves: Chess.getLegalMoves(st),
      onSquareClick: handlePlacementSqClick
    });
    drawArrows($('place-arrows'), [], flipped);
  }

  function openPlacementModal() {
    placeState.open = true;
    placeState.idx = 0;
    placeState.score = 0;
    placeState.selectedSq = null;
    if (placeState.timer) {
      clearTimeout(placeState.timer);
      placeState.timer = null;
    }
    $('placement-modal')?.classList.remove('hidden');
    renderPlacementTest();
  }

  function closePlacementModal() {
    placeState.open = false;
    if (placeState.timer) {
      clearTimeout(placeState.timer);
      placeState.timer = null;
    }
    $('placement-modal')?.classList.add('hidden');
  }

  function bindPlacementControls() {
    $('open-placement-btn')?.addEventListener('click', openPlacementModal);
    $('place-close-btn')?.addEventListener('click', closePlacementModal);
    $('place-skip-btn')?.addEventListener('click', advancePlacementOrFinish);
    $('place-retry-btn')?.addEventListener('click', openPlacementModal);
    $('place-apply-btn')?.addEventListener('click', () => {
      const targetDay = placeState.recommendedDay || 1;
      appState.placementLevel = targetDay;
      saveState();
      closePlacementModal();
      switchMainTab('daily');
      selectDay(targetDay);
    });
    $('placement-modal')?.addEventListener('click', (e) => {
      if (e.target === $('placement-modal')) closePlacementModal();
    });
  }

  function bindReviewControls() {
    // Populate sample selector
    const sel = $('sample-pgn-select');
    if (sel) {
      sel.innerHTML = '';
      Curriculum.SAMPLE_PGNS.forEach((sp, i) => {
        const opt = document.createElement('option');
        opt.value = sp.id;
        opt.textContent = sp.title;
        if (i === 0) opt.selected = true;
        sel.appendChild(opt);
      });
    }

    if ($('api-site')) $('api-site').value = appState.reviewSite || 'chesscom';
    if ($('api-username')) $('api-username').value = appState.reviewUsername || '';

    $('rev-seg-report')?.addEventListener('click', () => setReviewSubTab('report'));
    $('rev-seg-import')?.addEventListener('click', () => setReviewSubTab('import'));
    $('rev-seg-log')?.addEventListener('click', () => setReviewSubTab('log'));

    $('review-auto-voice-btn')?.addEventListener('click', () => {
      appState.settings.reviewAutoVoice = !(appState.settings.reviewAutoVoice !== false);
      saveState();
      syncSettingsUI();
      if (!appState.settings.reviewAutoVoice) {
        stopReviewVoice();
      } else {
        const cIdx = reviewState.callouts.findIndex((c) => c.ply === reviewState.ply);
        if (cIdx !== -1) speakReviewCalloutAt(cIdx, false);
      }
    });

    $('load-sample-btn')?.addEventListener('click', () => {
      const id = $('sample-pgn-select')?.value;
      const sample = Curriculum.SAMPLE_PGNS.find((s) => s.id === id) || Curriculum.SAMPLE_PGNS[0];
      if (!sample) return;
      if ($('pgn-input')) $('pgn-input').value = sample.pgn;
      loadPgnIntoReview(sample.pgn, sample.perspective, { userAction: true });
    });

    $('api-fetch-btn')?.addEventListener('click', fetchPublicGames);
    $('api-dna-btn')?.addEventListener('click', scanPublicBlunderDna);
    $('api-username')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        fetchPublicGames();
      }
    });

    $('review-voice-btn')?.addEventListener('click', () => {
      if (reviewVoiceActive) {
        stopReviewVoice();
      } else if (reviewState.callouts.length > 0) {
        speakReviewCalloutAt(0, true);
      }
    });

    $('parse-pgn-btn')?.addEventListener('click', () => {
      const txt = $('pgn-input')?.value || '';
      loadPgnIntoReview(txt, null, { userAction: true });
    });

    $('review-perspective')?.addEventListener('change', () => {
      const txt = $('pgn-input')?.value || '';
      if (txt.trim()) loadPgnIntoReview(txt, null, { userAction: true });
    });

    $('save-blunder-btn')?.addEventListener('click', saveCurrentPlyToBlunderDeck);

    $('review-preview-best-btn')?.addEventListener('click', (e) => {
      const p = Number(e.currentTarget?.dataset?.targetPly || reviewState.previewBestForPly || reviewState.ply);
      if (p >= 1) previewBetterMoveAtPly(p);
    });

    $('review-flip-btn')?.addEventListener('click', () => {
      reviewState.flipped = !reviewState.flipped;
      renderReviewBoard();
    });

    $('rev-start')?.addEventListener('click', () => {
      stepReviewToPly(0, { silent: true });
    });
    $('rev-prev')?.addEventListener('click', () => {
      stepReviewToPly(reviewState.ply - 1);
    });
    $('rev-next')?.addEventListener('click', () => {
      stepReviewToPly(reviewState.ply + 1);
    });
    $('rev-end')?.addEventListener('click', () => {
      const maxPly = reviewState.parsed ? reviewState.parsed.frames.length - 1 : 0;
      stepReviewToPly(maxPly);
    });

    document.addEventListener('keydown', (e) => {
      const modal = $('voice-studio-modal');
      const placeModal = $('placement-modal');
      const syncModal = $('sync-modal');
      if (
        (modal && !modal.classList.contains('hidden')) ||
        (placeModal && !placeModal.classList.contains('hidden')) ||
        (syncModal && !syncModal.classList.contains('hidden'))
      ) return;
      const reviewView = $('view-review');
      if (!reviewView || !reviewView.classList.contains('active')) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target;
      const tag = (target && target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (target && target.isContentEditable)) return;
      if (tag === 'SELECT') return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepReviewToPly(reviewState.ply - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepReviewToPly(reviewState.ply + 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        stepReviewToPly(0, { silent: true });
      } else if (e.key === 'End') {
        e.preventDefault();
        const maxPly = reviewState.parsed ? reviewState.parsed.frames.length - 1 : 0;
        stepReviewToPly(maxPly);
      }
    });

    $('save-focus-btn')?.addEventListener('click', () => {
      appState.focusChecklist = {
        center: !!$('chk-center')?.checked,
        rush: !!$('chk-rush')?.checked,
        firstBlunder: !!$('chk-first-blunder')?.checked,
        note: ($('next-games-focus')?.value || '').trim() || DEFAULT_STATE.focusChecklist.note
      };
      saveState();
      syncFocusChecklistUI();
      const saved = $('focus-saved-msg');
      if (saved) {
        saved.textContent = 'Focus saved!';
        saved.classList.remove('hidden');
        setTimeout(() => saved.classList.add('hidden'), 2000);
      }
    });

    // Load default Sample 1 cleanly on init so Game Review isn't empty on first click
    const defSample = Curriculum.SAMPLE_PGNS[0];
    if (defSample) {
      if ($('pgn-input')) $('pgn-input').value = defSample.pgn;
      loadPgnIntoReview(defSample.pgn, defSample.perspective);
    }
  }

  // -------------------- Printable Pre-Move Card --------------------
  function syncFocusChecklistUI() {
    const fc = appState.focusChecklist || DEFAULT_STATE.focusChecklist;
    if ($('chk-center')) $('chk-center').checked = !!fc.center;
    if ($('chk-rush')) $('chk-rush').checked = !!fc.rush;
    if ($('chk-first-blunder')) $('chk-first-blunder').checked = !!fc.firstBlunder;
    if ($('next-games-focus')) $('next-games-focus').value = fc.note || '';
    if ($('card-focus-text')) $('card-focus-text').textContent = fc.note || DEFAULT_STATE.focusChecklist.note;
  }

  function bindCardControls() {
    $('print-card-btn')?.addEventListener('click', () => {
      if (root.print) root.print();
    });
  }

  // -------------------- Human Coach Voice Studio --------------------
  const vsState = {
    open: false,
    filter: 'all', // 'all' | 'unrecorded' | String(dayNum)
    selectedKey: 'd01-s1',
    recorder: null,
    stream: null,
    chunks: [],
    timerInterval: null,
    startedAt: 0,
    previewAudio: null
  };

  function buildPronunciationGuide(title, caption) {
    const raw = `${title || ''}. ${caption || ''}`;
    const cleaned = raw.replace(/`([^`]+)`/g, (_, inner) => humanizeChessSpeech(inner));
    return cleaned.replace(
      /(?<![A-Za-z0-9_])((?:\d+\.{1,3}\s*|\.{3}\s*)?(?:O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8](?:=[QRNB])?|[a-h]x[a-h][1-8](?:=[QRNB])?|[a-h][1-8](?:=[QRNB])?)(?:[+#]{1,2})?(?:[?!]{1,2})?)(?![A-Za-z0-9_/-])/g,
      (tok) => humanizeChessSpeech(tok)
    );
  }

  function pickRecorderMime() {
    if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
    const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    for (const m of candidates) {
      if (MediaRecorder.isTypeSupported(m)) return m;
    }
    return '';
  }

  function extFromMime(mime, origName) {
    if (origName && origName.includes('.')) {
      const ext = origName.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '');
      if (ext) return ext;
    }
    const m = String(mime || '').toLowerCase();
    if (m.includes('mp4') || m.includes('m4a')) return 'm4a';
    if (m.includes('mpeg') || m.includes('mp3')) return 'mp3';
    if (m.includes('ogg')) return 'ogg';
    if (m.includes('wav')) return 'wav';
    return 'webm';
  }

  function setStudioStatus(msg, isErr) {
    const el = $('vs-status');
    if (!el) return;
    if (!msg) {
      el.classList.add('hidden');
      el.textContent = '';
      return;
    }
    el.className = isErr ? 'vs-status err' : 'vs-status';
    el.textContent = msg;
  }

  function stopStudioPreviewAudio() {
    if (vsState.previewAudio) {
      try {
        vsState.previewAudio.pause();
        vsState.previewAudio.currentTime = 0;
      } catch (_) {}
      vsState.previewAudio = null;
    }
    const playBtn = $('vs-play-btn');
    if (playBtn) playBtn.innerHTML = `${iconHtml('play')} Play Clip`;
  }

  function stopStudioRecorderIfRunning(discard) {
    if (vsState.timerInterval) {
      clearInterval(vsState.timerInterval);
      vsState.timerInterval = null;
    }
    $('vs-rec-timer')?.classList.add('hidden');
    const recBtn = $('vs-rec-btn');
    if (recBtn) {
      recBtn.classList.remove('recording');
      recBtn.innerHTML = `${iconHtml('mic')} <span id="vs-rec-label">Record Mic</span>`;
    }
    if (vsState.recorder) {
      if (discard) vsState.recorder.onstop = null;
      if (vsState.recorder.state === 'recording') {
        try { vsState.recorder.stop(); } catch (_) {}
      }
      vsState.recorder = null;
    }
    if (vsState.stream) {
      vsState.stream.getTracks().forEach((t) => { try { t.stop(); } catch (_) {} });
      vsState.stream = null;
    }
  }

  function renderVoiceStudio() {
    const allMeta = getAllLessonStepsMeta();
    let current = allMeta.find((m) => m.key === vsState.selectedKey) || allMeta[0];
    if (!current) return;
    vsState.selectedKey = current.key;

    updateVoiceCountUI();

    const filterSel = $('vs-day-filter');
    if (filterSel && !filterSel.options.length) {
      filterSel.innerHTML =
        '<option value="all">All 30 Days (91 Steps)</option>' +
        '<option value="unrecorded">Unrecorded Steps Only</option>' +
        Curriculum.DAYS.map((d) => `<option value="${d.day}">Day ${d.day}: ${escapeHtml(d.title)}</option>`).join('');
    }
    if (filterSel) filterSel.value = vsState.filter;

    const curIdx = allMeta.findIndex((m) => m.key === current.key);
    if ($('vs-prev-step-btn')) $('vs-prev-step-btn').disabled = curIdx <= 0;
    if ($('vs-next-step-btn')) $('vs-next-step-btn').disabled = curIdx >= allMeta.length - 1;

    const clip = getClipSourceForStep(current.day, current.stepIdx);
    $('vs-step-label').textContent = `Day ${current.day} · Step ${current.stepIdx + 1}/${current.stepCount} (${current.key})`;
    $('vs-clip-source').textContent = clip
      ? clip.kind === 'local'
        ? `Recorded in browser (${clip.filename})`
        : `Loaded from ${clip.url}`
      : 'Not recorded yet';
    $('vs-step-title').innerHTML = formatInlineText(current.step.title || '');
    $('vs-step-script').innerHTML = formatInlineText(current.step.caption || '');
    $('vs-step-read-aloud').textContent = 'Read naturally: "' + buildPronunciationGuide(current.step.title, current.step.caption) + '"';

    if ($('vs-play-btn')) $('vs-play-btn').disabled = !clip;
    if ($('vs-del-btn')) $('vs-del-btn').disabled = !voiceClipMap.has(current.key);

    const listEl = $('vs-step-list');
    if (listEl) {
      listEl.innerHTML = '';
      const filtered = allMeta.filter((m) => {
        if (vsState.filter === 'unrecorded') return !getClipSourceForStep(m.day, m.stepIdx);
        if (vsState.filter !== 'all') return m.day === Number(vsState.filter);
        return true;
      });
      if (!filtered.length) {
        listEl.innerHTML = '<div class="stat-summary" style="padding:12px;">All matching steps already have recordings!</div>';
      } else {
        for (const m of filtered) {
          const itemClip = getClipSourceForStep(m.day, m.stepIdx);
          const row = document.createElement('button');
          row.type = 'button';
          row.className = 'vs-step-row';
          if (m.key === current.key) row.classList.add('active');
          const statusTxt = itemClip ? (itemClip.kind === 'local' ? 'Recorded' : 'Pack Audio') : 'Missing';
          row.innerHTML = `
            <span><strong>Day ${m.day} · Step ${m.stepIdx + 1}</strong> — ${escapeHtml(m.step.title || '')}</span>
            <span class="vs-row-badge ${itemClip ? 'ok' : ''}">${statusTxt}</span>
          `;
          row.addEventListener('click', () => {
            stopStudioPreviewAudio();
            stopStudioRecorderIfRunning(true);
            setStudioStatus('', false);
            vsState.selectedKey = m.key;
            renderVoiceStudio();
          });
          listEl.appendChild(row);
        }
      }
    }
  }

  function openVoiceStudio(dayNum, stepIdx) {
    stopLessonMedia();
    vsState.open = true;
    vsState.selectedKey = lessonStepKey(dayNum || 1, stepIdx || 0);
    setStudioStatus('', false);
    $('voice-studio-modal')?.classList.remove('hidden');
    renderVoiceStudio();
  }

  function closeVoiceStudio() {
    stopStudioPreviewAudio();
    stopStudioRecorderIfRunning(true);
    vsState.open = false;
    $('voice-studio-modal')?.classList.add('hidden');
    syncLessonMediaButtons();
  }

  function bindVoiceStudioControls() {
    $('vs-close-btn')?.addEventListener('click', closeVoiceStudio);
    $('voice-studio-modal')?.addEventListener('click', (e) => {
      if (e.target === $('voice-studio-modal')) closeVoiceStudio();
    });

    $('vs-day-filter')?.addEventListener('change', (e) => {
      vsState.filter = e.target.value;
      renderVoiceStudio();
    });

    $('vs-prev-step-btn')?.addEventListener('click', () => {
      const allMeta = getAllLessonStepsMeta();
      const idx = allMeta.findIndex((m) => m.key === vsState.selectedKey);
      if (idx > 0) {
        stopStudioPreviewAudio();
        stopStudioRecorderIfRunning(true);
        vsState.selectedKey = allMeta[idx - 1].key;
        renderVoiceStudio();
      }
    });

    $('vs-next-step-btn')?.addEventListener('click', () => {
      const allMeta = getAllLessonStepsMeta();
      const idx = allMeta.findIndex((m) => m.key === vsState.selectedKey);
      if (idx >= 0 && idx < allMeta.length - 1) {
        stopStudioPreviewAudio();
        stopStudioRecorderIfRunning(true);
        vsState.selectedKey = allMeta[idx + 1].key;
        renderVoiceStudio();
      }
    });

    $('vs-next-unrec-btn')?.addEventListener('click', () => {
      const allMeta = getAllLessonStepsMeta();
      const start = Math.max(0, allMeta.findIndex((m) => m.key === vsState.selectedKey) + 1);
      const hit =
        allMeta.slice(start).find((m) => !getClipSourceForStep(m.day, m.stepIdx)) ||
        allMeta.find((m) => !getClipSourceForStep(m.day, m.stepIdx));
      if (!hit) {
        setStudioStatus('All 91 steps already have audio! Ready to Download Voice Pack (.zip).', false);
        return;
      }
      stopStudioPreviewAudio();
      stopStudioRecorderIfRunning(true);
      vsState.selectedKey = hit.key;
      renderVoiceStudio();
    });

    $('vs-rec-btn')?.addEventListener('click', async () => {
      if (vsState.recorder && vsState.recorder.state === 'recording') {
        stopStudioRecorderIfRunning(false);
        return;
      }
      stopStudioPreviewAudio();
      setStudioStatus('', false);
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        setStudioStatus('Microphone recording is not supported in this browser context. Use Upload Audio instead, or open over localhost / HTTPS.', true);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        vsState.stream = stream;
        const mime = pickRecorderMime();
        const mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        vsState.recorder = mr;
        vsState.chunks = [];
        const targetKey = vsState.selectedKey;

        mr.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) vsState.chunks.push(ev.data);
        };
        mr.onstop = async () => {
          const actualMime = mr.mimeType || mime || 'audio/webm';
          const blob = new Blob(vsState.chunks, { type: actualMime });
          if (stream) stream.getTracks().forEach((t) => { try { t.stop(); } catch (_) {} });
          vsState.stream = null;
          vsState.recorder = null;
          if (vsState.timerInterval) {
            clearInterval(vsState.timerInterval);
            vsState.timerInterval = null;
          }
          $('vs-rec-timer')?.classList.add('hidden');
          const recBtn = $('vs-rec-btn');
          if (recBtn) {
            recBtn.classList.remove('recording');
            recBtn.innerHTML = `${iconHtml('mic')} <span id="vs-rec-label">Record Mic</span>`;
          }
          if (blob.size < 200) {
            setStudioStatus('Recording was too short or silent. Try speaking cleanly for 2+ seconds.', true);
            return;
          }
          const ext = extFromMime(actualMime, '');
          const filename = `${targetKey}.${ext}`;
          await saveVoiceClipToDB({ key: targetKey, blob, mime: actualMime, filename, updatedAt: Date.now() });
          setStudioStatus(`Saved human voice for ${targetKey} (${(blob.size / 1024).toFixed(1)} KB)!`, false);
          renderVoiceStudio();
        };

        mr.start(100);
        vsState.startedAt = Date.now();
        const recBtn = $('vs-rec-btn');
        if (recBtn) {
          recBtn.classList.add('recording');
          recBtn.innerHTML = `${iconHtml('pause')} <span id="vs-rec-label">Stop & Save</span>`;
        }
        const timerEl = $('vs-rec-timer');
        if (timerEl) {
          timerEl.textContent = '0:00';
          timerEl.classList.remove('hidden');
          vsState.timerInterval = setInterval(() => {
            const sec = Math.floor((Date.now() - vsState.startedAt) / 1000);
            const m = Math.floor(sec / 60);
            const s = String(sec % 60).padStart(2, '0');
            timerEl.textContent = `${m}:${s}`;
          }, 250);
        }
      } catch (err) {
        stopStudioRecorderIfRunning(true);
        setStudioStatus('Microphone permission denied or unavailable. Allow mic access or click Upload Audio for phone recordings.', true);
      }
    });

    $('vs-play-btn')?.addEventListener('click', () => {
      if (vsState.previewAudio) {
        stopStudioPreviewAudio();
        return;
      }
      const allMeta = getAllLessonStepsMeta();
      const cur = allMeta.find((m) => m.key === vsState.selectedKey);
      if (!cur) return;
      const clip = getClipSourceForStep(cur.day, cur.stepIdx);
      if (!clip || typeof Audio === 'undefined') return;
      const audio = new Audio(clip.url);
      vsState.previewAudio = audio;
      const playBtn = $('vs-play-btn');
      if (playBtn) playBtn.innerHTML = `${iconHtml('pause')} Stop`;
      audio.onended = stopStudioPreviewAudio;
      audio.onerror = () => {
        stopStudioPreviewAudio();
        setStudioStatus('Could not play this audio clip.', true);
      };
      audio.play().catch(stopStudioPreviewAudio);
    });

    $('vs-upload-btn')?.addEventListener('click', () => $('vs-upload-input')?.click());
    $('vs-upload-input')?.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      const targetKey = vsState.selectedKey;
      const ext = extFromMime(file.type, file.name);
      const filename = `${targetKey}.${ext}`;
      await saveVoiceClipToDB({
        key: targetKey,
        blob: file,
        mime: file.type || 'audio/mpeg',
        filename,
        updatedAt: Date.now()
      });
      setStudioStatus(`Uploaded ${file.name} as ${filename} (${(file.size / 1024).toFixed(1)} KB)!`, false);
      renderVoiceStudio();
    });

    $('vs-del-btn')?.addEventListener('click', async () => {
      stopStudioPreviewAudio();
      await deleteVoiceClipFromDB(vsState.selectedKey);
      setStudioStatus(`Deleted local recording for ${vsState.selectedKey}.`, false);
      renderVoiceStudio();
    });

    $('vs-export-btn')?.addEventListener('click', async () => {
      if (!voiceClipMap.size && !Object.keys(AudioManifest || {}).length) {
        setStudioStatus('Record or upload at least 1 lesson clip before exporting your Vercel pack.', true);
        return;
      }
      setStudioStatus('Building anti-blunder-voice-pack.zip...', false);
      const manifestOut = { ...(AudioManifest || {}) };
      const zipEntries = [];

      for (const rec of voiceClipMap.values()) {
        const buf = new Uint8Array(await rec.blob.arrayBuffer());
        manifestOut[rec.key] = `audio/${rec.filename}`;
        zipEntries.push({ name: rec.filename, data: buf });
      }

      const manifestStr = generateManifestJs(manifestOut);
      zipEntries.unshift({ name: 'manifest.js', data: encodeUtf8(manifestStr) });

      const readmeStr =
        'Anti-Blunder Chess — Human Voice Pack\n' +
        '=====================================\n\n' +
        'How to publish your real voice to Vercel:\n' +
        '1. Extract ALL files from this zip directly into your `anti-blunder-chess/audio/` folder\n' +
        '   (replacing the empty `audio/manifest.js`).\n' +
        '2. Upload/push the `anti-blunder-chess/` folder to Vercel or Netlify Drop.\n' +
        'Every visitor will automatically hear your recorded voice synchronized with the board!\n';
      zipEntries.unshift({ name: 'README.txt', data: encodeUtf8(readmeStr) });

      const zipBytes = buildZipArchive(zipEntries);
      const zipBlob = new Blob([zipBytes], { type: 'application/zip' });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'anti-blunder-voice-pack.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 4000);
      setStudioStatus(`Exported ${voiceClipMap.size} clip(s) + manifest.js into anti-blunder-voice-pack.zip! Unzip into anti-blunder-chess/audio/.`, false);
    });
  }

  // -------------------- Boot --------------------
  function init() {
    hydrateStaticIcons();
    syncSettingsUI();
    bindGlobalChrome();
    bindSyncModalControls();
    bindHomeControls();
    bindBoardRefInteractions();
    bindDailyControls();
    bindVoiceStudioControls();
    bindLibraryControls();
    bindSparControls();
    bindPlacementControls();
    bindReviewControls();
    bindCardControls();
    syncFocusChecklistUI();
    updateTopStats();
    renderDayView();
    renderLibraryCategories();
    startSparGame();
    loadSavedVoiceClips();
    if (root.speechSynthesis && typeof root.speechSynthesis.getVoices === 'function') {
      root.speechSynthesis.getVoices();
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      detectGameCallouts,
      formatInlineText,
      resolveChessRef,
      humanizeChessSpeech,
      buildZipArchive,
      generateManifestJs,
      PLACEMENT_TESTS,
      SPAR_PRESETS,
      computeBlunderDnaReport,
      buildBlunderDrillFromFrame,
      updateSrsProgress,
      gradePlacementScore,
      buildChessSfxSamples,
      estimateHabitRating,
      encodeProgressSyncCode,
      decodeProgressSyncCode,
      getOpeningRepertoireProgress
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
