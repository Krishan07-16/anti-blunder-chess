/* Anti-Blunder Chess - Complete 30-Day Curriculum (100 -> 1000 Elo, 241 Drills + Interactive Lessons) */
(function (root) {
  const p1 =
    typeof root.DRILLS_P1 !== 'undefined'
      ? root.DRILLS_P1
      : typeof require !== 'undefined'
        ? require('./drills-p1.js')
        : [];
  const p2 =
    typeof root.DRILLS_P2 !== 'undefined'
      ? root.DRILLS_P2
      : typeof require !== 'undefined'
        ? require('./drills-p2.js')
        : [];
  const p3 =
    typeof root.DRILLS_P3 !== 'undefined'
      ? root.DRILLS_P3
      : typeof require !== 'undefined'
        ? require('./drills-p3.js')
        : [];
  const libBonus =
    typeof root.DRILLS_LIBRARY !== 'undefined'
      ? root.DRILLS_LIBRARY
      : typeof require !== 'undefined'
        ? require('./drills-library.js')
        : [];

  const PHASES = [
    {
      id: 1,
      title: 'Phase 1 · Stop Blunders',
      rating: '100 → 600',
      days: [1, 14],
      summary: 'Eliminate 1-move hanging pieces, count defenders, stop Scholar’s Mate, learn forks/pins/back-rank, Ladder Mate & Stalemate avoidance.'
    },
    {
      id: 2,
      title: 'Phase 2 · 2-Move Tactics',
      rating: '600 → 800',
      days: [15, 22],
      summary: 'Check opponent replies before capturing, remove defenders, spot overloads & discovered checks, trap greedy pieces, deliver K+Q Checkmate.'
    },
    {
      id: 3,
      title: 'Phase 3 · 1000 Strategy & Endgames',
      rating: '800 → 1000',
      days: [23, 30],
      summary: 'Connect Rooks, seize open files & the 7th rank, play central pawn breaks, win K+P Opposition & K+R Checkmate, apply the Tarrasch Rule.'
    }
  ];

  const STAGES = [
    {
      id: 'vision',
      label: '1. Board Vision & Safety',
      desc: 'Scan undefended pieces, diagonals, and defender counts before every move'
    },
    {
      id: 'defense',
      label: '2. Threat Scan (CCT) & Prophylaxis',
      desc: 'Check what your opponent threatens, verify 2-move replies, and stop their plan first'
    },
    {
      id: 'opening',
      label: '3. First 10 Moves & Traps',
      desc: 'Develop smoothly, castle within 10 moves, and punish early Queen or Legal/QGA traps'
    },
    {
      id: 'tactics',
      label: '4. 100→1000 Tactics',
      desc: 'Forks, pins, skewers, overloads, discovered checks, back-rank mates & trapped pieces'
    },
    {
      id: 'midgame',
      label: '5. Middlegame Planning',
      desc: 'Connect Rooks, seize open files, invade the 7th rank & execute central pawn breaks'
    },
    {
      id: 'endgame',
      label: '6. Endgames & Checkmates',
      desc: 'Ladder mate, K+Q mate, K+R mate, K+P opposition & Rule of the Square, Rook endgames'
    }
  ];

  const DRILLS = [...p1, ...p2, ...p3].map((d) => ({
    ...d,
    stage: d.stage === 'cct' ? 'defense' : d.stage
  }));

  const VISION_DRILLS = DRILLS.filter((d) => d.kind === 'scanner');

  const DAYS = [
    {
      day: 1,
      phase: 1,
      week: 1,
      ratingRange: '100–600',
      title: 'Board Vision: Spot Free Pieces & Long Diagonals',
      estMinutes: 10,
      greeting: 'Day 1 starts your 100→1000 reset: most early losses happen simply because eyes skip across corners or diagonals. Let’s train full-board sight first.',
      lesson: {
        headline: 'Scan every corner, Rook, Bishop, and Queen edge-to-edge before moving.',
        demoFen: 'rnb1kbnr/pppp1ppp/8/6q1/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4',
        demoColor: 'w',
        demoLastMove: { from: 'd8', to: 'g5' },
        demoArrows: [{ from: 'g5', to: 'g2', color: 'red' }, { from: 'c1', to: 'g5', color: 'green' }],
        points: [
          'Before defending a pawn when attacked, look diagonally across ALL 8 ranks—did your opponent just walk onto a square with ZERO defenders?',
          'Corner Bishops (`b7`, `g7`, `c1`, `f1`) and far-side Rooks often hide in blind spots.',
          'Practice scanning ALL undefended pieces first so zero-defender targets jump out at a glance.'
        ],
        steps: [
          {
            title: 'Step 1: Spot What the New Move Attacks',
            caption: 'Black swung their Queen out to `g5` attacking `g2`. Most beginners immediately push `g3` or panic—STOP and scan the whole board first!',
            fen: 'rnb1kbnr/pppp1ppp/8/6q1/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4',
            color: 'w',
            lastMove: { from: 'd8', to: 'g5' },
            arrows: [{ from: 'g5', to: 'g2', color: 'red' }],
            highlight: ['g5', 'g2']
          },
          {
            title: 'Step 2: Trace Every Long Diagonal From Back Home',
            caption: 'Trace diagonally edge-to-edge from your home Bishop on `c1` (`c1` → `g5`): zero Black pieces guard `g5`!',
            fen: 'rnb1kbnr/pppp1ppp/8/6q1/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4',
            color: 'w',
            lastMove: { from: 'd8', to: 'g5' },
            arrows: [{ from: 'c1', to: 'g5', color: 'green' }],
            highlight: ['c1', 'g5']
          },
          {
            title: 'Step 3: Capture the Exposed Queen for Free!',
            caption: '`Bxg5` wins Black’s Queen cleanly (`+9`)! Corner Bishops (`b7`, `g7`, `c1`, `f1`) and far Rooks often hide in blind spots—scan long lines first.',
            fen: 'rnb1kbnr/pppp1ppp/8/6B1/3QP3/8/PPP2PPP/RN2KBNR b KQkq - 0 4',
            color: 'w',
            lastMove: { from: 'c1', to: 'g5' },
            arrows: [{ from: 'c1', to: 'g5', color: 'green' }],
            highlight: ['g5']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d1-1',
        'p1-d1-2',
        'p1-d1-3',
        'p1-d1-4',
        'p1-d1-5',
        'p1-d1-6',
        'p1-d1-7',
        'p1-d1-8'
      ],
      mission: 'Play 1 Rapid (10|0) game today. Spend the first 3 seconds on every turn checking the long diagonals before clicking a piece.'
    },
    {
      day: 2,
      phase: 1,
      week: 1,
      ratingRange: '100–600',
      title: 'Count Defenders (Stop Grabbing Poisoned Pawns)',
      estMinutes: 10,
      greeting: 'Day 2 fixes the second biggest 200-Elo leak: grabbing an opponent’s pawn or piece without counting who defends it.',
      lesson: {
        headline: 'Compare attackers vs. defenders BEFORE you trade—2 defenders beat 1 attacker.',
        demoFen: 'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
        demoColor: 'w',
        demoLastMove: { from: 'd7', to: 'd6' },
        demoArrows: [
          { from: 'c6', to: 'e5', color: 'red' },
          { from: 'd6', to: 'e5', color: 'red' },
          { from: 'f3', to: 'e5', color: 'amber' }
        ],
        points: [
          'A "poisoned" pawn or piece looks free right now, but recapturing trades your 3-point Bishop/Knight for a 1-point pawn.',
          'Piece values cheat-sheet: Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, Queen = 9.',
          'Count how many enemy pieces guard the square AND what their values are before capturing.'
        ],
        steps: [
          {
            title: 'Step 1: Count Defenders Before Grabbing `e5`',
            caption: 'Black just pushed `d6`. Before clicking `Nf3` onto `e5`, count guards: `Nc6` AND `d6` BOTH protect `e5` (`2` defenders vs your `1` attacker!).',
            fen: 'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
            color: 'w',
            lastMove: { from: 'd7', to: 'd6' },
            arrows: [
              { from: 'c6', to: 'e5', color: 'red' },
              { from: 'd6', to: 'e5', color: 'red' },
              { from: 'f3', to: 'e5', color: 'amber' }
            ],
            highlight: ['e5', 'c6', 'd6']
          },
          {
            title: 'Step 2: What Happens If You Grab `Nxe5??`',
            caption: 'After `Nxe5??`, Black plays `...dxe5` (`or ...Nxe5`) trading your `3`-point Knight for a `1`-point pawn—classic **Poisoned Pawn** mistake!',
            fen: 'r1bqkbnr/ppp2ppp/2np4/4N3/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4',
            color: 'w',
            lastMove: { from: 'f3', to: 'e5' },
            arrows: [{ from: 'd6', to: 'e5', color: 'red' }, { from: 'c6', to: 'e5', color: 'red' }],
            highlight: ['e5']
          },
          {
            title: 'Step 3: Resist Traps — Keep Piece Values Safe!',
            caption: 'Instead of losing `3` points for `1`, castle `O-O` (`or push d3`)! Memorize: **Pawn=1, Knight=3, Bishop=3, Rook=5, Queen=9**.',
            fen: 'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 1 4',
            color: 'w',
            lastMove: { from: 'e1', to: 'g1' },
            arrows: [{ from: 'e1', to: 'g1', color: 'green' }],
            highlight: ['g1', 'f1']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d2-1',
        'p1-d2-2',
        'p1-d2-3',
        'p1-d2-4',
        'p1-d2-5',
        'p1-d2-6',
        'p1-d2-7',
        'p1-d2-8'
      ],
      mission: 'Before EVERY capture in today’s game, say "Attackers vs Defenders" out loud in your head.'
    },
    {
      day: 3,
      phase: 1,
      week: 1,
      ratingRange: '100–600',
      title: 'Notice What Your Opponent Just Attacked',
      estMinutes: 10,
      greeting: 'Half of 300-Elo losses happen right after the opponent moves—because you play YOUR plan and never check THEIR last move.',
      lesson: {
        headline: 'Pause right after your opponent moves: "Which of my pieces did that move just target?"',
        demoFen: 'r1bqkbnr/ppp1pppp/3p4/n7/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
        demoColor: 'w',
        demoLastMove: { from: 'c6', to: 'a5' },
        demoArrows: [{ from: 'a5', to: 'c4', color: 'red' }, { from: 'c4', to: 'b3', color: 'green' }],
        points: [
          'Watch the board edges—when a Knight hops to `a5`, `h5`, `a4`, or `h4`, trace its L-shape immediately.',
          'Do not trade a 3-point Bishop or Knight just to win a 1-point central pawn.',
          'Before executing your own idea, run a 2-second scan over the square your opponent’s piece just landed on.'
        ],
        steps: [
          {
            title: 'Step 1: Inspect the Square Black Just Landed On',
            caption: 'Black’s Knight hopped from `c6` out to the edge on `a5`. Edge Knights (`a5`, `h5`, `a4`, `h4`) often point straight at your `c4` Bishop or `f2`!',
            fen: 'r1bqkbnr/ppp1pppp/3p4/n7/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
            color: 'w',
            lastMove: { from: 'c6', to: 'a5' },
            arrows: [{ from: 'a5', to: 'c4', color: 'red' }],
            highlight: ['a5', 'c4']
          },
          {
            title: 'Step 2: What Happens If You Ignore It (`Nc3??`)',
            caption: 'If you rush your own plan (`Nc3??`), Black immediately snaps `...Nxc4`, wiping out your `3`-point Bishop for free!',
            fen: 'r1bqkbnr/ppp1pppp/3p4/n7/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 1 4',
            color: 'w',
            lastMove: { from: 'b1', to: 'c3' },
            arrows: [{ from: 'a5', to: 'c4', color: 'red' }],
            highlight: ['c4']
          },
          {
            title: 'Step 3: Save Your Attacked Piece First (`Bb3`)',
            caption: 'Simply tuck your Bishop safely to `Bb3` (`or check Bb5+`)! Spending `3` seconds scanning the opponent’s last move saves full pieces.',
            fen: 'r1bqkbnr/ppp1pppp/3p4/n7/4P3/1B3N2/PPPP1PPP/RNBQK2R b KQkq - 1 4',
            color: 'w',
            lastMove: { from: 'c4', to: 'b3' },
            arrows: [{ from: 'c4', to: 'b3', color: 'green' }],
            highlight: ['b3']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d3-1',
        'p1-d3-2',
        'p1-d3-3',
        'p1-d3-4',
        'p1-d3-5',
        'p1-d3-6',
        'p1-d3-7',
        'p1-d3-8'
      ],
      mission: 'Force yourself to touch nothing for 3 full seconds after each opponent move in 1 Rapid game.'
    },
    {
      day: 4,
      phase: 1,
      week: 1,
      ratingRange: '100–600',
      title: 'The 5-Second CCT Pre-Move Checklist',
      estMinutes: 12,
      greeting: 'Strong players don’t calculate faster—they check in the right order: Checks, Captures, Threats (CCT).',
      lesson: {
        headline: 'Scan Checks → Captures → Threats before locking in any move.',
        demoFen: 'r1b1k1nr/pppp1ppp/2n2q2/1Nb1p3/2B1P3/5N2/PPPP1PPP/R1BQK2R b KQkq - 3 5',
        demoColor: 'b',
        demoLastMove: { from: 'c3', to: 'b5' },
        demoArrows: [{ from: 'b5', to: 'c7', color: 'red' }, { from: 'c5', to: 'b6', color: 'green' }],
        points: [
          '1) CHECKS: Can either side give Check or Checkmate next move?',
          '2) CAPTURES: Are any of my higher-value pieces hanging or able to take for free?',
          '3) THREATS: If the enemy moved twice in a row, what fork or attack would land (like `Nxc7+`)?'
        ],
        steps: [
          {
            title: 'Step 1: Run Checks → Captures → Threats (CCT)',
            caption: 'White jumped `Nb5`. Before moving fast, scan CCT: 1) **Checks**? None. 2) **Captures**? No free pieces. 3) **Threats**? Look closely at `c7`!',
            fen: 'r1b1k1nr/pppp1ppp/2n2q2/1Nb1p3/2B1P3/5N2/PPPP1PPP/R1BQK2R b KQkq - 3 5',
            color: 'b',
            lastMove: { from: 'c3', to: 'b5' },
            arrows: [{ from: 'b5', to: 'c7', color: 'red' }],
            highlight: ['b5', 'c7']
          },
          {
            title: 'Step 2: If Black Plays Sleepy `...d6??`',
            caption: 'If you miss the `Threat` step and play `...d6??`, White lands `Nxc7+!` next turn—Check on `e8` AND winning your corner Rook on `a8`!',
            fen: 'r1b1k1nr/ppp2ppp/2np1q2/1Nb1p3/2B1P3/5N2/PPPP1PPP/R1BQK2R w KQkq - 0 6',
            color: 'b',
            lastMove: { from: 'd7', to: 'd6' },
            arrows: [
              { from: 'b5', to: 'c7', color: 'red' },
              { from: 'c7', to: 'e8', color: 'red' },
              { from: 'c7', to: 'a8', color: 'red' }
            ],
            highlight: ['c7', 'e8', 'a8']
          },
          {
            title: 'Step 3: Guard `c7` Cleanly (`...Bb6`)!',
            caption: 'Retreating `...Bb6` (`or ...Kd8`) shields `c7` cleanly and shuts down `Nxc7+`. Always complete Step 3 (Threats!) before playing.',
            fen: 'r1b1k1nr/pppp1ppp/1bn2q2/1N2p3/2B1P3/5N2/PPPP1PPP/R1BQK2R w KQkq - 4 6',
            color: 'b',
            lastMove: { from: 'c5', to: 'b6' },
            arrows: [{ from: 'c5', to: 'b6', color: 'green' }, { from: 'b6', to: 'c7', color: 'amber' }],
            highlight: ['b6', 'c7']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d4-1',
        'p1-d4-2',
        'p1-d4-3',
        'p1-d4-4',
        'p1-d4-5',
        'p1-d4-6',
        'p1-d4-7',
        'p1-d4-8'
      ],
      mission: 'Use the Pre-Move Card checklist before finalizing moves in 1 Rapid 10|0 game.'
    },
    {
      day: 5,
      phase: 1,
      week: 1,
      ratingRange: '100–600',
      title: 'Stop Early Queen Traps & Scholar’s Mate',
      estMinutes: 10,
      greeting: 'Up to 600 Elo, opponents rush their Queen out on move 2–3 hoping you panic or drop your Rook. Here is how to crush it cleanly.',
      lesson: {
        headline: 'Defend your center pawn FIRST—never chase with g6/g3 while your e-pawn is unguarded!',
        demoFen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
        demoColor: 'b',
        demoLastMove: { from: 'd1', to: 'h5' },
        demoArrows: [{ from: 'b8', to: 'c6', color: 'green' }, { from: 'h5', to: 'e5', color: 'red' }],
        points: [
          'When `2. Qh5` attacks BOTH `e5` and `f7`, protect `e5` FIRST with `2...Nc6` (since `f7` already has your King).',
          'Wait until `3. Bc4` threatens `Qxf7#`, THEN push `3...g6!`—chasing the Queen cleanly because `e5` is already safe.',
          'You don’t need a trick opening book—just keep `e5`/`e4` defended and develop with gain of time!'
        ],
        steps: [
          {
            title: 'Step 1: White Plays `2. Qh5` — Don’t Push `...g6??` Yet!',
            caption: '`2. Qh5` attacks `e5` AND `f7`. Your King already guards `f7`, while `e5` is undefended! Pushing `...g6??` loses to `Qxe5+` winning `Rh8`!',
            fen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
            color: 'b',
            lastMove: { from: 'd1', to: 'h5' },
            arrows: [{ from: 'h5', to: 'e5', color: 'red' }, { from: 'h5', to: 'f7', color: 'amber' }],
            highlight: ['e5', 'f7']
          },
          {
            title: 'Step 2: Defend Your Center Pawn First (`2...Nc6`)',
            caption: 'Play `2...Nc6!` calmly protecting `e5` and developing a piece at the same time.',
            fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 2 3',
            color: 'b',
            lastMove: { from: 'b8', to: 'c6' },
            arrows: [{ from: 'b8', to: 'c6', color: 'green' }, { from: 'c6', to: 'e5', color: 'amber' }],
            highlight: ['c6', 'e5']
          },
          {
            title: 'Step 3: Now `3. Bc4` Actually Threatens `Qxf7#`!',
            caption: 'White adds `Bc4` targeting `f7` for Checkmate (`Qxf7#`). NOW stop the mate cleanly!',
            fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
            color: 'b',
            lastMove: { from: 'f1', to: 'c4' },
            arrows: [{ from: 'c4', to: 'f7', color: 'red' }, { from: 'h5', to: 'f7', color: 'red' }],
            highlight: ['f7']
          },
          {
            title: 'Step 4: Block Mate AND Chase the Queen (`3...g6!`)',
            caption: 'Now `3...g6!` cuts off `Qh5` safely because `e5` is already defended by `Nc6`! Next White retreats (`Qf3`) and you develop `...Nf6` ahead in tempo.',
            fen: 'r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4',
            color: 'b',
            lastMove: { from: 'g7', to: 'g6' },
            arrows: [{ from: 'g7', to: 'g6', color: 'green' }, { from: 'g6', to: 'h5', color: 'amber' }],
            highlight: ['g6', 'e5']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d5-1',
        'p1-d5-2',
        'p1-d5-3',
        'p1-d5-4',
        'p1-d5-5',
        'p1-d5-6',
        'p1-d5-7',
        'p1-d5-8'
      ],
      mission: 'If anyone plays an early `Qh5` or `Qf3` today, defend the center first and chase the Queen calmly.'
    },
    {
      day: 6,
      phase: 1,
      week: 1,
      ratingRange: '100–600',
      title: 'Master the First 10 Moves Without Memorizing',
      estMinutes: 10,
      greeting: 'Instead of memorizing 15 moves of theory, follow 4 rock-solid principles that work for both White and Black.',
      lesson: {
        headline: 'Center pawns, minor pieces toward the middle, Castle within 10 moves, skip edge pawns.',
        demoFen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5',
        demoColor: 'w',
        demoLastMove: { from: 'g8', to: 'f6' },
        demoArrows: [{ from: 'e1', to: 'g1', color: 'green' }],
        points: [
          '1. Put 1 or 2 pawns in the center (`e4`, `d4`, or `e5`, `d5`).',
          '2. Bring Knights out toward `f3`/`c3` before Bishops, and avoid moving the same piece twice.',
          '3. Castle Kingside (`O-O`) within your first 10 moves instead of creeping edge pawns (`a3`, `h3`, `a6`, `h6`).'
        ],
        steps: [
          {
            title: 'Step 1: Stake a Claim in the Center (`e4`/`d4`)',
            caption: 'Rule #1 of the First 10 Moves: put 1–2 pawns into the center (`e4`, `d4`, `e5`, `d5`) to open diagonals for your Bishops and Queen.',
            fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
            color: 'w',
            lastMove: { from: 'e7', to: 'e5' },
            arrows: [{ from: 'd2', to: 'd4', color: 'amber' }],
            highlight: ['e4', 'd4', 'e5', 'd5']
          },
          {
            title: 'Step 2: Knights & Bishops Toward the Middle (Once Each)',
            caption: 'Bring Knights to `f3`/`c3` and Bishops to active diagonals (`Bc4`/`Bf4`). Don’t waste moves creeping `a3`/`h3` without a real threat!',
            fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5',
            color: 'w',
            lastMove: { from: 'g8', to: 'f6' },
            arrows: [{ from: 'f3', to: 'd4', color: 'green' }, { from: 'c4', to: 'f7', color: 'amber' }],
            highlight: ['f3', 'c3', 'c4']
          },
          {
            title: 'Step 3: Castle Within 10 Moves (`O-O`)!',
            caption: 'Castle Kingside early (`O-O`)! Your King tucks behind `f2–g2–h2` pawns and your `h1` Rook wakes up automatically.',
            fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQ1RK1 b kq - 5 5',
            color: 'w',
            lastMove: { from: 'e1', to: 'g1' },
            arrows: [{ from: 'e1', to: 'g1', color: 'green' }],
            highlight: ['g1', 'f1']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d6-1',
        'p1-d6-2',
        'p1-d6-3',
        'p1-d6-4',
        'p1-d6-5',
        'p1-d6-6',
        'p1-d6-7',
        'p1-d6-8'
      ],
      mission: 'Aim to have your King castled and all 4 minor pieces developed before Move 10 in every Rapid game.'
    },
    {
      day: 7,
      phase: 1,
      week: 1,
      ratingRange: '100–600',
      title: 'Week 1 Checkpoint — Habits + 1 Real Game Review',
      estMinutes: 15,
      greeting: 'Time for a weekly checkpoint! First solve 5 diagnostic habit boards, then open Game Review and diagnose ONE real game of yours.',
      lesson: {
        headline: 'Test your Week 1 habits, then find the VERY FIRST blunder and check your clock!',
        demoFen: 'r2qkb1r/1pp2ppp/p1np1n2/4p1B1/2B1P3/1QNP4/PPP2PPP/R3K2R w KQkq - 0 9',
        demoColor: 'w',
        demoLastMove: null,
        demoArrows: [{ from: 'g5', to: 'f6', color: 'amber' }],
        points: [
          'Solve the 5 diagnostic boards below first to verify your vision, defense, and mate scan.',
          'Then open Game Review, fetch or paste 1 recent 10|0 game, and look at your VERY FIRST big drop.',
          'If you moved in 2–4 seconds with 8+ minutes still left, click "Save Blunder as Practice Drill" to build your Personal Blunder Deck!'
        ],
        steps: [
          {
            title: 'Step 1: Spot Your Very First Mistake in Game Review',
            caption: 'When reviewing a Rapid loss, jump to the VERY FIRST sharp drop in material—like pushing `2...g6??` here while `e5` was undefended.',
            fen: 'rnbqkbnr/pppp1p1p/6p1/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR w KQkq - 0 3',
            color: 'w',
            lastMove: { from: 'g7', to: 'g6' },
            arrows: [{ from: 'h5', to: 'e5', color: 'red' }],
            highlight: ['g6', 'e5']
          },
          {
            title: 'Step 2: Check What Followed & Check Your Clock',
            caption: '`3. Qxe5+` forked King and Rook! Notice: did you play it in `2` seconds with `9:30` still on your clock? Rushing is the #1 300-Elo bug.',
            fen: 'rnbqkbnr/pppp1p1p/6p1/4Q3/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 0 3',
            color: 'w',
            lastMove: { from: 'h5', to: 'e5' },
            arrows: [{ from: 'e5', to: 'e8', color: 'red' }, { from: 'e5', to: 'h8', color: 'red' }],
            highlight: ['e5', 'h8']
          },
          {
            title: 'Step 3: Turn Real Mistakes Into Your Custom Blunder Deck',
            caption: 'Today: solve all 5 Week-1 diagnostic drills, open **Game Review** on 1 Rapid game, and click **Save Blunder as Practice Drill**!',
            fen: 'r2qkb1r/1pp2ppp/p1np1n2/4p1B1/2B1P3/1QNP4/PPP2PPP/R3K2R w KQkq - 0 9',
            color: 'w',
            lastMove: null,
            arrows: [{ from: 'g5', to: 'f6', color: 'amber' }],
            highlight: ['g5', 'f6']
          }
        ]
      },
      practiceType: 'review_day',
      drillIds: ['p1-d7-1', 'p1-d7-2', 'p1-d7-3', 'p1-d7-4', 'p1-d7-5'],
      mission: 'Open Game Review, inspect 1 game all the way to your first material loss, save 1 custom drill to My Blunder Deck, and write your focus note.'
    },
    {
      day: 8,
      phase: 1,
      week: 2,
      ratingRange: '100–600',
      title: 'Win Material With Forks (Double Attacks)',
      estMinutes: 10,
      greeting: 'Now that you stop giving away free pieces, learn the #1 tactic that wins games at 400–600 Elo: the Fork!',
      lesson: {
        headline: 'Hit two high-value targets at the exact same time—your opponent can only save one!',
        demoFen: 'r3k3/pp3ppp/3p4/2bN4/8/8/PPP2PPP/4K3 w - - 0 18',
        demoColor: 'w',
        demoLastMove: { from: 'f8', to: 'c5' },
        demoArrows: [
          { from: 'd5', to: 'c7', color: 'green' },
          { from: 'c7', to: 'e8', color: 'amber' },
          { from: 'c7', to: 'a8', color: 'amber' }
        ],
        points: [
          'Any piece can fork, but Knights are sneaky because nobody can block a Knight check!',
          'Even simple Pawns fork when pushing forward (`d4` or `e5`) attacks two enemy pieces sitting 1 file apart.',
          'Bonus trick: spot enemy King+Rook or Queen+King forks BEFORE they land on `c2`, `f2`, `c7`, or `f7`!'
        ],
        steps: [
          {
            title: 'Step 1: Look for Two Unprotected/High Targets',
            caption: 'Trace L-shaped Knight hops from `d5`: square `c7` attacks Black’s King on `e8` AND corner Rook on `a8` at the exact same moment!',
            fen: 'r3k3/pp3ppp/3p4/2bN4/8/8/PPP2PPP/4K3 w - - 0 18',
            color: 'w',
            lastMove: { from: 'f8', to: 'c5' },
            arrows: [
              { from: 'd5', to: 'c7', color: 'green' },
              { from: 'c7', to: 'e8', color: 'amber' },
              { from: 'c7', to: 'a8', color: 'amber' }
            ],
            highlight: ['c7', 'e8', 'a8']
          },
          {
            title: 'Step 2: Land the Unblockable Knight Fork (`Nc7+`)!',
            caption: '`Nc7+` forces Black’s King to move—nobody can block a Knight check! Next move `Nxa8` wins a free Rook (`+5`).',
            fen: 'r3k3/ppN2ppp/3p4/2b5/8/8/PPP2PPP/4K3 b - - 1 18',
            color: 'w',
            lastMove: { from: 'd5', to: 'c7' },
            arrows: [{ from: 'c7', to: 'e8', color: 'green' }, { from: 'c7', to: 'a8', color: 'amber' }],
            highlight: ['c7', 'a8']
          },
          {
            title: 'Step 3: Defend Fork Squares (`c2`, `f2`, `c7`, `f7`)!',
            caption: 'Never let an enemy Knight hop onto `c2` or `f2` to fork YOUR King and Rook! Notice `...Nb4` here eyes `c2` (`guard c2 or kick b4 cleanly`).',
            fen: 'r1bqk2r/pppp1ppp/8/4p3/1nB1P3/2N2N2/PPPP1PPP/R1BQ1RK1 w KQkq - 4 6',
            color: 'w',
            lastMove: { from: 'c6', to: 'b4' },
            arrows: [{ from: 'b4', to: 'c2', color: 'red' }, { from: 'c2', to: 'a1', color: 'red' }],
            highlight: ['b4', 'c2', 'a1']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d8-1',
        'p1-d8-2',
        'p1-d8-3',
        'p1-d8-4',
        'p1-d8-5',
        'p1-d8-6',
        'p1-d8-7',
        'p1-d8-8'
      ],
      mission: 'Scan for `c7`/`c2`/`f7`/`f2` Knight forks and Pawn forks in today’s Rapid game.'
    },
    {
      day: 9,
      phase: 1,
      week: 2,
      ratingRange: '100–600',
      title: 'Pins & Skewers — Freeze Enemy Pieces',
      estMinutes: 12,
      greeting: 'Pins win dozens of games below 600—both when YOU pin a Knight/Queen and when you avoid moving your own pinned piece.',
      lesson: {
        headline: 'Attack a piece lined up in front of a King or Queen—and stack a SECOND attacker on it!',
        demoFen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1B1/3PP3/5N2/PPP2PPP/RN1QKB1R b KQkq - 2 4',
        demoColor: 'b',
        demoLastMove: { from: 'c1', to: 'g5' },
        demoArrows: [{ from: 'g5', to: 'f6', color: 'red' }, { from: 'f6', to: 'd8', color: 'red' }],
        points: [
          'Pin rule #1: NEVER move a piece pinned directly to your King (illegal!) or your Queen (`hangs your Queen!`).',
          'Pin rule #2 ("PP on the PP"): Pile a second attacker (`Nd5`, `Qf3`, `e5`) onto a pinned piece—it cannot run away!',
          'Skewer = reverse pin: Check a King/Queen sitting in front of a Rook (`Ba4+` / `Qa4+`) and win the piece behind it!'
        ],
        steps: [
          {
            title: 'Step 1: Never Move a Pinned Piece!',
            caption: '`Bg5` pins your `f6` Knight straight to your `d8` Queen! Moving `...Nxe4??` lets `Bxd8` take your entire Queen!',
            fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1B1/3PP3/5N2/PPP2PPP/RN1QKB1R b KQkq - 2 4',
            color: 'b',
            lastMove: { from: 'c1', to: 'g5' },
            arrows: [{ from: 'g5', to: 'f6', color: 'red' }, { from: 'f6', to: 'd8', color: 'red' }],
            highlight: ['g5', 'f6', 'd8']
          },
          {
            title: 'Step 2: Pile Pressure Onto Pinned Pieces (`...Nd4!`)',
            caption: 'Flipped! Your `Bg4` pins White’s `f3` Knight to `Qd1`—so jump `...Nd4` stacking a SECOND attacker onto the frozen Knight!',
            fen: 'r2qk1nr/ppp2ppp/3p4/2b1p3/2BnP1b1/2NP1N2/PPP2PPP/R1BQ1RK1 w kq - 3 8',
            color: 'b',
            lastMove: { from: 'c6', to: 'd4' },
            arrows: [{ from: 'c6', to: 'd4', color: 'green' }, { from: 'd4', to: 'f3', color: 'amber' }],
            highlight: ['d4', 'f3']
          },
          {
            title: 'Step 3: Skewer = Attack Through the Front Piece!',
            caption: 'Look along rank 5 (`Kd5` in front of `Rh5`): `Ra5+` checks the King FIRST, forcing it aside and winning the `h5` Rook for free!',
            fen: '8/8/8/R2k3r/8/8/8/6K1 b - - 1 42',
            color: 'b',
            lastMove: { from: 'a1', to: 'a5' },
            arrows: [{ from: 'a1', to: 'a5', color: 'green' }, { from: 'a5', to: 'h5', color: 'amber' }],
            highlight: ['a5', 'd5', 'h5']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d9-1',
        'p1-d9-2',
        'p1-d9-3',
        'p1-d9-4',
        'p1-d9-5',
        'p1-d9-6',
        'p1-d9-7',
        'p1-d9-8'
      ],
      mission: 'Check along every Rook/Bishop/Queen line before moving any blocker piece today.'
    },
    {
      day: 10,
      phase: 1,
      week: 2,
      ratingRange: '100–600',
      title: 'Back-Rank Checkmate (Attack & Defend)',
      estMinutes: 10,
      greeting: 'A trapped King behind three castled pawns loses thousands of games even when up a Queen or Rook. Learn both sides!',
      lesson: {
        headline: 'Make 1 breathing square (`h3`/`h6` once safe)—and always check your opponent’s 8th rank!',
        demoFen: '6k1/p4ppp/8/8/n7/8/PP3PPP/3R2K1 w - - 1 25',
        demoColor: 'w',
        demoLastMove: { from: 'c3', to: 'a4' },
        demoArrows: [{ from: 'd1', to: 'd8', color: 'green' }],
        points: [
          'When `f2-g2-h2` or `f7-g7-h7` pawns haven’t moved, ONE Rook or Queen on the back rank delivers instant Checkmate!',
          'Check before lifting your defending Rook off rank 1 (`Rd1`)—give your King an escape square (`h3`/`g3`) first!',
          'Before celebrating up a Rook/Queen late game, glance down the opponent’s back rank for free Checkmates.'
        ],
        steps: [
          {
            title: 'Step 1: Spot Trapped Back-Rank Pawns (`f7–g7–h7`)',
            caption: 'Black’s pawns haven’t opened a single escape square for `Kg8` (`f7–g7–h7` wall them in), and your `d1` Rook owns the open `d`-file!',
            fen: '6k1/p4ppp/8/8/n7/8/PP3PPP/3R2K1 w - - 1 25',
            color: 'w',
            lastMove: { from: 'c3', to: 'a4' },
            arrows: [{ from: 'd1', to: 'd8', color: 'green' }],
            highlight: ['g8', 'f7', 'g7', 'h7']
          },
          {
            title: 'Step 2: Instant Back-Rank Checkmate (`Rd8#`)!',
            caption: '`Rd8#` is Checkmate in 1—even if down material, always check the enemy 8th or 1st rank for an unguarded back rank!',
            fen: '3R2k1/p4ppp/8/8/n7/8/PP3PPP/6K1 b - - 2 25',
            color: 'w',
            lastMove: { from: 'd1', to: 'd8' },
            arrows: [{ from: 'd1', to: 'd8', color: 'green' }],
            highlight: ['d8', 'g8']
          },
          {
            title: 'Step 3: Defend Early — Make 1 Breathing Square (`h3`)!',
            caption: 'Before lifting your defending `d1` Rook off rank 1, nudge `h3` (`or g3`) so `Kg1` always has a safe `h2` escape hole!',
            fen: '3r2k1/pp3ppp/8/8/8/7P/PP3PP1/3R2K1 b - - 0 22',
            color: 'w',
            lastMove: { from: 'h2', to: 'h3' },
            arrows: [{ from: 'h2', to: 'h3', color: 'green' }, { from: 'g1', to: 'h2', color: 'amber' }],
            highlight: ['h3', 'h2']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d10-1',
        'p1-d10-2',
        'p1-d10-3',
        'p1-d10-4',
        'p1-d10-5',
        'p1-d10-6',
        'p1-d10-7',
        'p1-d10-8'
      ],
      mission: 'Make 1 safe King escape square early in the endgame before pushing pawns.'
    },
    {
      day: 11,
      phase: 1,
      week: 2,
      ratingRange: '100–600',
      title: 'The Trade Rule (Ahead vs. Behind)',
      estMinutes: 10,
      greeting: 'Should you swap Queens or avoid trades? The simple rule below keeps you from blowing winning games.',
      lesson: {
        headline: 'Up in material → Trade Queens & equal pieces! Down in material → Keep Queens on!',
        demoFen: 'r5k1/pp3ppp/4q3/8/8/4Q3/PP3PPP/3RR1K1 w - - 2 24',
        demoColor: 'w',
        demoLastMove: { from: 'd7', to: 'e6' },
        demoArrows: [{ from: 'e3', to: 'e6', color: 'green' }],
        points: [
          'When YOU are ahead by a Knight, Bishop, or Rook: trade Queens and Rooks! Zero counterplay left for your opponent.',
          'When YOU are behind: NEVER trade Queens cleanly unless forced—keep pieces active for forks and checks.',
          'Watch out before grabbing a decoy pawn (`Nxd5??`): check if a stronger piece or back-rank trap stays protected.'
        ],
        steps: [
          {
            title: 'Step 1: Count Material Advantage First',
            caption: 'Check material: YOU have TWO Rooks vs Black’s ONE Rook (`+5` ahead!). When cleanly ahead, Queens create danger—trade them off!',
            fen: 'r5k1/pp3ppp/4q3/8/8/4Q3/PP3PPP/3RR1K1 w - - 2 24',
            color: 'w',
            lastMove: { from: 'd7', to: 'e6' },
            arrows: [{ from: 'e3', to: 'e6', color: 'green' }],
            highlight: ['e3', 'e6', 'd1', 'e1']
          },
          {
            title: 'Step 2: Ahead in Material → Force Queen Trades (`Qxe6`)!',
            caption: '`Qxe6!` forces `...fxe6` (`or swaps into R+R vs R`), erasing all Queen checks and letting your extra Rook cruise home.',
            fen: 'r5k1/pp3ppp/4Q3/8/8/8/PP3PPP/3RR1K1 b - - 0 24',
            color: 'w',
            lastMove: { from: 'e3', to: 'e6' },
            arrows: [{ from: 'e3', to: 'e6', color: 'green' }],
            highlight: ['e6']
          },
          {
            title: 'Step 3: Behind in Material? Refuse Trades (`Qc1`)!',
            caption: 'Flipped! Down a Rook? NEVER trade Queens—step `Qc1` dodging the swap AND guarding `d1` against `...Rd1#`!',
            fen: '3r2k1/5ppp/8/8/4q3/8/5PPP/2Q3K1 b - - 1 32',
            color: 'w',
            lastMove: { from: 'e3', to: 'c1' },
            arrows: [{ from: 'e3', to: 'c1', color: 'green' }],
            highlight: ['c1', 'd1']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d11-1',
        'p1-d11-2',
        'p1-d11-3',
        'p1-d11-4',
        'p1-d11-5',
        'p1-d11-6',
        'p1-d11-7',
        'p1-d11-8'
      ],
      mission: 'Whenever you are up +3 or more today, actively offer Queen or Rook trades.'
    },
    {
      day: 12,
      phase: 1,
      week: 2,
      ratingRange: '100–600',
      title: 'Ladder Mate Practice (Finish Won Games!)',
      estMinutes: 12,
      greeting: 'Getting ahead by two Rooks means nothing if you run out of time shuffling. Master the automatic Two-Rook Ladder Mate!',
      lesson: {
        headline: 'One Rook builds the wall, the other checks! Swing across if the enemy King attacks.',
        demoFen: '8/8/3k4/8/8/8/R7/1R4K1 w - - 0 40',
        demoColor: 'w',
        demoLastMove: { from: 'e6', to: 'd6' },
        demoArrows: [{ from: 'b1', to: 'b6', color: 'green' }, { from: 'a2', to: 'a7', color: 'amber' }],
        points: [
          '1. Cut the King off along a rank/file so they stay trapped on the top edge.',
          '2. Leapfrog your other Rook 1 rank higher with Check (`Rb6+`, then `Ra7+`, then `Rb8#`).',
          '3. If the enemy King gets right next to a Rook, swing THAT Rook cleanly to the far side (`g`/`h`-file) and keep rolling!'
        ],
        steps: [
          {
            title: 'Step 1: Use Your Second Rook to Check (`Rb6+`)',
            caption: 'Your `a2` Rook builds a fence along rank 2. Leapfrog your other Rook onto rank 6 (`Rb6+`) pushing Black’s King back toward rank 8!',
            fen: '8/8/1R1k4/8/8/8/R7/6K1 b - - 1 40',
            color: 'w',
            lastMove: { from: 'b1', to: 'b6' },
            arrows: [{ from: 'b1', to: 'b6', color: 'green' }, { from: 'b6', to: 'h6', color: 'amber' }],
            highlight: ['b6']
          },
          {
            title: 'Step 2: Black Walks Right Beside Your `b6` Rook!',
            caption: 'Smart defense: Black plays `...Kc7` attacking `Rb6` (`now Ra7+?? drops Rb6`!). Do NOT retreat backward to `b2`!',
            fen: '8/2k5/1R6/8/8/8/R7/6K1 w - - 2 41',
            color: 'w',
            lastMove: { from: 'd6', to: 'c7' },
            arrows: [{ from: 'c7', to: 'b6', color: 'red' }, { from: 'b6', to: 'h6', color: 'green' }],
            highlight: ['c7', 'b6', 'h6']
          },
          {
            title: 'Step 3: Swing Far Across (`Rh6`) — Keep the 6th Rank!',
            caption: 'Slide horizontally all the way over to `h6`! Your wall on rank 6 stays intact (`now a2->a7+ next turn forces Black onto rank 8 for Ra8#`)!',
            fen: '8/2k5/7R/8/8/8/R7/6K1 b - - 3 41',
            color: 'w',
            lastMove: { from: 'b6', to: 'h6' },
            arrows: [{ from: 'b6', to: 'h6', color: 'green' }, { from: 'a2', to: 'a7', color: 'amber' }],
            highlight: ['h6', 'a7']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d12-1',
        'p1-d12-2',
        'p1-d12-3',
        'p1-d12-4',
        'p1-d12-5',
        'p1-d12-6',
        'p1-d12-7',
        'p1-d12-8'
      ],
      mission: 'Play out the interactive Ladder Mate bot twice without losing a single Rook.'
    },
    {
      day: 13,
      phase: 1,
      week: 2,
      ratingRange: '100–600',
      title: 'Stop Accidental Stalemate! (Don’t Blow Wins)',
      estMinutes: 10,
      greeting: 'Nothing hurts like being up two Queens or a Rook and accidentally turning a win into a Draw! Learn the 5-second Stalemate Shield.',
      lesson: {
        headline: 'When way ahead vs. a lone King: EITHER give Check OR verify they have 1+ legal square!',
        demoFen: 'k7/8/1K6/8/2Q5/8/8/8 w - - 0 50',
        demoColor: 'w',
        demoLastMove: { from: 'b8', to: 'a8' },
        demoArrows: [{ from: 'c4', to: 'c8', color: 'green' }, { from: 'c4', to: 'b5', color: 'red' }],
        points: [
          'Stalemate = the opponent is NOT in Check AND has ZERO legal moves anywhere on the board (instant Draw!).',
          'Remember: blocked pawns CANNOT move! Treat a lone King with blocked pawns just like a bare King.',
          'With 2 Queens or Rook+King near an edge, double-check that every quiet move still leaves the King a legal escape square.'
        ],
        steps: [
          {
            title: 'Step 1: Spot Corner Stalemate Danger (`Ka8`)',
            caption: 'Up a Queen, `Kb6` already takes away `a7` and `b7`. Before moving `Qc4` lazily onto `b5`, check Black’s escape squares!',
            fen: 'k7/8/1K6/8/2Q5/8/8/8 w - - 0 50',
            color: 'w',
            lastMove: { from: 'b8', to: 'a8' },
            arrows: [{ from: 'c4', to: 'b5', color: 'red' }, { from: 'c4', to: 'c8', color: 'green' }],
            highlight: ['a8', 'a7', 'b7', 'b8']
          },
          {
            title: 'Step 2: Mistake `Qb5??` — Instant STALEMATE Draw!',
            caption: 'Wait—`Qb5` cuts off `b8`, while `Kb6` takes `a7`/`b7`, with ZERO Check! `Ka8` has 0 legal moves = half a point thrown away!',
            fen: 'k7/8/1K6/1Q6/8/8/8/8 b - - 1 50',
            color: 'w',
            lastMove: { from: 'c4', to: 'b5' },
            arrows: [{ from: 'b5', to: 'b8', color: 'red' }, { from: 'b6', to: 'a7', color: 'red' }],
            highlight: ['a8', 'b5']
          },
          {
            title: 'Step 3: Golden Rule — Give Check (`Qc8#`) or Leave Air!',
            caption: '`Qc8#` is clean Checkmate! Whenever way ahead vs a lone King (`or blocked pawns!`), ALWAYS check OR leave `1+` legal King move.',
            fen: 'k1Q5/8/1K6/8/8/8/8/8 b - - 1 50',
            color: 'w',
            lastMove: { from: 'c4', to: 'c8' },
            arrows: [{ from: 'c4', to: 'c8', color: 'green' }],
            highlight: ['c8', 'a8']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p1-d13-1',
        'p1-d13-2',
        'p1-d13-3',
        'p1-d13-4',
        'p1-d13-5',
        'p1-d13-6',
        'p1-d13-7',
        'p1-d13-8'
      ],
      mission: 'Before EVERY non-check move in an endgame today, point to at least 1 square the enemy King can still move to.'
    },
    {
      day: 14,
      phase: 1,
      week: 2,
      ratingRange: '100–600',
      title: 'Phase 1 Graduation Exam (10 Boards)',
      estMinutes: 15,
      greeting: 'Phase 1 Final Test! Solve 10 brand-new boards covering vision, poisoned pawns, Scholar’s Mate, forks, pins, back-rank mate & stalemate defense. Score 7/10+ to graduate to 600–800!',
      lesson: {
        headline: 'Use your full 5-second pre-move scan on all 10 boards—no rush, zero guessing.',
        demoFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        demoColor: 'w',
        demoLastMove: null,
        demoArrows: [],
        points: [
          '1. Scan undefended pieces & long diagonals first.',
          '2. Count Attackers vs Defenders before grabbing any pawn or piece.',
          '3. Ask: Checks → Captures → Threats → No Stalemate before releasing every move!'
        ],
        steps: [
          {
            title: 'Step 1: Pillar #1 — Whole-Board Sight & Counting',
            caption: 'Across all 10 Exam boards: scan long diagonals (`c1` → `g5`), undefended Rooks/Bishops, and count **Attackers vs Defenders** first.',
            fen: 'rnb1kbnr/pppp1ppp/8/6q1/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4',
            color: 'w',
            lastMove: { from: 'd8', to: 'g5' },
            arrows: [{ from: 'c1', to: 'g5', color: 'green' }],
            highlight: ['c1', 'g5']
          },
          {
            title: 'Step 2: Pillar #2 — CCT Pre-Move Safety Check',
            caption: 'Ask **Checks → Captures → Threats** on every move (`like blocking White’s Bc4+Ng5 threat on f7 cleanly with ...d5!`).',
            fen: 'r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq d6 0 5',
            color: 'w',
            lastMove: { from: 'd7', to: 'd5' },
            arrows: [{ from: 'd7', to: 'd5', color: 'green' }],
            highlight: ['d5', 'f7']
          },
          {
            title: 'Step 3: Pillar #3 — Finish Tactics & Guard Stalemates',
            caption: 'Spot Forks, Pins, Back-Rank Mates (`Rd8#`), Trade Rule (`ahead = trade!`), and verify zero Stalemate. Score **7/10+** to reach Phase 2!',
            fen: '3R2k1/p4ppp/8/8/n7/8/PP3PPP/6K1 b - - 2 25',
            color: 'w',
            lastMove: { from: 'd1', to: 'd8' },
            arrows: [{ from: 'd1', to: 'd8', color: 'green' }],
            highlight: ['d8']
          }
        ]
      },
      practiceType: 'exam',
      examPassScore: 7,
      drillIds: [
        'p1-d14-1',
        'p1-d14-2',
        'p1-d14-3',
        'p1-d14-4',
        'p1-d14-5',
        'p1-d14-6',
        'p1-d14-7',
        'p1-d14-8',
        'p1-d14-9',
        'p1-d14-10'
      ],
      mission: 'Score 7/10 or higher on the Phase 1 Exam, then review your recent Rapid games to verify your 1-move blunders are dropping!'
    },
    {
      day: 15,
      phase: 2,
      week: 3,
      ratingRange: '600–800',
      title: 'Think 2 Moves Deep: "What Is Their Best Reply?"',
      estMinutes: 12,
      greeting: 'Welcome to Phase 2 (600→800 Elo)! Stopping 1-move blunders got you to 600. Now you beat 600–800 players by checking ONE reply ahead before moving.',
      lesson: {
        headline: 'Before taking an "undefended" piece, ask: "If I take that, what is their BEST reply?"',
        demoFen: 'r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5',
        demoColor: 'w',
        demoLastMove: { from: 'b7', to: 'c6' },
        demoArrows: [{ from: 'f3', to: 'e5', color: 'amber' }, { from: 'd8', to: 'd4', color: 'red' }],
        points: [
          'At 600–800, seemingly free pawns (like `5. Nxe5?`) often allow `5...Qd4!` forking your Knight and e4.',
          'Always ask TWO questions: 1) Did my piece leave something unguarded (like the back rank)? 2) Does my target un-block a hidden Check (like `...Bb4+`)?',
          'Calculate cleanly 1–2 plies ahead BEFORE releasing your piece!'
        ],
        steps: [
          {
            title: 'Step 1: `e5` Has 0 Defenders — STOP & Look 1 Reply Ahead!',
            caption: 'Up to 600 Elo, players snap every `0`-defender pawn (`5. Nxe5?`). At 600–800, ask FIRST: "If I take `e5`, what is Black’s BEST reply?"',
            fen: 'r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5',
            color: 'w',
            lastMove: { from: 'b7', to: 'c6' },
            arrows: [{ from: 'f3', to: 'e5', color: 'amber' }],
            highlight: ['e5']
          },
          {
            title: 'Step 2: Suppose White Grabs `5. Nxe5?`',
            caption: 'White grabs the `e5` pawn (`+1`). Notice `e5` cleared no checks—wait what can Black’s Queen see now on `d4`?',
            fen: 'r1bqkbnr/1pp2ppp/p1p5/4N3/4P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5',
            color: 'w',
            lastMove: { from: 'f3', to: 'e5' },
            arrows: [{ from: 'd8', to: 'd4', color: 'red' }],
            highlight: ['e5', 'd4']
          },
          {
            title: 'Step 3: `5...Qd4!` Forks `Ne5` AND `e4` (With Check)!',
            caption: '`5...Qd4!` double-attacks BOTH your `e5` Knight and `e4` pawn (`Qxe4+`!). Calculate **2 plies** (`your move → their best reply`) before grabbing!',
            fen: 'r1b1kbnr/1pp2ppp/p1p5/4N3/3qP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 6',
            color: 'w',
            lastMove: { from: 'd8', to: 'd4' },
            arrows: [{ from: 'd4', to: 'e5', color: 'red' }, { from: 'd4', to: 'e4', color: 'red' }],
            highlight: ['d4', 'e5', 'e4']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p2-d15-1',
        'p2-d15-2',
        'p2-d15-3',
        'p2-d15-4',
        'p2-d15-5',
        'p2-d15-6',
        'p2-d15-7',
        'p2-d15-8'
      ],
      mission: 'Whenever you want to capture an enemy piece today, visualize THEIR very first reply before touching yours.'
    },
    {
      day: 16,
      phase: 2,
      week: 3,
      ratingRange: '600–800',
      title: 'Removing the Defender & Overloaded Pieces',
      estMinutes: 12,
      greeting: 'When a target seems guarded 1-to-1, 600-Elo players walk away. 800-Elo players attack or eliminate the GUARD!',
      lesson: {
        headline: 'Take, check, or chase away the defender—and win overloaded pieces!',
        demoFen: '4r1k1/p2r1p1p/5n2/7N/8/8/P4PPP/3R2K1 w - - 0 24',
        demoColor: 'w',
        demoLastMove: { from: 'a7', to: 'd7' },
        demoArrows: [{ from: 'h5', to: 'f6', color: 'green' }, { from: 'd1', to: 'd7', color: 'amber' }],
        points: [
          'If 1 enemy Knight guards a Rook or Checkmate square, capture or chase THAT Knight first (`especially with Check!`).',
          'Overloaded defender rule: when 1 enemy Queen or Rook tries to guard TWO pieces at once, capture the LOWER-VALUE target first!',
          'Flip it for defense too: check if your own guard (`Nf3` guarding `d4`) is about to get captured (`...Bxf3`)!'
        ],
        steps: [
          {
            title: 'Step 1: Don’t Just Count `1-vs-1` — Attack the Guard!',
            caption: '`Rd1` stares at `Rd7`, defended ONLY by `Nf6`. Beginners walk away! Instead check: can you take or kick `Nf6` (`with Check or Mate`)?',
            fen: '4r1k1/p2r1p1p/5n2/7N/8/8/P4PPP/3R2K1 w - - 0 24',
            color: 'w',
            lastMove: { from: 'a7', to: 'd7' },
            arrows: [{ from: 'h5', to: 'f6', color: 'green' }, { from: 'd1', to: 'd7', color: 'amber' }],
            highlight: ['f6', 'd7']
          },
          {
            title: 'Step 2: Capture the Defender With Check (`Nxf6+`)!',
            caption: '`Nxf6+` eliminates `Rd7`’s ONLY defender AND forces Black’s King (`Kf8` / `Kh8`) to respond—leaving `Rd7` free next turn!',
            fen: '4r1k1/p2r1p1p/5N2/8/8/8/P4PPP/3R2K1 b - - 0 24',
            color: 'w',
            lastMove: { from: 'h5', to: 'f6' },
            arrows: [{ from: 'h5', to: 'f6', color: 'green' }, { from: 'd1', to: 'd7', color: 'amber' }],
            highlight: ['f6', 'g8', 'd7']
          },
          {
            title: 'Step 3: Overload Rule — Take the Smaller Target FIRST (`Bxf5`)!',
            caption: 'When ONE piece guards two (`Qd7` guards BOTH `Nf5` & `Rc8`), take the smaller piece (`Bxf5`): if `...Qxf5??`, `Rxc8#` is Checkmate!',
            fen: '2r3k1/p2q1ppp/8/5B2/8/8/PP3PPP/2R2RK1 b - - 0 24',
            color: 'w',
            lastMove: { from: 'd3', to: 'f5' },
            arrows: [{ from: 'd3', to: 'f5', color: 'green' }, { from: 'c1', to: 'c8', color: 'amber' }],
            highlight: ['f5', 'c8', 'd7']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p2-d16-1',
        'p2-d16-2',
        'p2-d16-3',
        'p2-d16-4',
        'p2-d16-5',
        'p2-d16-6',
        'p2-d16-7',
        'p2-d16-8'
      ],
      mission: 'Next time an enemy Rook or Bishop seems guarded by 1 piece, immediately check if you can capture or kick that defender!'
    },
    {
      day: 17,
      phase: 2,
      week: 3,
      ratingRange: '600–800',
      title: 'Discovered Attacks & Double Checks',
      estMinutes: 12,
      greeting: 'Why waste 1 move when moving ONE piece lets ANOTHER piece behind it strike at the exact same instant?',
      lesson: {
        headline: 'Line up Rooks, Bishops, and Queens behind a Knight or Pawn—unleash TWO threats in 1 move!',
        demoFen: '4k3/ppp2ppp/2q5/4N3/8/8/PPP2PPP/4R1K1 w - - 0 20',
        demoColor: 'w',
        demoLastMove: { from: 'd7', to: 'c6' },
        demoArrows: [{ from: 'e5', to: 'c6', color: 'green' }, { from: 'e1', to: 'e8', color: 'amber' }],
        points: [
          'Discovered Check: move the front piece (`Nxc6+` / `Nf6+`) while your Rook/Bishop behind it checks the enemy King—they can’t save their Queen!',
          'Double Check: BOTH the moving piece AND the piece behind it check the King at the exact same time. You CANNOT block or capture—only the King can move!',
          'Defense habit: never keep your King or Queen lined up with an enemy Rook across a Knight/Bishop blocker.'
        ],
        steps: [
          {
            title: 'Step 1: Spot Rooks Pointing Through a Blocker (`e1–e8`)',
            caption: '`Re1` aims straight at `Ke8` through your `e5` Knight! Jumping `e5` anywhere opens a **Discovered Check** (`even better if Nxc6 wins a Queen!`).',
            fen: '4k3/ppp2ppp/2q5/4N3/8/8/PPP2PPP/4R1K1 w - - 0 20',
            color: 'w',
            lastMove: { from: 'd7', to: 'c6' },
            arrows: [{ from: 'e1', to: 'e8', color: 'amber' }, { from: 'e5', to: 'c6', color: 'green' }],
            highlight: ['e1', 'e5', 'e8', 'c6']
          },
          {
            title: 'Step 2: Discovered Check Wins the Queen (`Nxc6+`)!',
            caption: '`Nxc6+` takes Black’s Queen while `Re1` forces `Ke8` to answer Check (`Black has zero time to recover!`).',
            fen: '4k3/ppp2ppp/2N5/8/8/8/PPP2PPP/4R1K1 b - - 0 20',
            color: 'w',
            lastMove: { from: 'e5', to: 'c6' },
            arrows: [{ from: 'e5', to: 'c6', color: 'green' }, { from: 'e1', to: 'e8', color: 'amber' }],
            highlight: ['c6', 'e8']
          },
          {
            title: 'Step 3: Double Check Breaks Pawn Guards (`Nf6++`)!',
            caption: 'Even though `g7` guards `f6`, `Nf6++` puts BOTH `Re1` and `Nf6` into Check! Nobody can take or block during Double Check—only `Ke8` moves, dropping `Qd5`!',
            fen: '4k3/ppp2ppp/5N2/3q4/8/8/PPP2PPP/4R1K1 b - - 1 22',
            color: 'w',
            lastMove: { from: 'e4', to: 'f6' },
            arrows: [
              { from: 'e4', to: 'f6', color: 'green' },
              { from: 'e1', to: 'e8', color: 'amber' },
              { from: 'f6', to: 'd5', color: 'amber' }
            ],
            highlight: ['f6', 'e8', 'd5']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p2-d17-1',
        'p2-d17-2',
        'p2-d17-3',
        'p2-d17-4',
        'p2-d17-5',
        'p2-d17-6',
        'p2-d17-7',
        'p2-d17-8'
      ],
      mission: 'Scan for Rooks or Bishops pointing toward an enemy King or Queen through a single blocker today.'
    },
    {
      day: 18,
      phase: 2,
      week: 3,
      ratingRange: '600–800',
      title: 'Trapped Pieces, Pawn Forks & Knight Outposts',
      estMinutes: 12,
      greeting: 'Bishops sneaking into corner pawns or hanging far up the board often have zero squares left. Trap them—and protect yours!',
      lesson: {
        headline: 'Check all escape squares of an enemy Bishop—and claim permanent holes with Knights!',
        demoFen: 'r2qk1nr/ppp2ppp/1bp5/3p4/1PPP4/5N2/P4PPP/RNBQKB1R w KQkq - 0 8',
        demoColor: 'w',
        demoLastMove: { from: 'a5', to: 'b6' },
        demoArrows: [{ from: 'c4', to: 'c5', color: 'green' }],
        points: [
          'When your opponent tucks a Bishop onto `b3`/`b6` or `g3`/`g6`, check if advancing pawns (`...c4`, `...h4`, `c5`) removes ALL safe squares!',
          'Keep your own `g3`/`g6` Bishops alive by pushing `h3`/`h6` to open a back-door escape square (`h2`/`h7`) BEFORE `...h4` lands.',
          'Outpost rule: a square deep in the enemy camp (`like d5`) where NO enemy pawn can ever kick your Knight away makes a monster piece.'
        ],
        steps: [
          {
            title: 'Step 1: Count All Exit Squares of an Enemy Bishop',
            caption: 'Black tucked `Bb6` deep inside pawn territory! Notice `a7` is occupied, `c5` is open (`for now!`), and `b5` pushes `c5` away—lock the trap!',
            fen: 'r2qk1nr/ppp2ppp/1bp5/3p4/1PPP4/5N2/P4PPP/RNBQKB1R w KQkq - 0 8',
            color: 'w',
            lastMove: { from: 'a5', to: 'b6' },
            arrows: [{ from: 'c4', to: 'c5', color: 'green' }],
            highlight: ['b6', 'c5']
          },
          {
            title: 'Step 2: Close the Pawn Door (`c5`) — Bishop Trapped!',
            caption: '`c5!` closes the last escape door! `Bb6` has zero safe squares (`remember: open YOUR own h3/c3 escape early to stop ...h4 / ...c4 traps!`).',
            fen: 'r2qk1nr/ppp2ppp/1bp5/2Pp4/1P1P4/5N2/P4PPP/RNBQKB1R b KQkq - 0 8',
            color: 'w',
            lastMove: { from: 'c4', to: 'c5' },
            arrows: [{ from: 'c4', to: 'c5', color: 'green' }, { from: 'b4', to: 'b5', color: 'amber' }],
            highlight: ['b6', 'c5']
          },
          {
            title: 'Step 3: Claim Permanent Holes With Knights (`...Nd4`)',
            caption: 'Notice White has no `c2` pawn (`so no c3`) and pushed `e4`! Landing `...Nd4` plants a monster **Outpost** no pawn can ever chase away.',
            fen: 'r2q1rk1/pp2bppp/3p4/2p1p3/3nP3/2NP1N2/PP3PPP/R1BQ1RK1 w - - 1 12',
            color: 'w',
            lastMove: { from: 'c6', to: 'd4' },
            arrows: [{ from: 'c6', to: 'd4', color: 'green' }],
            highlight: ['d4', 'c5']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p2-d18-1',
        'p2-d18-2',
        'p2-d18-3',
        'p2-d18-4',
        'p2-d18-5',
        'p2-d18-6',
        'p2-d18-7',
        'p2-d18-8'
      ],
      mission: 'Whenever an opponent puts a Bishop onto b3/g3 (or b6/g6), count how many squares it has before developing passively.'
    },
    {
      day: 19,
      phase: 2,
      week: 3,
      ratingRange: '600–800',
      title: 'Master King + Queen vs. King Checkmate',
      estMinutes: 12,
      greeting: 'Don’t waste 20 random Queen checks and lose on time or stalemate! Learn the automatic Knight’s-Jump Fence to win King + Queen vs King every single time.',
      lesson: {
        headline: '1) Park Queen a Knight’s jump from their King  2) Shrink box to edge  3) Walk YOUR King in!',
        demoFen: '8/8/8/4k3/8/8/2Q5/4K3 w - - 0 50',
        demoColor: 'w',
        demoLastMove: { from: 'd5', to: 'e5' },
        demoArrows: [{ from: 'c2', to: 'd3', color: 'green' }],
        points: [
          'Move your Queen to stay a "Knight’s move" away from their King (`e.g. Qd3 vs Ke5`)—shrinking their box every move with ZERO checks needed!',
          'Once the enemy King hits an edge (rank 8, rank 1, a-file, or h-file), FREEZE your Queen so it stays locked there and march YOUR King right up (`Kg6`/`Kf6`).',
          'Checkmate right on the edge while ALWAYS avoiding corner stalemate (`Qf7` / `Qg6`)!'
        ],
        steps: [
          {
            title: 'Step 1: Park Queen a Knight’s Move From Their King (`Qd3`)',
            caption: 'Skip random Queen checks (`which risk stalemate or repetition`)! Put `Qd3` a **Knight’s jump** (`2-by-1 L`) from `Ke5`—cutting off rank 3 and the d-file!',
            fen: '8/8/8/4k3/8/3Q4/8/4K3 b - - 1 50',
            color: 'w',
            lastMove: { from: 'c2', to: 'd3' },
            arrows: [{ from: 'c2', to: 'd3', color: 'green' }, { from: 'd3', to: 'e5', color: 'amber' }],
            highlight: ['d3', 'e5']
          },
          {
            title: 'Step 2: Copy Every Step to Shrink the Cage (`Qe3`)',
            caption: 'When Black steps `...Kf5`, copy with `Qe3` (`still a Knight’s jump from Kf5`!). Wait until their King touches an edge (`rank 8/1` or `a/h`-file)!',
            fen: '8/8/8/5k2/8/4Q3/8/4K3 b - - 2 51',
            color: 'w',
            lastMove: { from: 'd3', to: 'e3' },
            arrows: [{ from: 'd3', to: 'e3', color: 'green' }, { from: 'e3', to: 'f5', color: 'amber' }],
            highlight: ['e3', 'f5']
          },
          {
            title: 'Step 3: Freeze Queen, Bring King (`Kf6`), Mate (`Qg7#`)!',
            caption: 'Once Black hits the edge, walk YOUR King to `f6` (`never accidentally stalemating with Qg6??!`), and deliver `Qg7#` Checkmate!',
            fen: '7k/6Q1/5K2/8/8/8/8/8 b - - 1 62',
            color: 'w',
            lastMove: { from: 'g4', to: 'g7' },
            arrows: [{ from: 'g4', to: 'g7', color: 'green' }],
            highlight: ['g7', 'f6', 'h8']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p2-d19-1',
        'p2-d19-2',
        'p2-d19-3',
        'p2-d19-4',
        'p2-d19-5',
        'p2-d19-6',
        'p2-d19-7',
        'p2-d19-8'
      ],
      mission: 'Finish the interactive King + Queen bot cleanly from the center of the board in under 15 moves.'
    },
    {
      day: 20,
      phase: 2,
      week: 3,
      ratingRange: '600–800',
      title: '600–800 Opening Traps & Punishments',
      estMinutes: 12,
      greeting: 'Between 600 and 800, opponents try Legal’s Mate, Queen’s Gambit pawn-holding, and Fried Liver tricks. Spot the refutations cold!',
      lesson: {
        headline: 'Never capture a pinned Queen when f7 is weak—and punish greedy edge-pawn defense!',
        demoFen: 'r2qkbnr/ppp2ppp/2np4/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5',
        demoColor: 'b',
        demoLastMove: { from: 'f3', to: 'e5' },
        demoArrows: [{ from: 'c4', to: 'f7', color: 'red' }, { from: 'c6', to: 'e5', color: 'green' }],
        points: [
          'Legal’s Trap (`5. Nxe5?`): Never take White’s Queen (`...Bxd1??`) when `Bc4` aims at `f7`! Just play `5...Nxe5` cleanly.',
          'Never hold a Queen’s Gambit `c4` pawn with `...b5?`—opening the long `h1–a8` diagonal drops your corner Rook after `Qf3`!',
          'Any time the opponent puts a Rook onto the e-file while you’re uncastled on `e8`, stop hunting pawns and CASTLE ASAP!'
        ],
        steps: [
          {
            title: 'Step 1: White Sacrifices `Nxe5?` Exposing `Qd1` — Check `f7` First!',
            caption: 'Legal’s Trap! Beginners spot `...Bxd1??` taking a free Queen right away—STOP and check what `Bc4` + `Nxe5` aim at (`f7`!).',
            fen: 'r2qkbnr/ppp2ppp/2np4/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5',
            color: 'b',
            lastMove: { from: 'f3', to: 'e5' },
            arrows: [{ from: 'g4', to: 'd1', color: 'red' }, { from: 'c4', to: 'f7', color: 'amber' }],
            highlight: ['d1', 'f7']
          },
          {
            title: 'Step 2: If Black Takes `...Bxd1??` → Legal’s Mate!',
            caption: 'After `5...Bxd1??`, White strikes `6. Bxf7+ Ke7 7. Nd5#` Checkmate! Always verify `f7`/`f2` before grabbing a "free" Queen behind a pin.',
            fen: 'r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6',
            color: 'b',
            lastMove: { from: 'g4', to: 'd1' },
            arrows: [{ from: 'c4', to: 'f7', color: 'red' }, { from: 'c3', to: 'd5', color: 'red' }],
            highlight: ['f7', 'd5']
          },
          {
            title: 'Step 3: Clean Refutation — Simply Take `...Nxe5!`',
            caption: '`5...Nxe5!` wins a full Knight cleanly (`stopping Bxf7+`!). Bonus: never cling to `c4` with `...b5?` in QGA, and Castle early when e-files open!',
            fen: 'r2qkbnr/ppp2ppp/3p4/4n3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R w KQkq - 0 6',
            color: 'b',
            lastMove: { from: 'c6', to: 'e5' },
            arrows: [{ from: 'c6', to: 'e5', color: 'green' }],
            highlight: ['e5']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p2-d20-1',
        'p2-d20-2',
        'p2-d20-3',
        'p2-d20-4',
        'p2-d20-5',
        'p2-d20-6',
        'p2-d20-7',
        'p2-d20-8'
      ],
      mission: 'Play 1 Rapid game focusing on King safety before opening any center lines or grabbing edge pawns.'
    },
    {
      day: 21,
      phase: 2,
      week: 3,
      ratingRange: '600–800',
      title: 'Defense, Free Turn (Tempo) & Counter-Attack',
      estMinutes: 12,
      greeting: 'Don’t retreat like a scared beginner when attacked! First check if an IN-BETWEEN Check or stronger counter-attack wins instead.',
      lesson: {
        headline: 'Attacked? Check "Can I strike back with Check or attack a Queen FIRST?" before retreating.',
        demoFen: 'r1b2rk1/ppp1qppp/8/n2N4/2B5/8/PPP2PPP/R1BQ1RK1 w - - 2 12',
        demoColor: 'w',
        demoLastMove: { from: 'c6', to: 'a5' },
        demoArrows: [{ from: 'd5', to: 'e7', color: 'green' }],
        points: [
          'An "in-between move" (`counter-check or bigger capture before retreating`) flips lost positions into instant wins!',
          'When forked by a pawn (`...e5` attacking Knight + Bishop), look immediately for captures or checks that hit the enemy Queen.',
          'Always check for incoming `...Nc2` / `...Nf2` Rook forks AND urgent Checkmate threats (`...Qxg2#`) before chasing side pawns!'
        ],
        steps: [
          {
            title: 'Step 1: Attacked? Check Counter-Attacks BEFORE Retreating!',
            caption: 'Black played `...Na5` attacking `Bc4`. Don’t automatically retreat `Bb3`—ask CCT FIRST: "Can I strike Black’s King or Queen cleanly?"',
            fen: 'r1b2rk1/ppp1qppp/8/n2N4/2B5/8/PPP2PPP/R1BQ1RK1 w - - 2 12',
            color: 'w',
            lastMove: { from: 'c6', to: 'a5' },
            arrows: [{ from: 'a5', to: 'c4', color: 'red' }, { from: 'd5', to: 'e7', color: 'green' }],
            highlight: ['c4', 'e7']
          },
          {
            title: 'Step 2: In-Between Capture With Check (`Nxe7+`)!',
            caption: '`Nxe7+!` takes Black’s Queen WITH CHECK (`winning +9 cleanly!`). In-between Checks & Queen counter-attacks turn "defending" into instant wins.',
            fen: 'r1b2rk1/ppp1Nppp/8/n7/2B5/8/PPP2PPP/R1BQ1RK1 b - - 0 12',
            color: 'w',
            lastMove: { from: 'd5', to: 'e7' },
            arrows: [{ from: 'd5', to: 'e7', color: 'green' }, { from: 'e7', to: 'g8', color: 'amber' }],
            highlight: ['e7']
          },
          {
            title: 'Step 3: If No Counter Works — Calmly Retreat (`...Bh5`)!',
            caption: 'Check honestly: if counter-attacks (`...h5??` or `...Nd4??`) just lose material (`hxg4!`), calmly pull your piece back (`...Bh5`) without tricking yourself.',
            fen: 'r2q1rk1/pp2bppp/2np1n2/4p2b/2B1P3/2NP1N1P/PPP2PP1/R1BQ1RK1 w - - 1 9',
            color: 'w',
            lastMove: { from: 'g4', to: 'h5' },
            arrows: [{ from: 'g4', to: 'h5', color: 'green' }],
            highlight: ['h5']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p2-d21-1',
        'p2-d21-2',
        'p2-d21-3',
        'p2-d21-4',
        'p2-d21-5',
        'p2-d21-6',
        'p2-d21-7',
        'p2-d21-8'
      ],
      mission: 'Any time your opponent attacks one of your pieces today, spend 3 seconds looking for a counter-attack BEFORE moving it backward.'
    },
    {
      day: 22,
      phase: 2,
      week: 3,
      ratingRange: '600–800',
      title: 'Phase 2 Checkpoint: 800-Ready Mixed Boards',
      estMinutes: 12,
      greeting: 'End of Phase 2! Test everything from Days 15–21 across 8 crisp 600–800 tactical and endgame boards before unlocking Phase 3 (800→1000).',
      lesson: {
        headline: 'Spot discovered checks, overloaded guards, Noah’s Ark traps, 2-move prophylaxis & clean K+Q mate.',
        demoFen: '3k4/ppp2ppp/8/6q1/3B4/8/PPP2PPP/3R2K1 w - - 0 24',
        demoColor: 'w',
        demoLastMove: { from: 'd8', to: 'g5' },
        demoArrows: [{ from: 'd4', to: 'e3', color: 'green' }, { from: 'd1', to: 'd8', color: 'amber' }],
        points: [
          '1. Scan Checks, Discovered Checks, and Unprotected Guards first.',
          '2. Count every escape square of far-forward enemy Bishops (`Noah’s Ark Trap`).',
          '3. Check back-rank escapes before taking undefended pawns, and finish K+Q mates cleanly!'
        ],
        steps: [
          {
            title: 'Step 1: Checkpoint Review — Combine 2-Move Vision + Hidden Lines',
            caption: 'In Phase 2, your scan goes deeper: spot Rooks aligned through Knights (`Rd1–Kd8`), overloaded guards, and `2`-move replies.',
            fen: '3k4/ppp2ppp/8/6q1/3N4/8/PPP2PPP/3R2K1 w - - 0 24',
            color: 'w',
            lastMove: { from: 'f6', to: 'g5' },
            arrows: [{ from: 'd1', to: 'd8', color: 'amber' }, { from: 'd4', to: 'e6', color: 'green' }],
            highlight: ['d1', 'd4', 'd8', 'g5']
          },
          {
            title: 'Step 2: Execute Double Check (`Ne6++`)!',
            caption: '`Ne6++` uses BOTH `Rd1` and `Ne6` to check `Kd8` at once—so `...fxe6` and `...Qxe6` are ILLEGAL and `Qg5` falls!',
            fen: '3k4/ppp2ppp/4N3/6q1/8/8/PPP2PPP/3R2K1 b - - 1 24',
            color: 'w',
            lastMove: { from: 'd4', to: 'e6' },
            arrows: [{ from: 'd4', to: 'e6', color: 'green' }, { from: 'e6', to: 'g5', color: 'amber' }],
            highlight: ['e6', 'g5']
          },
          {
            title: 'Step 3: 800-Ready Prophylaxis (`Open Escape c2`!) & Clean Finish',
            caption: 'Always prevent `Noah’s Ark` traps (`c3` opening `Bc2`!) and convert K+Q mates smoothly across today’s **8 mixed boards** before Phase 3!',
            fen: 'r1bqkbnr/3p1ppp/p1n5/1pp1p3/4P3/1BP2N2/PP1P1PPP/RNBQK2R b KQkq - 0 6',
            color: 'w',
            lastMove: { from: 'c2', to: 'c3' },
            arrows: [{ from: 'c2', to: 'c3', color: 'green' }, { from: 'b3', to: 'c2', color: 'amber' }],
            highlight: ['c3', 'c2']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p2-d22-1',
        'p2-d22-2',
        'p2-d22-3',
        'p2-d22-4',
        'p2-d22-5',
        'p2-d22-6',
        'p2-d22-7',
        'p2-d22-8'
      ],
      mission: 'Complete all 8 Phase 2 checkpoint boards AND review 1 game from this week in Game Review!'
    },
    {
      day: 23,
      phase: 3,
      week: 4,
      ratingRange: '800–1000',
      title: 'Midgame Purpose: Connect Rooks & Improve Sleeping Pieces',
      estMinutes: 12,
      greeting: 'Welcome to Phase 3 (800→1000 Elo)! You already spot tactics. Now learn WHAT TO DO when there’s no instant tactic on move 12!',
      lesson: {
        headline: 'Castle → Lift Queen to Connect Rooks → Improve Your Worst-Placed Piece!',
        demoFen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPPB1PPP/R2Q1RK1 w - - 2 9',
        demoColor: 'w',
        demoLastMove: { from: 'd7', to: 'd6' },
        demoArrows: [{ from: 'd1', to: 'e2', color: 'green' }, { from: 'a1', to: 'f1', color: 'amber' }],
        points: [
          'Stop pushing random edge pawns (`a3`, `h3`, `g4`) once castled—lift your Queen to connect both Rooks (`Ra1` & `Rf1`) first!',
          'Stuck for a plan? Ask: "Which of my pieces has done NOTHING yet?"—bring your corner Bishop or Rook toward the center.',
          'Golden Rule: Meet early flank wing attacks (`h4`/`g4`) by counter-attacking straight through the CENTER!'
        ],
        steps: [
          {
            title: 'Step 1: Out of the Opening? Finish Connecting Your Rooks!',
            caption: 'King castled, minor pieces developed (`Nc3`, `Nf3`, `Bc4`, `Bd2`), zero immediate tactics. Don’t push `a3`/`h3`—spot `Qd1` separating `Ra1` and `Rf1`!',
            fen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPPB1PPP/R2Q1RK1 w - - 2 9',
            color: 'w',
            lastMove: { from: 'd7', to: 'd6' },
            arrows: [{ from: 'd1', to: 'e2', color: 'green' }],
            highlight: ['d1', 'a1', 'f1']
          },
          {
            title: 'Step 2: Lift the Queen (`Qe2`) — Rooks Connected!',
            caption: '`Qe2` lets `Ra1` and `Rf1` see and defend each other along rank 1—ready to swing into the center (`and remember: strike wing rushes like ...h4 down the center!`).',
            fen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPPBQPPP/R4RK1 b - - 3 9',
            color: 'w',
            lastMove: { from: 'd1', to: 'e2' },
            arrows: [{ from: 'a1', to: 'f1', color: 'green' }],
            highlight: ['a1', 'f1', 'e2']
          },
          {
            title: 'Step 3: Wake Up Your Worst-Placed Piece (`b3 → Bb2`!)',
            caption: 'When stuck for a plan, ask: "Which piece is sleeping?" Here `Bc1` is locked behind `e3`—play `b3` (`preparing Bb2`) or `Bd2` so all pieces join!',
            fen: 'r2q1rk1/pp1bbppp/2n1pn2/3p4/3P4/1PNBPN2/P4PPP/R1BQ1RK1 b - - 0 10',
            color: 'w',
            lastMove: { from: 'b2', to: 'b3' },
            arrows: [{ from: 'b2', to: 'b3', color: 'green' }, { from: 'c1', to: 'b2', color: 'amber' }],
            highlight: ['c1', 'b3', 'b2']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p3-d23-1',
        'p3-d23-2',
        'p3-d23-3',
        'p3-d23-4',
        'p3-d23-5',
        'p3-d23-6',
        'p3-d23-7',
        'p3-d23-8'
      ],
      mission: 'In 1 Rapid game today, connect your Rooks cleanly by move 12 before touching any edge pawns.'
    },
    {
      day: 24,
      phase: 3,
      week: 4,
      ratingRange: '800–1000',
      title: 'Open Files, Doubled Rooks & The 7th Rank',
      estMinutes: 12,
      greeting: 'Rooks are clunky in closed positions, and monsters on open highways! Learn the 3 Rook laws that win 900-Elo middlegames.',
      lesson: {
        headline: 'Put Rooks on files with ZERO pawns → Double Rooks before trading → Invade the 7th Rank!',
        demoFen: '3r2k1/pp2qppp/8/8/8/8/PP1R1PPP/R5K1 w - - 0 22',
        demoColor: 'w',
        demoLastMove: { from: 'd7', to: 'e7' },
        demoArrows: [{ from: 'a1', to: 'd1', color: 'green' }, { from: 'd1', to: 'd8', color: 'amber' }],
        points: [
          '1. Seize Open Files FIRST: any vertical column with zero pawns is a Rook highway straight into enemy territory.',
          '2. Never surrender an open file with a quick trade (`Rxd8+ Qxd8`)—DOUBLE your second Rook behind it (`Rad1`) instead!',
          '3. Put a Rook on the opponent’s 7th rank (`rank 7`) to cut off their King and sweep side pawns—and defend `e2`/`c2` against theirs!'
        ],
        steps: [
          {
            title: 'Step 1: Never Surrender an Open File (`Rxd8+??`)!',
            caption: 'The `d`-file has ZERO pawns (`Rook Highway!`). Trading `Rxd8+??` hands Black the whole `d`-file after `...Qxd8` (`no—double your Rooks first!`).',
            fen: '3r2k1/pp2qppp/8/8/8/8/PP1R1PPP/R5K1 w - - 0 22',
            color: 'w',
            lastMove: { from: 'd7', to: 'e7' },
            arrows: [{ from: 'a1', to: 'd1', color: 'green' }, { from: 'd2', to: 'd8', color: 'red' }],
            highlight: ['d1', 'd2', 'd8']
          },
          {
            title: 'Step 2: Double Rooks Behind Your Leader (`Rad1`)!',
            caption: '`Rad1!` stacks TWO Rooks along the open `d`-file! Now if Black trades on `d2`, your second Rook takes back and keeps the highway!',
            fen: '3r2k1/pp2qppp/8/8/8/8/PP1R1PPP/3R2K1 b - - 1 22',
            color: 'w',
            lastMove: { from: 'a1', to: 'd1' },
            arrows: [{ from: 'a1', to: 'd1', color: 'green' }, { from: 'd2', to: 'd8', color: 'amber' }],
            highlight: ['d1', 'd2']
          },
          {
            title: 'Step 3: Invade Rank 7 With Both Rooks (`Rd7`)!',
            caption: 'Two Rooks together on rank 7 (`Rc7` + `Rd7` = **"Pigs on the 7th"**) freeze Black’s King and wipe out pawns (`plus remember to oppose enemy open files on defense!`).',
            fen: '6k1/p1RR1ppp/1p6/8/8/1P6/P4PPP/6K1 b - - 1 28',
            color: 'w',
            lastMove: { from: 'd1', to: 'd7' },
            arrows: [{ from: 'd1', to: 'd7', color: 'green' }, { from: 'd7', to: 'f7', color: 'amber' }],
            highlight: ['c7', 'd7', 'f7']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p3-d24-1',
        'p3-d24-2',
        'p3-d24-3',
        'p3-d24-4',
        'p3-d24-5',
        'p3-d24-6',
        'p3-d24-7',
        'p3-d24-8'
      ],
      mission: 'Find one completely open or half-open file in today’s game and claim it with a Rook.'
    },
    {
      day: 25,
      phase: 3,
      week: 4,
      ratingRange: '800–1000',
      title: 'Central Pawn Breaks, Tension & Breakthroughs',
      estMinutes: 12,
      greeting: 'At 900 Elo, games are won by knowing WHEN to push central pawns (`c4`, `e4`, `d5`)—and when to keep the pressure on!',
      lesson: {
        headline: 'Attack pawn chains from the side (`c4` vs `d5`), break open lines vs. uncastled Kings, and keep tension!',
        demoFen: 'r1bqk2r/ppp1bppp/2n1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 2 6',
        demoColor: 'w',
        demoLastMove: { from: 'f8', to: 'e7' },
        demoArrows: [{ from: 'c1', to: 'g5', color: 'green' }],
        points: [
          'Attack enemy center chains from the side (`c4` challenging `d5`, `e4` opening lines against an uncastled `Ke8`).',
          'Do NOT release tension (`cxd5 exd5`) for nothing—it frees your opponent’s trapped c8 Bishop while you develop comfortably!',
          'Memorize the 3-vs-3 Pawn Breakthrough (`1. b6!!` splitting pawns so one promotes) and push backed-up passed pawns!'
        ],
        steps: [
          {
            title: 'Step 1: Keep Central Tension — Don’t Snap `cxd5??` Early!',
            caption: '`c4` attacks Black’s `d5` pawn chain from the side! Snapping `cxd5??` releases all pressure and lets Black take `...exd5`, freeing `Bc8`.',
            fen: 'r1bqk2r/ppp1bppp/2n1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 2 6',
            color: 'w',
            lastMove: { from: 'f8', to: 'e7' },
            arrows: [{ from: 'c4', to: 'd5', color: 'amber' }, { from: 'c1', to: 'g5', color: 'green' }],
            highlight: ['c4', 'd5']
          },
          {
            title: 'Step 2: Maintain Tension While Developing (`Bg5`)',
            caption: 'Develop smoothly (`Bg5` or `Bf4`/`e3`) while leaving `c4` vs `d5` tense (`and remember: strike closed center chains from the base with c4 or ...c5!`).',
            fen: 'r1bqk2r/ppp1bppp/2n1pn2/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R b KQkq - 3 6',
            color: 'w',
            lastMove: { from: 'c1', to: 'g5' },
            arrows: [{ from: 'c1', to: 'g5', color: 'green' }],
            highlight: ['g5', 'c4', 'd5']
          },
          {
            title: 'Step 3: Master the 3-vs-3 Pawn Breakthrough (`b6!!`)',
            caption: 'Three pawns facing three far from Black’s King? Push the MIDDLE pawn (`1. b6!!`)! If `1...axb6`, `2. c6!` promotes (`and if 1...cxb6, 2. a6!` wins)!',
            fen: '6k1/ppp5/1P6/P1P5/8/8/8/6K1 b - - 0 40',
            color: 'w',
            lastMove: { from: 'b5', to: 'b6' },
            arrows: [
              { from: 'b5', to: 'b6', color: 'green' },
              { from: 'c5', to: 'c6', color: 'amber' },
              { from: 'a5', to: 'a6', color: 'amber' }
            ],
            highlight: ['b6']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p3-d25-1',
        'p3-d25-2',
        'p3-d25-3',
        'p3-d25-4',
        'p3-d25-5',
        'p3-d25-6',
        'p3-d25-7',
        'p3-d25-8'
      ],
      mission: 'Notice pawn tension (`like c4 vs d5`) in your next game and wait until capturing actually wins something before trading pawns.'
    },
    {
      day: 26,
      phase: 3,
      week: 4,
      ratingRange: '800–1000',
      title: 'King + Pawn Endgames (Opposition & Rule of the Square)',
      estMinutes: 15,
      greeting: 'Turning 1 extra pawn into a Queen separates an 800 player from a true 1000! Master Opposition, Key Squares, and the Rule of the Square today.',
      lesson: {
        headline: '1) King ALWAYS leads the pawn  2) Step nose-to-nose (`Opposition`)  3) Check the Square!',
        demoFen: '8/8/3k4/8/8/2K1P3/8/8 w - - 0 46',
        demoColor: 'w',
        demoLastMove: { from: 'c7', to: 'd6' },
        demoArrows: [{ from: 'c3', to: 'd4', color: 'green' }],
        points: [
          'Opposition ("The Stare-Down"): put YOUR King straight across from their King with 1 square between you (`Kd4` vs `Kd6`). Since THEY must move next, they must step aside and let you in!',
          'Never push a 6th-rank pawn blindly (`d7+?? Kd8`) into stalemate/draws—reach the 6th rank with YOUR King (`Kc6`/`Ke6`) FIRST!',
          'Rule of the Square: draw a square from the runaway pawn down to rank 1/8 (`e.g. a5–e5–e1–a1`). If YOUR King can step INSIDE on its move, you catch it!'
        ],
        steps: [
          {
            title: 'Step 1: Lead With Your King — NEVER Push the Pawn Early!',
            caption: 'King + Pawn endgames live by **Opposition**: step YOUR King nose-to-nose across 1 empty square (`d5`) so Black is forced to yield the road!',
            fen: '8/8/3k4/8/8/2K1P3/8/8 w - - 0 46',
            color: 'w',
            lastMove: { from: 'c7', to: 'd6' },
            arrows: [{ from: 'c3', to: 'd4', color: 'green' }],
            highlight: ['c3', 'd4', 'd6']
          },
          {
            title: 'Step 2: Direct Opposition (`Kd4` vs `Kd6`)!',
            caption: '`Kd4!` puts 1 empty square (`d5`) between Kings with Black to move (`works at 3 or 5 empty squares too = Distant Opposition!`). Whichever way Black steps, YOUR King invades forward!',
            fen: '8/8/3k4/8/3K4/4P3/8/8 b - - 1 46',
            color: 'w',
            lastMove: { from: 'c3', to: 'd4' },
            arrows: [{ from: 'd4', to: 'd6', color: 'amber' }],
            highlight: ['d4', 'd6']
          },
          {
            title: 'Step 3: Check the Rule of the Square (`h4–h8–d8–d4`)!',
            caption: 'Runaway pawn race? Draw a square from the pawn to its promotion rank (`h4–d4–d8–h8`). Step INSIDE on your move (`...Kd5` / `...Kd6` / `...Kd4`) and you catch it!',
            fen: '8/8/8/3k4/7P/8/8/6K1 w - - 1 51',
            color: 'w',
            lastMove: { from: 'c5', to: 'd5' },
            arrows: [{ from: 'c5', to: 'd5', color: 'green' }, { from: 'd5', to: 'h8', color: 'amber' }],
            highlight: ['d5', 'h4', 'h8']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p3-d26-1',
        'p3-d26-2',
        'p3-d26-3',
        'p3-d26-4',
        'p3-d26-5',
        'p3-d26-6',
        'p3-d26-7',
        'p3-d26-8'
      ],
      mission: 'Win the live King + Pawn vs King bot using Opposition without letting Black block or capture your pawn!'
    },
    {
      day: 27,
      phase: 3,
      week: 4,
      ratingRange: '800–1000',
      title: 'Master King + Rook vs. King Checkmate',
      estMinutes: 15,
      greeting: 'Up just ONE Rook at the end of a long game? Finish it cleanly every single time using the 3-step King + Rook Checkmate formula!',
      lesson: {
        headline: '1) Cut off a line with the Rook  2) March YOUR King up  3) Use a waiting Rook slide!',
        demoFen: '8/4k3/8/8/1R6/4K3/8/8 w - - 0 50',
        demoColor: 'w',
        demoLastMove: { from: 'd7', to: 'e7' },
        demoArrows: [{ from: 'b4', to: 'b6', color: 'green' }, { from: 'b6', to: 'h6', color: 'amber' }],
        points: [
          'STOP giving random Rook checks (`Re4+`)—quiet cutoff moves (`Rb6`) trap their King inside a shrinking fence!',
          'Once fenced on an edge, leave the Rook still and march YOUR King forward toward their King.',
          'Use a 1-step waiting Rook move along rank 7 (`Rg7`/`Rf7`) when Kings stand off-alignment so they MUST step into Checkmate (`and guard against Rb7 stalemate!`).'
        ],
        steps: [
          {
            title: 'Step 1: Build a Quiet Cutoff Wall (`Rb6`) — Skip Checks!',
            caption: 'Stop chasing with `Re4+`! Place `Rb6` quietly cutting off the entire 6th rank so `Ke7` is trapped on ranks 7–8.',
            fen: '8/4k3/1R6/8/8/4K3/8/8 b - - 1 50',
            color: 'w',
            lastMove: { from: 'b4', to: 'b6' },
            arrows: [{ from: 'b4', to: 'b6', color: 'green' }, { from: 'b6', to: 'h6', color: 'amber' }],
            highlight: ['b6']
          },
          {
            title: 'Step 2: Walk YOUR King Closer While Rook Holds the Wall!',
            caption: 'Leave `Rb6` steady! March YOUR King forward (`Ke4 → Kd5`/`Kf5`) toward Black’s King (`or use a 1-step waiting Rook move if aligned wrong!`).',
            fen: '8/3k4/1R6/8/4K3/8/8/8 b - - 2 51',
            color: 'w',
            lastMove: { from: 'e3', to: 'e4' },
            arrows: [{ from: 'e3', to: 'e4', color: 'green' }],
            highlight: ['e4', 'b6']
          },
          {
            title: 'Step 3: Kings Opposed on Rank 8 (`Ke6` vs `Ke8`) → Mate (`Ra8#`)!',
            caption: '`Ra8#` delivers Checkmate cleanly! Keep guarding against corner stalemate (`never play ...Rb2?? guarded by Kb3 without Check!`).',
            fen: 'R3k3/8/4K3/8/8/8/8/8 b - - 1 58',
            color: 'w',
            lastMove: { from: 'a7', to: 'a8' },
            arrows: [{ from: 'a7', to: 'a8', color: 'green' }],
            highlight: ['a8', 'e6', 'e8']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p3-d27-1',
        'p3-d27-2',
        'p3-d27-3',
        'p3-d27-4',
        'p3-d27-5',
        'p3-d27-6',
        'p3-d27-7',
        'p3-d27-8'
      ],
      mission: 'Beat the live King + Rook Checkmate bot smoothly—and keep your Rook safe from the enemy King on every move!'
    },
    {
      day: 28,
      phase: 3,
      week: 4,
      ratingRange: '800–1000',
      title: 'Rook Endgames (Tarrasch Rule & Active King)',
      estMinutes: 12,
      greeting: 'Over 50% of real 900-Elo endgames have Rooks and Pawns. Four universal laws turn chaotic Rook endings into automatic points.',
      lesson: {
        headline: 'Rooks belong BEHIND passed pawns (yours AND theirs!), and YOUR King wakes up to the center!',
        demoFen: 'r5k1/5pp1/7p/8/8/p7/5PPP/3R2K1 w - - 0 40',
        demoColor: 'w',
        demoLastMove: { from: 'a4', to: 'a3' },
        demoArrows: [{ from: 'd1', to: 'a1', color: 'green' }, { from: 'a1', to: 'a3', color: 'amber' }],
        points: [
          'Tarrasch Rule: Put your Rook BEHIND your passed pawn (gains range as it pushes) AND behind the enemy’s passed pawn (freezes it cleanly)!',
          'Activate your King! In Rook endgames without Queens, hiding in `g1/h1` loses—march `Kf2 → e3` into the fight!',
          'Build cutoff walls (`Rd1` sealing a King away from your pawn) and spot tactical rear/side pins (`Ra2` pinning a b2 pawn to its King).'
        ],
        steps: [
          {
            title: 'Step 1: Where Should Your Rook Go Against a Runaway Pawn?',
            caption: 'Tarrasch Rule: **Rooks belong BEHIND passed pawns—both YOURS and your opponent’s!** Put your Rook in front (`Ra1`) and it gets tied down (`but Rd8 → Ra8!`).',
            fen: '6k1/5pp1/7p/p7/8/6P1/5P1P/3R2K1 w - - 0 40',
            color: 'w',
            lastMove: { from: 'a6', to: 'a5' },
            arrows: [{ from: 'd1', to: 'd8', color: 'amber' }, { from: 'd8', to: 'a8', color: 'green' }],
            highlight: ['a5', 'a8']
          },
          {
            title: 'Step 2: Attack & Freeze Passed Pawns From BEHIND (`Ra8`)!',
            caption: '`Ra8` attacks `a5` from behind—every square `a5` pushes (`...a4`), your Rook gets MORE active, whereas `Ra1` loses square by square!',
            fen: 'R5k1/5pp1/7p/p7/8/6P1/5P1P/6K1 b - - 2 41',
            color: 'w',
            lastMove: { from: 'd8', to: 'a8' },
            arrows: [{ from: 'a8', to: 'a5', color: 'amber' }],
            highlight: ['a8', 'a5']
          },
          {
            title: 'Step 3: Push Behind YOUR Pawn + Activate Your King!',
            caption: '`c6!` backed from behind by `Rc1` pushes straight to promotion—and wake up your King (`Kf1→e2→d3`) in every Rook ending!',
            fen: '1r4k1/5ppp/2P5/8/8/8/5PPP/2R3K1 b - - 0 36',
            color: 'w',
            lastMove: { from: 'c5', to: 'c6' },
            arrows: [{ from: 'c5', to: 'c6', color: 'green' }, { from: 'c1', to: 'c8', color: 'amber' }],
            highlight: ['c1', 'c6']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p3-d28-1',
        'p3-d28-2',
        'p3-d28-3',
        'p3-d28-4',
        'p3-d28-5',
        'p3-d28-6',
        'p3-d28-7',
        'p3-d28-8'
      ],
      mission: 'Spot any passed pawn in today’s endgame and immediately put your Rook behind it—then activate your King!'
    },
    {
      day: 29,
      phase: 3,
      week: 4,
      ratingRange: '800–1000',
      title: 'Prophylaxis, Simplification & Pre-Exam Review',
      estMinutes: 15,
      greeting: 'Almost at Day 30! Today’s habits give you 1000-Elo discipline: stop your opponent’s plan FIRST, simplify cleanly when ahead, and blockade runaway pawns.',
      lesson: {
        headline: 'Ask "What does my opponent want NEXT turn?", trade Queens up a Rook, and blockade front squares!',
        demoFen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 8',
        demoColor: 'w',
        demoLastMove: { from: 'f6', to: 'e7' },
        demoArrows: [{ from: 'h2', to: 'h3', color: 'green' }, { from: 'c8', to: 'g4', color: 'red' }],
        points: [
          'Prevention (`h3` stopping `...Bg4` + `...Nd4`, or `Kg3`/`f3` stopping `...Re2`) beats clever tricks when protecting an advantage.',
          'Up a piece or Rook? Trade Queens cleanly (`Qxb4`) and never let an extra Rook get tangled in perpetual-check or mate chaos.',
          'Bonus: Open Game Review once today before tomorrow’s Day 30 Final Exam and polish any remaining habits in My Blunder Deck!'
        ],
        steps: [
          {
            title: 'Step 1: Prophylaxis — Ask "What Does Black Want Next?"',
            caption: 'Before rushing forward, read Black’s mind: Black wants `...Bg4` next move pinning `Nf3` to `Qd1` (`and eyeing ...Nd4`). Stop it BEFORE it happens!',
            fen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 8',
            color: 'w',
            lastMove: { from: 'f6', to: 'e7' },
            arrows: [{ from: 'c8', to: 'g4', color: 'red' }, { from: 'h2', to: 'h3', color: 'green' }],
            highlight: ['g4', 'h3']
          },
          {
            title: 'Step 2: Play Quiet Prevention (`h3`)!',
            caption: '`h3` calmly deletes Black’s `...Bg4` pin completely—1000-Elo players shut down opponent counterplay before pushing their own advantage.',
            fen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N1P/PPP2PP1/R1BQ1RK1 b - - 0 8',
            color: 'w',
            lastMove: { from: 'h2', to: 'h3' },
            arrows: [{ from: 'h2', to: 'h3', color: 'green' }],
            highlight: ['h3', 'g4']
          },
          {
            title: 'Step 3: Blockade Isolated/Passed Pawns (`Nd4`) & Simplify Ahead!',
            caption: 'Park a Knight RIGHT IN FRONT of enemy passed/isolated pawns (`Nd4` freezes `d5`!)—and remember the Trade Rule when ahead or behind a pawn!',
            fen: '6k1/pp3ppp/8/3p4/3N4/8/PP3PPP/6K1 b - - 1 30',
            color: 'w',
            lastMove: { from: 'f3', to: 'd4' },
            arrows: [{ from: 'f3', to: 'd4', color: 'green' }],
            highlight: ['d4', 'd5']
          }
        ]
      },
      practiceType: 'drills',
      drillIds: [
        'p3-d29-1',
        'p3-d29-2',
        'p3-d29-3',
        'p3-d29-4',
        'p3-d29-5',
        'p3-d29-6',
        'p3-d29-7',
        'p3-d29-8'
      ],
      mission: 'Solve all 8 Day 29 habits, then optionally review 1 recent 800-Elo game in Game Review before taking tomorrow’s 10-board Final Exam.'
    },
    {
      day: 30,
      phase: 3,
      week: 4,
      ratingRange: '800–1000',
      title: 'Day 30 Final Exam: 1000-Elo Mastery Test (10 Boards)',
      estMinutes: 18,
      greeting: 'You made it to Day 30! Solve all 10 fresh boards spanning Phases 1–3: scanning, 2-move traps, overloads, discovered checks, open files, K+P opposition, Tarrasch Rule & zero-stalemate mate. Score 7/10+ to graduate!',
      lesson: {
        headline: 'Full 100→1000 toolkit on 10 live test boards—scan, calculate 2 plies, simplify, and finish!',
        demoFen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p1B1/2B1P3/2N5/PP2NPPP/R2Q1RK1 w - - 2 10',
        demoColor: 'w',
        demoLastMove: null,
        demoArrows: [],
        points: [
          '1. Scan Checks, Captures, Threats, and Undefended Pieces on every single board.',
          '2. Apply 600–800 tactics (Removing the Guard, Overloads, Discovered Check, 2-Move Reply Check).',
          '3. Convert 800–1000 strategy & endgames cleanly (Open Files, 7th Rank, Rook Behind Pawn, Opposition & Checkmate!).'
        ],
        steps: [
          {
            title: 'Step 1: Pillar 1 — Board Sight & CCT (`0` Blind-Spot Blunders)',
            caption: 'On all **10 Final Exam boards**, check `Checks → Captures → Threats` and scan undefended pieces across every diagonal (`c1` → `g5`)!',
            fen: 'rnb1kbnr/pppp1ppp/8/6q1/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4',
            color: 'w',
            lastMove: { from: 'd8', to: 'g5' },
            arrows: [{ from: 'c1', to: 'g5', color: 'green' }],
            highlight: ['c1', 'g5']
          },
          {
            title: 'Step 2: Pillar 2 — 2-Move Tactics (`Overloads & Double Checks`)',
            caption: 'Check 2 moves deep, attack overloaded guards (`smaller piece first`), and spot hidden Discovered & Double Checks (`Nf6++`!).',
            fen: '4k3/ppp2ppp/5N2/3q4/8/8/PPP2PPP/4R1K1 b - - 1 22',
            color: 'w',
            lastMove: { from: 'e4', to: 'f6' },
            arrows: [{ from: 'e4', to: 'f6', color: 'green' }, { from: 'e1', to: 'e8', color: 'amber' }],
            highlight: ['f6', 'd5']
          },
          {
            title: 'Step 3: Pillar 3 — 1000 Endgames & Strategy (`7/10+` to Graduate!)',
            caption: 'Claim Open Files, Invade Rank 7, put Rooks behind passed pawns (`Tarrasch Rule`), use Opposition, and deliver Mate cleanly (`Ra8#`)!',
            fen: 'R3k3/8/4K3/8/8/8/8/8 b - - 1 58',
            color: 'w',
            lastMove: { from: 'a7', to: 'a8' },
            arrows: [{ from: 'a7', to: 'a8', color: 'green' }],
            highlight: ['a8', 'e6']
          }
        ]
      },
      practiceType: 'exam',
      examPassScore: 7,
      drillIds: [
        'p3-d30-1',
        'p3-d30-2',
        'p3-d30-3',
        'p3-d30-4',
        'p3-d30-5',
        'p3-d30-6',
        'p3-d30-7',
        'p3-d30-8',
        'p3-d30-9',
        'p3-d30-10'
      ],
      mission: 'Pass with 7/10+! Keep playing Rapid (10|0), reviewing games into your Blunder Deck weekly, and enjoying 1000+ chess!'
    }
  ];

  const SAMPLE_PGNS = [
    {
      id: 'sample-scholar',
      title: 'Sample 1: "Blitzing in Rapid" (10|0 — Early Queen Blunder)',
      white: 'BeginnerPlayer (320)',
      black: 'Opponent340 (340)',
      perspective: 'b',
      pgn: `[Event "Live Chess"]
[Site "Chess.com"]
[White "BeginnerPlayer"]
[Black "Opponent340"]
[WhiteElo "320"]
[BlackElo "340"]
[TimeControl "600"]
[Result "1-0"]

1. e4 {[%clk 0:09:58]} 1... e5 {[%clk 0:09:57]} 2. Qh5 {[%clk 0:09:55]} 2... g6 {[%clk 0:09:53]} 3. Qxe5+ {[%clk 0:09:51]} 3... Be7 {[%clk 0:09:49]} 4. Qxh8 {[%clk 0:09:47]} 4... Kf8 {[%clk 0:09:44]} 5. Qxh7 {[%clk 0:09:41]} 5... d6 {[%clk 0:09:38]} 6. Bc4 {[%clk 0:09:35]} 6... Nf6 {[%clk 0:09:33]} 7. Qxf7# {[%clk 0:09:30]} 1-0`
    },
    {
      id: 'sample-hanging',
      title: 'Sample 2: "Missing Long Diagonals & Castling" (10|0 Rapid)',
      white: 'Learner380 (380)',
      black: 'ClubNewbie (395)',
      perspective: 'w',
      pgn: `[Event "Live Chess"]
[Site "Chess.com"]
[White "Learner380"]
[Black "ClubNewbie"]
[WhiteElo "380"]
[BlackElo "395"]
[TimeControl "600"]
[Result "0-1"]

1. e4 {[%clk 0:09:57]} 1... e5 {[%clk 0:09:55]} 2. Nf3 {[%clk 0:09:52]} 2... Nc6 {[%clk 0:09:50]} 3. Bc4 {[%clk 0:09:48]} 3... Bc5 {[%clk 0:09:46]} 4. Nc3 {[%clk 0:09:44]} 4... Nf6 {[%clk 0:09:41]} 5. h3 {[%clk 0:09:38]} 5... O-O {[%clk 0:09:35]} 6. d3 {[%clk 0:09:33]} 6... d6 {[%clk 0:09:30]} 7. Bg5 {[%clk 0:09:27]} 7... h6 {[%clk 0:09:24]} 8. Bh4 {[%clk 0:09:22]} 8... Na5 {[%clk 0:09:19]} 9. Nd5 {[%clk 0:09:17]} 9... Nxc4 {[%clk 0:09:13]} 10. dxc4 {[%clk 0:09:11]} 10... g5 {[%clk 0:09:07]} 11. Nxg5 {[%clk 0:09:05]} 11... hxg5 {[%clk 0:09:01]} 12. Bxg5 {[%clk 0:08:58]} 12... Bxf2+ {[%clk 0:08:51]} 13. Kxf2 {[%clk 0:08:48]} 13... Nxe4+ {[%clk 0:08:42]} 0-1`
    }
  ];

  const LIBRARY_DRILLS = libBonus.map((d) => ({
    ...d,
    stage: d.stage === 'cct' ? 'defense' : d.stage
  }));

  const CurriculumData = {
    PHASES,
    STAGES,
    DRILLS,
    LIBRARY_DRILLS,
    DAYS,
    VISION_DRILLS,
    SAMPLE_PGNS
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CurriculumData;
  } else {
    root.CurriculumData = CurriculumData;
  }
})(typeof window !== 'undefined' ? window : globalThis);
