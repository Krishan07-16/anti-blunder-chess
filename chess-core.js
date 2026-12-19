/**
 * Self-contained FIDE-legal chess engine, board-vision analyzer, and PGN parser.
 * Zero external dependencies; runs identically in Node tests and browser file:// or HTTPS.
 */
(function (root) {
  'use strict';

  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const PIECE_NAMES = { p: 'Pawn', n: 'Knight', b: 'Bishop', r: 'Rook', q: 'Queen', k: 'King' };
  const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  const KNIGHT_DELTAS = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  const KING_DELTAS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const ORTHO_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const DIAG_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];

  function inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  function sqToCoord(sq) {
    if (!sq || sq.length !== 2) return null;
    const c = FILES.indexOf(sq[0]);
    const rank = parseInt(sq[1], 10);
    if (c < 0 || Number.isNaN(rank) || rank < 1 || rank > 8) return null;
    return { r: 8 - rank, c };
  }

  function coordToSq(r, c) {
    if (!inBounds(r, c)) return null;
    return FILES[c] + String(8 - r);
  }

  function cloneState(state) {
    return {
      board: state.board.map((row) => row.map((cell) => (cell ? { color: cell.color, type: cell.type } : null))),
      turn: state.turn,
      castling: { ...state.castling },
      ep: state.ep,
      halfmove: state.halfmove,
      fullmove: state.fullmove
    };
  }

  function parseFEN(fen) {
    const parts = String(fen || INITIAL_FEN).trim().split(/\s+/);
    if (parts.length < 4) throw new Error('Invalid FEN: ' + fen);
    const [placement, turn, castlingStr, epStr, halfStr, fullStr] = parts;
    const rows = placement.split('/');
    if (rows.length !== 8) throw new Error('Invalid FEN rank count: ' + fen);

    const board = [];
    for (let r = 0; r < 8; r++) {
      const row = [];
      for (const ch of rows[r]) {
        if (/[1-8]/.test(ch)) {
          const empties = parseInt(ch, 10);
          for (let i = 0; i < empties; i++) row.push(null);
        } else if (/[pnbrqkPNBRQK]/.test(ch)) {
          const color = ch === ch.toUpperCase() ? 'w' : 'b';
          row.push({ color, type: ch.toLowerCase() });
        } else {
          throw new Error('Invalid FEN character "' + ch + '" in ' + fen);
        }
      }
      if (row.length !== 8) throw new Error('Invalid FEN row width at rank ' + (8 - r));
      board.push(row);
    }

    if (turn !== 'w' && turn !== 'b') throw new Error('Invalid FEN turn: ' + turn);
    const castling = {
      wK: castlingStr.includes('K'),
      wQ: castlingStr.includes('Q'),
      bK: castlingStr.includes('k'),
      bQ: castlingStr.includes('q')
    };

    return {
      board,
      turn,
      castling,
      ep: epStr && epStr !== '-' ? epStr : null,
      halfmove: parseInt(halfStr || '0', 10) || 0,
      fullmove: parseInt(fullStr || '1', 10) || 1
    };
  }

  function toFEN(state) {
    const ranks = [];
    for (let r = 0; r < 8; r++) {
      let empty = 0;
      let rowStr = '';
      for (let c = 0; c < 8; c++) {
        const piece = state.board[r][c];
        if (!piece) {
          empty++;
        } else {
          if (empty > 0) {
            rowStr += String(empty);
            empty = 0;
          }
          rowStr += piece.color === 'w' ? piece.type.toUpperCase() : piece.type;
        }
      }
      if (empty > 0) rowStr += String(empty);
      ranks.push(rowStr);
    }
    let castlingStr = '';
    if (state.castling.wK) castlingStr += 'K';
    if (state.castling.wQ) castlingStr += 'Q';
    if (state.castling.bK) castlingStr += 'k';
    if (state.castling.bQ) castlingStr += 'q';
    if (!castlingStr) castlingStr = '-';

    return [
      ranks.join('/'),
      state.turn,
      castlingStr,
      state.ep || '-',
      String(state.halfmove),
      String(state.fullmove)
    ].join(' ');
  }

  function findKing(state, color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = state.board[r][c];
        if (p && p.color === color && p.type === 'k') return { r, c, sq: coordToSq(r, c) };
      }
    }
    return null;
  }

  function getSquareAttackers(state, sq, byColor) {
    const coord = typeof sq === 'string' ? sqToCoord(sq) : sq;
    if (!coord) return [];
    const { r, c } = coord;
    const attackers = [];

    // Pawns attacking (r, c): a white pawn at r+1 attacks upward to r; a black pawn at r-1 attacks downward to r
    const pawnSourceRow = byColor === 'w' ? r + 1 : r - 1;
    for (const dc of [-1, 1]) {
      const pr = pawnSourceRow;
      const pc = c + dc;
      if (inBounds(pr, pc)) {
        const p = state.board[pr][pc];
        if (p && p.color === byColor && p.type === 'p') {
          attackers.push({ sq: coordToSq(pr, pc), r: pr, c: pc, type: 'p', color: byColor });
        }
      }
    }

    // Knights
    for (const [dr, dc] of KNIGHT_DELTAS) {
      const nr = r + dr;
      const nc = c + dc;
      if (inBounds(nr, nc)) {
        const p = state.board[nr][nc];
        if (p && p.color === byColor && p.type === 'n') {
          attackers.push({ sq: coordToSq(nr, nc), r: nr, c: nc, type: 'n', color: byColor });
        }
      }
    }

    // Kings
    for (const [dr, dc] of KING_DELTAS) {
      const kr = r + dr;
      const kc = c + dc;
      if (inBounds(kr, kc)) {
        const p = state.board[kr][kc];
        if (p && p.color === byColor && p.type === 'k') {
          attackers.push({ sq: coordToSq(kr, kc), r: kr, c: kc, type: 'k', color: byColor });
        }
      }
    }

    // Orthogonal sliders (Rook, Queen)
    for (const [dr, dc] of ORTHO_DIRS) {
      let sr = r + dr;
      let sc = c + dc;
      while (inBounds(sr, sc)) {
        const p = state.board[sr][sc];
        if (p) {
          if (p.color === byColor && (p.type === 'r' || p.type === 'q')) {
            attackers.push({ sq: coordToSq(sr, sc), r: sr, c: sc, type: p.type, color: byColor });
          }
          break;
        }
        sr += dr;
        sc += dc;
      }
    }

    // Diagonal sliders (Bishop, Queen)
    for (const [dr, dc] of DIAG_DIRS) {
      let sr = r + dr;
      let sc = c + dc;
      while (inBounds(sr, sc)) {
        const p = state.board[sr][sc];
        if (p) {
          if (p.color === byColor && (p.type === 'b' || p.type === 'q')) {
            attackers.push({ sq: coordToSq(sr, sc), r: sr, c: sc, type: p.type, color: byColor });
          }
          break;
        }
        sr += dr;
        sc += dc;
      }
    }

    return attackers;
  }

  function isSquareAttacked(state, sq, byColor) {
    return getSquareAttackers(state, sq, byColor).length > 0;
  }

  function isInCheck(state, color) {
    const targetColor = color || state.turn;
    const king = findKing(state, targetColor);
    if (!king) return false;
    return isSquareAttacked(state, king, targetColor === 'w' ? 'b' : 'w');
  }

  function getPseudoMovesForSquare(state, r, c) {
    const piece = state.board[r][c];
    if (!piece) return [];
    const moves = [];
    const color = piece.color;
    const enemy = color === 'w' ? 'b' : 'w';
    const from = coordToSq(r, c);

    if (piece.type === 'p') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      const promoRow = color === 'w' ? 0 : 7;

      // One forward
      const fr = r + dir;
      if (inBounds(fr, c) && !state.board[fr][c]) {
        if (fr === promoRow) {
          for (const promo of ['q', 'r', 'b', 'n']) {
            moves.push({ from, to: coordToSq(fr, c), piece: 'p', color, promotion: promo });
          }
        } else {
          moves.push({ from, to: coordToSq(fr, c), piece: 'p', color });
          // Two forward from start rank
          const fr2 = r + dir * 2;
          if (r === startRow && inBounds(fr2, c) && !state.board[fr2][c]) {
            moves.push({ from, to: coordToSq(fr2, c), piece: 'p', color, isDoublePush: true });
          }
        }
      }

      // Captures & en passant
      for (const dc of [-1, 1]) {
        const cr = r + dir;
        const cc = c + dc;
        if (!inBounds(cr, cc)) continue;
        const target = state.board[cr][cc];
        const toSq = coordToSq(cr, cc);
        if (target && target.color === enemy) {
          if (cr === promoRow) {
            for (const promo of ['q', 'r', 'b', 'n']) {
              moves.push({ from, to: toSq, piece: 'p', color, captured: target.type, promotion: promo });
            }
          } else {
            moves.push({ from, to: toSq, piece: 'p', color, captured: target.type });
          }
        } else if (state.ep && state.ep === toSq) {
          moves.push({ from, to: toSq, piece: 'p', color, captured: 'p', isEnPassant: true });
        }
      }
    } else if (piece.type === 'n') {
      for (const [dr, dc] of KNIGHT_DELTAS) {
        const nr = r + dr;
        const nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        const target = state.board[nr][nc];
        if (!target || target.color === enemy) {
          moves.push({ from, to: coordToSq(nr, nc), piece: 'n', color, captured: target ? target.type : null });
        }
      }
    } else if (piece.type === 'b' || piece.type === 'r' || piece.type === 'q') {
      const dirs =
        piece.type === 'b' ? DIAG_DIRS :
        piece.type === 'r' ? ORTHO_DIRS :
        [...ORTHO_DIRS, ...DIAG_DIRS];
      for (const [dr, dc] of dirs) {
        let sr = r + dr;
        let sc = c + dc;
        while (inBounds(sr, sc)) {
          const target = state.board[sr][sc];
          if (!target) {
            moves.push({ from, to: coordToSq(sr, sc), piece: piece.type, color });
          } else {
            if (target.color === enemy) {
              moves.push({ from, to: coordToSq(sr, sc), piece: piece.type, color, captured: target.type });
            }
            break;
          }
          sr += dr;
          sc += dc;
        }
      }
    } else if (piece.type === 'k') {
      for (const [dr, dc] of KING_DELTAS) {
        const kr = r + dr;
        const kc = c + dc;
        if (!inBounds(kr, kc)) continue;
        const target = state.board[kr][kc];
        if (!target || target.color === enemy) {
          moves.push({ from, to: coordToSq(kr, kc), piece: 'k', color, captured: target ? target.type : null });
        }
      }

      // Castling
      const homeRow = color === 'w' ? 7 : 0;
      if (r === homeRow && c === 4 && !isInCheck(state, color)) {
        const canK = color === 'w' ? state.castling.wK : state.castling.bK;
        const canQ = color === 'w' ? state.castling.wQ : state.castling.bQ;

        if (canK) {
          const rook = state.board[homeRow][7];
          if (
            rook && rook.color === color && rook.type === 'r' &&
            !state.board[homeRow][5] && !state.board[homeRow][6] &&
            !isSquareAttacked(state, { r: homeRow, c: 5 }, enemy) &&
            !isSquareAttacked(state, { r: homeRow, c: 6 }, enemy)
          ) {
            moves.push({ from, to: coordToSq(homeRow, 6), piece: 'k', color, isCastle: 'K' });
          }
        }
        if (canQ) {
          const rook = state.board[homeRow][0];
          if (
            rook && rook.color === color && rook.type === 'r' &&
            !state.board[homeRow][1] && !state.board[homeRow][2] && !state.board[homeRow][3] &&
            !isSquareAttacked(state, { r: homeRow, c: 3 }, enemy) &&
            !isSquareAttacked(state, { r: homeRow, c: 2 }, enemy)
          ) {
            moves.push({ from, to: coordToSq(homeRow, 2), piece: 'k', color, isCastle: 'Q' });
          }
        }
      }
    }

    return moves;
  }

  function applyMoveUnchecked(state, move) {
    const next = cloneState(state);
    const fromCoord = sqToCoord(move.from);
    const toCoord = sqToCoord(move.to);
    const moving = next.board[fromCoord.r][fromCoord.c];
    const targetBefore = next.board[toCoord.r][toCoord.c];

    next.board[fromCoord.r][fromCoord.c] = null;
    next.board[toCoord.r][toCoord.c] = {
      color: moving.color,
      type: move.promotion ? move.promotion : moving.type
    };

    // En passant capture removes pawn on the same rank as fromCoord
    if (move.isEnPassant) {
      next.board[fromCoord.r][toCoord.c] = null;
    }

    // Castling moves the rook
    if (move.isCastle === 'K') {
      const rook = next.board[fromCoord.r][7];
      next.board[fromCoord.r][7] = null;
      next.board[fromCoord.r][5] = rook;
    } else if (move.isCastle === 'Q') {
      const rook = next.board[fromCoord.r][0];
      next.board[fromCoord.r][0] = null;
      next.board[fromCoord.r][3] = rook;
    }

    // Update castling rights
    if (moving.type === 'k') {
      if (moving.color === 'w') {
        next.castling.wK = false;
        next.castling.wQ = false;
      } else {
        next.castling.bK = false;
        next.castling.bQ = false;
      }
    }
    if (moving.type === 'r') {
      if (move.from === 'h1') next.castling.wK = false;
      if (move.from === 'a1') next.castling.wQ = false;
      if (move.from === 'h8') next.castling.bK = false;
      if (move.from === 'a8') next.castling.bQ = false;
    }
    if (targetBefore && targetBefore.type === 'r') {
      if (move.to === 'h1') next.castling.wK = false;
      if (move.to === 'a1') next.castling.wQ = false;
      if (move.to === 'h8') next.castling.bK = false;
      if (move.to === 'a8') next.castling.bQ = false;
    }

    // En passant square
    if (move.isDoublePush) {
      const epRank = (fromCoord.r + toCoord.r) / 2;
      next.ep = coordToSq(epRank, fromCoord.c);
    } else {
      next.ep = null;
    }

    // Clocks
    if (moving.type === 'p' || targetBefore || move.isEnPassant) {
      next.halfmove = 0;
    } else {
      next.halfmove += 1;
    }
    if (state.turn === 'b') next.fullmove += 1;
    next.turn = state.turn === 'w' ? 'b' : 'w';

    return next;
  }

  function getLegalMoves(state, forColor) {
    const active = forColor || state.turn;
    const working = active === state.turn ? state : { ...state, turn: active };
    const legal = [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = working.board[r][c];
        if (!p || p.color !== active) continue;
        const pseudo = getPseudoMovesForSquare(working, r, c);
        for (const m of pseudo) {
          const next = applyMoveUnchecked(working, m);
          if (!isInCheck(next, active)) {
            legal.push(m);
          }
        }
      }
    }
    return legal;
  }

  function makeMove(state, moveInput) {
    const legal = getLegalMoves(state);
    let matched = null;
    if (typeof moveInput === 'string') {
      // UCI style e.g. e2e4 or e7e8q
      const from = moveInput.slice(0, 2);
      const to = moveInput.slice(2, 4);
      const promo = moveInput.length > 4 ? moveInput[4].toLowerCase() : null;
      matched = legal.find((m) => m.from === from && m.to === to && (m.promotion || null) === promo);
      if (!matched && !promo) {
        matched = legal.find((m) => m.from === from && m.to === to && m.promotion === 'q');
      }
    } else if (moveInput && moveInput.from && moveInput.to) {
      matched = legal.find(
        (m) =>
          m.from === moveInput.from &&
          m.to === moveInput.to &&
          (!moveInput.promotion || m.promotion === moveInput.promotion)
      );
      if (!matched) {
        matched = legal.find((m) => m.from === moveInput.from && m.to === moveInput.to && m.promotion === 'q');
      }
    }
    if (!matched) return null;
    const next = applyMoveUnchecked(state, matched);
    return { state: next, move: matched, san: moveToSAN(state, matched, legal) };
  }

  function moveToSAN(stateBefore, move, precomputedLegal) {
    if (move.isCastle === 'K') return addCheckSuffix(stateBefore, move, 'O-O');
    if (move.isCastle === 'Q') return addCheckSuffix(stateBefore, move, 'O-O-O');

    const legal = precomputedLegal || getLegalMoves(stateBefore, move.color);
    let san = '';
    if (move.piece === 'p') {
      if (move.captured) {
        san += move.from[0] + 'x';
      }
      san += move.to;
      if (move.promotion) {
        san += '=' + move.promotion.toUpperCase();
      }
    } else {
      san += move.piece.toUpperCase();
      const sameTarget = legal.filter(
        (m) => m.piece === move.piece && m.to === move.to && m.from !== move.from
      );
      if (sameTarget.length > 0) {
        const sameFile = sameTarget.some((m) => m.from[0] === move.from[0]);
        const sameRank = sameTarget.some((m) => m.from[1] === move.from[1]);
        if (!sameFile) san += move.from[0];
        else if (!sameRank) san += move.from[1];
        else san += move.from;
      }
      if (move.captured) san += 'x';
      san += move.to;
    }

    return addCheckSuffix(stateBefore, move, san);
  }

  function addCheckSuffix(stateBefore, move, baseSan) {
    const next = applyMoveUnchecked(stateBefore, move);
    if (isInCheck(next, next.turn)) {
      const oppLegal = getLegalMoves(next, next.turn);
      return baseSan + (oppLegal.length === 0 ? '#' : '+');
    }
    return baseSan;
  }

  function isCheckmate(state) {
    return isInCheck(state, state.turn) && getLegalMoves(state).length === 0;
  }

  function isStalemate(state) {
    return !isInCheck(state, state.turn) && getLegalMoves(state).length === 0;
  }

  function analyzeMaterial(state) {
    let w = 0;
    let b = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = state.board[r][c];
        if (!p) continue;
        if (p.color === 'w') w += PIECE_VALUES[p.type];
        else b += PIECE_VALUES[p.type];
      }
    }
    return { w, b, diff: w - b };
  }

  /**
   * Computes defenders of a square owned by `ownerColor` that are actually legal
   * (or pseudo-legal attackers if empty) without missing pinned pieces.
   */
  function getLegalDefendersOfSquare(state, sq) {
    const coord = sqToCoord(sq);
    if (!coord) return [];
    const targetPiece = state.board[coord.r][coord.c];
    if (!targetPiece) return [];
    const owner = targetPiece.color;
    const enemy = owner === 'w' ? 'b' : 'w';

    // Temporarily replace the piece with an enemy pawn so we can ask getLegalMoves(owner) which pieces can legally capture on sq
    const probe = cloneState(state);
    probe.board[coord.r][coord.c] = { color: enemy, type: 'p' };
    probe.turn = owner;
    const legalRecaptures = getLegalMoves(probe, owner).filter((m) => m.to === sq);
    return legalRecaptures.map((m) => ({
      sq: m.from,
      type: m.piece,
      color: owner
    }));
  }

  /**
   * Finds pieces belonging to `targetColor` that are currently hanging or attacked by a lower-value piece.
   * Useful for teaching board vision and flagging beginner blunders in PGN review.
   */
  function findThreatenedPieces(state, targetColor) {
    const enemy = targetColor === 'w' ? 'b' : 'w';
    const findings = [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = state.board[r][c];
        if (!piece || piece.color !== targetColor || piece.type === 'k') continue;
        const sq = coordToSq(r, c);
        const rawAttackers = getSquareAttackers(state, sq, enemy);
        if (rawAttackers.length === 0) continue;

        // Filter to legal captures by enemy
        const legalCaptures = getLegalMoves(
          { ...state, turn: enemy },
          enemy
        ).filter((m) => m.to === sq);
        if (legalCaptures.length === 0) continue;

        const defenders = getLegalDefendersOfSquare(state, sq);
        const lowestAttackerVal = Math.min(...legalCaptures.map((m) => PIECE_VALUES[m.piece]));
        const pieceVal = PIECE_VALUES[piece.type];

        if (defenders.length === 0) {
          findings.push({
            sq,
            piece: piece.type,
            color: targetColor,
            value: pieceVal,
            status: 'undefended',
            attackers: legalCaptures.map((m) => ({ sq: m.from, type: m.piece })),
            defenders: []
          });
        } else if (lowestAttackerVal < pieceVal) {
          findings.push({
            sq,
            piece: piece.type,
            color: targetColor,
            value: pieceVal,
            status: 'higher-value-attacked',
            attackers: legalCaptures.map((m) => ({ sq: m.from, type: m.piece })),
            defenders
          });
        } else if (legalCaptures.length > defenders.length) {
          findings.push({
            sq,
            piece: piece.type,
            color: targetColor,
            value: pieceVal,
            status: 'outnumbered',
            attackers: legalCaptures.map((m) => ({ sq: m.from, type: m.piece })),
            defenders
          });
        }
      }
    }

    findings.sort((a, b) => b.value - a.value);
    return findings;
  }

  /**
   * Robust PGN parser supporting Chess.com and Lichess PGN exports, including [%clk ...] timestamps.
   */
  function parsePGN(rawText) {
    const text = String(rawText || '').replace(/\r\n?/g, '\n').trim();
    if (!text) throw new Error('Please paste a PGN game first.');

    const headers = {};
    const headerRegex = /^\s*\[([A-Za-z0-9_]+)\s+"([^"]*)"\]\s*$/gm;
    let match;
    while ((match = headerRegex.exec(text)) !== null) {
      headers[match[1]] = match[2];
    }

    // Body starts after header lines
    const body = text.replace(/^\s*\[[^\]]*\]\s*$/gm, ' ').trim();
    if (!body) throw new Error('No moves found in PGN.');

    // Strip variations (...) handling nesting
    let withoutVars = '';
    let parenDepth = 0;
    let inBrace = false;
    for (let i = 0; i < body.length; i++) {
      const ch = body[i];
      if (ch === '{') inBrace = true;
      else if (ch === '}') inBrace = false;
      if (!inBrace) {
        if (ch === '(') { parenDepth++; continue; }
        if (ch === ')') { if (parenDepth > 0) parenDepth--; continue; }
      }
      if (parenDepth === 0) withoutVars += ch;
    }

    // Tokenize keeping {...} comments attached
    const tokens = [];
    let idx = 0;
    while (idx < withoutVars.length) {
      const ch = withoutVars[idx];
      if (/\s/.test(ch)) {
        idx++;
        continue;
      }
      if (ch === '{') {
        const end = withoutVars.indexOf('}', idx);
        if (end === -1) break;
        tokens.push({ kind: 'comment', text: withoutVars.slice(idx + 1, end).trim() });
        idx = end + 1;
      } else if (ch === ';') {
        const end = withoutVars.indexOf('\n', idx);
        idx = end === -1 ? withoutVars.length : end + 1;
      } else {
        let end = idx;
        while (end < withoutVars.length && !/[\s{]/.test(withoutVars[end])) end++;
        tokens.push({ kind: 'word', text: withoutVars.slice(idx, end) });
        idx = end;
      }
    }

    const startFen = headers.FEN ? headers.FEN : INITIAL_FEN;
    let state = parseFEN(startFen);
    if (!state) throw new Error('Invalid starting position FEN in PGN.');
    const frames = [{
      ply: 0,
      san: 'Start',
      move: null,
      fen: toFEN(state),
      state: cloneState(state),
      clock: null,
      comment: ''
    }];

    for (const tok of tokens) {
      if (tok.kind === 'comment') {
        const lastFrame = frames[frames.length - 1];
        const clkMatch = tok.text.match(/\[%clk\s+([0-9:.]+)\]/);
        if (clkMatch) lastFrame.clock = clkMatch[1];
        const cleanComment = tok.text.replace(/\[%[^\]]+\]/g, '').trim();
        if (cleanComment) {
          lastFrame.comment = lastFrame.comment ? lastFrame.comment + ' ' + cleanComment : cleanComment;
        }
        continue;
      }

      const w = tok.text;
      // Skip move numbers (1., 1..., 23.), bare ellipses (...), NAGs ($1), and results
      if (/^\d+\.+$/.test(w) || /^\.+$/.test(w) || /^\$\d+$/.test(w) || /^(1-0|0-1|1\/2-1\/2|\*)$/.test(w)) {
        continue;
      }

      // Support PGNs where move numbers have no space before the move (e.g. "1.e4", "1...e5")
      const cleanWord = w.replace(/^\d+\.+/, '').replace(/^\.{2,}/, '');
      if (!cleanWord) continue;

      const moveObj = resolveSAN(state, cleanWord);
      if (!moveObj) {
        throw new Error('Could not read move "' + w + '" near move ' + state.fullmove + '. Make sure you copied the full PGN.');
      }
      const next = applyMoveUnchecked(state, moveObj);
      const san = moveToSAN(state, moveObj);
      frames.push({
        ply: frames.length,
        moveNumber: state.fullmove,
        turnColor: state.turn,
        san,
        move: moveObj,
        fen: toFEN(next),
        state: cloneState(next),
        clock: null,
        comment: ''
      });
      state = next;
    }

    if (frames.length <= 1) {
      throw new Error('No playable moves were found in that PGN.');
    }

    return { headers, startFen, frames };
  }

  function resolveSAN(state, rawSan) {
    const san = rawSan
      .replace(/[+#!?]+$/g, '')
      .replace(/0-0-0/g, 'O-O-O')
      .replace(/0-0/g, 'O-O');

    const legal = getLegalMoves(state);
    if (san === 'O-O') return legal.find((m) => m.isCastle === 'K') || null;
    if (san === 'O-O-O') return legal.find((m) => m.isCastle === 'Q') || null;

    const match = san.match(/^([NBRQK])?([a-h])?([1-8])?x?([a-h][1-8])(=([NBRQ]))?$/);
    if (!match) return null;

    const piece = match[1] ? match[1].toLowerCase() : 'p';
    const disambigFile = match[2] || null;
    const disambigRank = match[3] || null;
    const to = match[4];
    const promo = match[6] ? match[6].toLowerCase() : null;

    // Careful: for pawn captures like "exd5", regex puts 'e' into disambigFile, which matches from[0]!
    const candidates = legal.filter((m) => {
      if (m.piece !== piece || m.to !== to) return false;
      if ((m.promotion || null) !== promo) return false;
      if (disambigFile && m.from[0] !== disambigFile) return false;
      if (disambigRank && m.from[1] !== disambigRank) return false;
      return true;
    });

    return candidates.length === 1 ? candidates[0] : (candidates[0] || null);
  }

  function parseClockSeconds(clkStr) {
    if (!clkStr) return null;
    const parts = clkStr.split(':').map(Number);
    if (parts.some((n) => Number.isNaN(n))) return null;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return parts[0];
  }

  function isInsufficientMaterial(state) {
    const pieces = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = state.board[r][c];
        if (p && p.type !== 'k') pieces.push(p);
      }
    }
    if (pieces.length === 0) return true;
    if (pieces.length === 1 && (pieces[0].type === 'n' || pieces[0].type === 'b')) return true;
    return false;
  }

  function computeScannerTargets(state, targetColor, targetRule) {
    const targets = [];
    const enemy = targetColor === 'w' ? 'b' : 'w';
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = state.board[r][c];
        if (!p || p.color !== targetColor || p.type === 'k') continue;
        const sq = coordToSq(r, c);
        if (targetRule === 'undefended_major_minor') {
          if (p.type === 'p') continue;
          if (getLegalDefendersOfSquare(state, sq).length === 0) targets.push(sq);
        } else if (targetRule === 'attacked_any') {
          if (getLegalMoves({ ...state, turn: enemy }, enemy).some((m) => m.to === sq)) targets.push(sq);
        }
      }
    }
    return targets;
  }

  function chooseEndgameBotMove(state, botType) {
    const botMoves = getLegalMoves(state);
    if (botMoves.length === 0) return null;

    // Always punish undefended pieces left next to the enemy King
    const bestCapture = botMoves
      .filter((m) => m.captured)
      .sort((a, b) => PIECE_VALUES[b.captured] - PIECE_VALUES[a.captured])[0];
    if (bestCapture) return bestCapture;

    const botColor = state.turn;
    const playerColor = botColor === 'w' ? 'b' : 'w';
    const playerKing = findKing(state, playerColor);

    if (botType === 'kp_race') {
      // Find player's pawn (or Queen if promoted)
      let pawnSq = null;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = state.board[r][c];
          if (p && p.color === playerColor && p.type === 'p') pawnSq = { r, c };
        }
      }
      let bestMove = botMoves[0];
      let bestScore = -1e9;
      for (const m of botMoves) {
        const tc = sqToCoord(m.to);
        let score = 0;
        if (pawnSq) {
          const promoRow = playerColor === 'w' ? 0 : 7;
          const dir = playerColor === 'w' ? -1 : 1;
          const frontR = Math.max(0, Math.min(7, pawnSq.r + dir));
          score -= Math.abs(tc.r - frontR) * 8 + Math.abs(tc.c - pawnSq.c) * 10;
          if (tc.r === promoRow && tc.c === pawnSq.c) score += 25;
        }
        // Take vertical opposition if possible
        if (playerKing && tc.c === playerKing.c && Math.abs(tc.r - playerKing.r) === 2) {
          score += 18;
        }
        if (score > bestScore) {
          bestScore = score;
          bestMove = m;
        }
      }
      return bestMove;
    }

    if (botType === 'kq_mate' || botType === 'kr_mate') {
      let bestMove = botMoves[0];
      let bestScore = -1e9;
      for (const m of botMoves) {
        const tc = sqToCoord(m.to);
        const edgeDistR = Math.min(tc.r, 7 - tc.r);
        const edgeDistC = Math.min(tc.c, 7 - tc.c);
        let score = (edgeDistR + edgeDistC) * 12 + Math.min(edgeDistR, edgeDistC) * 6;
        // Prefer staying slightly away from corners
        if ((tc.r === 0 || tc.r === 7) && (tc.c === 0 || tc.c === 7)) score -= 20;
        if (score > bestScore) {
          bestScore = score;
          bestMove = m;
        }
      }
      return bestMove;
    }

    // Default: ladder_mate
    const rooks = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = state.board[r][c];
        if (p && p.color === playerColor && p.type === 'r') rooks.push({ r, c });
      }
    }
    let bestMove = botMoves[0];
    let bestScore = -1e9;
    for (const m of botMoves) {
      const tc = sqToCoord(m.to);
      const centerScore = tc.r * 10 + (3.5 - Math.abs(3.5 - tc.c)) * 2;
      const rookDist = rooks.length
        ? Math.min(...rooks.map((rk) => Math.abs(rk.r - tc.r) + Math.abs(rk.c - tc.c)))
        : 0;
      const score = centerScore - rookDist * 1.5;
      if (score > bestScore) {
        bestScore = score;
        bestMove = m;
      }
    }
    return bestMove;
  }

  // -------------------- Client-Side Coach AI & Live Blunder Shield --------------------
  const AI_CP_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

  function evaluateBoardFor(state, povColor) {
    if (isCheckmate(state)) {
      return state.turn === povColor ? -99999 : 99999;
    }
    if (isStalemate(state) || isInsufficientMaterial(state)) {
      return 0;
    }

    let score = 0;
    let totalNonKingMaterial = 0;
    const oppPov = povColor === 'w' ? 'b' : 'w';

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = state.board[r][c];
        if (!p) continue;
        const val = AI_CP_VALUES[p.type] || 0;
        if (p.type !== 'k') totalNonKingMaterial += val;
        const sign = p.color === povColor ? 1 : -1;

        let pst = 0;
        const rankFromOwn = p.color === 'w' ? 7 - r : r;
        const centerDist = Math.abs(3.5 - r) + Math.abs(3.5 - c);

        if (p.type === 'p') {
          if (rankFromOwn >= 2 && rankFromOwn <= 5 && c >= 2 && c <= 5) pst += 18;
          if ((c === 3 || c === 4) && rankFromOwn === 3) pst += 22;
          if (rankFromOwn >= 5) pst += (rankFromOwn - 4) * 14;
        } else if (p.type === 'n' || p.type === 'b') {
          if (rankFromOwn === 0) pst -= 18; // Encourage getting minor pieces off back rank
          pst += Math.round((7 - centerDist) * 4);
        } else if (p.type === 'q') {
          if (rankFromOwn > 1 && state.fullmove < 6) pst -= 18; // Discourage very early Queen wandering
          pst += Math.round((7 - centerDist) * 1.5);
        } else if (p.type === 'r') {
          if (rankFromOwn === 6) pst += 20;
        } else if (p.type === 'k') {
          if (rankFromOwn === 0 && (c === 6 || c === 2 || c === 1)) pst += 36; // Safe castled King
          else if (rankFromOwn === 0 && c === 4 && state.fullmove > 8) pst -= 22;
        }

        score += sign * (val + pst);
      }
    }

    // Endgame King activity bonus when material drops low
    if (totalNonKingMaterial <= 1600) {
      const kOwn = findKing(state, povColor);
      const kOpp = findKing(state, oppPov);
      if (kOwn) {
        score += Math.round((7 - (Math.abs(3.5 - kOwn.r) + Math.abs(3.5 - kOwn.c))) * 6);
      }
      if (kOpp) {
        score -= Math.round((7 - (Math.abs(3.5 - kOpp.r) + Math.abs(3.5 - kOpp.c))) * 6);
      }
    }

    return score;
  }

  function orderMovesForAI(state, moves) {
    return moves
      .map((m) => {
        let prio = 0;
        if (m.captured) prio += (AI_CP_VALUES[m.captured] || 100) * 10 - (AI_CP_VALUES[m.piece] || 100);
        if (m.promotion) prio += 850;
        if (m.isCastle) prio += 140;
        const toC = sqToCoord(m.to);
        if (toC && toC.r >= 2 && toC.r <= 5 && toC.c >= 2 && toC.c <= 5) prio += 20;
        return { m, prio };
      })
      .sort((a, b) => b.prio - a.prio)
      .map((x) => x.m);
  }

  function chooseCoachBotMove(state, eloTier, opts) {
    const tier = Number(eloTier) || 600;
    const moves = getLegalMoves(state);
    if (!moves.length) return null;

    const botColor = state.turn;
    const playerColor = botColor === 'w' ? 'b' : 'w';
    const ordered = orderMovesForAI(state, moves);

    // Optional opening book nudge if passed via opts.bookSanList
    if (opts && Array.isArray(opts.bookSanList) && opts.bookSanList.length) {
      for (const bSan of opts.bookSanList) {
        const bm = resolveSAN(state, bSan);
        if (bm) return bm;
      }
    }

    // Check immediate checkmates first
    for (const m of ordered) {
      const nxt = applyMoveUnchecked(state, m);
      if (isCheckmate(nxt)) return m;
    }

    const scored = [];
    for (const m of ordered) {
      const nxt = applyMoveUnchecked(state, m);
      if (tier >= 750) {
        // Depth-2 minimax reply search for ~800 Elo solid tactical play
        const replies = orderMovesForAI(nxt, getLegalMoves(nxt));
        let worstReply = 999999;
        if (replies.length === 0) {
          worstReply = evaluateBoardFor(nxt, botColor);
        } else {
          const cap = Math.min(replies.length, 28);
          for (let j = 0; j < cap; j++) {
            const afterR = applyMoveUnchecked(nxt, replies[j]);
            const v = evaluateBoardFor(afterR, botColor);
            if (v < worstReply) worstReply = v;
          }
        }
        // Small check & castle bonus for natural human chess
        if (isInCheck(nxt, playerColor)) worstReply += 18;
        scored.push({ m, score: worstReply });
      } else if (tier >= 550) {
        // Depth-1 + basic immediate hang-penalty for ~600 Elo
        let val = evaluateBoardFor(nxt, botColor);
        const oppReplies = getLegalMoves(nxt);
        if (oppReplies.some((om) => isCheckmate(applyMoveUnchecked(nxt, om)))) {
          val -= 50000;
        } else {
          // Penalize leaving major/minor piece hanging on destination
          const att = getSquareAttackers(nxt, m.to, playerColor);
          const def = getLegalDefendersOfSquare(nxt, m.to);
          const pieceVal = AI_CP_VALUES[m.piece] || 0;
          const capVal = m.captured ? AI_CP_VALUES[m.captured] || 0 : 0;
          if (pieceVal >= 300 && att.length > 0 && def.length === 0 && capVal < pieceVal) {
            val -= pieceVal - capVal;
          }
        }
        scored.push({ m, score: val });
      } else {
        // ~400 Elo beginner sparring: captures obvious free pieces & develops, allows human chances
        let val = evaluateBoardFor(nxt, botColor);
        const oppReplies = getLegalMoves(nxt);
        if (oppReplies.some((om) => isCheckmate(applyMoveUnchecked(nxt, om)))) {
          val -= 2500; // Still mostly avoids self-mate-in-1 unless forced
        }
        // Mild randomness (+/- 55cp) so 400-level bot makes very natural beginner inaccuracies
        val += ((opts && opts.deterministic ? 0 : Math.random() - 0.5) * 110);
        scored.push({ m, score: val });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    if (opts && opts.deterministic) return scored[0].m;

    // Tiny natural variety among top nearly-identical moves so openings stay fresh
    const bestScore = scored[0].score;
    const band = tier >= 750 ? 12 : tier >= 550 ? 22 : 45;
    const topPool = scored.filter((item) => item.score >= bestScore - band).slice(0, 3);
    return topPool[Math.floor(Math.random() * topPool.length)].m;
  }

  function checkPlayerMoveForBlunder(stateBefore, moveObj) {
    if (!stateBefore || !moveObj) return null;
    const after = makeMove(stateBefore, moveObj);
    if (!after) return null;
    const nxt = after.state;
    const mover = stateBefore.turn;
    const opp = mover === 'w' ? 'b' : 'w';
    const san = moveToSAN(stateBefore, moveObj);

    // 1) Does this move allow immediate Checkmate on opponent's next turn?
    const oppMoves = getLegalMoves(nxt, opp);
    const mateMove = oppMoves.find((om) => {
      const a2 = makeMove(nxt, om);
      return a2 && isCheckmate(a2.state);
    });
    if (mateMove) {
      const mateSan = moveToSAN(nxt, mateMove);
      return {
        kind: 'mate',
        san,
        mateMove,
        mateSan,
        title: `Careful! ${san} allows Checkmate (${mateSan})`,
        message: `After ${san}, your opponent has Checkmate next move (${mateSan})!`,
        arrows: [{ from: mateMove.from, to: mateMove.to, color: 'red' }]
      };
    }

    // 2) Did player move a minor/major piece onto an attacked square with 0 defenders?
    const destSq = moveObj.to;
    const oppAtt = getSquareAttackers(nxt, destSq, opp);
    const oppSqs = oppAtt.map((a) => a.sq);
    const selfDef = getLegalDefendersOfSquare(nxt, destSq);
    const movedVal = PIECE_VALUES[moveObj.piece] || 0;
    const capturedVal = moveObj.captured ? PIECE_VALUES[moveObj.captured] || 0 : 0;

    if (movedVal >= 3 && oppAtt.length > 0 && selfDef.length === 0 && capturedVal < movedVal) {
      return {
        kind: 'hung_move',
        san,
        piece: moveObj.piece,
        destSq,
        oppSqs,
        title: `Careful! Your ${PIECE_NAMES[moveObj.piece]} hangs on ${destSq}`,
        message: `${san} puts your ${PIECE_NAMES[moveObj.piece]} on ${destSq} with 0 defenders (attacked by ${oppSqs.join(', ')}).`,
        arrows: oppSqs.map((sq) => ({ from: sq, to: destSq, color: 'red' }))
      };
    }

    // 3) Did player leave an existing non-pawn piece undefended AND attacked?
    const threatened = findThreatenedPieces(nxt, mover).filter(
      (t) => (t.value || 0) >= 3 && t.defenders.length === 0
    );
    if (threatened.length > 0) {
      const top = threatened.sort((a, b) => (b.value || 0) - (a.value || 0))[0];
      const attSqs = (top.attackers || []).map((a) => a.sq || a);
      return {
        kind: 'left_hanging',
        san,
        piece: top.piece,
        targetSq: top.sq,
        attSqs,
        title: `Watch out! Left ${PIECE_NAMES[top.piece]} hanging on ${top.sq}`,
        message: `Even after ${san}, your ${PIECE_NAMES[top.piece]} on ${top.sq} has 0 defenders and is attacked by ${attSqs.join(', ')}.`,
        arrows: attSqs.map((sq) => ({ from: sq, to: top.sq, color: 'amber' }))
      };
    }

    return null;
  }

  function formatEvalText(whiteCp) {
    if (Math.abs(whiteCp) >= 90000) {
      const sign = whiteCp > 0 ? '' : '-';
      const plies = Math.max(1, Math.round((99000 - Math.abs(whiteCp) + 1) / 2));
      return whiteCp >= 99000 || whiteCp <= -99000 ? `${sign}M${plies}` : `${sign}M${plies}`;
    }
    const pawns = whiteCp / 100;
    if (Math.abs(pawns) < 0.05) return '0.0';
    return (pawns > 0 ? '+' : '') + pawns.toFixed(1);
  }

  function evalToWinPct(whiteCp) {
    if (whiteCp >= 90000) return 100;
    if (whiteCp <= -90000) return 0;
    const clamped = Math.max(-1800, Math.min(1800, whiteCp));
    const pct = 50 + 50 * (2 / (1 + Math.exp(-0.00368 * clamped)) - 1);
    return Math.max(4, Math.min(96, Math.round(pct * 10) / 10));
  }

  function quiesceNegamax(state, qDepth, alpha, beta) {
    const standPat = evaluateBoardFor(state, state.turn);
    if (qDepth >= 3) return standPat;
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;

    const legal = getLegalMoves(state);
    if (!legal.length) {
      return isInCheck(state, state.turn) ? -99000 : 0;
    }
    // Check immediate checkmates & forcing captures/promotions
    const opp = state.turn === 'w' ? 'b' : 'w';
    const forcing = [];
    for (let i = 0; i < legal.length; i++) {
      const m = legal[i];
      if (m.captured || m.promotion) {
        forcing.push(m);
      } else if (qDepth === 0 && (m.piece === 'q' || m.piece === 'r' || m.piece === 'b' || m.piece === 'n')) {
        // Check if quiet move gives checkmate (catches Scholar/Back-rank mate threats cleanly)
        const nxt = applyMoveUnchecked(state, m);
        if (isInCheck(nxt, opp) && getLegalMoves(nxt).length === 0) {
          return 98900 - qDepth * 10;
        }
      }
    }
    if (!forcing.length) return alpha;

    const ordered = orderMovesForAI(state, forcing);
    const cap = qDepth === 0 ? Math.min(ordered.length, 6) : Math.min(ordered.length, 3);
    for (let i = 0; i < cap; i++) {
      const nxt = applyMoveUnchecked(state, ordered[i]);
      const score = -quiesceNegamax(nxt, qDepth + 1, -beta, -alpha);
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  function searchNegamax(state, depth, alpha, beta) {
    if (depth <= 0) return quiesceNegamax(state, 0, alpha, beta);

    const moves = getLegalMoves(state);
    if (!moves.length) {
      return isInCheck(state, state.turn) ? -99000 - depth * 10 : 0;
    }
    const ordered = orderMovesForAI(state, moves);
    const cap = depth === 1 ? Math.min(ordered.length, 20) : ordered.length;
    let best = -1000000;
    for (let i = 0; i < cap; i++) {
      const nxt = applyMoveUnchecked(state, ordered[i]);
      const score = -searchNegamax(nxt, depth - 1, -beta, -alpha);
      if (score > best) best = score;
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }
    return best;
  }

  function analyzePositionForReview(state, opts) {
    const whiteTurn = state.turn === 'w';
    const moves = getLegalMoves(state);
    if (!moves.length) {
      if (isInCheck(state, state.turn)) {
        const whiteCp = whiteTurn ? -99000 : 99000;
        return {
          whiteCp,
          winPct: evalToWinPct(whiteCp),
          evalText: whiteTurn ? '-M0' : 'M0',
          bestMove: null,
          bestSan: null,
          bestUci: null
        };
      }
      return { whiteCp: 0, winPct: 50, evalText: '0.0', bestMove: null, bestSan: null, bestUci: null };
    }
    if (isInsufficientMaterial(state)) {
      return { whiteCp: 0, winPct: 50, evalText: '0.0', bestMove: null, bestSan: null, bestUci: null };
    }

    const searchDepth = opts && typeof opts.depth === 'number' ? opts.depth : 0;
    const targetUci = opts && opts.targetUci ? opts.targetUci : null;
    const ordered = orderMovesForAI(state, moves);
    let bestMove = ordered[0];
    let bestScoreTurn = -1000000;
    let targetScoreTurn = null;
    let alpha = -1000000;
    const beta = 1000000;
    const candidates = [];

    for (let i = 0; i < ordered.length; i++) {
      const m = ordered[i];
      const u = m.from + m.to + (m.promotion || '');
      const nxt = applyMoveUnchecked(state, m);
      let sc;
      if (isCheckmate(nxt)) {
        sc = 99000 + searchDepth * 10;
      } else {
        const useWindow = u === targetUci ? 1000000 : -alpha + 40;
        sc = -searchNegamax(nxt, searchDepth, -beta, useWindow);
      }
      if (u === targetUci) targetScoreTurn = sc;
      candidates.push({ m, sc, u });
      if (sc > bestScoreTurn) {
        bestScoreTurn = sc;
        bestMove = m;
        if (sc > alpha) alpha = sc;
      }
    }

    // Verify top candidates don't trigger a 1-move Blunder Shield trap
    candidates.sort((a, b) => b.sc - a.sc);
    for (let k = 0; k < Math.min(candidates.length, 4); k++) {
      const c = candidates[k];
      if (!checkPlayerMoveForBlunder(state, c.m) && c.sc >= bestScoreTurn - 25) {
        bestMove = c.m;
        bestScoreTurn = c.sc;
        break;
      }
    }

    const whiteCp = whiteTurn ? bestScoreTurn : -bestScoreTurn;
    const bestSan = moveToSAN(state, bestMove);
    const bestUci = bestMove.from + bestMove.to + (bestMove.promotion || '');
    return {
      whiteCp,
      winPct: evalToWinPct(whiteCp),
      evalText: formatEvalText(whiteCp),
      bestMove,
      bestSan,
      bestUci,
      bestScoreTurn,
      targetScoreTurn
    };
  }

  function evaluateGameTimeline(frames) {
    if (!Array.isArray(frames) || frames.length === 0) return { evals: [], moveTags: [] };
    const evals = [];
    const moveTags = [null];

    for (let i = 0; i < frames.length; i++) {
      const nextMove = i + 1 < frames.length ? frames[i + 1].move : null;
      const nextUci = nextMove ? nextMove.from + nextMove.to + (nextMove.promotion || '') : null;
      const res = analyzePositionForReview(frames[i].state, { depth: 0, targetUci: nextUci });
      evals.push(res);

      if (i >= 1) {
        const prevEval = evals[i - 1];
        const f = frames[i];
        const mover = f.turnColor;
        const uci = f.move ? f.move.from + f.move.to + (f.move.promotion || '') : '';
        const playedSc = typeof prevEval.targetScoreTurn === 'number' ? prevEval.targetScoreTurn : prevEval.bestScoreTurn;
        const rawLoss = prevEval.bestUci && uci === prevEval.bestUci ? 0 : Math.max(0, prevEval.bestScoreTurn - playedSc);
        const cpLoss = isCheckmate(f.state) ? 0 : rawLoss;

        let tag = 'good';
        if (prevEval.bestUci && uci === prevEval.bestUci) tag = 'best';
        else if (cpLoss >= 230) tag = 'blunder';
        else if (cpLoss >= 145) tag = 'mistake';
        else if (cpLoss >= 70) tag = 'inaccuracy';
        else if (cpLoss <= 18) tag = 'best';

        let bestMoveBefore = prevEval.bestMove;
        let bestSanBefore = prevEval.bestSan;
        let bestUciBefore = prevEval.bestUci;
        if (tag === 'blunder' || tag === 'mistake') {
          const capCheck = checkPlayerMoveForBlunder(frames[i - 1].state, bestMoveBefore);
          if (capCheck) {
            const refined = analyzePositionForReview(frames[i - 1].state, { depth: 1 });
            if (refined && refined.bestMove && refined.bestUci !== uci) {
              bestMoveBefore = refined.bestMove;
              bestSanBefore = refined.bestSan;
              bestUciBefore = refined.bestUci;
            }
          }
        }

        moveTags.push({
          ply: i,
          mover,
          san: f.san,
          uci,
          cpLoss,
          tag,
          bestMoveBefore,
          bestSanBefore,
          bestUciBefore,
          evalAfterText: res.evalText,
          winPctAfter: res.winPct
        });
      }
    }
    return { evals, moveTags };
  }

  function framesToPGN(frames, headers) {
    const hdr = Object.assign(
      {
        Event: 'Anti-Blunder Coach Spar',
        Site: 'Local Studio',
        White: 'White',
        Black: 'Black',
        Result: '*'
      },
      headers || {}
    );
    const lines = Object.keys(hdr).map((k) => `[${k} "${String(hdr[k]).replace(/"/g, "'")}"]`);
    if (frames && frames[0] && frames[0].fen && frames[0].fen !== INITIAL_FEN) {
      lines.push(`[FEN "${frames[0].fen}"]`);
      lines.push('[SetUp "1"]');
    }
    const moveTokens = [];
    for (let i = 1; i < (frames || []).length; i++) {
      const f = frames[i];
      if (!f || !f.san) continue;
      if (f.turnColor === 'w') {
        moveTokens.push(`${f.moveNumber}. ${f.san}`);
      } else {
        if (i === 1) moveTokens.push(`${f.moveNumber}... ${f.san}`);
        else moveTokens.push(f.san);
      }
    }
    moveTokens.push(hdr.Result || '*');
    return lines.join('\n') + '\n\n' + moveTokens.join(' ');
  }

  const ChessCore = {
    FILES,
    PIECE_VALUES,
    PIECE_NAMES,
    INITIAL_FEN,
    sqToCoord,
    coordToSq,
    cloneState,
    parseFEN,
    toFEN,
    findKing,
    getSquareAttackers,
    isSquareAttacked,
    isInCheck,
    getLegalMoves,
    makeMove,
    moveToSAN,
    isCheckmate,
    isStalemate,
    isInsufficientMaterial,
    analyzeMaterial,
    getLegalDefendersOfSquare,
    findThreatenedPieces,
    computeScannerTargets,
    chooseEndgameBotMove,
    evaluateBoardFor,
    chooseCoachBotMove,
    checkPlayerMoveForBlunder,
    analyzePositionForReview,
    evaluateGameTimeline,
    formatEvalText,
    framesToPGN,
    parsePGN,
    parseClockSeconds
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChessCore;
  } else {
    root.ChessCore = ChessCore;
  }
})(typeof window !== 'undefined' ? window : globalThis);
