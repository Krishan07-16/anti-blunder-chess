/* Anti-Blunder Chess - Phase 1 Drills (Days 1-14: 100 -> 600 Elo) */
(function (root) {
  const DRILLS_P1 = [
    // ================= DAY 1 =================
    {
      id: 'p1-d1-1',
      stage: 'vision',
      kind: 'scanner',
      title: 'Board Scan: Spot Every Undefended White Piece',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 3',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'undefended_major_minor',
      story: 'Before grabbing anything, train your eyes to scan the whole board. Click every non-pawn White piece (Knight, Bishop, Rook, Queen) that currently has ZERO defenders.',
      hint1: 'Check your Bishop on c4 and look all the way down to your corner Rooks.',
      hint2: 'Your Knight on f3 IS defended by Qd1 and g2. The Bishop on c4 and Rooks on a1 and h1 have 0 defenders.',
      helperNote: 'Ask the learner to check all 4 corners before clicking.'
    },
    {
      id: 'p1-d1-2',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'The Sneaky Long-Diagonal Sniper',
      fen: 'rnb1kbnr/pppp1ppp/8/6q1/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'g5' },
      story: 'Black just moved their Queen to g5, attacking your g2 pawn and c1 Bishop. Scan the whole diagonal before defending!',
      scanQuestion: 'What did Black just leave completely undefended?',
      scanOptions: [
        'The Queen on g5 (0 defenders)',
        'The Pawn on f7 (0 defenders)',
        'Nothing — I must push g3 to protect g2',
        'My Queen on d4 is trapped'
      ],
      correctScanIndex: 0,
      scanExplain: 'Correct! ZERO Black pieces defend g5. Look across the board for which piece can take advantage of that.',
      acceptedMoves: ['c1g5'],
      successMessage: 'Great vision! Bxg5 wins Black’s entire Queen (9 points) for free because nothing guarded g5.',
      successArrows: [{ from: 'c1', to: 'g5', color: 'green' }],
      trapFeedback: {
        g2g3: {
          message: 'You saved g2, but walked right past a FREE Queen on g5!',
          arrows: [{ from: 'c1', to: 'g5', color: 'amber' }]
        },
        g1f3: {
          message: 'Nf3 attacks the Queen, but you can capture it for FREE right now instead of chasing it!',
          arrows: [{ from: 'c1', to: 'g5', color: 'amber' }]
        },
        b1c3: {
          message: 'Nc3 ignores Black’s Queen eyeing c1—Qxc1+ wins your Bishop with Check!',
          arrows: [{ from: 'g5', to: 'c1', color: 'red' }]
        }
      },
      hint1: 'Trace the diagonal from your dark-squared Bishop on c1.',
      hint2: 'Play Bxg5 to capture the free Queen.',
      helperNote: 'Have them trace c1–g5 diagonally.'
    },
    {
      id: 'p1-d1-3',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Spot the Corner Bishop Sniper',
      fen: 'rn1qkbnr/pbpppppp/1p6/8/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 2 3',
      playerColor: 'b',
      lastMove: { from: 'g1', to: 'f3' },
      story: 'You placed your Bishop on b7. White just played Nf3.',
      scanQuestion: 'Did White’s Nf3 defend their e4 pawn?',
      scanOptions: [
        'Yes — Nf3 guards e4',
        'No — White’s e4 pawn has 0 defenders right now',
        'White is threatening Checkmate on f7',
        'My Bishop on b7 is attacked'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Knights move in an L-shape, so Nf3 guards e5 and d4—NOT e4. Find the move that punishes it!',
      acceptedMoves: ['b7e4'],
      successMessage: 'Sharp eyes! Bxe4 wins a completely free center pawn.',
      successArrows: [{ from: 'b7', to: 'e4', color: 'green' }],
      trapFeedback: {
        e7e6: {
          message: 'e6 is calm, but White’s e4 pawn was completely free!',
          arrows: [{ from: 'b7', to: 'e4', color: 'amber' }]
        },
        b8c6: {
          message: 'Nc6 develops, missing the completely undefended e4 pawn.',
          arrows: [{ from: 'b7', to: 'e4', color: 'amber' }]
        }
      },
      hint1: 'Check the long diagonal from b7.',
      hint2: 'Play Bxe4.',
      helperNote: 'Knights never defend squares directly next to them.'
    },
    {
      id: 'p1-d1-4',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Autopilot Bishop Blunder (...Bg4)',
      fen: 'rn1qkbnr/ppp2ppp/3p4/4p3/2BPP1b1/8/PPP2PPP/RNBQK1NR w KQkq - 1 4',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'g4' },
      story: 'Black played Bg4 on autopilot trying to pin a Knight—except your Knight is still on g1, NOT f3!',
      scanQuestion: 'Look along the d1–h5 diagonal from your Queen. Is Black’s Bishop on g4 guarded?',
      scanOptions: [
        'Yes — Black’s Queen guards g4',
        'No — g4 has 0 defenders and stands right in front of my Queen!',
        'Yes — Black’s h7 pawn guards g4',
        'My Bishop on c4 is attacked'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Nothing guards g4, and because f3 is empty, your Queen has a clear line right to g4!',
      acceptedMoves: ['d1g4'],
      successMessage: 'Free Bishop! Qxg4 wins 3 points because Black played ...Bg4 out of habit without checking the diagonal.',
      successArrows: [{ from: 'd1', to: 'g4', color: 'green' }],
      trapFeedback: {
        g1f3: {
          message: 'Nf3 blocks your own Queen and lets Black save or keep their Bishop!',
          arrows: [{ from: 'd1', to: 'g4', color: 'amber' }]
        },
        h2h3: {
          message: 'Don’t just push h3 to chase it when you can take the undefended Bishop right now!',
          arrows: [{ from: 'd1', to: 'g4', color: 'amber' }]
        }
      },
      hint1: 'Your Queen on d1 is NOT blocked by a Knight on f3.',
      hint2: 'Play Qxg4!',
      helperNote: 'Beginners often assume Bg4 pins a Knight without checking if Nf3 is even there.'
    },
    {
      id: 'p1-d1-5',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Queen Running Into a Long Line',
      fen: 'rnb1kbnr/ppp1pppp/8/7q/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 4',
      playerColor: 'w',
      lastMove: { from: 'd5', to: 'h5' },
      story: 'You attacked Black’s Queen with Nc3, and Black panicked and ran all the way to h5. Scan your back rank!',
      scanQuestion: 'What did Black miss when running the Queen to h5?',
      scanOptions: [
        'Nothing — h5 is totally safe',
        'My Queen on d1 aims straight up to h5 with 0 Black defenders!',
        'My Bishop on c1 attacks h5',
        'Black is threatening Checkmate on f2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Moving e2–e4 earlier opened your Queen’s d1–h5 diagonal, and Black’s Queen landed right on it with 0 defenders!',
      acceptedMoves: ['d1h5'],
      successMessage: 'Boom! Qxh5 wins Black’s entire Queen (9 points) in 1 move.',
      successArrows: [{ from: 'd1', to: 'h5', color: 'green' }],
      trapFeedback: {
        g1f3: {
          message: 'Nf3 attacks the Queen, missing that your Queen on d1 can capture it immediately!',
          arrows: [{ from: 'd1', to: 'h5', color: 'amber' }]
        },
        f1e2: {
          message: 'Be2 only attacks the Queen—why chase when you can capture it for free?',
          arrows: [{ from: 'd1', to: 'h5', color: 'amber' }]
        }
      },
      hint1: 'Look from d1 up through e2, f3, g4, all the way to h5.',
      hint2: 'Play Qxh5!',
      helperNote: 'Reminds beginners that moving a center pawn opens the Queen diagonal too.'
    },
    {
      id: 'p1-d1-6',
      stage: 'vision',
      kind: 'scanner',
      title: 'Board Scan (Black): Spot Every Undefended Black Piece',
      fen: 'r2qk2r/pp2nppp/2n5/2b1p3/4P1b1/2NP1N2/PPP2PPP/R1BQKB1R b KQkq - 0 7',
      playerColor: 'b',
      targetColor: 'b',
      targetRule: 'undefended_major_minor',
      story: 'Scan from Black’s seat! Click every Black non-pawn piece (Knight, Bishop, Rook, Queen) that currently has ZERO defenders.',
      hint1: 'Inspect both active Bishops (`c5` and `g4`) and your corner h8 Rook.',
      hint2: 'Click Bc5, Bg4, and Rh8 (`Ra8 is guarded by Qd8; Qd8 by Ke8 & Ne7; Nc6 by b7; Ne7 by Ke8`).',
      helperNote: 'Practice full-board scanning from Black’s perspective too.'
    },
    {
      id: 'p1-d1-7',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Spot the Exposed Enemy Queen From Black’s Side!',
      fen: 'rnbqkbnr/ppp2ppp/3p4/4p3/4P1Q1/8/PPPP1PPP/RNB1KBNR b KQkq - 0 3',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'g4' },
      story: 'White swung their Queen out to g4 attacking g7! Pause and look across the open diagonals first.',
      scanQuestion: 'How many White pieces defend White’s Queen on g4 right now?',
      scanOptions: [
        'Two defenders (`Nf3` and `h3`)',
        'ZERO defenders — and opening ...d6 cleared my c8 Bishop straight onto g4!',
        'My King is in Check',
        'I must push ...g6 immediately'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Your d6 pawn opened the c8–h3 diagonal, and White’s Queen sits on g4 with 0 defenders!',
      acceptedMoves: ['c8g4'],
      successMessage: 'Sniper vision! ...Bxg4 wins White’s Queen for free along the c8–g4 diagonal!',
      successArrows: [{ from: 'c8', to: 'g4', color: 'green' }],
      trapFeedback: {
        g7g6: {
          message: 'Wait—you chased g4 away when you could capture a FREE Queen right now!',
          arrows: [{ from: 'c8', to: 'g4', color: 'amber' }]
        },
        h7h5: {
          message: 'You missed capturing a completely undefended Queen on g4!',
          arrows: [{ from: 'c8', to: 'g4', color: 'amber' }]
        }
      },
      hint1: 'Trace the diagonal starting at your light-squared Bishop on c8.',
      hint2: 'Play ...Bxg4!',
      helperNote: 'Advancing d6 automatically turns on your c8 Bishop across the whole diagonal.'
    },
    {
      id: 'p1-d1-8',
      stage: 'vision',
      kind: 'move',
      title: 'Contrast Check: Never Grab Guarded Bishops!',
      fen: 'r1bqkbnr/ppp2ppp/2n5/4p1B1/4P3/5N2/PPPP1PPP/RN1QKB1R b KQkq - 2 4',
      playerColor: 'b',
      lastMove: { from: 'c1', to: 'g5' },
      story: 'White dropped their Bishop onto g5. Check if g5 is actually free before touching your Queen!',
      acceptedMoves: ['f8e7', 'g8f6', 'f8c5'],
      successMessage: 'Good discipline! White’s f3 Knight guards g5 (`Qxg5?? Nxg5` drops a whole Queen). Developing calmly keeps you solid.',
      successArrows: [{ from: 'f8', to: 'e7', color: 'green' }],
      trapFeedback: {
        d8g5: {
          message: 'Ouch! White’s f3 Knight protects g5 in an L-shape (`Nxg5` wins your Queen for a Bishop)!',
          arrows: [{ from: 'f3', to: 'g5', color: 'red' }]
        }
      },
      hint1: 'Check White’s f3 Knight before jumping on g5 with your Queen!',
      hint2: 'Develop calmly with ...Be7, ...Nf6, or ...Bc5.',
      helperNote: 'Always trace Knight L-shapes before capturing forward Bishops.'
    },

    // ================= DAY 2 =================
    {
      id: 'p1-d2-1',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Count the Defenders (Don’t Take Guarded Pawns)',
      fen: 'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'd6' },
      story: 'Your Knight on f3 aims at Black’s e5 pawn. Beginners often grab e5 without counting defenders.',
      scanQuestion: 'How many Black pieces currently guard the e5 pawn?',
      scanOptions: [
        '0 defenders — e5 is free',
        '1 defender vs. 1 attacker',
        '2 defenders (Nc6 and d6) vs. my 1 attacker (Nf3)',
        'Black is threatening Checkmate'
      ],
      correctScanIndex: 2,
      scanExplain: 'Correct! 2 defenders vs. 1 attacker. Choose a safe habit move on the board instead!',
      acceptedMoves: ['e1g1', 'b1c3', 'd2d3', 'd2d4', 'c2c3'],
      successMessage: 'Good discipline! Resisting a guarded pawn (a "poisoned pawn") saves your 3-point Knight while you castle or develop.',
      successArrows: [{ from: 'c6', to: 'e5', color: 'amber' }, { from: 'd6', to: 'e5', color: 'amber' }],
      trapFeedback: {
        f3e5: {
          message: 'Ouch! Both Nc6 and d6 guard e5 (2 defenders vs. 1 attacker). You lost a Knight (3) for a Pawn (1)!',
          arrows: [{ from: 'c6', to: 'e5', color: 'red' }, { from: 'd6', to: 'e5', color: 'red' }]
        },
        c4f7: {
          message: 'Bxf7+ sacrifices a Bishop for just 1 pawn (Kxf7).',
          arrows: [{ from: 'e8', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Do NOT take on e5. Improve your position safely.',
      hint2: 'Castle (O-O) or develop Nc3 / d3.',
      helperNote: 'Have them count out loud: 1 attacker vs 2 defenders.'
    },
    {
      id: 'p1-d2-2',
      stage: 'vision',
      kind: 'choice_then_move',
      title: '2 Attackers Beat 1 Defender!',
      fen: 'r1bqkb1r/1ppp1ppp/p1n2n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq - 0 5',
      playerColor: 'w',
      lastMove: { from: 'a7', to: 'a6' },
      story: 'Black just played a6. Flip the rule around and count the attackers and defenders on Black’s e5 pawn.',
      scanQuestion: 'How many White pieces attack e5 vs. how many Black pieces defend it?',
      scanOptions: [
        '1 attacker vs. 2 defenders',
        '2 attackers (d4 pawn & Nf3) vs. 1 defender (Nc6)',
        '0 attackers on e5',
        'Black’s Queen defends e5'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! White attacks e5 TWICE (d4 + Nf3) while only Nc6 defends it (2 vs. 1). Take cleanly!',
      acceptedMoves: ['d4e5', 'f3e5'],
      successMessage: 'Clean math! 2 attackers beat 1 defender (and Nc3 guards your e4 pawn), winning a free center pawn.',
      successArrows: [{ from: 'd4', to: 'e5', color: 'green' }, { from: 'f3', to: 'e5', color: 'green' }],
      trapFeedback: {
        f1c4: {
          message: 'Bc4 is solid, but you missed winning a free center pawn where 2 attackers beat 1 defender!',
          arrows: [{ from: 'd4', to: 'e5', color: 'amber' }]
        }
      },
      hint1: 'Your d4 pawn and f3 Knight both point at e5.',
      hint2: 'Capture on e5 with dxe5 (strongest, also attacks f6!).',
      helperNote: '2 vs 1 with a pawn = safe material gain.'
    },
    {
      id: 'p1-d2-3',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Don’t Sacrifice Your Queen for 1 Pawn!',
      fen: 'r1bqkbnr/ppp2ppp/2np4/4p3/4P3/2N2Q2/PPPP1PPP/R1B1KBNR w KQkq - 0 4',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'd6' },
      story: 'Never send your Queen alone to grab a defended pawn! Notice Black’s f7 pawn is guarded by Ke8.',
      scanQuestion: 'What happens if you play Qxf7+?',
      scanOptions: [
        'Checkmate!',
        'I lose my 9-point Queen to the Black King (Kxf7) because f7 is guarded!',
        'Black has to resign',
        'I win a Rook'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Without a second attacker backing up Qf3, Kxf7 takes your Queen! Play a solid developing move instead.',
      acceptedMoves: ['f1c4', 'f1b5', 'g1e2', 'd2d3', 'f1e2'],
      successMessage: 'Smart restraint! Counting defenders stops the classic "lost my Queen on f7" blunder.',
      successArrows: [{ from: 'e8', to: 'f7', color: 'amber' }],
      trapFeedback: {
        f3f7: {
          message: 'Blunder! Black’s King simply captures your Queen on f7 (Kxf7) — losing 9 points for 1 pawn!',
          arrows: [{ from: 'e8', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Never capture on f7 with your Queen unless another piece backs it up!',
      hint2: 'Develop a Bishop (Bc4 / Bb5 / Be2) or push d3.',
      helperNote: 'Reminds beginners that a lone Queen capture on f7 loses the Queen.'
    },
    {
      id: 'p1-d2-4',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Don’t Capture With a Higher Piece When Guarded!',
      fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 3',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'e6' },
      story: 'Black just played e6. You have TWO pieces pointing at d5: your e4 pawn AND your c3 Knight—while Black guards d5 twice (e6 + Qd8).',
      scanQuestion: 'What happens if you capture on d5 with your Knight (Nxd5)?',
      scanOptions: [
        'I win a free pawn!',
        'After Nxd5 exd5, I lose a 3-point Knight for a 1-point Pawn!',
        'It gives Checkmate',
        'I win Black’s Queen'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Capture only with equal/smaller pieces (exd5) or develop—NEVER take a pawn-guarded pawn with a Knight!',
      acceptedMoves: ['e4d5', 'g1f3', 'd2d4', 'f1b5'],
      successMessage: 'Great counting! Trading pawn-for-pawn (exd5) or developing d4/Nf3 keeps your Knight safe.',
      successArrows: [{ from: 'e6', to: 'd5', color: 'amber' }],
      trapFeedback: {
        c3d5: {
          message: 'Careful! Black plays exd5 and wins your 3-point Knight for a 1-point Pawn!',
          arrows: [{ from: 'e6', to: 'd5', color: 'red' }]
        }
      },
      hint1: 'Never trade a 3-point Knight for a 1-point Pawn!',
      hint2: 'Play exd5 (pawn takes pawn), d4, or Nf3.',
      helperNote: 'Compare piece values: Pawn (1) vs Knight (3).'
    },
    {
      id: 'p1-d2-5',
      stage: 'vision',
      kind: 'scanner',
      title: 'Board Scan: Click Every Black Piece Under Attack',
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P2Q/5N2/PPPP1PPP/RNB1K2R b KQkq - 4 4',
      playerColor: 'b',
      targetColor: 'b',
      targetRule: 'attacked_any',
      story: 'White just played Qh4. Scan the whole board and click every Black piece or pawn that White is currently attacking.',
      hint1: 'Check what White’s Nf3, Bc4, and Qh4 are pointing at.',
      hint2: 'There are 4 targets: e5, f7, h7, and your Queen on d8 along the h4–d8 diagonal!',
      helperNote: 'Spotting the h4–d8 Queen attack builds full-board awareness.'
    },
    {
      id: 'p1-d2-6',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Count Defenders on e4 (Black Perspective)',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 4 5',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'c3' },
      story: 'Your f6 Knight eyes White’s e4 pawn—did White’s last move (`Nc3`) guard e4 cleanly?',
      scanQuestion: 'Count White’s defenders on e4 before taking:',
      scanOptions: [
        '0 defenders — e4 is completely free',
        '1 defender (`Nc3`) guards e4—so capturing ...Nxe4 trades right away instead of winning a free pawn!',
        '3 defenders',
        'White threatens Qxf7#'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! White’s c3 Knight guards e4—skip premature trades and develop smoothly!',
      acceptedMoves: ['f8c5', 'f8e7', 'f8b4'],
      successMessage: 'Smart restraint! Developing ...Bc5 or ...Be7 builds your Kingside toward castling.',
      successArrows: [{ from: 'f8', to: 'c5', color: 'green' }],
      trapFeedback: {
        f6e4: {
          message: 'Wait—Nc3 already defends e4 (`Nxe4`), so you don’t win a free pawn here. Develop ...Bc5 or ...Be7!',
          arrows: [{ from: 'c3', to: 'e4', color: 'red' }]
        }
      },
      hint1: 'White’s c3 Knight protects e4.',
      hint2: 'Develop your dark Bishop cleanly (...Bc5 or ...Be7)!',
      helperNote: 'Notice what the opponent’s last Knight move just defended.'
    },
    {
      id: 'p1-d2-7',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Contrast Check: When the Pawn Actually IS Free!',
      fen: 'rnbqkbnr/pppp1pp1/7p/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
      playerColor: 'w',
      lastMove: { from: 'h7', to: 'h6' },
      story: 'Count both ways! Black wasted a turn on ...h6 without defending their e5 pawn.',
      scanQuestion: 'How many Black pieces currently guard the e5 pawn?',
      scanOptions: [
        '2 defenders (`Nc6` and `d6`)',
        '0 defenders! Black forgot to guard e5 completely!',
        '1 defender (`Qd8`)',
        'Capturing e5 loses my Knight'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Zero defenders guard e5—take the completely free center pawn right now!',
      acceptedMoves: ['f3e5'],
      successMessage: 'Free pawn! Counting defenders lets you avoid poisoned pawns AND snap up genuine free ones!',
      successArrows: [{ from: 'f3', to: 'e5', color: 'green' }],
      trapFeedback: {
        f1c4: {
          message: 'Wait—e5 has ZERO defenders! Don’t walk past a free central pawn when Nxe5 is safe!',
          arrows: [{ from: 'f3', to: 'e5', color: 'amber' }]
        }
      },
      hint1: 'Check if any Black Knight or Pawn defends e5 right now.',
      hint2: 'Play Nxe5!',
      helperNote: 'True counting prevents both greed AND timidity.'
    },
    {
      id: 'p1-d2-8',
      stage: 'vision',
      kind: 'move',
      title: '2 Attackers vs. 1 Defender — Add a Defender!',
      fen: 'r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq - 1 4',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'c3' },
      story: 'White attacks your d5 pawn TWICE (`e4` and `Nc3`), while right now only `Qd8` guards d5! Equalize the defender count safely.',
      acceptedMoves: ['g8f6', 'd5e4'],
      successMessage: 'Well judged! Developing ...Nf6 guards d5 cleanly (2 vs 2)—or ...dxe4 relieves the pressure safely.',
      successArrows: [{ from: 'g8', to: 'f6', color: 'green' }],
      trapFeedback: {
        f8c5: {
          message: 'Oops! 2 attackers beat 1 defender—White wins d5 cleanly with Nxd5 (or exd5)!',
          arrows: [{ from: 'c3', to: 'd5', color: 'red' }]
        }
      },
      hint1: 'Compare White’s attackers on d5 (2) vs your defenders (1).',
      hint2: 'Play ...Nf6 to back up d5 a second time (or ...dxe4)!',
      helperNote: 'Always notice when an enemy piece adds a second attacker to your central pawn.'
    },

    // ================= DAY 3 =================
    {
      id: 'p1-d3-1',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Save Your Attacked Bishop!',
      fen: 'r1bqkbnr/ppp1pppp/3p4/n7/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'a5' },
      story: 'Black moved their Knight from c6 to the edge square a5. Never ignore edge moves!',
      scanQuestion: 'What did Black’s last move (...Na5) just do?',
      scanOptions: [
        'Nothing — Knights on the edge do nothing',
        'It attacked my undefended Bishop on c4',
        'It threatened Checkmate',
        'It left Black’s d6 pawn free'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Moving ...Na5 attacked your undefended 3-point Bishop on c4. Keep your Bishop safe!',
      acceptedMoves: ['c4b3', 'c4e2', 'c4d3', 'c4b5', 'c4d5', 'c4f1', 'd2d3', 'b2b3', 'd1e2'],
      successMessage: 'Well saved! You spotted the attack from a5 right away instead of losing 3 points.',
      successArrows: [{ from: 'a5', to: 'c4', color: 'amber' }],
      trapFeedback: {
        e1g1: {
          message: 'Castling ignores Na5—Black captures your undefended Bishop on c4 for free (Nxc4)!',
          arrows: [{ from: 'a5', to: 'c4', color: 'red' }]
        },
        b1c3: {
          message: 'Nc3 ignores the attack on c4—Nxc4 wins your Bishop!',
          arrows: [{ from: 'a5', to: 'c4', color: 'red' }]
        },
        h2h3: {
          message: 'h3 ignores Na5—Nxc4 wins your Bishop!',
          arrows: [{ from: 'a5', to: 'c4', color: 'red' }]
        }
      },
      hint1: 'Your Bishop on c4 has 0 defenders and is attacked by a5.',
      hint2: 'Retreat with Bb3 / Be2, or guard it with d3 / b3 / Qe2.',
      helperNote: 'Edge Knight jumps often catch beginners off guard.'
    },
    {
      id: 'p1-d3-2',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Save Your Attacked Queen!',
      fen: 'rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'c3' },
      story: 'You captured on d5 with your Queen, and White just played Nc3.',
      scanQuestion: 'What did White’s Nc3 just threaten?',
      scanOptions: [
        'Check on my King',
        'It attacked my Queen on d5 (worth 9 points!)',
        'Checkmate in 1',
        'Nothing — I can develop Nf6'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! White’s Knight on c3 attacks your Queen. Move it to a safe square (and check that the new square isn’t guarded!).',
      acceptedMoves: ['d5a5', 'd5d8', 'd5d6', 'd5c5', 'd5c6', 'd5e6', 'd5e5'],
      successMessage: 'Queen saved! Qa5, Qd6, or Qd8 keeps your 9-point Queen completely safe.',
      successArrows: [{ from: 'c3', to: 'd5', color: 'amber' }],
      trapFeedback: {
        g8f6: {
          message: 'Blunder! White plays Nxd5 and wins your Queen (9 pts) for free!',
          arrows: [{ from: 'c3', to: 'd5', color: 'red' }]
        },
        d5d4: {
          message: 'Careful! White’s Queen on d1 guards d4 (Qxd4)!',
          arrows: [{ from: 'd1', to: 'd4', color: 'red' }]
        },
        d5e4: {
          message: 'Careful! The exact Knight on c3 guards e4 (Nxe4)!',
          arrows: [{ from: 'c3', to: 'e4', color: 'red' }]
        }
      },
      hint1: 'Move your Queen to a square NO White piece attacks.',
      hint2: 'Try Qa5, Qd6, or Qd8.',
      helperNote: 'Check destination squares too (d4 and e4 are guarded traps!).'
    },
    {
      id: 'p1-d3-3',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'A 1-Point Pawn Attacks Your 3-Point Knight!',
      fen: 'rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 4',
      playerColor: 'b',
      lastMove: { from: 'e4', to: 'e5' },
      story: 'White just pushed their pawn from e4 to e5.',
      scanQuestion: 'What is White’s e5 pawn threatening?',
      scanOptions: [
        'Nothing — pawns are weak',
        'It attacks my Knight on f6 (3 pts vs. a 1-pt pawn!)',
        'Checkmate on f7',
        'It attacks my Queen'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! A 1-point pawn attacking a 3-point Knight forces you to move it safely!',
      acceptedMoves: ['f6d7', 'f6e4', 'f6g8', 'f6g4'],
      successMessage: 'Good rescue! Nfd7 or Ne4 moves your 3-point Knight safely out of pawn danger.',
      successArrows: [{ from: 'e5', to: 'f6', color: 'amber' }],
      trapFeedback: {
        b8c6: {
          message: 'Nc6 ignores the pawn on e5—exf6 wins a Knight for a Pawn!',
          arrows: [{ from: 'e5', to: 'f6', color: 'red' }]
        },
        f8e7: {
          message: 'Be7 ignores the attack—exf6 wins your Knight!',
          arrows: [{ from: 'e5', to: 'f6', color: 'red' }]
        },
        f6h5: {
          message: 'Careful! Check the d1–h5 diagonal—White’s Queen on d1 takes your Knight on h5 for free (Qxh5)!',
          arrows: [{ from: 'd1', to: 'h5', color: 'red' }]
        }
      },
      hint1: 'Your f6 Knight must move—and check the d1–h5 diagonal before jumping to h5!',
      hint2: 'Move the Knight to d7 (Nfd7) or e4 (Ne4).',
      helperNote: 'Notice Nh5?? drops to Qd1! Always check destination squares.'
    },
    {
      id: 'p1-d3-4',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Rook Attacked by a Corner Bishop',
      fen: 'rn1qkbnr/pbpppppp/1p6/8/4P3/2N3P1/PPPP1P1P/R1BQKBNR w KQkq - 1 4',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'b7' },
      story: 'Earlier you pushed g3. Black just put their Bishop on b7 aiming straight across the long diagonal!',
      scanQuestion: 'Look down the b7–h1 diagonal. What is Black’s Bishop on b7 attacking?',
      scanOptions: [
        'Nothing — it is blocked',
        'My undefended Rook on h1 (worth 5 points)!',
        'My pawn on e4',
        'Checkmate on f2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Nothing sits between b7 and h1 right now, so Black wants Bxh1 winning your 5-point Rook!',
      acceptedMoves: ['f2f3', 'g1f3'],
      successMessage: 'Rook saved! Playing Nf3 (or f3) blocks the long diagonal safely and protects your 5-point Rook.',
      successArrows: [{ from: 'b7', to: 'h1', color: 'amber' }],
      trapFeedback: {
        f1c4: {
          message: 'Bc4 ignores the long diagonal—Black plays Bxh1 and wins your 5-point Rook!',
          arrows: [{ from: 'b7', to: 'h1', color: 'red' }]
        },
        d2d4: {
          message: 'd4 ignores the b7–h1 diagonal—Black takes your Rook on h1!',
          arrows: [{ from: 'b7', to: 'h1', color: 'red' }]
        }
      },
      hint1: 'Trace from b7 down through f3 to h1.',
      hint2: 'Block the diagonal with Nf3 or f3 (both guarded by your Queen!).',
      helperNote: 'Beginners often forget that pushing g3 opens the h1–a8 diagonal.'
    },
    {
      id: 'p1-d3-5',
      stage: 'vision',
      kind: 'scanner',
      title: 'Board Scan: Spot Every Threatened White Piece',
      fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 5',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'attacked_any',
      story: 'Black just played Bg4. Click every White piece or pawn currently under attack by Black.',
      hint1: 'Check what Black’s Bg4 and Nc6 are aiming at.',
      hint2: 'Only 1 White piece is actually under attack right now (Bg4 -> Nf3; Nc6 doesn’t attack any White pieces yet!).',
      helperNote: 'Helps beginners avoid imagining phantom attacks.'
    },
    {
      id: 'p1-d3-6',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Don’t Ignore ...Bg4 Pinning Your Knight!',
      fen: 'r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 5',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'g4' },
      story: 'Black just placed their Bishop on g4 pointing straight through f3 toward your Queen on d1!',
      scanQuestion: 'What happens if you ignore ...Bg4 and move your f3 Knight (`like Nxe5??`)?',
      scanOptions: [
        'I win a free pawn',
        'My f3 Knight is PINNED to Qd1—moving it drops my ENTIRE Queen to ...Bxd1!',
        'Black threatens ...Qh4#',
        'My c4 Bishop falls'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never overlook a newly-created pin against your Queen—question the Bishop (`h3`) or unpin (`Qe2`) first!',
      acceptedMoves: ['h2h3', 'd1e2', 'd2d3'],
      successMessage: 'Safe reaction! Challenging Bg4 (or unpinning with Qe2) keeps Qd1 completely safe.',
      successArrows: [{ from: 'h2', to: 'h3', color: 'green' }],
      trapFeedback: {
        f3e5: {
          message: 'WHOOPS! Moving the pinned f3 Knight drops your Queen to ...Bxd1!!',
          arrows: [{ from: 'g4', to: 'd1', color: 'red' }]
        }
      },
      hint1: 'Trace along the g4–d1 diagonal behind your f3 Knight.',
      hint2: 'Play h3 (or Qe2 / d3) safely!',
      helperNote: 'Every time a Bishop lands on g4 or b4, inspect behind the piece it points at.'
    },
    {
      id: 'p1-d3-7',
      stage: 'vision',
      kind: 'scanner',
      title: 'Mid-Opening Scan: Spot Every Undefended Black Piece',
      fen: 'r3k2r/ppp1bppp/2nq1n2/3ppb2/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b kq - 2 8',
      playerColor: 'b',
      targetColor: 'b',
      targetRule: 'undefended_major_minor',
      story: 'Pause in this opening battle: click every Black non-pawn piece (Knight, Bishop, Rook, Queen) that has ZERO defenders right now.',
      hint1: 'Scan your active light-squared Bishop (`f5`) and BOTH corner Rooks (`a8` and `h8`).',
      hint2: 'Click Ra8, Bf5, and Rh8 (`Nc6 is guarded by b7 & Qd6; Qd6 by c7 & Be7; Be7 by Ke8; Nf6 by g7`).',
      helperNote: 'Checking which pieces lack defenders prevents hidden captures.'
    },
    {
      id: 'p1-d3-8',
      stage: 'cct',
      kind: 'move',
      title: 'Block the Double Threat on f7!',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 4 4',
      playerColor: 'b',
      lastMove: { from: 'f3', to: 'g5' },
      story: 'White jumped Ng5! Now BOTH Bc4 and Ng5 point straight at f7 (`only Ke8 defends f7!`). Block Bc4 immediately!',
      acceptedMoves: ['d7d5'],
      successMessage: 'Clean defense! ...d5 shuts off Bc4’s diagonal straight toward f7 and protects your camp.',
      successArrows: [{ from: 'd7', to: 'd5', color: 'green' }],
      trapFeedback: {
        h7h6: {
          message: 'Careful! After ...h6??, White plays Nxf7!! forking your Queen AND Rook on h8!',
          arrows: [{ from: 'g5', to: 'f7', color: 'red' }]
        },
        f8e7: {
          message: 'Careful! ...Be7 leaves f7 open to Nxf7! Block the c4–f7 diagonal right away!',
          arrows: [{ from: 'd7', to: 'd5', color: 'amber' }]
        }
      },
      hint1: 'Use a center pawn push to slam the door on White’s c4 Bishop!',
      hint2: 'Play ...d5!',
      helperNote: 'Famous anti-Fried-Liver reflex: ...d5 blocks c4 AND takes space.'
    },

    // ================= DAY 4 =================
    {
      id: 'p1-d4-1',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Spot the King-and-Rook Fork Threat!',
      fen: 'r1b1k1nr/pppp1ppp/2n2q2/1Nb1p3/2B1P3/5N2/PPPP1PPP/R1BQK2R b KQkq - 3 5',
      playerColor: 'b',
      lastMove: { from: 'c3', to: 'b5' },
      story: 'Earlier you moved your Queen to f6. White just jumped their Knight to b5.',
      scanQuestion: 'What is White’s Knight on b5 threatening next turn?',
      scanOptions: [
        'Nothing — Knights on the side are harmless',
        'Nxc7+, forking my King on e8 AND Rook on a8!',
        'Checkmate on f7',
        'Capturing my Queen on f6'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! When your Queen left d8, c7 lost its defender, so Nxc7+ forks your King and Rook. Stop the fork!',
      acceptedMoves: ['c5b6', 'e8d8', 'f6d8'],
      successMessage: 'Great awareness! Bb6 (or Qd8 / Kd8) defends c7 and shuts down the fork.',
      successArrows: [{ from: 'b5', to: 'c7', color: 'amber' }],
      trapFeedback: {
        d7d6: {
          message: 'd6 doesn’t guard c7! White plays Nxc7+ and wins your Rook on a8.',
          arrows: [{ from: 'b5', to: 'c7', color: 'red' }]
        },
        f6e7: {
          message: 'Your d7 pawn blocks Qe7 from guarding c7! White still plays Nxc7+.',
          arrows: [{ from: 'b5', to: 'c7', color: 'red' }]
        },
        a7a6: {
          message: 'Chasing Nb5 with a6 fails because White plays Nxc7+ with Check first!',
          arrows: [{ from: 'b5', to: 'c7', color: 'red' }]
        }
      },
      hint1: 'c7 currently has 0 defenders.',
      hint2: 'Play Bb6, Qd8, or Kd8.',
      helperNote: 'Chasing a piece does not stop a Check fork!'
    },
    {
      id: 'p1-d4-2',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'False Alarm! Don’t Panic When Safe',
      fen: 'r1bqk1nr/1ppp1ppp/p1n5/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5',
      playerColor: 'w',
      lastMove: { from: 'a7', to: 'a6' },
      story: 'Not every opponent move is a trap. Black just played a6.',
      scanQuestion: 'Did Black’s last move (...a6) create an immediate threat?',
      scanOptions: [
        'Yes — it attacks my Bishop on c4 right now',
        'Yes — Checkmate in 1',
        'No immediate attack — focus on castling or developing!',
        'My Knight on f3 is hanging'
      ],
      correctScanIndex: 2,
      scanExplain: 'Correct! Pawns on a6 don’t attack c4 yet. When safe, castle or develop!',
      acceptedMoves: ['e1g1', 'b1c3', 'c2c3', 'c1g5', 'c1e3'],
      successMessage: 'Calm and solid! When nothing is threatened, get your King safe or develop pieces.',
      successArrows: [{ from: 'e1', to: 'g1', color: 'green' }],
      trapFeedback: {
        c4f7: {
          message: 'Bxf7+ sacrifices a Bishop for just 1 pawn (Kxf7). Just castle or develop!',
          arrows: [{ from: 'e8', to: 'f7', color: 'red' }]
        },
        h2h4: {
          message: 'Pushing random side pawns weakens your kingside. Castle (O-O) or develop!',
          arrows: [{ from: 'e1', to: 'g1', color: 'amber' }]
        }
      },
      hint1: 'No piece is attacked right now. Use opening habits!',
      hint2: 'Castle (O-O) or develop Nc3 / Bg5 / Be3.',
      helperNote: 'Prevents beginners from panicking on quiet pawn moves.'
    },
    {
      id: 'p1-d4-3',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Checkmate-in-1 Threat on g2!',
      fen: 'rn2kbnr/pbpppppp/1p6/8/4P3/2N2N1q/PPPPBPPP/R1BQ1RK1 w kq - 2 6',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'h3' },
      story: 'You already castled Kingside. Black has a Bishop on b7 and just moved their Queen to h3. Scan Checks, Captures, Threats!',
      scanQuestion: 'Look at your g2 pawn. What happens if you play a normal move like d4 or a3?',
      scanOptions: [
        'Nothing — g2 is safe',
        'Black plays Qxg2# Checkmate! (Queen on h3 + Bishop on b7 both hit g2!)',
        'My Knight on f3 defends g2',
        'I win Black’s Queen'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Black’s Queen on h3 + Bishop on b7 aim at g2 while your f3 Knight does NOT guard g2! Stop Qxg2# first!',
      acceptedMoves: ['g2g3', 'f3e1'],
      successMessage: 'Mate threat stopped! Pushing g3 (blocking Black’s b7 Bishop and attacking the Queen!) or playing Ne1 saves your King cleanly.',
      successArrows: [{ from: 'h3', to: 'g2', color: 'amber' }, { from: 'b7', to: 'g2', color: 'amber' }],
      trapFeedback: {
        d2d4: {
          message: 'd4 ignores the threat on g2—Black plays Qxg2# Checkmate!',
          arrows: [{ from: 'h3', to: 'g2', color: 'red' }, { from: 'b7', to: 'g2', color: 'red' }]
        },
        a2a3: {
          message: 'a3 ignores g2—Black plays Qxg2# Checkmate!',
          arrows: [{ from: 'h3', to: 'g2', color: 'red' }, { from: 'b7', to: 'g2', color: 'red' }]
        }
      },
      hint1: 'Your g2 pawn is attacked by BOTH Qh3 and Bb7.',
      hint2: 'Push g3 (blocks the Bishop AND kicks the Queen!) or move Ne1.',
      helperNote: 'g3 solves both problems at once: blocks Bb7 and hits Qh3.'
    },
    {
      id: 'p1-d4-4',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Respond to Check Safely (Keep Castling Rights!)',
      fen: 'rnbqk1nr/pppp1ppp/8/4p3/1b1PP3/8/PPP2PPP/RNBQKBNR w KQkq - 1 3',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'b4' },
      story: 'Black just played Bb4+ (Check!). Check your safe ways out of Check.',
      scanQuestion: 'How should you get out of Check cleanly without stranding your King?',
      scanOptions: [
        'Run my King to e2',
        'Block the check with c3 (attacks the Bishop!) or develop Bd2 / Nc3!',
        'Play f3',
        'Ignore Check and push e5'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Blocking with c3, Bd2, or Nc3 stops Check while keeping your King able to castle later!',
      acceptedMoves: ['c2c3', 'c1d2', 'b1c3', 'b1d2'],
      successMessage: 'Clean defense! Blocking with c3 or Bd2/Nc3 keeps your King ready to castle.',
      successArrows: [{ from: 'c2', to: 'c3', color: 'green' }],
      trapFeedback: {
        e1e2: {
          message: 'Moving your King to e2 gives up castling forever AND blocks your Bishop and Queen!',
          arrows: [{ from: 'c2', to: 'c3', color: 'amber' }]
        }
      },
      hint1: 'Remember: Capture, Block, or Move King. Here blocking is best!',
      hint2: 'Play c3, Bd2, or Nc3.',
      helperNote: 'Beginners often move the King in panic when a simple block works.'
    },
    {
      id: 'p1-d4-5',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'False Alarm #2: Quiet Developing Move',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
      playerColor: 'b',
      lastMove: { from: 'f1', to: 'c4' },
      story: 'White just played Bc4. Beginners sometimes worry immediately about Bxf7+.',
      scanQuestion: 'Should Black push f6?? to stop Bxf7+ or stay calm?',
      scanOptions: [
        'Push f6 right away!',
        'Stay calm! f7 is defended by Ke8 (1 vs. 1), so Bxf7+ loses White’s Bishop—develop normally!',
        'Move the King to e7',
        'White threatens Checkmate on f7 right now'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! A lone Bishop on c4 CANNOT hurt f7 while your King guards it. Develop a piece!',
      acceptedMoves: ['g8f6', 'f8c5', 'f8e7', 'd7d6'],
      successMessage: 'Steady nerves! Developing Nf6, Bc5, or Be7 beats panicking with weak pawn moves.',
      successArrows: [{ from: 'f8', to: 'c5', color: 'green' }],
      trapFeedback: {
        f7f6: {
          message: 'Never push f6 weakly when f7 is already guarded! It blocks your Knight from f6 and weakens your King.',
          arrows: [{ from: 'f8', to: 'c5', color: 'amber' }]
        },
        e8e7: {
          message: 'Moving your King to e7 gives up castling and traps your dark Bishop for no reason!',
          arrows: [{ from: 'f8', to: 'c5', color: 'amber' }]
        }
      },
      hint1: 'f7 already has 1 defender (your King) vs 1 attacker (Bc4).',
      hint2: 'Develop Bc5, Nf6, or Be7.',
      helperNote: 'Great drill against premature f6 panic.'
    },
    {
      id: 'p1-d4-6',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'CCT First Rule: Stop Checkmate on f7!',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 4',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'f3' },
      story: 'White just played Qf3. Run Checks → Captures → Threats before doing anything quiet!',
      scanQuestion: 'What happens if you ignore Qf3 and play ...Bc5?? right now?',
      scanOptions: [
        'Both sides castle peacefully',
        'White plays Qxf7# — instant Checkmate in 1 move!',
        'I win White’s Queen',
        'e4 hangs for free'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Always spot Checkmate threats FIRST (`Checks -> Captures -> Threats`) before touching another piece!',
      acceptedMoves: ['g8f6', 'd8f6', 'd8e7'],
      successMessage: 'Saved cleanly! ...Nf6 blocks f7 AND brings a new defender into play.',
      successArrows: [{ from: 'g8', to: 'f6', color: 'green' }],
      trapFeedback: {
        f8c5: {
          message: 'CHECKMATE! ...Bc5 left f7 completely wide open for Qxf7#!',
          arrows: [{ from: 'f3', to: 'f7', color: 'red' }]
        },
        a7a6: {
          message: 'CHECKMATE! Pushing edge pawns ignored Qxf7#!',
          arrows: [{ from: 'f3', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Block the f3 Queen from reaching f7 while developing cleanly!',
      hint2: 'Play ...Nf6 (or ...Qf6 / ...Qe7)!',
      helperNote: 'Mates always sit at #1 of CCT.'
    },
    {
      id: 'p1-d4-7',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'CCT Contrast: No Real Threat — Improve Your King Safety!',
      fen: 'r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 6',
      playerColor: 'w',
      lastMove: { from: 'a7', to: 'a6' },
      story: 'Black just played ...a6! Don’t auto-retreat your c4 Bishop—check CCT carefully first!',
      scanQuestion: 'Does Black’s ...a6 attack c4 or create an immediate threat right now?',
      scanOptions: [
        'Yes — ...a6 captures c4 next move',
        'No! ...a6 only prepares ...b5 later—use this turn to Castle or develop!',
        'Black threatens ...Qxf2#',
        'My d3 pawn is hanging'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Don’t retreat before a threat actually lands—use the free turn to Castle or develop!',
      acceptedMoves: ['e1g1', 'c1g5', 'c1e3'],
      successMessage: 'Calm judgment! Castling (or developing a Bishop) makes full use of CCT discipline.',
      successArrows: [{ from: 'e1', to: 'g1', color: 'green' }],
      trapFeedback: {
        c4b3: {
          message: 'Unnecessary retreat! Wait until ...b5 actually comes—Castle safely right now!',
          arrows: [{ from: 'e1', to: 'g1', color: 'amber' }]
        }
      },
      hint1: 'Verify there are 0 checks, 0 captures, and 0 immediate threats against c4.',
      hint2: 'Castle Kingside (O-O)!',
      helperNote: 'CCT stops wasted panic retreats too.'
    },
    {
      id: 'p1-d4-8',
      stage: 'cct',
      kind: 'move',
      title: 'CCT Threats: Stop the c7 Fork Before Developing!',
      fen: 'r1bqkb1r/pppp1ppp/5n2/3Np3/2B1P3/8/PPPP1PPP/R1BQK1NR b KQkq - 4 4',
      playerColor: 'b',
      lastMove: { from: 'c3', to: 'd5' },
      story: 'White’s Knight leaped into d5. Run Threats in CCT: what happens if Black ignores d5 cleanly?',
      acceptedMoves: ['f6d5', 'c7c6', 'f8d6'],
      successMessage: 'Good catch! ...Nxd5 or ...c6 eliminates the c7 fork (`King + Rook` or `King + Queen` trouble) immediately!',
      successArrows: [{ from: 'f6', to: 'd5', color: 'green' }],
      trapFeedback: {
        f8c5: {
          message: 'Watch out! ...Bc5 lets White play Nxc7+ winning your a8 Rook (`or forcing huge losses`)!',
          arrows: [{ from: 'd5', to: 'c7', color: 'red' }]
        }
      },
      hint1: 'Notice how d5 points directly at c7 (`which forks your King and a8 Rook`!).',
      hint2: 'Play ...Nxd5 or ...c6!',
      helperNote: 'Notice fork squares c7/c2 on the third CCT pass.'
    },

    // ================= DAY 5 =================
    {
      id: 'p1-d5-1',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'The #1 Trap Against Early Queens (2. Qh5)',
      fen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'h5' },
      story: 'White played Qh5 on move 2! Many beginners immediately push ...g6 to kick the Queen. Scan first!',
      scanQuestion: 'What is White’s Queen on h5 attacking right now?',
      scanOptions: [
        'Nothing — kick her with ...g6!',
        'My undefended e5 pawn (and behind it, my Rook on h8!)',
        'Only f7',
        'My Knight on g8'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! e5 has ZERO defenders, so ...g6?? drops e5 with Check and then your Rook! Protect what’s attacked first.',
      acceptedMoves: ['b8c6', 'd7d6', 'd8e7'],
      successMessage: 'Brilliant defense! Protecting e5 first (with Nc6!) keeps both your pawn and your h8 Rook safe.',
      successArrows: [{ from: 'b8', to: 'c6', color: 'green' }, { from: 'c6', to: 'e5', color: 'green' }],
      trapFeedback: {
        g7g6: {
          message: 'Classic trap! After ...g6??, White plays Qxe5+ (Check!) and takes your Rook on h8 next turn!',
          arrows: [{ from: 'h5', to: 'e5', color: 'red' }, { from: 'e5', to: 'h8', color: 'red' }]
        },
        g8f6: {
          message: 'Nf6 attacks the Queen, BUT leaves e5 undefended—Qxe5+ wins a free pawn with Check!',
          arrows: [{ from: 'h5', to: 'e5', color: 'red' }]
        }
      },
      hint1: 'Defend your e5 pawn BEFORE chasing the Queen.',
      hint2: 'Play Nc6!',
      helperNote: 'Defend e5 first, THEN kick with g6 next turn.'
    },
    {
      id: 'p1-d5-2',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Stop Scholar’s Mate Without Panicking',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
      playerColor: 'b',
      lastMove: { from: 'f1', to: 'c4' },
      story: 'Now e5 IS defended by Nc6, and White brings out Bc4 aiming at f7 (Scholar’s Mate!).',
      scanQuestion: 'What happens if you ignore f7 and develop Nf6?',
      scanOptions: [
        'It’s fine — Nf6 attacks the Queen',
        'Qxf7# is instant Checkmate!',
        'I win White’s Bishop',
        'Nothing happens'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Nf6 walks right into Qxf7# Checkmate. Block or guard f7!',
      acceptedMoves: ['g7g6', 'd8e7', 'd8f6'],
      successMessage: 'Scholar’s Mate stopped! Now that e5 is defended by Nc6, ...g6 kicks the Queen safely.',
      successArrows: [{ from: 'g7', to: 'g6', color: 'green' }],
      trapFeedback: {
        g8f6: {
          message: 'Scholar’s Mate! White ignores your Knight and plays Qxf7# Checkmate!',
          arrows: [{ from: 'h5', to: 'f7', color: 'red' }, { from: 'c4', to: 'f7', color: 'red' }]
        },
        d7d6: {
          message: 'd6 does NOT block or guard f7—Qxf7# is still Checkmate!',
          arrows: [{ from: 'h5', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Block the Queen’s path to f7 (e5 is already safe now!).',
      hint2: 'Play ...g6!',
      helperNote: 'Compare with the previous board: now Nc6 guards e5 so g6 is safe.'
    },
    {
      id: 'p1-d5-3',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'When the Queen Drops Back to f3! (Second Wave)',
      fen: 'r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 4',
      playerColor: 'b',
      lastMove: { from: 'h5', to: 'f3' },
      story: 'You kicked White’s Queen with ...g6, and White dropped back to f3—still aiming straight at f7!',
      scanQuestion: 'What is White threatening on f7 right now?',
      scanOptions: [
        'Nothing — I stopped Scholar’s Mate already',
        'Qxf7# is STILL Checkmate on the next move!',
        'They want my Rook on a8',
        'They are defending e4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Always re-check after the Queen moves—Qf3 + Bc4 STILL threaten Qxf7#!',
      acceptedMoves: ['g8f6', 'd8e7', 'd8f6', 'f7f5'],
      successMessage: 'Awesome habit! Developing Nf6 blocks the f-file AND develops a Knight toward the center.',
      successArrows: [{ from: 'g8', to: 'f6', color: 'green' }],
      trapFeedback: {
        f8c5: {
          message: 'Watch out! Bc5 ignores the f-file—Qxf7# is Checkmate!',
          arrows: [{ from: 'f3', to: 'f7', color: 'red' }, { from: 'c4', to: 'f7', color: 'red' }]
        },
        d7d6: {
          message: 'd6 doesn’t stop Qxf7# Checkmate!',
          arrows: [{ from: 'f3', to: 'f7', color: 'red' }]
        },
        f8g7: {
          message: 'Bg7 leaves f7 unguarded—Qxf7# is Checkmate!',
          arrows: [{ from: 'f3', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Block the f3–f7 file with a developing move.',
      hint2: 'Develop your Knight to f6 (Nf6)!',
      helperNote: 'Common beginner trap: thinking ...g6 solved f7 forever, then losing to Qf3 -> Qxf7#!'
    },
    {
      id: 'p1-d5-4',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Punish Early Queen Wandering (As White)',
      fen: 'rnb1kbnr/pppp1ppp/8/4p3/3PP2q/8/PPP2PPP/RNBQKBNR w KQkq - 1 3',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'h4' },
      story: 'Black rushed their Queen out to h4 on move 2! Your e4 pawn is currently attacked.',
      scanQuestion: 'How should you handle Black’s Queen on h4?',
      scanOptions: [
        'Push g3 right away to kick her!',
        'Protect e4 first while developing a piece!',
        'Ignore e4 and attack with Nf3',
        'Bring my Queen out to f3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Kicking blindly with g3 or Nf3 drops e4 with Check! Protect e4 while developing first.',
      acceptedMoves: ['b1c3', 'f1d3', 'd1e2'],
      successMessage: 'Perfect! Nc3 develops a piece AND defends e4, preparing Nf3 next to kick the Queen safely.',
      successArrows: [{ from: 'b1', to: 'c3', color: 'green' }, { from: 'c3', to: 'e4', color: 'green' }],
      trapFeedback: {
        g2g3: {
          message: 'Watch out! g3?? drops e4 with Check (Qxe4+) and wins your Rook on h1 next!',
          arrows: [{ from: 'h4', to: 'e4', color: 'red' }, { from: 'e4', to: 'h1', color: 'red' }]
        },
        g1f3: {
          message: 'Nf3 attacks the Queen, leaving e4 free for Qxe4+ Check!',
          arrows: [{ from: 'h4', to: 'e4', color: 'red' }]
        }
      },
      hint1: 'Protect e4 using a Knight or Bishop (do NOT push g3 yet!).',
      hint2: 'Play Nc3!',
      helperNote: 'Exact same rule as White or Black.'
    },
    {
      id: 'p1-d5-5',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Stop the Early Knight + Bishop Attack on f7',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4',
      playerColor: 'b',
      lastMove: { from: 'f3', to: 'g5' },
      story: 'White jumped Ng5, teaming up with Bc4 against your f7 pawn (2 attackers vs 1 King!).',
      scanQuestion: 'How do you shut down White’s 2-piece attack on f7 right now?',
      scanOptions: [
        'Push h6 to kick the Knight away',
        'Develop Bc5 to attack f2 instead',
        'Push d5! (Blocking the c4 Bishop’s diagonal to f7)',
        'Castle right away'
      ],
      correctScanIndex: 2,
      scanExplain: 'Correct! Blocking the Bishop’s diagonal with d5 cuts off Bc4 completely—while h6?? lets Nxf7 win material!',
      acceptedMoves: ['d7d5'],
      successMessage: 'Text-book defense! Blocking the Bishop with d5 shuts down the f7 attack immediately.',
      successArrows: [{ from: 'd7', to: 'd5', color: 'green' }],
      trapFeedback: {
        h7h6: {
          message: 'Watch out! After h6??, White plays Nxf7 (forking Queen and Rook)!',
          arrows: [{ from: 'g5', to: 'f7', color: 'red' }]
        },
        f8c5: {
          message: 'Ignoring f7 lets Nxf7 fork your Queen on d8 and Rook on h8!',
          arrows: [{ from: 'g5', to: 'f7', color: 'red' }]
        },
        f8e7: {
          message: 'Be7 forgets f7—Nxf7 forks Queen and Rook!',
          arrows: [{ from: 'g5', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'White’s Bishop on c4 aims straight through d5 toward f7.',
      hint2: 'Block the diagonal with d5!',
      helperNote: 'One of the most important anti-trap moves from 300 to 800.'
    },
    {
      id: 'p1-d5-6',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Punish Black’s Early Queen Outing!',
      fen: 'rnb1kbnr/pppp1ppp/8/4p3/4P2q/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 3',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'h4' },
      story: 'Black threw out an early ...Qh4, while your c3 Knight ALREADY defends e4. Gain development and kick the Queen!',
      scanQuestion: 'Why is developing a Kingside Knight (`Nf3`) stronger than pushing `g3` here?',
      scanOptions: [
        'It drops the e4 pawn',
        'Because e4 is already guarded by Nc3, Nf3 kicks Qh4 away AND puts a piece in play toward castling!',
        'It blocks White’s Bishop',
        'Black’s Queen is pinned'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Once your center pawn is defended, kick early Queens by developing pieces cleanly!',
      acceptedMoves: ['g1f3'],
      successMessage: 'Sharp punishment! You gained a free piece move while chasing Black’s Queen backward.',
      successArrows: [{ from: 'g1', to: 'f3', color: 'green' }, { from: 'f3', to: 'h4', color: 'amber' }],
      trapFeedback: {
        g2g3: {
          message: 'g3 kicks Qh4 too, but creates light-square holes when Nf3 develops a Knight with free time!',
          arrows: [{ from: 'g1', to: 'f3', color: 'amber' }]
        }
      },
      hint1: 'e4 is safe thanks to Nc3—develop your Kingside Knight to hit Qh4!',
      hint2: 'Play Nf3!',
      helperNote: 'Don’t waste pawn moves to kick Queens when a developing Knight move does both.'
    },
    {
      id: 'p1-d5-7',
      stage: 'opening',
      kind: 'move',
      title: 'Stop Scholar’s Mate Wave 2 (When Qh5 Drops to Qf3!)',
      fen: 'r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 4',
      playerColor: 'b',
      lastMove: { from: 'h5', to: 'f3' },
      story: 'You kicked Qh5 with ...g6—and White slid straight BACK to f3 STILL aiming at f7! Don’t miss it!',
      acceptedMoves: ['g8f6', 'd8f6', 'd8e7'],
      successMessage: 'Alert defense! ...Nf6 slams the door on f7 AND gets your Knight ready to castle!',
      successArrows: [{ from: 'g8', to: 'f6', color: 'green' }],
      trapFeedback: {
        f8c5: {
          message: 'MATE! Ignoring Qf3 lets White play Qxf7# Checkmate immediately!',
          arrows: [{ from: 'f3', to: 'f7', color: 'red' }]
        },
        h7h6: {
          message: 'MATE! ...h6 leaves f7 undefended for Qxf7#!',
          arrows: [{ from: 'f3', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'White’s f3 Queen STILL targets f7 (`right behind Bc4`). Block the f-file!',
      hint2: 'Play ...Nf6!',
      helperNote: 'Beginners often beat Qh5 and immediately forget about Qf3!'
    },
    {
      id: 'p1-d5-8',
      stage: 'opening',
      kind: 'move',
      title: 'Punish White’s Greedy Queen Blocking f3!',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2Q2/PPPP1PPP/R1B1K1NR b KQkq - 5 5',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'c3' },
      story: 'White’s Queen stole the f3 square away from White’s own Knight. Jump forward with tempo against Qf3 and c2!',
      acceptedMoves: ['c6d4', 'f8c5', 'f8e7'],
      successMessage: 'Fantastic punishment! ...Nd4 attacks White’s awkward f3 Queen AND threatens ...Nxc2+ King+Rook fork!',
      successArrows: [{ from: 'c6', to: 'd4', color: 'green' }, { from: 'd4', to: 'f3', color: 'amber' }],
      trapFeedback: {
        h7h6: {
          message: 'Too passive! Take the initiative by leaping ...Nd4 toward f3 and c2!',
          arrows: [{ from: 'c6', to: 'd4', color: 'amber' }]
        }
      },
      hint1: 'Your c6 Knight can land in the center hitting White’s Queen AND threatening c2!',
      hint2: 'Play ...Nd4 (or develop ...Bc5)!',
      helperNote: 'Early Queen outings leave holes in the center (`d4`) for your Knights.'
    },

    // ================= DAY 6 =================
    {
      id: 'p1-d6-1',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Develop Pieces Instead of Side Pawns',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'c6' },
      story: 'Move 3: Nothing is hanging and both sides put a pawn in the center.',
      scanQuestion: 'What should your priority be right now on Move 3?',
      scanOptions: [
        'Push a3 or h3 to waste time',
        'Move my Queen to e2',
        'Develop a Bishop or second Knight toward the center',
        'Push g4'
      ],
      correctScanIndex: 2,
      scanExplain: 'Correct! Bring your Knights and Bishops toward the center so you can castle early.',
      acceptedMoves: ['f1c4', 'f1b5', 'b1c3', 'd2d4', 'd2d3'],
      successMessage: 'Great opening habit! Developing Bishops and Knights gets your pieces into the game.',
      successArrows: [{ from: 'f1', to: 'c4', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Pushing edge pawns like h3 wastes time while your Bishops and Knight are sleeping!',
          arrows: [{ from: 'f1', to: 'c4', color: 'amber' }]
        },
        a2a3: {
          message: 'a3 doesn’t develop a piece or help you castle!',
          arrows: [{ from: 'f1', to: 'c4', color: 'amber' }]
        },
        d1e2: {
          message: 'Qe2 blocks your own Bishop on f1 from developing!',
          arrows: [{ from: 'f1', to: 'c4', color: 'amber' }]
        },
        h2h4: {
          message: 'Pushing edge pawns weakens your kingside and leaves pieces sleeping!',
          arrows: [{ from: 'f1', to: 'c4', color: 'amber' }]
        }
      },
      hint1: 'Skip edge pawns and keep the Queen back.',
      hint2: 'Play Bc4, Bb5, Nc3, or d4.',
      helperNote: 'Develop toward the center!'
    },
    {
      id: 'p1-d6-2',
      stage: 'opening',
      kind: 'move',
      title: 'First 10 Moves: Get Your King Safe',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'f6' },
      story: 'Your center pawn, both Knights, and Bishop are developed, and e4 is guarded. What is the best habit move right now?',
      acceptedMoves: ['e1g1', 'd2d3'],
      successMessage: 'Castled safely! Your King is tucked behind pawns and your Rook is ready for the center.',
      successArrows: [{ from: 'e1', to: 'g1', color: 'green' }],
      trapFeedback: {
        h2h4: {
          message: 'Never push edge pawns before castling!',
          arrows: [{ from: 'e1', to: 'g1', color: 'amber' }]
        },
        d1e2: {
          message: 'Qe2 blocks your dark Bishop—tuck your King away with O-O!',
          arrows: [{ from: 'e1', to: 'g1', color: 'amber' }]
        }
      },
      hint1: 'Your King is still sitting in the middle on e1.',
      hint2: 'Move your King e1 → g1 to Castle!',
      helperNote: 'Remind how castling works: King moves two squares toward the Rook.'
    },
    {
      id: 'p1-d6-3',
      stage: 'opening',
      kind: 'move',
      title: 'Develop & Castle Before Pushing Edge Pawns',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b kq - 0 6',
      playerColor: 'b',
      lastMove: { from: 'e1', to: 'g1' },
      story: 'White just castled. You have Knights on c6/f6 and Bishop on c5. What is Black’s cleanest habit move right now?',
      acceptedMoves: ['e8g8', 'd7d6'],
      successMessage: 'Great habit! Castling (O-O) gets your King safe immediately (or d6 opens your c8 Bishop).',
      successArrows: [{ from: 'e8', to: 'g8', color: 'green' }],
      trapFeedback: {
        h7h6: {
          message: 'h6 wastes time when your King hasn’t castled yet!',
          arrows: [{ from: 'e8', to: 'g8', color: 'amber' }]
        },
        a7a6: {
          message: 'a6 slows down King safety—castle first!',
          arrows: [{ from: 'e8', to: 'g8', color: 'amber' }]
        }
      },
      hint1: 'Get your King off the center e8 square!',
      hint2: 'Castle Kingside (e8 → g8)!',
      helperNote: 'Castle within the first 10 moves whenever safe.'
    },
    {
      id: 'p1-d6-4',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Keep Knights Near the Center (Not on the Rim!)',
      fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'd5' },
      story: 'After 1. d4 d5, beginners often put Knights on the edge or push random wing pawns.',
      scanQuestion: 'Where should White develop next to fight for the center smoothly?',
      scanOptions: [
        'Push h3',
        'Play c4 (fighting the center) or Nf3 / Bf4',
        'Play Na3 on the edge',
        'Move Kd2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Keep Knights off the edge and fight for the center with c4, Nf3, or Bf4!',
      acceptedMoves: ['c2c4', 'g1f3', 'c1f4', 'e2e3'],
      successMessage: 'Strong 1. d4 habits! c4, Nf3, or Bf4 fights for the center and develops smoothly.',
      successArrows: [{ from: 'c2', to: 'c4', color: 'green' }],
      trapFeedback: {
        b1a3: {
          message: 'Knights on the rim (a3/h3) control half as many squares! Put Knights toward c3/f3.',
          arrows: [{ from: 'g1', to: 'f3', color: 'amber' }]
        },
        h2h3: {
          message: 'h3 ignores the center completely!',
          arrows: [{ from: 'c2', to: 'c4', color: 'amber' }]
        }
      },
      hint1: 'Avoid edge Knights (Na3) and edge pawns (h3).',
      hint2: 'Play c4, Nf3, or Bf4.',
      helperNote: '"A Knight on the rim is dim" — keep Knights near the center.'
    },
    {
      id: 'p1-d6-5',
      stage: 'opening',
      kind: 'move',
      title: 'Wake Up Your Last Sleeping Minor Piece!',
      fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
      playerColor: 'w',
      lastMove: { from: 'e8', to: 'g8' },
      story: 'Both Kings are safely castled! Notice your c1 Bishop is the ONLY minor piece still asleep on the back rank.',
      acceptedMoves: ['c1g5', 'c1e3'],
      successMessage: 'Nice! Getting your last Bishop (Bg5 or Be3) into the game brings you one step closer to connecting your Rooks.',
      successArrows: [{ from: 'c1', to: 'g5', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'You still have a Bishop sitting on c1 doing nothing! Activate it first.',
          arrows: [{ from: 'c1', to: 'g5', color: 'amber' }]
        },
        h2h3: {
          message: 'Wake up your sleeping c1 Bishop before pushing edge pawns!',
          arrows: [{ from: 'c1', to: 'e3', color: 'amber' }]
        }
      },
      hint1: 'Find the one Knight or Bishop that hasn’t moved yet.',
      hint2: 'Develop your c1 Bishop to g5 or e3!',
      helperNote: 'Opening goal: castle + wake up ALL minor pieces.'
    },
    {
      id: 'p1-d6-6',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'First 10 Moves (Black): Castle Early!',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq - 0 6',
      playerColor: 'b',
      lastMove: { from: 'e1', to: 'g1' },
      story: 'White castled smoothly. You already developed e5, Nc6, Nf6, and Bc5—complete the First 10 Moves habit right now!',
      scanQuestion: 'What is Black’s cleanest priority instead of pushing side pawns (`...a6` or `...h6`)?',
      scanOptions: [
        'Push ...h6 right away',
        'Castle Kingside (`O-O`)—tuck your King away and activate your h8 Rook!',
        'Jump ...Ng4 without support',
        'Retreat ...Be7'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Once center + Knights + Bishop are out, Castle within the first 10 moves!',
      acceptedMoves: ['e8g8', 'd7d6'],
      successMessage: 'Safe! Both sides castled cleanly with zero wasted wing pawn moves.',
      successArrows: [{ from: 'e8', to: 'g8', color: 'green' }],
      trapFeedback: {
        a7a6: {
          message: 'Don’t waste time on side pawns while your King is still stuck on e8—Castle!',
          arrows: [{ from: 'e8', to: 'g8', color: 'amber' }]
        }
      },
      hint1: 'Your King is still uncastled on e8.',
      hint2: 'Play O-O (or ...d6)!',
      helperNote: 'Castle by move 10 with both colors.'
    },
    {
      id: 'p1-d6-7',
      stage: 'opening',
      kind: 'move',
      title: 'Develop Active Minor Pieces Toward the Middle!',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'c6' },
      story: 'Center pawn (`e4`) and f3 Knight are active. Pick a clean developing move fighting for central control—not a wing pawn!',
      acceptedMoves: ['f1c4', 'f1b5', 'b1c3', 'd2d4'],
      successMessage: 'Solid opening principles! Bc4, Bb5, Nc3, or d4 all fight directly for the center.',
      successArrows: [{ from: 'f1', to: 'c4', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'No threat exists on b4 yet—bring out a real piece!',
          arrows: [{ from: 'f1', to: 'c4', color: 'amber' }]
        },
        h2h3: {
          message: 'Wait on wing pawns until real pins appear—develop a piece!',
          arrows: [{ from: 'f1', to: 'c4', color: 'amber' }]
        }
      },
      hint1: 'Move a Queenside Knight or Kingside Bishop toward the center (`or push d4`).',
      hint2: 'Play Bc4, Bb5, Nc3, or d4!',
      helperNote: 'Knights + Bishops before side pawns.'
    },
    {
      id: 'p1-d6-8',
      stage: 'vision',
      kind: 'scanner',
      title: 'Move 8 Opening Check: Scan Every Undefended White Piece',
      fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p1B1/4P3/PQNB4/1P2NPPP/R4RK1 w - - 2 9',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'undefended_major_minor',
      story: 'White has developed actively (`Qb3, Bd3, Bg5`)! Scan all 64 squares and click every White non-pawn piece (`Knight, Bishop, Rook, Queen`) with ZERO defenders.',
      hint1: 'Check your b3 Queen (`since a2 pushed to a3!`), d3 Bishop, and g5 Bishop.',
      hint2: 'Click Qb3, Bd3, and Bg5 (`Ra1 and Rf1 protect each other along rank 1; Nc3 is guarded by b2; Ne2 by Kg1`)!',
      helperNote: 'Check your own pieces before launching middlegame attacks.'
    },

    // ================= DAY 7 =================
    {
      id: 'p1-d7-1',
      stage: 'vision',
      kind: 'scanner',
      title: 'Midgame Review Scan: Spot Every Undefended White Piece',
      fen: 'r2qkb1r/1pp2ppp/p1np1n2/4p1B1/2B1P3/1QNP4/PPP2PPP/R3K2R w KQkq - 0 9',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'undefended_major_minor',
      story: 'Week 1 Self-Check: before touching any piece, click every non-pawn White piece that currently has ZERO defenders.',
      hint1: 'Check your dark-squared Bishop on g5 and both corner Rooks.',
      hint2: 'Click Bg5, Ra1, and Rh1—all three have 0 defenders right now (Qb3 is guarded by a2, Bc4 by b3/d3, Nc3 by b2)!',
      helperNote: 'Week 1 checkpoint scan—knowing which pieces are unprotected stops 1-move blunders.'
    },
    {
      id: 'p1-d7-2',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Save Both Your Queen AND c2 From a Fork!',
      fen: 'r1bqkb1r/pppp1ppp/5n2/4p3/2BnP3/2N5/PPPPQPPP/R1B1K1NR w KQkq - 4 5',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'd4' },
      story: 'Black’s Knight just hopped to d4, attacking your Queen on e2 AND eyeing c2 for a Royal Fork against your King and Rook!',
      scanQuestion: 'Where can your Queen retreat safely while keeping c2 guarded?',
      scanOptions: [
        'Run the Queen straight up to e3',
        'Pull the Queen back onto d1 or d3 where it stays on a diagonal covering c2!',
        'Ignore the Knight and push h3',
        'Grab f7 with Bc4 right away'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Retreating your Queen where it ALSO guards c2 saves both the Queen AND your Rook!',
      acceptedMoves: ['e2d1', 'e2d3'],
      successMessage: 'Great defense! Retreating Qd1 (or Qd3) saves the Queen AND defends c2 so Black has no fork.',
      successArrows: [{ from: 'e2', to: 'd1', color: 'green' }, { from: 'd1', to: 'c2', color: 'amber' }],
      trapFeedback: {
        e2e3: {
          message: 'Careful! After Qe3??, Black plays Nxc2+ forking your King AND your Rook on a1!',
          arrows: [{ from: 'd4', to: 'c2', color: 'red' }]
        },
        h2h3: {
          message: 'Wait—Black just takes your Queen (Nxe2) for free!',
          arrows: [{ from: 'd4', to: 'e2', color: 'red' }]
        }
      },
      hint1: 'Don’t just move the Queen—pick a safe square that STILL protects c2!',
      hint2: 'Play Qd1 (or Qd3)!',
      helperNote: 'Whenever a Knight jumps toward c2/f2, defend the fork square as you retreat.'
    },
    {
      id: 'p1-d7-3',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Never Miss Free Checkmate in 1!',
      fen: '6k1/5ppp/8/8/8/8/q4PPP/3R2K1 w - - 0 30',
      playerColor: 'w',
      lastMove: { from: 'a5', to: 'a2' },
      story: 'Black’s Queen wandered to a2, leaving their back rank completely empty while f7, g7, h7 trap their own King!',
      scanQuestion: 'Always scan Checks FIRST! What check sits on Black’s 8th rank?',
      scanOptions: [
        'None — Black’s Queen guards d8',
        'My Rook can jump straight to the 8th rank for instant Back-Rank Checkmate!',
        'I must guard a2 with my King',
        'My Rook is pinned'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Black’s back rank has zero defenders and their own pawns trap their King!',
      acceptedMoves: ['d1d8'],
      successMessage: 'Checkmate! Checking CCT (Checks, Captures, Threats) every turn spots free Checkmates like Rd8#!',
      successArrows: [{ from: 'd1', to: 'd8', color: 'green' }],
      trapFeedback: {
        g1h1: {
          message: 'You missed Checkmate in 1 on the 8th rank!',
          arrows: [{ from: 'd1', to: 'd8', color: 'amber' }]
        }
      },
      hint1: 'Scan rank 8 before making a quiet move.',
      hint2: 'Play Rd8#!',
      helperNote: 'Week 1 habit check: Checks FIRST!'
    },
    {
      id: 'p1-d7-4',
      stage: 'opening',
      kind: 'move',
      title: 'Week 1 Diagnostic: Stop Quick f7 Checkmate!',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'f3' },
      story: 'Review Drill: This exact move order decides hundreds of under-500 Rapid games. Stop White’s threat in 1 move cleanly!',
      acceptedMoves: ['g8f6', 'd8f6', 'd8e7'],
      successMessage: 'Safe! Spotting Qf3 + Bc4 aiming at f7 saved the game immediately.',
      successArrows: [{ from: 'g8', to: 'f6', color: 'green' }],
      trapFeedback: {
        d7d6: {
          message: 'Checkmate! ...d6 completely missed Qxf7#!',
          arrows: [{ from: 'f3', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Guard or block the f-file toward f7!',
      hint2: 'Play ...Nf6!',
      helperNote: 'Week 1 mate defense diagnostic.'
    },
    {
      id: 'p1-d7-5',
      stage: 'opening',
      kind: 'move',
      title: 'Week 1 Diagnostic: Check Before Grabbing h5!',
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 5 4',
      playerColor: 'b',
      lastMove: { from: 'f1', to: 'c4' },
      story: 'Diagnostic Check: White threatens Qxf7# right now (`and your Knight isn’t on f6!`). Defend f7 AND chase the Queen!',
      acceptedMoves: ['g7g6', 'd8e7'],
      successMessage: 'Great calculation! ...g6 shuts off mate and kicks Qh5 cleanly (while ...Nf6?? loses instantly to Qxf7#!).',
      successArrows: [{ from: 'g7', to: 'g6', color: 'green' }],
      trapFeedback: {
        g8f6: {
          message: 'WHOOPS! Attacking Qh5 with ...Nf6 ignores Qxf7# Checkmate!!',
          arrows: [{ from: 'h5', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Stop Qxf7# FIRST while kicking or guarding!',
      hint2: 'Play ...g6 or ...Qe7 (NOT ...Nf6)!',
      helperNote: 'Checks/Mates beat counter-attacks that fail to stop mate.'
    },

    // ================= DAY 8 =================
    {
      id: 'p1-d8-1',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Win a Rook With a Knight Fork!',
      fen: 'r3k3/pp3ppp/3p4/2bN4/8/8/PPP2PPP/4K3 w - - 0 18',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'c5' },
      story: 'Black left their King uncastled on e8 and Rook on a8.',
      scanQuestion: 'What tactical opportunity do you have right now?',
      scanOptions: [
        'Nothing — retreat my Knight',
        'A Knight Fork! One jump attacks BOTH their King and Rook at once',
        'My King is in check',
        'A back-rank checkmate'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Because Black’s King is on e8 and c7 has 0 defenders, find the square that forks King and Rook!',
      acceptedMoves: ['d5c7'],
      successMessage: 'Knight Fork! Nc7+ forces the King to move, winning Black’s Rook on a8 for free.',
      successArrows: [
        { from: 'd5', to: 'c7', color: 'green' },
        { from: 'c7', to: 'e8', color: 'amber' },
        { from: 'c7', to: 'a8', color: 'amber' }
      ],
      trapFeedback: {
        d5e7: {
          message: 'Black’s King captures Ne7+ (Kxe7)! Look to the left side.',
          arrows: [{ from: 'e8', to: 'e7', color: 'red' }]
        },
        d5f6: {
          message: 'gxf6 captures your Knight for free!',
          arrows: [{ from: 'g7', to: 'f6', color: 'red' }]
        }
      },
      hint1: 'Look at c7—nothing guards it.',
      hint2: 'Play Nc7+!',
      helperNote: 'Check c7/f7 whenever an enemy King stays in the center.'
    },
    {
      id: 'p1-d8-2',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Queen Double Attack (Check + Win a Bishop)',
      fen: '4k3/1pp2ppp/3p4/b7/8/8/PP3PPP/3Q2K1 w - - 0 16',
      playerColor: 'w',
      lastMove: { from: 'c7', to: 'a5' },
      story: 'Black left their Bishop undefended on a5 and their King on an open diagonal.',
      scanQuestion: 'How can your Queen win the undefended Bishop on a5 cleanly?',
      scanOptions: [
        'It can’t — it’s guarded',
        'Give Check AND attack the Bishop on a5 in the same move!',
        'Push b4',
        'Move my King'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Find the safe Queen square that gives Check AND attacks a5 at the same time.',
      acceptedMoves: ['d1a4'],
      successMessage: 'Double Attack! Qa4+ forces Black to deal with Check while you take the Bishop on a5 next turn.',
      successArrows: [
        { from: 'd1', to: 'a4', color: 'green' },
        { from: 'a4', to: 'e8', color: 'amber' },
        { from: 'a4', to: 'a5', color: 'amber' }
      ],
      trapFeedback: {
        d1d4: {
          message: 'Qd4 attacks a5, but without Check Black just moves their Bishop away!',
          arrows: [{ from: 'a5', to: 'b6', color: 'red' }]
        },
        d1e2: {
          message: 'Qe2+ checks the King but misses the Bishop on a5.',
          arrows: [{ from: 'd1', to: 'a4', color: 'amber' }]
        }
      },
      hint1: 'Follow the e8–a4 diagonal down to the a-file.',
      hint2: 'Play Qa4+!',
      helperNote: 'Check + undefended piece = easy free material.'
    },
    {
      id: 'p1-d8-3',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'The Classic Pawn Fork!',
      fen: 'r1bqk2r/pppp1ppp/3b1n2/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq - 2 6',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'd6' },
      story: 'Black put their Bishop on d6 and Knight on f6—right next to each other across one file!',
      scanQuestion: 'How can a 1-point pawn win a whole 3-point piece here?',
      scanOptions: [
        'It can’t — pawns are too weak',
        'Push e5! Attacking BOTH Bd6 and Nf6 with a pawn (protected by d4!)',
        'Play Bg5',
        'Castle'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Pawns attack two diagonal squares ahead—pushing a pawn right between two pieces forks them!',
      acceptedMoves: ['e4e5'],
      successMessage: 'Pawn Fork! e5 attacks both d6 and f6 while being safely guarded by d4—you win a Bishop or Knight!',
      successArrows: [
        { from: 'e4', to: 'e5', color: 'green' },
        { from: 'e5', to: 'd6', color: 'amber' },
        { from: 'e5', to: 'f6', color: 'amber' }
      ],
      trapFeedback: {
        c1g5: {
          message: 'Bg5 pins the Knight, but e5 wins an entire piece by force right now!',
          arrows: [{ from: 'e4', to: 'e5', color: 'amber' }]
        }
      },
      hint1: 'Look at your e4 pawn and what sits diagonally ahead of e5.',
      hint2: 'Push e4 → e5!',
      helperNote: 'One of the simplest forks in chess: two pieces sitting on f6/d6 or c6/e6.'
    },
    {
      id: 'p1-d8-4',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Knight Fork on Queen & Rook!',
      fen: 'r1bqk2r/pppp1ppp/2n5/4N3/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 2 6',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'c6' },
      story: 'Your Knight sits on e5 and your Bishop sits on c4 aiming at f7. Look at Black’s Queen on d8 and Rook on h8!',
      scanQuestion: 'Can your Knight safely jump to f7 right now?',
      scanOptions: [
        'No — the Black King will capture it (Kxf7)',
        'Yes! Bc4 guards f7, so Nxf7 forks Black’s Queen AND Rook without the King being able to take!',
        'No — Black’s Queen guards f7',
        'Only if I castle first'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Bc4 backs up f7, so your Knight forks Queen and Rook safely!',
      acceptedMoves: ['e5f7'],
      successMessage: 'Forked Queen and Rook! Because Bc4 guards f7, Black’s King cannot take—you win the Rook on h8 (or Queen)!',
      successArrows: [
        { from: 'e5', to: 'f7', color: 'green' },
        { from: 'c4', to: 'f7', color: 'green' },
        { from: 'f7', to: 'd8', color: 'amber' },
        { from: 'f7', to: 'h8', color: 'amber' }
      ],
      trapFeedback: {
        c4f7: {
          message: 'Bxf7+ only wins a pawn (Ke7)! Jump in with the Knight instead so you fork Queen and Rook!',
          arrows: [{ from: 'e5', to: 'f7', color: 'amber' }]
        }
      },
      hint1: 'Your c4 Bishop protects f7 for your Knight.',
      hint2: 'Play Nxf7!',
      helperNote: 'Classic Fried-Liver-style fork pattern (with backup!).'
    },
    {
      id: 'p1-d8-5',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Queen Fork on King & Loose Rook!',
      fen: 'r3k3/p1p2ppp/3p4/8/3Q4/8/PPP2PPP/4K2R w Kq - 0 15',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'd6' },
      story: 'Black left their King in the center on e8 and their Rook undefended on a8.',
      scanQuestion: 'How can your Queen attack BOTH Black’s King and Rook at the same time?',
      scanOptions: [
        'Capture on a7',
        'Move to the center square that checks the King on the e-file AND hits a8 diagonally!',
        'Move to g7',
        'Castle'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Put your Queen on the square that lines up vertically with e8 and diagonally with a8!',
      acceptedMoves: ['d4e4'],
      successMessage: 'Queen Fork! Qe4+ checks Black’s King along the e-file AND attacks the Rook on a8 along the open diagonal!',
      successArrows: [
        { from: 'd4', to: 'e4', color: 'green' },
        { from: 'e4', to: 'e8', color: 'amber' },
        { from: 'e4', to: 'a8', color: 'amber' }
      ],
      trapFeedback: {
        d4a7: {
          message: 'Qxa7 only grabs a pawn and lets Black move or guard their Rook!',
          arrows: [{ from: 'd4', to: 'e4', color: 'amber' }]
        },
        d4g7: {
          message: 'Qxg7 misses the Rook on a8 completely—check e4 instead!',
          arrows: [{ from: 'd4', to: 'e4', color: 'amber' }]
        }
      },
      hint1: 'Look at the e4 square: it sits on the e-file AND the a8–e4 diagonal!',
      hint2: 'Play Qe4+!',
      helperNote: 'Classic Queen double-attack when the b7 diagonal and e-file are both open.'
    },
    {
      id: 'p1-d8-6',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Deliver a Knight Fork From Black’s Side!',
      fen: 'r1bqkb1r/pppp1ppp/8/4p3/1nB1P3/1QN5/PPPP1PPP/R1B1K1NR b KQkq - 5 5',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'b3' },
      story: 'White moved their Queen out to b3—leaving c2 undefended while Ra1 and Ke1 still sit back home!',
      scanQuestion: 'How many White pieces guard the c2 pawn right now (`since Qb3 left d1`)?',
      scanOptions: [
        '2 defenders (`Qd1` and `Ke1`)',
        'ZERO defenders — Ke1 can’t reach c2, so ...Nxc2+ forks King and Rook cleanly!',
        '1 defender (`Ra1`)',
        'White’s Knight on c3 guards c2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Once White’s Queen leaves d1 (`Qb3`), c2 is completely unguarded against a Knight fork!',
      acceptedMoves: ['b4c2'],
      successMessage: 'Royal/Rook Fork! ...Nxc2+ checks White’s King AND captures the corner Rook on a1!',
      successArrows: [
        { from: 'b4', to: 'c2', color: 'green' },
        { from: 'c2', to: 'e1', color: 'amber' },
        { from: 'c2', to: 'a1', color: 'amber' }
      ],
      trapFeedback: {
        f8c5: {
          message: 'Wait—you had a clean Knight fork winning White’s a1 Rook on c2 right now!',
          arrows: [{ from: 'b4', to: 'c2', color: 'amber' }]
        }
      },
      hint1: 'Look at c2 (`White’s King + a1 Rook sit at Knight distance!`).',
      hint2: 'Play ...Nxc2+!',
      helperNote: 'Any time the enemy Queen leaves d1/d8, immediately scan c2/c7.'
    },
    {
      id: 'p1-d8-7',
      stage: 'tactics',
      kind: 'move',
      title: 'Queen Double Attack (Check + Win the Corner Rook!)',
      fen: 'r3k3/p1p2ppp/8/8/8/3Q4/PPP2PPP/5RK1 w - - 0 16',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'e8' },
      story: 'Queens double-attack across the whole board! Find the Queen Check on Black’s uncastled King that ALSO attacks Black’s undefended a8 Rook!',
      acceptedMoves: ['d3e4'],
      successMessage: 'Deadly Queen Fork! Qe4+ checks Ke8 along the e-file AND threatens Qxa8 along the open a8–h1 diagonal!',
      successArrows: [
        { from: 'd3', to: 'e4', color: 'green' },
        { from: 'e4', to: 'e8', color: 'amber' },
        { from: 'e4', to: 'a8', color: 'amber' }
      ],
      trapFeedback: {
        d3d7: {
          message: 'Qd7+ checks the King, letting ...Kf8 save the Rook! Find a Check that hits e8 AND a8 at once!',
          arrows: [{ from: 'd3', to: 'e4', color: 'amber' }]
        }
      },
      hint1: 'Find the central square on the e-file that hits e8 straight up AND a8 diagonally!',
      hint2: 'Play Qe4+!',
      helperNote: 'Queen double attacks turn open diagonals into instant +5 wins.'
    },
    {
      id: 'p1-d8-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Spot & Stop the Incoming Knight Fork!',
      fen: 'r1b1kbnr/ppppqppp/8/4p3/1nB1P3/2N2Q2/PPPP1PPP/R1B1K2R w KQkq - 5 5',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'b4' },
      story: 'Black’s Knight hopped to b4 targeting c2 (`because your Qf3 left d1 AND Black’s Qe7 guards f7!`). Stop the fork before attacking!',
      scanQuestion: 'What goes wrong if you push h3 or take on f7 (`Bxf7+`) right now?',
      scanOptions: [
        'Nothing — my King guards c2',
        'Bxf7+ loses to ...Qxf7, and h3 walks straight into ...Nxc2+ forking King and Rook!',
        'Qf3 already guards c2',
        'Nc3 covers c2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Defend c2 (`Qd1` returning home or `Kd1`) instead of falling for ...Nxc2+!',
      acceptedMoves: ['f3d1', 'e1d1'],
      successMessage: 'Safe fork defense! Protecting c2 stops ...Nxc2+ cold!',
      successArrows: [{ from: 'f3', to: 'd1', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Blunder! Black hops ...Nxc2+ forking your King AND corner Rook on a1!',
          arrows: [{ from: 'b4', to: 'c2', color: 'red' }]
        },
        c4f7: {
          message: 'Trap! Black’s Queen on e7 ALREADY guards f7 (...Qxf7+), so you lose your Bishop AND still suffer on c2!',
          arrows: [{ from: 'e7', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Notice your Qf3 abandoned c2—cover c2 cleanly right now.',
      hint2: 'Play Qd1 (or Kd1)!',
      helperNote: 'Every time an enemy Knight lands on b4/g4/b5/g5, check c2/f2/c7/f7.'
    },

    // ================= DAY 9 =================
    {
      id: 'p1-d9-1',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Spot the Pin — Don’t Move a Pinned Piece!',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1B1/3PP3/5N2/PPP2PPP/RN1QKB1R b KQkq - 2 4',
      playerColor: 'b',
      lastMove: { from: 'c1', to: 'g5' },
      story: 'White played Bg5. White’s e4 pawn has 0 defenders—should Black grab it with Nf6?',
      scanQuestion: 'What happens if Black greedily plays ...Nxe4 right now?',
      scanOptions: [
        'Black wins a free pawn!',
        'White captures Black’s Queen on d8 (Bxd8) because Nf6 was pinned!',
        'Black wins White’s Bishop',
        'Nothing happens'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Nf6 is pinned straight to your Queen on d8! Break the pin or play safely.',
      acceptedMoves: ['f8e7', 'h7h6', 'e5d4', 'd7d6'],
      successMessage: 'Smart survival! Be7 unpins the Knight cleanly and keeps your Queen completely safe.',
      successArrows: [{ from: 'g5', to: 'd8', color: 'amber' }],
      trapFeedback: {
        f6e4: {
          message: 'Pin trap! Moving the pinned Knight let White play Bxd8 and win your entire Queen (9 pts)!',
          arrows: [{ from: 'g5', to: 'd8', color: 'red' }]
        }
      },
      hint1: 'Do NOT move your Knight on f6!',
      hint2: 'Play Be7 (unpins!) or h6 / exd4 / d6.',
      helperNote: 'Check behind your Knight whenever a Bishop lands on g5/b5/g4/b4.'
    },
    {
      id: 'p1-d9-2',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Attack a Pinned Piece Twice!',
      fen: '4k3/ppp1nppp/3p4/8/8/2N5/PPP2PPP/4R1K1 w - - 0 15',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'e7' },
      story: 'Your Rook on e1 pins Black’s Knight on e7 to their King on e8—so that Knight is frozen!',
      scanQuestion: 'How do you win a piece pinned straight to the enemy King?',
      scanOptions: [
        'Take it right away with Rxe7+',
        'Leave it alone — the King defends it',
        'Attack the pinned Knight a SECOND time!',
        'Move your King closer'
      ],
      correctScanIndex: 2,
      scanExplain: 'Correct! Add a second attacker—the pinned Knight can’t even capture your attacker!',
      acceptedMoves: ['c3d5'],
      successMessage: 'Awesome! Nd5 attacks e7 twice, and Black CANNOT play Nxd5 because e7 is pinned to their King!',
      successArrows: [{ from: 'c3', to: 'd5', color: 'green' }, { from: 'd5', to: 'e7', color: 'amber' }],
      trapFeedback: {
        e1e7: {
          message: 'Too early! Rxe7+ trades your 5-point Rook for a 3-point Knight (Kxe7).',
          arrows: [{ from: 'e8', to: 'e7', color: 'red' }]
        }
      },
      hint1: 'Use your Knight on c3 to hit e7 a second time.',
      hint2: 'Play Nd5!',
      helperNote: 'A pinned piece cannot legally move to capture your second attacker.'
    },
    {
      id: 'p1-d9-3',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Pin an Undefended Rook to the King!',
      fen: '4k3/pp3ppp/2r5/8/8/8/PPP1BPPP/6K1 w - - 0 22',
      playerColor: 'w',
      lastMove: { from: 'a6', to: 'c6' },
      story: 'Black just moved their Rook onto c6, lining it up diagonally with their King on e8.',
      scanQuestion: 'How can your Bishop win Black’s 5-point Rook cleanly?',
      scanOptions: [
        'Nothing — my Bishop can’t attack a Rook',
        'Pin the Rook directly to their King so it cannot move away!',
        'Push c3',
        'Bring the King up'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Pin Black’s Rook straight against their King on e8!',
      acceptedMoves: ['e2b5'],
      successMessage: 'Clean pin! Bb5 pins Black’s Rook on c6 to their King on e8—even though the Rook is worth 5 and your Bishop only 3, it can’t escape!',
      successArrows: [{ from: 'e2', to: 'b5', color: 'green' }, { from: 'b5', to: 'e8', color: 'amber' }],
      trapFeedback: {
        e2f3: {
          message: 'Bf3 attacks the Rook, EXCEPT the Rook just moves out of danger because you didn’t pin it to the King!',
          arrows: [{ from: 'c6', to: 'd6', color: 'red' }]
        }
      },
      hint1: 'Trace the e8–c6 diagonal down to b5.',
      hint2: 'Play Bb5!',
      helperNote: 'Pinning a Rook (5) with a Bishop (3) wins material.'
    },
    {
      id: 'p1-d9-4',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Win With a Skewer (Reverse Pin!)',
      fen: '8/r3k3/8/8/8/7R/PPP2PPP/6K1 w - - 0 30',
      playerColor: 'w',
      lastMove: { from: 'f7', to: 'e7' },
      story: 'Black’s King on e7 and Rook on a7 sit on the exact same 7th row!',
      scanQuestion: 'How does your Rook win Black’s Rook on a7?',
      scanOptions: [
        'Nothing — Ra7 is safe',
        'Skewer! Check the King along the 7th rank so it has to step away and uncover the Rook behind it!',
        'Push h4',
        'Move Kf1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Giving Check along the same row forces the King to move, leaving the Rook behind it defenseless!',
      acceptedMoves: ['h3h7'],
      successMessage: 'Skewer! Rh7+ forces Black’s King off the 7th row, and next move Rxa7 wins the entire Rook for free!',
      successArrows: [{ from: 'h3', to: 'h7', color: 'green' }, { from: 'h7', to: 'a7', color: 'amber' }],
      trapFeedback: {
        h3e3: {
          message: 'Re3+ checks the King, but doesn’t line up with the Rook on a7!',
          arrows: [{ from: 'h3', to: 'h7', color: 'amber' }]
        }
      },
      hint1: 'Look along the 7th rank: h7 → e7 → a7.',
      hint2: 'Play Rh7+!',
      helperNote: 'A Skewer is a reverse pin: valuable piece (King) is in front, Rook is behind.'
    },
    {
      id: 'p1-d9-5',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Don’t Push g5 In Front of Your Own Castled King!',
      fen: 'r1bq1rk1/ppp2pp1/2np1n1p/2b1p3/2B1P2B/2NP1N2/PPP2PPP/R2QK2R b KQ - 0 8',
      playerColor: 'b',
      lastMove: { from: 'g5', to: 'h4' },
      story: 'You played ...h6 and White dropped their Bishop back to h4 (still pinning Nf6 to your Queen). Many beginners push ...g5 right away to keep chasing it!',
      scanQuestion: 'Should you push ...g5 to chase the Bishop away from h4?',
      scanOptions: [
        'Yes — push ...g5 right away!',
        'No! Pushing ...g5 rips open my own castled King (and loses pawns to Nxg5!). Develop ...Be6 / ...Bg4 / ...Na5 instead!',
        'Capture ...Nxe4',
        'Move my King to h8'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never rip open the pawns in front of your own castled King just to chase a Bishop! Develop calmly instead.',
      acceptedMoves: ['c8e6', 'c6a5', 'c5b4', 'c8g4', 'd8e7'],
      successMessage: 'Solid discipline! Developing Be6, Bg4, or Na5 keeps your castled King completely safe.',
      successArrows: [{ from: 'c8', to: 'e6', color: 'green' }],
      trapFeedback: {
        g7g5: {
          message: 'Danger! Pushing g5 rips open your castled King AND lets White sacrifice Nxg5 hxg5 Bxg5 right at your King!',
          arrows: [{ from: 'f3', to: 'g5', color: 'red' }]
        },
        f6e4: {
          message: 'Pin trap! Moving the pinned Knight gives away your Queen to Bxd8!',
          arrows: [{ from: 'h4', to: 'd8', color: 'red' }]
        }
      },
      hint1: 'Keep your g7 pawn protecting your castled King!',
      hint2: 'Develop Be6, Bg4, or Na5.',
      helperNote: 'At 400–800, beginners push g5/g4 in front of their own castled King and get mated.'
    },
    {
      id: 'p1-d9-6',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Pile a Second Attacker Onto the Pinned Knight!',
      fen: 'r2qk1nr/ppp2ppp/2np4/2b1p3/2B1P1b1/2NP1N2/PPP2PPP/R1BQ1RK1 b kq - 2 7',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'c3' },
      story: 'Your g4 Bishop ALREADY pins White’s f3 Knight to their Queen on d1. Add a SECOND attacker onto the frozen Knight instead of trading early!',
      scanQuestion: 'Why shouldn’t you trade ...Bxf3 right away when f3 is pinned to White’s Queen?',
      scanOptions: [
        '...Bxf3 loses a piece',
        'Pinned pieces can’t run! Leaping ...Nd4 attacks f3 TWICE (`with ...Nxf3+ winning/wrecking White`)!',
        'f3 is guarded 3 times',
        'White will castle'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Put Pressure on the Pinned Piece (`...Nd4` stacks onto f3 while f3 is frozen to Qd1)!',
      acceptedMoves: ['c6d4'],
      successMessage: 'Monster pin pressure! White’s f3 Knight is attacked twice and cannot safely move away from Qd1!',
      successArrows: [{ from: 'c6', to: 'd4', color: 'green' }, { from: 'd4', to: 'f3', color: 'amber' }],
      trapFeedback: {
        g4f3: {
          message: 'Don’t release the pin for an even trade—stack a SECOND attacker (...Nd4) onto the pinned f3 Knight!',
          arrows: [{ from: 'c6', to: 'd4', color: 'amber' }]
        }
      },
      hint1: 'Attack the pinned f3 Knight a second time with your c6 Knight!',
      hint2: 'Play ...Nd4!',
      helperNote: 'Golden pin maxim: attack a pinned piece again before trading.'
    },
    {
      id: 'p1-d9-7',
      stage: 'tactics',
      kind: 'move',
      title: 'Rook Skewer Wins the Enemy Rook!',
      fen: '8/8/8/3k3r/8/8/8/R5K1 w - - 0 42',
      playerColor: 'w',
      lastMove: { from: 'h8', to: 'h5' },
      story: 'A Skewer is a reverse pin: give Check to the front piece (`King`) when an undefended Rook hides directly behind it along rank 5!',
      acceptedMoves: ['a1a5'],
      successMessage: 'Clean Rook Skewer! Ra5+ forces Black’s King out of the way, winning Black’s h5 Rook for free!',
      successArrows: [{ from: 'a1', to: 'a5', color: 'green' }, { from: 'a5', to: 'h5', color: 'amber' }],
      trapFeedback: {
        a1d1: {
          message: 'Rd1+ checks from below—Black simply steps ...Ke5 defending h5! Check along the 5th rank instead!',
          arrows: [{ from: 'a1', to: 'a5', color: 'amber' }]
        }
      },
      hint1: 'Check Black’s King straight across rank 5 toward h5!',
      hint2: 'Play Ra5+!',
      helperNote: 'Skewer = line up Check right through the King onto a Rook/Queen behind it.'
    },
    {
      id: 'p1-d9-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Handle a Pin Safely Without Pushing g4??',
      fen: 'r2q1rk1/ppp2ppp/2np1n2/2b1p2b/2B1P3/2NP1N1P/PPP2PP1/R1BQ1RK1 w - - 1 9',
      playerColor: 'w',
      lastMove: { from: 'g4', to: 'h5' },
      story: 'You already nudged h3 and Black retreated ...Bh5 keeping the pin on Nf3! Do NOT chase further with `g4??` right in front of your castled King!',
      scanQuestion: 'Why is pushing `g4` right now dangerous for your castled King?',
      scanOptions: [
        'It traps Black’s Bishop for free',
        'Pushing g4 drops a pawn AND rips open your King shield (`...Nxg4! hxg4 Bxg4`)! Keep g2 intact and play `Bg5` or `Be3`!',
        'Nf3 cannot be defended',
        'Black gets stalemated'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never chase a pinned-angle Bishop with `h3` + `g4??`—instead counter-pin (`Bg5`) or develop smoothly (`Be3`, `Re1`, `Qe2`)!',
      acceptedMoves: ['c1g5', 'c1e3', 'd1e2'],
      successMessage: 'Great defensive composure! Keeping g2 intact keeps Kg1 rock-solid while building your position.',
      successArrows: [{ from: 'c1', to: 'g5', color: 'green' }],
      trapFeedback: {
        g2g4: {
          message: 'WHOOPS! ...Nxg4! wins a free pawn AND breaks open your own castled King shield!',
          arrows: [{ from: 'f6', to: 'g4', color: 'red' }]
        },
        f3e5: {
          message: 'Blunder! Moving the pinned f3 Knight drops your Queen to ...Bxd1!',
          arrows: [{ from: 'h5', to: 'd1', color: 'red' }]
        }
      },
      hint1: 'Keep your g2 pawn in front of Kg1! Counter-pin with Bg5 or develop calmly.',
      hint2: 'Play Bg5, Be3, or Qe2!',
      helperNote: 'Never play h3 + g4?? in front of a castled King while Black has Knights aimed at g4.'
    },

    // ================= DAY 10 =================
    {
      id: 'p1-d10-1',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Spot the Back-Rank Checkmate!',
      fen: '6k1/5ppp/8/8/8/8/r4PPP/4R1K1 w - - 0 30',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'a2' },
      story: 'Black greedily took your pawn on a2. Before defending your own back rank, scan Checks first!',
      scanQuestion: 'Using the CCT scan (Checks first!), what does White have right now?',
      scanOptions: [
        'Nothing — I need h3 to save my King first',
        'I have a Back-Rank Checkmate in 1 move!',
        'I must guard f2 with Kf1',
        'Black is winning'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Black’s King on g8 is trapped behind f7, g7, h7 and their Rook left the 8th rank. Deliver Checkmate!',
      acceptedMoves: ['e1e8'],
      successMessage: 'Checkmate! Checking for Checks FIRST stopped you from missing an immediate win.',
      successArrows: [{ from: 'e1', to: 'e8', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'h3 protects your own back rank, but you just missed winning the whole game RIGHT NOW with Re8#!',
          arrows: [{ from: 'e1', to: 'e8', color: 'amber' }]
        },
        g1f1: {
          message: 'You defended f2, missing instant Checkmate on e8!',
          arrows: [{ from: 'e1', to: 'e8', color: 'amber' }]
        }
      },
      hint1: 'Look straight up the open e-file.',
      hint2: 'Play Re8#!',
      helperNote: 'Checks first—even when opponent threatens you!'
    },
    {
      id: 'p1-d10-2',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Back-Rank Mate Alert! (Make an Escape Square)',
      fen: '6k1/p4ppp/8/8/n7/8/PP3PPP/3R2K1 b - - 1 25',
      playerColor: 'b',
      lastMove: { from: 'a1', to: 'd1' },
      story: 'Your Knight on a4 eyes a free pawn on b2—until White plays Rd1. Stop and scan first!',
      scanQuestion: 'What is White’s Rd1 threatening on the very next move?',
      scanOptions: [
        'Nothing — let’s grab Nxb2!',
        'Attacking my Knight on a4',
        'Checkmate in 1 on d8 (Rd8#)',
        'Checkmate on f2'
      ],
      correctScanIndex: 2,
      scanExplain: 'Correct! Your King is trapped on the back rank by its own pawns. Give it an escape square!',
      acceptedMoves: ['h7h6', 'g7g6', 'f7f6', 'g8f8'],
      successMessage: 'Crisis averted! Giving your King an escape square (pushing h6 or g6 one step) prevents back-rank mate.',
      successArrows: [{ from: 'd1', to: 'd8', color: 'amber' }],
      trapFeedback: {
        a4b2: {
          message: 'Greed trap! While you grabbed b2, White plays Rd8# Checkmate!',
          arrows: [{ from: 'd1', to: 'd8', color: 'red' }]
        },
        a4c3: {
          message: 'White ignores Nc3 and plays Rd8# Checkmate!',
          arrows: [{ from: 'd1', to: 'd8', color: 'red' }]
        },
        f7f5: {
          message: 'Pushing f5 two squares STILL leaves your King zero escape squares! Rd8# is Checkmate.',
          arrows: [{ from: 'd1', to: 'd8', color: 'red' }]
        }
      },
      hint1: 'Push h7/g7/f7 by ONE square to open an escape square.',
      hint2: 'Play h6, g6, f6, or Kf8.',
      helperNote: 'One-square push opens f7/h7; two squares leaves the King trapped.'
    },
    {
      id: 'p1-d10-3',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Back-Rank Mate With a Queen!',
      fen: '6k1/5ppp/8/8/8/8/r4PPP/2Q3K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'a2' },
      story: 'Black just captured on a2—and notice both Kings have no breathing squares!',
      scanQuestion: 'Notice your King has no escape square, AND Black’s King has no escape square. What should you do?',
      scanOptions: [
        'Push h3 to save my King first',
        'Deliver Back-Rank Checkmate right now with my Queen!',
        'Retreat Qc4',
        'Move Kf1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Your Queen reaches the 8th rank first—deliver Checkmate immediately!',
      acceptedMoves: ['c1c8'],
      successMessage: 'Checkmate! Qc8# wins instantly because Black’s King had no breathing square.',
      successArrows: [{ from: 'c1', to: 'c8', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Too slow—you missed Checkmate in 1 with Qc8#!',
          arrows: [{ from: 'c1', to: 'c8', color: 'amber' }]
        }
      },
      hint1: 'Look straight up the open c-file.',
      hint2: 'Play Qc8#!',
      helperNote: 'Who gets to the open back rank first wins.'
    },
    {
      id: 'p1-d10-4',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Save Your Back Rank Against Re1#!',
      fen: '4r1k1/p4ppp/8/8/8/8/P4PPP/1R4K1 w - - 0 25',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'e8' },
      story: 'Black just swung their Rook to e8. Notice your own back rank has f2, g2, h2 trapping your King!',
      scanQuestion: 'What is Black’s Re8 threatening right now?',
      scanOptions: [
        'Nothing — I can capture a7',
        'Checkmate in 1 on e1 (Re1#)!',
        'Attacking my pawn on a2',
        'Forking my King and Rook'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Re1# would be Checkmate if you ignore it! Stop mate cleanly.',
      acceptedMoves: ['h2h3', 'g2g3', 'f2f3', 'g1f1', 'b1e1', 'b1f1'],
      successMessage: 'Safe! Creating an escape square (h3/g3) or contesting the e-file cancels Re1# completely.',
      successArrows: [{ from: 'e8', to: 'e1', color: 'amber' }],
      trapFeedback: {
        b1b7: {
          message: 'While you attacked a7 with Rb7, Black plays Re1# Checkmate!',
          arrows: [{ from: 'e8', to: 'e1', color: 'red' }]
        },
        a2a4: {
          message: 'a4 ignores the e-file—Re1# is Checkmate!',
          arrows: [{ from: 'e8', to: 'e1', color: 'red' }]
        }
      },
      hint1: 'Your King on g1 is trapped on rank 1.',
      hint2: 'Push h3/g3/f3, move Kf1, or swing Rf1/Re1.',
      helperNote: 'Never chase a random pawn when Re1# is threatened!'
    },
    {
      id: 'p1-d10-5',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Overload the Back-Rank Defender!',
      fen: '5rk1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'f8' },
      story: 'Black’s Rook on f8 guards e8—AND notice you have TWO Rooks doubled on the e-file!',
      scanQuestion: 'Black has 1 defender on e8 (Rf8), while you have 2 Rooks on the e-file! Can Re8 force a win?',
      scanOptions: [
        'No — Rf8 guards e8 so I shouldn’t touch it',
        'Yes! Re8 trades off their ONLY back-rank defender (Rxe8 Rxe8# Checkmate!)',
        'Push h3 first',
        'Retreat Rd2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! 2 attackers vs. 1 defender on the back rank wins the defender AND delivers Checkmate!',
      acceptedMoves: ['e2e8'],
      successMessage: 'Back-rank overload! After Rxe8 Rxe8#, it is Checkmate (or if Black doesn’t take, you win Rf8)!',
      successArrows: [{ from: 'e2', to: 'e8', color: 'green' }, { from: 'e1', to: 'e8', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'h3 misses a winning back-rank overload with your doubled Rooks on the e-file!',
          arrows: [{ from: 'e2', to: 'e8', color: 'amber' }]
        }
      },
      hint1: 'Your Rooks are doubled on the e-file (2 attackers vs. Black’s 1 Rf8 defender).',
      hint2: 'Play Re8! (Backed up by your e1 Rook!)',
      helperNote: 'Doubling Rooks on an open file beats a single back-rank Rook.'
    },
    {
      id: 'p1-d10-6',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Back-Rank Checkmate From Black’s Side!',
      fen: '3r2k1/5ppp/8/8/8/1Q6/P4PPP/6K1 b - - 0 30',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'b3' },
      story: 'White’s Queen just stepped off rank 1 to b3 while their f2-g2-h2 pawns trap their own King!',
      scanQuestion: 'What happens if you bring your d8 Rook down to rank 1?',
      scanOptions: [
        'White blocks with a Knight',
        'Instant Back-Rank CHECKMATE—f2, g2, h2 box Kg1 in and nothing guards d1!',
        'Qb3 captures d1',
        'Draw'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Moving Qb3 left the back rank undefended—punish it immediately!',
      acceptedMoves: ['d8d1'],
      successMessage: 'Checkmate! ...Rd1# finishes the game in 1 move.',
      successArrows: [{ from: 'd8', to: 'd1', color: 'green' }],
      trapFeedback: {
        g7g6: {
          message: 'Why push a slow pawn when you have Checkmate in 1 on rank 1?!',
          arrows: [{ from: 'd8', to: 'd1', color: 'amber' }]
        }
      },
      hint1: 'Scan all the way down the d-file to White’s back rank.',
      hint2: 'Play ...Rd1#!',
      helperNote: 'Always watch rank 1/8 before wandering with your Queen.'
    },
    {
      id: 'p1-d10-7',
      stage: 'tactics',
      kind: 'move',
      title: '2-Rook Back-Rank Battery Punch-Through!',
      fen: '3r2k1/4qppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 30',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'd8' },
      story: 'Black’s Qe7 protects their Rd8 once (`so they think rank 8 is safe`). You have TWO Rooks stacked on the d-file—punch right through!',
      acceptedMoves: ['d2d8'],
      successMessage: 'Breakthrough! After Rxd8+, 1...Qxd8 2. Rxd8# (or 1...Qf8 2. Rxf8#) is unstoppable Back-Rank Checkmate!',
      successArrows: [{ from: 'd2', to: 'd8', color: 'green' }, { from: 'd1', to: 'd8', color: 'amber' }],
      trapFeedback: {
        g2g3: {
          message: 'Why wait? 2 attackers (Rd2 + Rd1) beat 1 defender (`Qe7`) on d8 right now!',
          arrows: [{ from: 'd2', to: 'd8', color: 'amber' }]
        }
      },
      hint1: 'Capture d8 with your front Rook (`2 attackers > 1 defender`).',
      hint2: 'Play Rxd8+!',
      helperNote: 'Doubled Rooks overwhelm a single back-rank defender.'
    },
    {
      id: 'p1-d10-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Defend Against Doubled Rooks Eyeing Your Back Rank!',
      fen: '3r2k1/5ppp/8/p7/P7/8/4RPPP/4R1K1 b - - 0 28',
      playerColor: 'b',
      lastMove: { from: 'a2', to: 'e2' },
      story: 'White just doubled Rooks on the e-file (`Re2 + Re1`)! Your single Rd8 only guards e8 ONCE against TWO White Rooks!',
      scanQuestion: 'What happens if you pull your d8 Rook away (`...Rd2??`) right now?',
      scanOptions: [
        'Nothing — my King escapes to f8',
        'White plays Re8# Back-Rank Checkmate! Open an escape square (`...h6`/`...g6`) or cover e8 (`...Kf8`/`...Rf8`) first!',
        'Black wins White’s Rook',
        'White is stalemated'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! One defender on e8 can’t hold off TWO stacked Rooks—give Kg8 a breathing hole or reinforce e8 first!',
      acceptedMoves: ['h7h6', 'g7g6', 'g8f8', 'd8f8'],
      successMessage: 'Safe! Opening air (`...h6` / `...g6`) or reinforcing (`...Kf8` / `...Rf8`) shuts down White’s back-rank mate threat.',
      successArrows: [{ from: 'h7', to: 'h6', color: 'green' }],
      trapFeedback: {
        d8d2: {
          message: 'CHECKMATE! Moving Rd8 off rank 8 allows instant Re8#!',
          arrows: [{ from: 'e2', to: 'e8', color: 'red' }]
        }
      },
      hint1: 'Don’t leave e8 exposed—open a King escape square or bring back-rank defense.',
      hint2: 'Play ...h6, ...g6, ...Kf8, or ...Rf8!',
      helperNote: '2 stacked enemy Rooks always break 1 back-rank Rook unless your King has air.'
    },

    // ================= DAY 11 =================
    {
      id: 'p1-d11-1',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Up a Whole Rook? Trade Queens!',
      fen: 'r5k1/pp3ppp/4q3/8/8/4Q3/PP3PPP/3RR1K1 w - - 2 24',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'e6' },
      story: 'Count the material: you have TWO Rooks vs. Black’s ONE Rook (+5 ahead!). Black just played Qe6.',
      scanQuestion: 'When you are ahead a full Rook, what is the smartest plan with the Queens?',
      scanOptions: [
        'Avoid trading Queens — keep the board chaotic',
        'Trade Queens! Removing their Queen shuts down comebacks',
        'Push a3',
        'Move Kf1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Ahead in material -> trade Queens & Rooks! Now make the trade on the board.',
      acceptedMoves: ['e3e6'],
      successMessage: 'Smart trade! Taking the Queens off leaves you up a full Rook in a super easy endgame.',
      successArrows: [{ from: 'e3', to: 'e6', color: 'green' }],
      trapFeedback: {
        e3d2: {
          message: 'Retreating leaves Black’s dangerous Queen alive! Trade Queens (Qxe6).',
          arrows: [{ from: 'e3', to: 'e6', color: 'amber' }]
        },
        e3c3: {
          message: 'Just trade Queens with Qxe6!',
          arrows: [{ from: 'e3', to: 'e6', color: 'amber' }]
        }
      },
      hint1: 'Look straight up the e-file.',
      hint2: 'Play Qxe6!',
      helperNote: 'Ahead -> trade Queens.'
    },
    {
      id: 'p1-d11-2',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Down a Rook? Keep Your Queen Alive!',
      fen: 'r4rk1/pp3ppp/4q3/8/8/4Q3/PP3PPP/3R2K1 w - - 2 24',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'e6' },
      story: 'Count carefully: Black has TWO Rooks vs. your ONE Rook (you are -5 behind!).',
      scanQuestion: 'When you are BEHIND by a whole Rook, should you trade Queens?',
      scanOptions: [
        'Yes — trade Queens with Qxe6!',
        'No! Keep my Queen on the board to fight for checks and tricks',
        'Offer a Rook trade too',
        'Push h3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Trading Queens when down a Rook hands Black an easy win. Retreat safely!',
      acceptedMoves: ['e3c3', 'e3d3', 'e3d2', 'e3f3', 'e3g3', 'e3f4', 'e3d4'],
      successMessage: 'Smart survival! Keeping your Queen alive gives you chances for perpetual checks and comebacks.',
      successArrows: [{ from: 'e3', to: 'c3', color: 'green' }],
      trapFeedback: {
        e3e6: {
          message: 'Careful! You’re DOWN a Rook—trading Queens (Qxe6 fxe6) removes your main comeback weapon!',
          arrows: [{ from: 'f7', to: 'e6', color: 'red' }]
        },
        h2h3: {
          message: 'h3 leaves your Queen sitting on e3 where Black captures it for free (Qxe3)!',
          arrows: [{ from: 'e6', to: 'e3', color: 'red' }]
        }
      },
      hint1: 'Move your Queen off the e-file to a safe square.',
      hint2: 'Try Qc3, Qd3, or Qf3.',
      helperNote: 'Behind -> keep Queens on the board.'
    },
    {
      id: 'p1-d11-3',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Up a Knight? Trade Rooks to Simplify!',
      fen: '3r2k1/pp3ppp/8/8/8/2N5/PP3PPP/3R2K1 w - - 0 26',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'd8' },
      story: 'You are up a full Knight (+3) and Black just challenged the d-file with Rd8.',
      scanQuestion: 'You are ahead by a Knight. Should you trade Rooks on d8 or run away?',
      scanOptions: [
        'Run my Rook away to a1',
        'Trade Rooks (Rxd8+)! Removing their Rook makes winning with an extra Knight effortless',
        'Push g3',
        'Move Kf1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Ahead in material -> trade heavy pieces (Queens and Rooks)!',
      acceptedMoves: ['d1d8'],
      successMessage: 'Clean trade! With Rooks off the board, your extra Knight easily wins the endgame.',
      successArrows: [{ from: 'd1', to: 'd8', color: 'green' }],
      trapFeedback: {
        d1e1: {
          message: 'Trading Rxd8+ is cleaner and removes Black’s only active Rook!',
          arrows: [{ from: 'd1', to: 'd8', color: 'amber' }]
        }
      },
      hint1: 'Look along the d-file.',
      hint2: 'Play Rxd8+!',
      helperNote: 'Up a minor piece -> trading Rooks kills counterplay.'
    },
    {
      id: 'p1-d11-4',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Up a Piece? Grab Free Gifts Cleanly!',
      fen: '6k1/pp3ppp/8/3r4/8/2N5/PP3PPP/3R2K1 w - - 0 26',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'd5' },
      story: 'Black just moved their Rook onto d5—count how many pieces hit d5!',
      scanQuestion: 'How many attackers hit d5 vs. how many defenders does Black have?',
      scanOptions: [
        'Rook on d5 is guarded',
        '2 White attackers (Nc3 + Rd1) hit d5 with 0 Black defenders!',
        'Only 1 attacker',
        'My Knight on c3 is trapped'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Snap up the completely free Rook (Nxd5 even keeps Rd1 guarding your back rank!).',
      acceptedMoves: ['c3d5', 'd1d5'],
      successMessage: 'Free Rook! Nxd5 wins the Rook while keeping Rd1 guarding your back rank.',
      successArrows: [{ from: 'c3', to: 'd5', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'h3 ignores a completely free Rook sitting on d5!',
          arrows: [{ from: 'c3', to: 'd5', color: 'amber' }]
        }
      },
      hint1: 'Your c3 Knight and d1 Rook both attack d5.',
      hint2: 'Capture with Nxd5!',
      helperNote: 'Nxd5 is extra smart because Rd1 stays home guarding rank 1.'
    },
    {
      id: 'p1-d11-5',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Down a Bishop? Don’t Trade the Last Rook!',
      fen: '6k1/pp3ppp/3br3/8/8/8/PP3PPP/4R1K1 w - - 0 27',
      playerColor: 'w',
      lastMove: { from: 'e8', to: 'e6' },
      story: 'You are DOWN a Bishop (-3). Notice Black’s Rook on e6 is guarded by f7, and Black offers a Rook trade.',
      scanQuestion: 'Should you trade Rooks with Rxe6?',
      scanOptions: [
        'Yes — trade Rooks!',
        'No! Trading the last Rook leaves me down a Bishop in a lost Pawn endgame. Keep Rooks on!',
        'Move Rd1 instead',
        'Push a3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Keep your Rook AND watch your back rank—move Kf1 or push h3/g3 (don’t abandon rank 1 with Rd1!).',
      acceptedMoves: ['g1f1', 'h2h3', 'g2g3', 'f2f3'],
      successMessage: 'Good judgment! Keeping your Rook alive (while opening an escape square or centralizing Kf1) gives real drawing chances.',
      successArrows: [{ from: 'g1', to: 'f1', color: 'green' }],
      trapFeedback: {
        e1e6: {
          message: 'Careful! After Rxe6 fxe6, you’re down a full Bishop with zero Rooks left to fight back!',
          arrows: [{ from: 'f7', to: 'e6', color: 'red' }]
        },
        e1d1: {
          message: 'Watch out! Moving Rd1 abandons rank 1—Black plays Re1+ winning your Rook next move!',
          arrows: [{ from: 'e6', to: 'e1', color: 'red' }]
        }
      },
      hint1: 'Do NOT trade on e6, and don’t leave your back rank undefended!',
      hint2: 'Play Kf1 or push h3/g3.',
      helperNote: 'Rook endgames give huge drawing chances even a piece down—keep Rooks when behind!'
    },
    {
      id: 'p1-d11-6',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Down a Rook? NEVER Trade Queens!',
      fen: '3r2k1/5ppp/8/8/4q3/4Q3/5PPP/6K1 w - - 0 32',
      playerColor: 'w',
      lastMove: { from: 'd5', to: 'e4' },
      story: 'You are BEHIND a full Rook (`Black has Rd8`) and Black just played ...Qe4 trying to force a Queen swap (`while also eyeing ...Rd1#`!).',
      scanQuestion: 'Why must you REFUSE `Qxe4` here (`and watch rank 1 too`)?',
      scanOptions: [
        'Qxe4 wins a Rook back',
        'Behind in material = keep Queens on! Retreat your Queen off e4 while STILL guarding rank 1 (`Qc1`)!',
        'Keeping Queens causes Stalemate',
        'You are ahead'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never trade Queens when down a Rook—and moving Qc1 avoids BOTH the trade AND ...Rd1#!',
      acceptedMoves: ['e3c1'],
      successMessage: 'Smart survival! Moving Qc1 keeps your Queen active to fight back AND stops ...Rd1#!',
      successArrows: [{ from: 'e3', to: 'c1', color: 'green' }],
      trapFeedback: {
        e3e4: {
          message: 'Trading Queens leaves you losing cleanly down a full Rook!',
          arrows: [{ from: 'd8', to: 'd1', color: 'red' }]
        },
        h2h3: {
          message: 'h3 still lets Black force ...Qxe3 fxe3—shutting down all your counterplay down a Rook!',
          arrows: [{ from: 'e4', to: 'e3', color: 'red' }]
        }
      },
      hint1: 'Retreat your Queen off e4 (`without letting Black trade it`) while guarding d1!',
      hint2: 'Play Qc1!',
      helperNote: 'Behind = keep Queens alive to hunt perpetual checks and tricks.'
    },
    {
      id: 'p1-d11-7',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Up a Whole Bishop? Trade Queens Cleanly!',
      fen: 'r4rk1/pp3ppp/4b3/8/3q4/3Q4/PP3PPP/R4RK1 b - - 0 22',
      playerColor: 'b',
      lastMove: { from: 'c2', to: 'd3' },
      story: 'You are UP an entire Bishop (+3)! White’s Queen just stepped onto d3 offering a trade.',
      scanQuestion: 'When ahead by +3 (`Be6 vs nothing`), what does the Trade Rule say?',
      scanOptions: [
        'Avoid trading Queens so the game stays complicated',
        'Trade Queens immediately! Removing White’s Queen leaves your extra Bishop to win easily!',
        'Push ...h6 slowly',
        'Sacrifice the Bishop'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Up a piece? Trade Queens immediately so zero tricks remain!',
      acceptedMoves: ['d4d3'],
      successMessage: 'Ice-cold simplification! Without Queens on the board, your extra Bishop cruises smoothly to victory.',
      successArrows: [{ from: 'd4', to: 'd3', color: 'green' }],
      trapFeedback: {
        d4b2: {
          message: 'Greedy pawn grab! Trading Queens with ...Qxd3 shuts down ALL of White’s chances immediately!',
          arrows: [{ from: 'd4', to: 'd3', color: 'amber' }]
        }
      },
      hint1: 'Apply the Trade Rule (`Ahead -> Swap Queens!`).',
      hint2: 'Play ...Qxd3!',
      helperNote: 'Simplifying ahead stops enemy counter-attacks.'
    },
    {
      id: 'p1-d11-8',
      stage: 'tactics',
      kind: 'move',
      title: 'Skip the Equal Trade — Spot the Checkmate First!',
      fen: '2r3k1/pp3ppp/8/3b4/8/4N3/PP3PPP/2R3K1 w - - 0 24',
      playerColor: 'w',
      lastMove: { from: 'e6', to: 'd5' },
      story: 'Black just moved their Bishop to d5 (`attackable by Nxd5`), BUT your c1 Rook eyes c8 too! Always check CCT before auto-capturing!',
      acceptedMoves: ['c1c8'],
      successMessage: 'Checkmate! Checking CCT stopped you from trading evenly on d5 (which actually hangs ...Rxc1#!) when Rxc8# was instant mate!',
      successArrows: [{ from: 'c1', to: 'c8', color: 'green' }],
      trapFeedback: {
        e3d5: {
          message: 'WHOOPS! Nxd5?? hangs ...Rxc1# Back-Rank Checkmate!! Always scan Checks and Back Rank first!',
          arrows: [{ from: 'c8', to: 'c1', color: 'red' }]
        }
      },
      hint1: 'Don’t take on d5 blindly—look down the open c-file!',
      hint2: 'Play Rxc8#!',
      helperNote: 'Verify if your own back-rank Rook is pinned or holding mate before trading minor pieces.'
    },

    // ================= DAY 12 =================
    {
      id: 'p1-d12-1',
      stage: 'endgame',
      kind: 'multi_move',
      botType: 'ladder_mate',
      title: 'Execute the Ladder Mate (Two Rooks)',
      fen: '8/8/3k4/8/8/8/R7/1R4K1 w - - 0 40',
      playerColor: 'w',
      lastMove: { from: 'e6', to: 'd6' },
      story: 'Push the Black King row by row to the top edge (rank 8) using your two Rooks. Watch out: if the King steps right next to a Rook, swing it to the opposite side!',
      goalText: 'Deliver Checkmate with your two Rooks (never let the King capture an undefended Rook!).',
      hint1: 'Alternate your Rooks up the ranks (e.g., Rb6+, then Ra7+, then Rb8#).',
      hint2: 'Start with Rb6+! If Black’s King gets close to a Rook, swing that Rook to the g- or h-file.',
      helperNote: 'Classic ladder pattern: one Rook cuts off, the other checks.'
    },
    {
      id: 'p1-d12-2',
      stage: 'endgame',
      kind: 'move',
      title: 'Save the Attacked Rook During Ladder Mate!',
      fen: '6R1/5k2/8/7R/8/8/8/6K1 w - - 2 45',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'f7' },
      story: 'Black’s King just stepped to f7—right next to your undefended Rook on g8!',
      acceptedMoves: ['g8a8', 'g8b8', 'g8c8', 'g8d8', 'h5h7'],
      successMessage: 'Smart rescue! Swinging the attacked Rook all the way across to a8/b8 (or checking with Rh7+) keeps the Ladder Mate rolling.',
      successArrows: [{ from: 'g8', to: 'a8', color: 'green' }],
      trapFeedback: {
        h5h6: {
          message: 'Rh6+ ignores your g8 Rook—Black’s King captures Kxg8!',
          arrows: [{ from: 'f7', to: 'g8', color: 'red' }]
        }
      },
      hint1: 'Your g8 Rook is attacked by Kf7.',
      hint2: 'Swing Rg8 all the way to a8 or b8 (or check with Rh7+!).',
      helperNote: 'Rh7+ protects g8 while checking; Ra8 is the classic ladder swing!'
    },
    {
      id: 'p1-d12-3',
      stage: 'endgame',
      kind: 'move',
      title: 'Finish With Queen + Rook Ladder Mate!',
      fen: '4k3/1R6/8/8/8/8/Q7/6K1 w - - 0 40',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'e8' },
      story: 'Black’s King is on the back edge (e8) and your Rook already cuts off the entire 7th rank!',
      acceptedMoves: ['a2a8', 'a2f7', 'a2g8'],
      successMessage: 'Checkmate! Using one piece to build a wall on rank 7 lets your Queen deliver instant Checkmate on rank 8.',
      successArrows: [{ from: 'a2', to: 'a8', color: 'green' }],
      trapFeedback: {
        b7b8: {
          message: 'Careful! Rb8+ has no defender—Black’s King takes Kxb8! Keep Rb7 as the fence and send the Queen!',
          arrows: [{ from: 'e8', to: 'b8', color: 'red' }]
        }
      },
      hint1: 'Leave your Rook on b7 as the fence—use your Queen for the final check!',
      hint2: 'Play Qa8#, Qg8#, or Qf7#!',
      helperNote: 'Always leave the Rook safely on the cutoff rank while the Queen delivers mate.'
    },
    {
      id: 'p1-d12-4',
      stage: 'endgame',
      kind: 'move',
      title: 'Keep Your Ladder Rooks Organized!',
      fen: '8/8/4k3/R7/1R6/8/8/6K1 w - - 0 42',
      playerColor: 'w',
      lastMove: { from: 'd6', to: 'e6' },
      story: 'Your Rook on a5 cuts off rank 5. Now push the King back to rank 7 using your back Rook!',
      acceptedMoves: ['b4b6'],
      successMessage: 'Clean step! Rb6+ forces Black’s King backward to rank 7 while your a5 Rook guards the 5th rank.',
      successArrows: [{ from: 'b4', to: 'b6', color: 'green' }],
      trapFeedback: {
        a5a6: {
          message: 'Use the BACK Rook (b4) to jump past a5—moving a5 weakens rank 5!',
          arrows: [{ from: 'b4', to: 'b6', color: 'amber' }]
        }
      },
      hint1: 'Use the back Rook (b4) to jump past your a5 Rook onto the 6th rank.',
      hint2: 'Play Rb6+!',
      helperNote: 'Always move the trailing Rook over the leading Rook.'
    },
    {
      id: 'p1-d12-5',
      stage: 'endgame',
      kind: 'move',
      title: 'Two Rooks Final Strike (Don’t Let the King Slip!)',
      fen: '7k/1R6/8/8/8/8/R7/6K1 w - - 0 42',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'Your b7 Rook already seals the 7th rank! Deliver Ladder Checkmate in 1 move without letting Black escape to h7.',
      acceptedMoves: ['a2a8'],
      successMessage: 'Checkmate! Ra8# works cleanly because Rb7 cuts off g7 and h7!',
      successArrows: [{ from: 'a2', to: 'a8', color: 'green' }],
      trapFeedback: {
        b7b8: {
          message: 'Careful! Checking with the 7th-rank Rook lets Black slip forward to h7! Use your OTHER Rook!',
          arrows: [{ from: 'a2', to: 'a8', color: 'amber' }]
        }
      },
      hint1: 'Leave Rb7 cutting off the 7th rank and check with the a2 Rook!',
      hint2: 'Play Ra8#!',
      helperNote: 'Keep the cutoff Rook still and swing the back Rook past it.'
    },
    {
      id: 'p1-d12-6',
      stage: 'endgame',
      kind: 'move',
      title: 'Swing the Threatened Rook Across the Board!',
      fen: '8/2k5/1R6/8/8/8/R7/6K1 w - - 0 44',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'c7' },
      story: 'Black’s King walked right beside your b6 Rook (`Kc7` threatens `...Kxb6`). Swing that Rook cleanly to the far side while STILL cutting off rank 6!',
      acceptedMoves: ['b6g6', 'b6h6'],
      successMessage: 'Text-book Ladder swing! Keeping your Rook on rank 6 far over on g6/h6 traps Kc7 on ranks 7–8!',
      successArrows: [{ from: 'b6', to: 'h6', color: 'green' }],
      trapFeedback: {
        b6b5: {
          message: 'Retreating to b5 drops the 6th rank so Black escapes! Stay on rank 6 all the way over on g6 or h6!',
          arrows: [{ from: 'b6', to: 'h6', color: 'amber' }]
        }
      },
      hint1: 'Stay on the 6th rank—just slide horizontally far away from c7!',
      hint2: 'Play Rh6 (or Rg6)!',
      helperNote: 'Never abandon your cutoff rank when the enemy King approaches a Rook.'
    },
    {
      id: 'p1-d12-7',
      stage: 'endgame',
      kind: 'move',
      title: 'Sideways Ladder Mate! (Any Edge Works)',
      fen: '8/8/8/k7/8/8/1R6/2R3K1 w - - 0 46',
      playerColor: 'w',
      lastMove: { from: 'a6', to: 'a5' },
      story: 'Ladder Mate isn’t only top-to-bottom—your b2 Rook cuts off the b-file! Deliver Checkmate along the a-file in 1 move.',
      acceptedMoves: ['c1a1'],
      successMessage: 'Sideways Ladder Mate! Rb2 holds the b-file wall while Ra1# delivers Checkmate along the edge!',
      successArrows: [{ from: 'c1', to: 'a1', color: 'green' }],
      trapFeedback: {
        b2a2: {
          message: 'Moving Rb2 off the b-file lets Ka5 escape onto b5!',
          arrows: [{ from: 'a5', to: 'b5', color: 'red' }]
        }
      },
      hint1: 'Keep Rb2 sealing the b-file and check along the a-file!',
      hint2: 'Play Ra1#!',
      helperNote: 'Same 2-Rook ladder idea works on all 4 board edges.'
    },
    {
      id: 'p1-d12-8',
      stage: 'endgame',
      kind: 'multi_move',
      botType: 'ladder_mate',
      title: 'Full Ladder Mate Challenge (From Center e5!)',
      fen: '8/8/8/4k3/8/8/R7/1R4K1 w - - 0 40',
      playerColor: 'w',
      lastMove: { from: 'd5', to: 'e5' },
      story: 'Full live drill from the center (`Ke5`)! Build your 4th-rank cutoff first, then ladder Black step-by-step all the way to rank 8 (`watch out when Ke5 approaches a Rook!`).',
      goalText: 'Cut off rank 4 (`Ra4`), then alternate Rooks up to rank 8 Checkmate!',
      hint1: 'Start with Ra4 (sealing rank 4), then bring Rb5+, Ra6+, etc.',
      hint2: 'If Black’s King walks right beside a Rook, swing THAT Rook far to g or h on the same rank!',
      helperNote: 'Master the full 4-rank Ladder squeeze.'
    },

    // ================= DAY 13 =================
    {
      id: 'p1-d13-1',
      stage: 'endgame',
      kind: 'move',
      title: 'Avoid Stalemate — Find Checkmate!',
      fen: 'k7/8/1K6/8/2Q5/8/8/8 w - - 0 50',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'a8' },
      story: 'Black’s King just stepped to a8. Watch out for the #1 beginner heartbreaker: accidental Stalemate.',
      acceptedMoves: ['c4c8', 'c4a6', 'c4a4', 'c4g8'],
      successMessage: 'Checkmate! Notice how Qc7?? would have trapped Black’s King with zero legal moves (Stalemate = Draw!).',
      successArrows: [{ from: 'c4', to: 'c8', color: 'green' }],
      trapFeedback: {
        c4c7: {
          message: 'STALEMATE! Black’s King on a8 is NOT in check, and Qc7 + Kb6 take away all legal squares (Draw!).',
          arrows: [{ from: 'c7', to: 'b8', color: 'red' }, { from: 'b6', to: 'b7', color: 'red' }]
        }
      },
      hint1: 'Check if your move gives Check or leaves Black’s King 1 square.',
      hint2: 'Play Qc8# (or Qg8#) — and NEVER Qc7!',
      helperNote: 'Classic Stalemate vs Checkmate contrast.'
    },
    {
      id: 'p1-d13-2',
      stage: 'endgame',
      kind: 'move',
      title: 'Stalemate Trap #2 (Corner King)',
      fen: '7k/8/5K2/5Q2/8/8/8/8 w - - 0 55',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'Black’s King just stepped into the corner on h8. Keep checking or leave a legal square!',
      acceptedMoves: ['f5h5', 'f5e5', 'f5h3', 'f5g5', 'f5g4', 'f5e6', 'f5d7'],
      successMessage: 'Clean endgame discipline! Qg6?? would have frozen Black’s King in Stalemate.',
      successArrows: [{ from: 'f5', to: 'h5', color: 'green' }],
      trapFeedback: {
        f5g6: {
          message: 'STALEMATE! Qg6 takes away g8 while Kf6 + Qg6 cover g7 and h7 with no Check! Draw.',
          arrows: [{ from: 'g6', to: 'g8', color: 'red' }, { from: 'f6', to: 'g7', color: 'red' }]
        }
      },
      hint1: 'Give Check or leave Kg8/Kh7 legal.',
      hint2: 'Play Qh5+ (Check!) and avoid Qg6.',
      helperNote: 'Always scan enemy King’s legal squares in winning endgames.'
    },
    {
      id: 'p1-d13-3',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Careful With 2 Queens! (Don’t Stalemate)',
      fen: '7k/8/4Q3/8/6Q1/8/8/6K1 w - - 0 52',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'You promoted a second Queen! Beginners get excited with 2 Queens and accidentally Stalemate.',
      scanQuestion: 'Before touching a Queen, what happens if you play Qg4 → Qg6 right now?',
      scanOptions: [
        'Checkmate!',
        'STALEMATE (Draw!) — Black’s King isn’t in check and loses all legal squares!',
        'Black has to move Kg8',
        'I win a Rook'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Avoid Qg6 and finish cleanly with Checkmate in 1!',
      acceptedMoves: ['e6h6', 'e6g8', 'g4g8'],
      successMessage: 'Checkmate! One glance for Stalemate turned a risky blunder into an instant win.',
      successArrows: [{ from: 'e6', to: 'h6', color: 'green' }],
      trapFeedback: {
        g4g6: {
          message: 'STALEMATE! Two Queens boxed Black’s King in with zero legal moves and zero Check! Instant Draw.',
          arrows: [{ from: 'g6', to: 'g8', color: 'red' }, { from: 'g6', to: 'h7', color: 'red' }]
        }
      },
      hint1: 'Give Checkmate in 1 instead of closing in to g6 without Check.',
      hint2: 'Play Qh6# or Qg8#!',
      helperNote: 'Two Queens make accidental stalemates twice as likely—always give Check!'
    },
    {
      id: 'p1-d13-4',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Checkmate or Stalemate? (Blocked Pawn Trap!)',
      fen: '7k/8/5K2/5Q2/8/p7/P7/8 w - - 0 54',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'Notice Black has a pawn on a3—BUT it is completely blocked by your pawn on a2 and CANNOT move!',
      scanQuestion: 'Can Black’s a3 pawn move if you play Qg6 and freeze Black’s King?',
      scanOptions: [
        'Yes — Black will push a2',
        'No! The a3 pawn is blocked, so Qg6 is STILL Stalemate!',
        'Black can castle',
        'Black’s King can take f6'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! A blocked pawn doesn’t count as a legal move—avoid Qg6 and give Check!',
      acceptedMoves: ['f5h5', 'f5e5', 'f5h3', 'f5g5', 'f5g4', 'f5e6', 'f5d7'],
      successMessage: 'Sharp endgame eye! Remembering that blocked pawns have 0 moves saves you from sneaky stalemates.',
      successArrows: [{ from: 'f5', to: 'h5', color: 'green' }],
      trapFeedback: {
        f5g6: {
          message: 'STALEMATE! Because Black’s a3 pawn is blocked by a2, Black has ZERO legal moves anywhere!',
          arrows: [{ from: 'a3', to: 'a2', color: 'red' }, { from: 'g6', to: 'g8', color: 'red' }]
        }
      },
      hint1: 'Blocked pawns cannot move—treat Black’s King as their only mobile piece.',
      hint2: 'Give Check with Qh5+ or Qe5+!',
      helperNote: 'Beginners assume "they still have a pawn, it can’t be stalemate"—not if blocked!'
    },
    {
      id: 'p1-d13-5',
      stage: 'endgame',
      kind: 'move',
      title: 'Rook Endgame Stalemate Trap!',
      fen: '7k/R7/6K1/8/8/8/8/8 w - - 0 58',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'Up a Rook vs. a lone King in the corner! One square wins instantly, and one careless Rook move gives away a Draw.',
      acceptedMoves: ['a7a8'],
      successMessage: 'Checkmate! Ra8# wins immediately—notice how Rg7?? would have stalemated Black on h8!',
      successArrows: [{ from: 'a7', to: 'a8', color: 'green' }],
      trapFeedback: {
        a7g7: {
          message: 'STALEMATE! Rg7 guarded by Kg6 takes away g8 and h7 with zero Check—Draw instead of Checkmate!',
          arrows: [{ from: 'g7', to: 'g8', color: 'red' }, { from: 'g7', to: 'h7', color: 'red' }]
        },
        a7h7: {
          message: 'Ouch! Kxh7+ leaves only Kings on the board—an instant Draw!',
          arrows: [{ from: 'h8', to: 'h7', color: 'red' }]
        }
      },
      hint1: 'Keep your Rook on the 8th rank instead of crowding h7/g7.',
      hint2: 'Play Ra8#!',
      helperNote: 'Rook + King vs King can stalemate too if you push Rg7 protected by Kg6.'
    },
    {
      id: 'p1-d13-6',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Queen + Bishop Corner Stalemate Trap!',
      fen: 'k7/8/2K5/4Q3/8/8/5B2/8 w - - 0 56',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'a8' },
      story: 'Watch your long-range Bishop on f2—it ALREADY cuts off a7 while Kc6 guards b7! Deliver Checkmate without falling into `Qc7` Stalemate!',
      scanQuestion: 'What happens if you tuck your Queen quietly onto c7 (`next to your King`) without giving Check?',
      scanOptions: [
        'Checkmate!',
        'STALEMATE! Your King (`b7`), Queen (`b8`), and f2 Bishop (`a7`) cover every escape square with 0 Check!',
        'Black captures Qc7',
        'Black runs to b8'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Distant Bishops often close off the last escape square (`a7`) silently—give Check (`Qe8#` or `Qh8#`)!',
      acceptedMoves: ['e5e8', 'e5h8'],
      successMessage: 'Clean Checkmate! Your f2 Bishop sealed a7 and Kc6 guarded b7 while your Queen delivered mate along rank 8!',
      successArrows: [{ from: 'e5', to: 'e8', color: 'green' }],
      trapFeedback: {
        e5c7: {
          message: 'STALEMATE! Qc7 + Kc6 + Bf2 freeze Ka8 completely with ZERO Check!',
          arrows: [{ from: 'f2', to: 'a7', color: 'red' }, { from: 'c7', to: 'b8', color: 'red' }]
        }
      },
      hint1: 'Give Checkmate directly along the 8th rank (`do NOT play Qc7 without check!`).',
      hint2: 'Play Qe8# or Qh8#!',
      helperNote: 'Check ALL minor pieces across diagonals (`like Bf2`) before quiet Queen moves!'
    },
    {
      id: 'p1-d13-7',
      stage: 'endgame',
      kind: 'move',
      title: 'Blocked Pawn Trick #2 (Verify Legal Moves!)',
      fen: '7k/7p/4QK1P/8/8/8/8/8 w - - 0 56',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'Black’s h7 pawn is blocked head-on by your h6 pawn (`it has 0 legal moves!`). Mate in 1 without stalemating with Qf7!',
      acceptedMoves: ['e6e8'],
      successMessage: 'Checkmate! Qe8# finishes cleanly while Qf7?? would have caused Stalemate because Black’s h7 pawn cannot move!',
      successArrows: [{ from: 'e6', to: 'e8', color: 'green' }],
      trapFeedback: {
        e6f7: {
          message: 'STALEMATE! Blocked h7 pawn has 0 moves, and Qf7 + Kf6 seal g7/g8 without Check!',
          arrows: [{ from: 'h7', to: 'h6', color: 'red' }]
        }
      },
      hint1: 'Blocked pawns don’t prevent stalemate! Give Checkmate directly on rank 8.',
      hint2: 'Play Qe8#!',
      helperNote: 'Never trust a blocked pawn to keep your opponent out of stalemate.'
    },
    {
      id: 'p1-d13-8',
      stage: 'vision',
      kind: 'scanner',
      title: 'Pre-Exam Vision Check: Spot Every Undefended White Piece',
      fen: '2rq1rk1/pp2bppp/2n1p3/3p2B1/3P4/PQNB4/1P2NPPP/R4RK1 w - - 0 13',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'undefended_major_minor',
      story: 'Pre-Exam Safety Scan: before entering Day 14’s Graduation Exam, click every White non-pawn piece (`Knight, Bishop, Rook, Queen`) with ZERO defenders.',
      hint1: 'Look at your active b3 Queen (`since a2 pushed to a3!`) and both developed Bishops (`d3` and `g5`).',
      hint2: 'Click Qb3, Bd3, and Bg5 (`Nc3 is guarded by b2; Ne2 by Kg1; Ra1 and Rf1 protect each other`)!',
      helperNote: 'Warm-up scan right before Phase 1 Graduation Exam.'
    },

    // ================= DAY 14 =================
    {
      id: 'p1-d14-1',
      stage: 'vision',
      kind: 'scanner',
      title: 'Exam Board 1: Whole-Board Safety Scan',
      fen: 'r1bq1rk1/pp2bppp/2n1p3/3p4/2BP1B2/2N2N2/PP3PPP/R2Q1RK1 w - - 0 11',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'undefended_major_minor',
      story: 'Exam Board 1/10: Click every White non-pawn piece (Knight, Bishop, Rook, Queen) that currently has ZERO defenders.',
      hint1: 'Check your two active Bishops in the center!',
      hint2: 'Both Bc4 and Bf4 have 0 defenders right now (your Rooks defend each other, Nc3 is guarded by b2, Nf3 by Qd1/g2, and Qd1 by Ra1/Rf1!).',
      helperNote: 'Exam scan.'
    },
    {
      id: 'p1-d14-2',
      stage: 'vision',
      kind: 'move',
      title: 'Exam Board 2: Spot the Free Queen!',
      fen: 'r1b1kbnr/pppp1ppp/2n5/4p3/2B1P2q/5N2/PPPP1PPP/RNBQK2R w KQkq - 3 4',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'h4' },
      story: 'Exam Board 2/10: Black rushed their Queen out to attack e4 and f2. Notice anything about h4?',
      acceptedMoves: ['f3h4'],
      successMessage: 'Great eyes! Black left their Queen completely undefended on h4—Nxh4 wins 9 points for free!',
      successArrows: [{ from: 'f3', to: 'h4', color: 'green' }],
      trapFeedback: {
        d1e2: {
          message: 'Passive! Why defend when you can capture Black’s FREE Queen right now?!',
          arrows: [{ from: 'f3', to: 'h4', color: 'amber' }]
        }
      },
      hint1: 'Check what your Knight on f3 attacks!',
      hint2: 'Play Nxh4!',
      helperNote: 'CCT: Always check Captures before defending!'
    },
    {
      id: 'p1-d14-3',
      stage: 'vision',
      kind: 'move',
      title: 'Exam Board 3: Reject the Poisoned Pawn',
      fen: 'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 5',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'd6' },
      story: 'Exam Board 3/10: Black just pushed ...d6. Is their e5 pawn free to grab right now, or is it poisoned?',
      acceptedMoves: ['e1g1', 'd2d3', 'd2d4'],
      successMessage: 'Disciplined! Taking on e5 loses your Knight because BOTH Nc6 and d6 guard e5. Castling or playing d3/d4 keeps you solid.',
      successArrows: [{ from: 'e1', to: 'g1', color: 'green' }],
      trapFeedback: {
        f3e5: {
          message: 'Poisoned pawn! Both Nc6 and d6 guard e5 (2 defenders vs 1 attacker), so you lose a Knight (-2)!',
          arrows: [{ from: 'c6', to: 'e5', color: 'red' }, { from: 'd6', to: 'e5', color: 'red' }]
        }
      },
      hint1: 'Count Black’s defenders on e5 (c6 Knight + d6 pawn)!',
      hint2: 'Castle (O-O) or develop d3 / d4 safely!',
      helperNote: 'Tests defender counting.'
    },
    {
      id: 'p1-d14-4',
      stage: 'defense',
      kind: 'move',
      title: 'Exam Board 4: Save Both Threats at Once!',
      fen: 'r1b1kbnr/pppp1ppp/2n5/4p3/2B1P2q/2N5/PPPP1PPP/R1BQK1NR w KQkq - 4 4',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'h4' },
      story: 'Exam Board 4/10: Black threatens BOTH Qxf2# Checkmate AND Qxe4+! Find the cleanest defense without blundering a Rook!',
      acceptedMoves: ['d1e2', 'd1f3'],
      successMessage: 'Strong defense! Qe2 (or Qf3) stops Checkmate on f2 AND defends e4 simultaneously!',
      successArrows: [{ from: 'd1', to: 'e2', color: 'green' }],
      trapFeedback: {
        g2g3: {
          message: 'Classic blunder! Pushing g3 stops f2 mate—but hangs e4 WITH CHECK and forks your h1 Rook (Qxe4+ Qxh1)!',
          arrows: [{ from: 'h4', to: 'e4', color: 'red' }, { from: 'e4', to: 'h1', color: 'red' }]
        }
      },
      hint1: 'Don’t push g3 (Qxe4+ forks King and Rook!). Defend BOTH f2 and e4 with your Queen!',
      hint2: 'Play Qe2 or Qf3!',
      helperNote: 'Watch out for the g3?? Qxe4+ Qxh1 blunder.'
    },
    {
      id: 'p1-d14-5',
      stage: 'opening',
      kind: 'move',
      title: 'Exam Board 5: Crush Scholar’s Mate!',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 4 3',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'h5' },
      story: 'Exam Board 5/10: White threatens Qxf7# right now, AND e5 is already safely defended by Nc6. Punish the early Queen!',
      acceptedMoves: ['g7g6', 'd8e7'],
      successMessage: 'Clean punishment! Playing ...g6 blocks Qxf7# and chases White’s Queen away with free development!',
      successArrows: [{ from: 'g7', to: 'g6', color: 'green' }, { from: 'g6', to: 'h5', color: 'amber' }],
      trapFeedback: {
        g8f6: {
          message: 'Wait—Nf6 attacks the Queen, BUT leaves f7 wide open for Qxf7# Checkmate!!',
          arrows: [{ from: 'h5', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Attacking Qh5 with Nf6 fails to Qxf7#! Block the f7 diagonal AND kick the Queen!',
      hint2: 'Play ...g6 (or ...Qe7)!',
      helperNote: 'Order matters: ...g6 AFTER ...Nc6 guards e5.'
    },
    {
      id: 'p1-d14-6',
      stage: 'opening',
      kind: 'move',
      title: 'Exam Board 6: First 10 Moves — Safety Before Side Hunts',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 2 6',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'c5' },
      story: 'Exam Board 6/10: Both Bishops and Knights are out and the center is solid. What is the golden priority move?',
      acceptedMoves: ['e1g1', 'c1e3', 'c1g5'],
      successMessage: 'Perfect opening discipline! Tucking your King away by castling keeps your center safe.',
      successArrows: [{ from: 'e1', to: 'g1', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Too passive! Nobody is pinning f3 yet—get your King castled!',
          arrows: [{ from: 'e1', to: 'g1', color: 'amber' }]
        }
      },
      hint1: 'Your King is still sitting in the middle on e1!',
      hint2: 'Castle Kingside (O-O)!',
      helperNote: 'Castle within the first 10 moves.'
    },
    {
      id: 'p1-d14-7',
      stage: 'tactics',
      kind: 'move',
      title: 'Exam Board 7: Find the Royal/Rook Knight Fork!',
      fen: 'r3k2r/ppp2ppp/2n5/3N4/8/8/PPP2PPP/5RK1 w - - 0 18',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'c6' },
      story: 'Exam Board 7/10: Black neglected to castle and left c7 wide open. Find a 1-move Knight Fork!',
      acceptedMoves: ['d5c7'],
      successMessage: 'Smashing fork! Nxc7+ checks Black’s King AND wins the corner Rook on a8!',
      successArrows: [
        { from: 'd5', to: 'c7', color: 'green' },
        { from: 'c7', to: 'e8', color: 'amber' },
        { from: 'c7', to: 'a8', color: 'amber' }
      ],
      trapFeedback: {
        f1e1: {
          message: 'Re1+ lets Black castle or play Kd7 guarding c7! Fork c7 RIGHT NOW!',
          arrows: [{ from: 'd5', to: 'c7', color: 'amber' }]
        }
      },
      hint1: 'Look at c7 right between Ke8 and Ra8!',
      hint2: 'Play Nxc7+!',
      helperNote: 'Classic c7 Knight fork.'
    },
    {
      id: 'p1-d14-8',
      stage: 'tactics',
      kind: 'move',
      title: 'Exam Board 8: Pin the Queen to the King!',
      fen: 'r3kbnr/pp1q1ppp/8/8/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 7',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'd7' },
      story: 'Exam Board 8/10: Black tucked their Queen on d7 directly in front of their King on e8 with no c6 blocker!',
      acceptedMoves: ['f1b5'],
      successMessage: 'Deadly pin! Bb5 pins Black’s Queen straight to Ke8—the Queen cannot escape without losing to Bxd7+!',
      successArrows: [{ from: 'f1', to: 'b5', color: 'green' }, { from: 'b5', to: 'e8', color: 'amber' }],
      trapFeedback: {
        f3e5: {
          message: 'Ne5 attacks the Queen, letting Qe6 escape cleanly—PIN it to the King instead!',
          arrows: [{ from: 'f1', to: 'b5', color: 'amber' }]
        }
      },
      hint1: 'Notice how d7 and e8 line up along the a4–e8 diagonal!',
      hint2: 'Play Bb5!',
      helperNote: 'Pinning a Queen to a King wins it outright.'
    },
    {
      id: 'p1-d14-9',
      stage: 'tactics',
      kind: 'move',
      title: 'Exam Board 9: Spot Back-Rank Checkmate!',
      fen: '6k1/5ppp/8/1r6/1P6/8/5PPP/4R1K1 w - - 0 32',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'b5' },
      story: 'Exam Board 9/10: Black’s Rook left the 8th rank to hunt your b4 pawn! Punish it in 1 move.',
      acceptedMoves: ['e1e8'],
      successMessage: 'Checkmate! Re8# wins immediately because Black’s pawns trap their own King!',
      successArrows: [{ from: 'e1', to: 'e8', color: 'green' }],
      trapFeedback: {
        f2f4: {
          message: 'Why push a pawn when you have Checkmate in 1 on rank 8?!',
          arrows: [{ from: 'e1', to: 'e8', color: 'amber' }]
        },
        h2h3: {
          message: 'Why play quiet pawns when you have Checkmate in 1 on rank 8?!',
          arrows: [{ from: 'e1', to: 'e8', color: 'amber' }]
        }
      },
      hint1: 'Check the 8th rank!',
      hint2: 'Play Re8#!',
      helperNote: 'Leaving the 8th rank without an escape square is fatal.'
    },
    {
      id: 'p1-d14-10',
      stage: 'endgame',
      kind: 'move',
      title: 'Exam Board 10: Finish With Mate — Zero Stalemate!',
      fen: '7k/8/6K1/8/2Q5/8/8/8 w - - 0 55',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'Exam Board 10/10: Final board! Deliver Checkmate in 1 move—and do NOT stalemate Black’s lone King!',
      acceptedMoves: ['c4c8'],
      successMessage: 'Checkmate! Phase 1 (100–600) Complete! Welcome to Phase 2 (600–800)!',
      successArrows: [{ from: 'c4', to: 'c8', color: 'green' }],
      trapFeedback: {
        c4f7: {
          message: 'STALEMATE! Qf7 takes away g8 while Kg6 covers g7/h7 with ZERO Check—Draw instead of a win!',
          arrows: [{ from: 'f7', to: 'g8', color: 'red' }]
        }
      },
      hint1: 'Your King on g6 seals g7 and h7. Check along the 8th rank!',
      hint2: 'Play Qc8#!',
      helperNote: 'Final check for Phase 1 mastery.'
    }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DRILLS_P1;
  } else {
    root.DRILLS_P1 = DRILLS_P1;
  }
})(typeof window !== 'undefined' ? window : globalThis);
