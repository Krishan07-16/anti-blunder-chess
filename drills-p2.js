/* Anti-Blunder Chess - Phase 2 Drills (Days 15-22: 600 -> 800 Elo) */
(function (root) {
  const DRILLS_P2 = [
    // ================= DAY 15 =================
    {
      id: 'p2-d15-1',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Check Your Opponent’s Reply Before Grabbing e5!',
      fen: 'r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'c6' },
      story: 'After 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6, Black’s e5 pawn has ZERO defenders! Should White grab it with Nxe5?',
      scanQuestion: 'Think 1 reply ahead: if you play 5. Nxe5, what is Black’s best reply?',
      scanOptions: [
        'Nothing — I win a clean free pawn!',
        'Black plays 5...Qd4! Forking my Knight on e5 AND my e4 pawn (winning the pawn right back with a strong Queen)!',
        'Black loses their Queen',
        'Checkmate on f7'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! At 600–800, never stop after "is it undefended?"—ask "what is their best reply?". Castle or play d3/d4 instead!',
      acceptedMoves: ['e1g1', 'd2d3', 'd2d4', 'b1c3'],
      successMessage: 'Great 2-move thinking! Castling (or d4/Nc3) keeps your lead in development without walking into ...Qd4.',
      successArrows: [{ from: 'e1', to: 'g1', color: 'green' }],
      trapFeedback: {
        f3e5: {
          message: 'Careful! After 5. Nxe5, Black plays 5...Qd4! Attacking your Knight AND e4 (winning e4 back with tempo!).',
          arrows: [
            { from: 'd8', to: 'd4', color: 'red' },
            { from: 'd4', to: 'e5', color: 'red' },
            { from: 'd4', to: 'e4', color: 'red' }
          ]
        }
      },
      hint1: 'Ask: "After Nxe5, how can Black’s Queen attack e5 and e4 at once?"',
      hint2: 'Castle (O-O) or play d4 / d3 / Nc3.',
      helperNote: 'Classic Ruy Lopez Exchange lesson: e5 is temporarily poisoned because of ...Qd4!'
    },
    {
      id: 'p2-d15-2',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Punish Copycat Pawns (1...e5 2.Nf3 Nf6 3.Nxe5 Nxe4?)',
      fen: 'rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4',
      playerColor: 'w',
      lastMove: { from: 'f6', to: 'e4' },
      story: 'Black copied your move with ...Nxe4??, forgetting their King is still on e8 along an open e-file!',
      scanQuestion: 'How do you punish Black’s Knight on e4 by pinning it to the King?',
      scanOptions: [
        'Trade Queens early',
        'Pin Black’s exposed e4 Knight directly to their uncastled King on e8!',
        'Push h3',
        'Retreat Bc4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Pinning the Knight to their uncastled King along the e-file immediately wins a piece (or triggers sneaky ...Nf6?? traps!).',
      acceptedMoves: ['d1e2'],
      successMessage: 'Great punishment! Qe2 puts Black in immediate trouble—if they move the Knight away (like ...Nf6??), Nc6+ wins their Queen!',
      successArrows: [{ from: 'd1', to: 'e2', color: 'green' }, { from: 'e2', to: 'e8', color: 'amber' }],
      trapFeedback: {
        d2d3: {
          message: 'd3 simply lets Black retreat ...Nf6 safely! Pin it with Qe2 first.',
          arrows: [{ from: 'e4', to: 'f6', color: 'red' }]
        }
      },
      hint1: 'Notice Ke8, Ne4, and the open e-file.',
      hint2: 'Play Qe2!',
      helperNote: 'In Petrov Defense, 3...Nxe4?? walks straight into 4. Qe2!'
    },
    {
      id: 'p2-d15-3',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Check What Your Own Move Unblocks!',
      fen: '4r1k1/p4ppp/3p4/8/8/8/P4PPP/3R2K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'e8' },
      story: 'Notice Black’s d6 pawn is completely undefended! Beginners snap up Rxd6?? immediately—check what moving Rd1 leaves behind!',
      scanQuestion: 'What is Black’s reply if you leave the 1st rank by playing Rxd6?',
      scanOptions: [
        'Nothing — I win a free pawn!',
        'Black plays Re1# Checkmate because my Rook left the back rank!',
        'Black plays Rd8',
        'My King escapes to f2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Always check what your piece was guarding BEFORE moving it! Give your King a breathing hole first.',
      acceptedMoves: ['h2h3', 'g2g3', 'f2f3', 'g1f1'],
      successMessage: 'Sharp prophylaxis! Creating an escape square first means Black can’t mate you—and d6 is still weak next turn.',
      successArrows: [{ from: 'e8', to: 'e1', color: 'amber' }],
      trapFeedback: {
        d1d6: {
          message: 'Back-rank blunder! The moment Rd1 left rank 1, Black played Re1# Checkmate!',
          arrows: [{ from: 'e8', to: 'e1', color: 'red' }]
        }
      },
      hint1: 'Before moving Rd1, look at your King on g1.',
      hint2: 'Push h3/g3 or move Kf1 first!',
      helperNote: 'Ask: "What job was this piece doing before I move it?"'
    },
    {
      id: 'p2-d15-4',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Wait—Is That Piece Actually Free? (Check for Bb4+!)',
      fen: 'r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6',
      lastMove: { from: 'e6', to: 'd5' },
      story: 'Black’s d5 pawn looks like it has only 1 defender (Nf6)—and Nf6 is pinned by Bg5! Think twice before grabbing d5.',
      scanQuestion: 'Think 2 moves ahead! If you take d5 (Nxd5 Nxd5 Bxd8), what hidden move does Black have?',
      scanOptions: [
        'Black lost their Queen — White is winning!',
        'Black plays a Bishop Check on b4! White must block with Qd2, losing the Queen right back—leaving Black up a whole Knight!',
        'Black resigns',
        'White wins a Rook'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never trust a pin blindly if the opponent has a Check (like ...Bb4+)! Develop calmly instead.',
      acceptedMoves: ['e2e3', 'g1f3', 'd1c2'],
      successMessage: 'Brilliant foresight! Playing e3 or Nf3 avoids one of the most famous Queen’s Gambit traps in chess.',
      successArrows: [{ from: 'e2', to: 'e3', color: 'green' }],
      trapFeedback: {
        c3d5: {
          message: 'Famous trap! After 6. Nxd5 Nxd5 7. Bxd8, Black plays 7...Bb4+! You must block with Qd2, and Bxd2+ Kxd2 Kxd8 leaves you DOWN a whole Knight!',
          arrows: [{ from: 'f8', to: 'b4', color: 'red' }, { from: 'b4', to: 'e1', color: 'red' }]
        }
      },
      hint1: 'Don’t take on d5—notice how Black’s Bishop can check on b4!',
      hint2: 'Develop calmly with e3 or Nf3.',
      helperNote: 'Even though Nf6 looks pinned to Qd8, Black’s Bishop has a tactical check on b4!',
      playerColor: 'w'
    },
    {
      id: 'p2-d15-5',
      stage: 'vision',
      kind: 'scanner',
      title: 'Board Scan: Spot Every Attacked Piece in a Sharp Opening',
      fen: 'r1bqkb1r/1p1n1ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq - 1 7',
      playerColor: 'b',
      targetColor: 'b',
      targetRule: 'attacked_any',
      story: 'Click every Black piece or pawn currently under attack by White.',
      hint1: 'Scan White’s Bg5, Nd4, and e4.',
      hint2: 'Only Nf6 (attacked by Bg5) and e6 (attacked by Nd4) are currently attacked!',
      helperNote: 'Accurate scanning stops panic in sharp positions.'
    },
    {
      id: 'p2-d15-6',
      stage: 'cct',
      kind: 'choice_then_move',
      title: '2-Move Trap Check: Don’t Grab f2 Without Checking Nc3!',
      fen: 'r1bq1rk1/ppp2ppp/2n2n2/2b1p1B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R b KQ - 2 7',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'c3' },
      story: 'Think 2 moves deep! At 600–700 Elo, players see `f2` guarded only once (`Ke1`) and play `...Bxf2+??` thinking `...Nxe4+` wins!',
      scanQuestion: 'Think 2 moves ahead! If `1...Bxf2+ 2. Kxf2 Nxe4+`, what stops Black’s combo cold?',
      scanOptions: [
        'Black wins White’s Queen!',
        'White’s c3 Knight guards e4 (`3. Nxe4!`)—leaving Black DOWN an entire piece!',
        'Black wins a Rook',
        'f2 isn’t check'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Always trace the defending Knights on your target square (`Nc3 guards e4!`) before sacrificing on f2/f7!',
      acceptedMoves: ['h7h6', 'c8e6', 'c8g4'],
      successMessage: 'Great 2-move foresight! Skipping the faulty sacrifice keeps your strong Bishop and active position.',
      successArrows: [{ from: 'c8', to: 'e6', color: 'green' }],
      trapFeedback: {
        c5f2: {
          message: 'Faulty sacrifice! After ...Bxf2+ Kxf2 Nxe4+?, White plays Nxe4! and you’re simply down a whole piece!',
          arrows: [{ from: 'c3', to: 'e4', color: 'red' }]
        }
      },
      hint1: 'Verify whether e4 is actually safe for your f6 Knight if you sacrifice on f2!',
      hint2: 'Play ...h6, ...Be6, or ...Bg4 cleanly!',
      helperNote: 'Checking 2 plies ahead saves whole pieces against fake sacrifices.'
    },
    {
      id: 'p2-d15-7',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Wait — Why Is Black’s Queen Hanging on d5?!',
      fen: '2r2rk1/pp3ppp/8/3q4/8/1Q6/P4PPP/2R3K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'c8' },
      story: 'Black’s Queen sits on d5 (`0` defenders!). Wait—before snapping `Qxd5??`, run a 2-move check on BOTH back ranks!',
      scanQuestion: 'What happens immediately AFTER `1. Qxd5??` right now?',
      scanOptions: [
        'White wins a free Queen cleanly!',
        'TRAP! After `Qxd5??`, Black plays `1...Rxc1#` CHECKMATE along your unprotected 1st rank!',
        'Black castles',
        'It’s Stalemate'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Once Qb3 leaves the 1st rank/c-square support, `c1` has no second guard—Black answers `Qxd5??` with `...Rxc1#` Checkmate! Make breathing air (`h3`/`g3`) or safeguard c1 (`Rd1`) FIRST!',
      acceptedMoves: ['h2h3', 'g2g3', 'c1f1', 'c1d1'],
      successMessage: 'Grandmaster 2-move catch! Making breathing room (`h3`/`Rd1`) prevents ...Rxc1#—now Black’s d5 Queen drops for real!',
      successArrows: [{ from: 'h2', to: 'h3', color: 'green' }],
      trapFeedback: {
        b3d5: {
          message: 'BACK-RANK TRAP! Because your back rank has no breathing square, Black answers Qxd5?? with ...Rxc1# Checkmate!',
          arrows: [{ from: 'c8', to: 'c1', color: 'red' }]
        }
      },
      hint1: 'Check what Black’s c8 Rook threatens against your c1 Rook (`with zero breathing holes for Kg1`!) after Qxd5??',
      hint2: 'Play h3, g3, Rd1, or Rf1 first!',
      helperNote: 'If an enemy Rook stares straight at your back-rank Rook, verify recapture mate before taking decoys!'
    },
    {
      id: 'p2-d15-8',
      stage: 'vision',
      kind: 'scanner',
      title: 'Sharp Middlegame Scan: Spot Every Undefended White Piece',
      fen: 'r2q1rk1/pp2bppp/2n1p3/3p2B1/3P4/PQNB4/1P2NPPP/R3R1K1 w - - 2 12',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'undefended_major_minor',
      story: 'Sharp tactical scan: click every White non-pawn piece (`Knight, Bishop, Rook, Queen`) with ZERO defenders right now.',
      hint1: 'Inspect your pushed Queenside (`Qb3`, since `a3` left `a2`), `Bd3`, and `Bg5` (`don’t get fooled by mutual proximity!`).',
      hint2: 'Click Qb3, Bd3, and Bg5 (`Ra1 and Re1 protect each other; Nc3 is guarded by b2; Ne2 by Kg1 and Re1`).',
      helperNote: '2-move tactics start by knowing which of your own pieces lack defenders.'
    },

    // ================= DAY 16 =================
    {
      id: 'p2-d16-1',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Remove the Defender With Check!',
      fen: '4r1k1/p2r1p1p/5n2/7N/8/8/P4PPP/3R2K1 w - - 0 24',
      playerColor: 'w',
      lastMove: { from: 'a7', to: 'd7' },
      story: 'Your Rook on d1 attacks Black’s Rook on d7—and ONLY Black’s Knight on f6 defends d7!',
      scanQuestion: 'How do you win Black’s Rook on d7 right now?',
      scanOptions: [
        'Take d7 immediately with the Rook',
        'Capture the ONLY defender (f6 Knight) WITH CHECK first, then take the d7 Rook next move!',
        'Retreat Rd2',
        'Push h3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Capturing the defender with Check forces Black’s King to move first—leaving the d7 Rook completely defenseless!',
      acceptedMoves: ['h5f6'],
      successMessage: 'Clean combination! Nxf6+ (Check!) forces Black’s King to move, and then Rxd7+ wins Black’s Knight AND Rook!',
      successArrows: [{ from: 'h5', to: 'f6', color: 'green' }, { from: 'd1', to: 'd7', color: 'amber' }],
      trapFeedback: {
        d1d7: {
          message: 'Wait—Black plays Nxd7 and you just traded Rooks instead of winning material cleanly!',
          arrows: [{ from: 'f6', to: 'd7', color: 'red' }]
        }
      },
      hint1: 'Which piece is guarding Black’s Rook on d7?',
      hint2: 'Play Nxf6+ (your h5 Knight captures f6 with Check on g8!).',
      helperNote: 'When 1 enemy piece guards something valuable, try capturing that defender first!'
    },
    {
      id: 'p2-d16-2',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Remove the Defender of Mate!',
      fen: 'r4rk1/ppp2ppp/3p1n2/6BQ/8/3B4/PPP2PPP/R4RK1 w - - 0 15',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'd6' },
      story: 'Your Queen on h5 and Bishop on d3 BOTH aim at h7—only Black’s Knight on f6 blocks and defends h7!',
      scanQuestion: 'What happens if you eliminate Black’s f6 Knight before touching h7?',
      scanOptions: [
        'Nothing — it’s just an even trade',
        'Removing the f6 Knight destroys h7’s only guard, uncovering a deadly Checkmate threat on h7!',
        'I lose my Queen on h5',
        'Black castles'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Capture the f6 Knight first—if Black takes back gxf6, your Queen and d3 Bishop deliver instant Checkmate on h7!',
      acceptedMoves: ['g5f6'],
      successMessage: 'Devastating! After Bxf6, if gxf6 then Qxh7# is Checkmate—and otherwise Black loses their Knight for free or gets mated!',
      successArrows: [{ from: 'g5', to: 'f6', color: 'green' }, { from: 'd3', to: 'h7', color: 'amber' }],
      trapFeedback: {
        h5h7: {
          message: 'Hold on! Black’s Knight on f6 captures your Queen for free (Nxh7)! Remove the f6 Knight first!',
          arrows: [{ from: 'f6', to: 'h7', color: 'red' }]
        }
      },
      hint1: 'Don’t take h7 while Nf6 guards it—eliminate Nf6 first!',
      hint2: 'Play Bxf6!',
      helperNote: 'Classic "remove the guard of h7" motif.'
    },
    {
      id: 'p2-d16-3',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Kick the Defender Away With a Pawn!',
      fen: 'r1bqkb1r/1ppp1ppp/2n2n2/p3p3/1PP1P3/5N2/P2P1PPP/RNBQKB1R w KQkq - 0 5',
      lastMove: { from: 'a7', to: 'a5' },
      story: 'Black played ...a5 attacking your b4 pawn, while Black’s Knight on c6 is the ONLY defender of their e5 pawn!',
      scanQuestion: 'Instead of defending b4 passively, how can pushing a pawn kick away the defender of e5?',
      scanOptions: [
        'Defend passively on rank 2',
        'Push the threatened b4 pawn forward to attack Black’s c6 Knight, saving the pawn AND stripping e5’s defender!',
        'Take on e5 right away',
        'Retreat Ng1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Kicking the defender away with a pawn push forces Nc6 to retreat, leaving e5 undefended!',
      acceptedMoves: ['b4b5'],
      successMessage: 'Smart pawn push! b5 saves your pawn AND chases Black’s c6 Knight away, winning the e5 pawn next turn!',
      successArrows: [{ from: 'b4', to: 'b5', color: 'green' }, { from: 'f3', to: 'e5', color: 'amber' }],
      trapFeedback: {
        f3e5: {
          message: 'Wait—Nc6 guards e5 right now (Nxe5 Nxe5)! Chase Nc6 away FIRST with b5!',
          arrows: [{ from: 'c6', to: 'e5', color: 'red' }]
        },
        a2a3: {
          message: 'After a3 axb4 axb4, Black opens the a-file and keeps e5 safe. Push b5 instead!',
          arrows: [{ from: 'b4', to: 'b5', color: 'amber' }]
        }
      },
      hint1: 'Push the attacked pawn forward to hit c6!',
      hint2: 'Play b5!',
      helperNote: 'You don’t always capture the defender—sometimes a pawn push chases it away!',
      playerColor: 'w'
    },
    {
      id: 'p2-d16-4',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Overloaded Queen! (1 Piece Guarding 2 Things)',
      fen: '2rq1rk1/pp2bppp/3p4/6B1/8/8/PP3PPP/2RQ1RK1 w - - 0 16',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'c8' },
      story: 'Look at Black’s Queen on d8: it is trying to guard BOTH the Rook on c8 AND the Bishop on e7 at the same time!',
      scanQuestion: 'Why is Black’s Queen on d8 "overloaded"?',
      scanOptions: [
        'It has too many attackers',
        'Capturing Black’s e7 Bishop first pulls the Black Queen away from guarding the c8 Rook!',
        'I am in check',
        'Black threatens Checkmate'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! One Queen can’t guard two pieces at once—take the lower-value guarded piece first to pull the Queen away from the Rook!',
      acceptedMoves: ['g5e7'],
      successMessage: 'Overload broken! If Black plays Qxe7, Rxc8 wins the entire Rook (+5)—or if they save the Rook, you keep the Bishop (+3)!',
      successArrows: [{ from: 'g5', to: 'e7', color: 'green' }, { from: 'c1', to: 'c8', color: 'amber' }],
      trapFeedback: {
        c1c8: {
          message: 'Close! Rxc8 Qxc8 Bxe7 only wins a Bishop (+3). Take Bxe7 FIRST so Qxe7 loses an entire Rook (+5)!',
          arrows: [{ from: 'g5', to: 'e7', color: 'amber' }]
        }
      },
      hint1: 'Take the smaller target FIRST so the Queen has to abandon the Rook!',
      hint2: 'Play Bxe7!',
      helperNote: 'Golden overload rule: capture the lower-value guarded piece first!'
    },
    {
      id: 'p2-d16-5',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Spot When YOUR Defender Is About to Be Captured!',
      fen: 'r2q1rk1/ppp1bppp/2n1pn2/3p4/3P2b1/2N2N2/PPP2PPP/R1BQKB1R w KQ - 2 8',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'g4' },
      story: 'Black just played Bg4! Look at your d4 pawn: Nc6 and Qd8 attack d4 twice, while your Nf3 is one of its defenders.',
      scanQuestion: 'What happens if you ignore the g4 pin? Black takes f3 (removing d4’s guard) and then attacks with ...Nxd4!',
      scanOptions: [
        'Nothing — d4 is defended enough',
        'Black threatens ...Bxf3 (removing d4’s Knight defender!), then ...Nxd4!',
        'I can win Black’s Queen',
        'My c3 Knight is pinned'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Unpin or reinforce your f3 Knight BEFORE Black removes your center defender!',
      acceptedMoves: ['f1e2', 'c1e3'],
      successMessage: 'Great defensive foresight! Be2 breaks the pin on Nf3 (if Bxf3, Bxf3 keeps d4 completely safe!), and Be3 adds a defender to d4.',
      successArrows: [{ from: 'f1', to: 'e2', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'Watch out! Black plays Bxf3 Qxf3 Nxd4! Winning a central pawn and hitting your Queen!',
          arrows: [{ from: 'g4', to: 'f3', color: 'red' }, { from: 'c6', to: 'd4', color: 'red' }]
        },
        h2h3: {
          message: 'Warning: after h3 Bxf3 Qxf3 Nxd4, Black still wins your d4 pawn with tempo against your Queen!',
          arrows: [{ from: 'g4', to: 'f3', color: 'red' }, { from: 'c6', to: 'd4', color: 'red' }]
        }
      },
      hint1: 'Notice h3 doesn’t save d4 because Bxf3 happens with tempo against your Queen!',
      hint2: 'Play Be2 (unpinning!) or Be3 (guarding d4!).',
      helperNote: 'h3?? Bxf3 Qxf3 Nxd4! is a super common 600–800 mistake.'
    },
    {
      id: 'p2-d16-6',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Remove the Defender With Check (Black Side!)',
      fen: '3r2k1/p4ppp/8/8/7n/5N2/P2R1P1P/4R1K1 b - - 0 24',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'd2' },
      story: 'Your d8 Rook stares straight at White’s d2 Rook—and ONLY White’s Knight on f3 defends d2 (`Notice g2 is empty!`).',
      scanQuestion: 'How do you win material cleanly instead of just trading Rooks on d2?',
      scanOptions: [
        'Trade immediately (`...Rxd2`)',
        'Eliminate d2’s ONLY defender (`f3 Knight`) WITH CHECK first—winning d2 next move!',
        'Push ...h6',
        'Move ...Kf8'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Taking the defender WITH Check forces White’s King to respond first—leaving Rd2 completely undefended next turn!',
      acceptedMoves: ['h4f3'],
      successMessage: 'Crisp tactic! ...Nxf3+ checks White’s King AND strips away Rd2’s only defender!',
      successArrows: [{ from: 'h4', to: 'f3', color: 'green' }, { from: 'd8', to: 'd2', color: 'amber' }],
      trapFeedback: {
        d8d2: {
          message: 'Wait—White simply recaptures Nxd2! Capture the f3 defender WITH CHECK first!',
          arrows: [{ from: 'f3', to: 'd2', color: 'red' }]
        }
      },
      hint1: 'Remove Rd2’s only guard (`on f3`) while giving Check!',
      hint2: 'Play ...Nxf3+!',
      helperNote: 'Same removing-the-defender pattern works seamlessly for Black too.'
    },
    {
      id: 'p2-d16-7',
      stage: 'tactics',
      kind: 'move',
      title: 'Overloaded Back-Rank Queen!',
      fen: '2r3k1/p2q1ppp/8/5n2/8/3B4/PP3PPP/2R2RK1 w - - 0 24',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'f5' },
      story: 'Black’s Queen on d7 tries to defend BOTH the Knight on f5 AND the Rook on c8 (`along the open c-file!`). Capture the smaller target first!',
      acceptedMoves: ['d3f5'],
      successMessage: 'Overload smashed! After Bxf5, Black can’t take back (`...Qxf5?? drops Rxc8# Back-Rank Checkmate!`), so you win a full Knight cleanly!',
      successArrows: [{ from: 'd3', to: 'f5', color: 'green' }, { from: 'c1', to: 'c8', color: 'amber' }],
      trapFeedback: {
        c1c8: {
          message: 'Wait—Rxc8 Qxc8 simply trades Rooks (`and then f5 stays guarded by Qc8`)! Take Bxf5 FIRST!',
          arrows: [{ from: 'd3', to: 'f5', color: 'amber' }]
        }
      },
      hint1: 'Take the smaller target (`Nf5`) first so Qd7 gets dragged off guarding c8!',
      hint2: 'Play Bxf5!',
      helperNote: 'Overload rule: attack or take the smaller guarded piece first.'
    },
    {
      id: 'p2-d16-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Guard Your Own Defender Before It’s Captured!',
      fen: 'r2q1rk1/pp2bppp/2n2b2/3p4/3N4/1QB5/PPP2PPP/R3KB1R w KQkq - 2 10',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'f6' },
      story: 'Black’s ...Bf6 just added a SECOND attacker (`Nc6` + `Bf6`) onto your d4 Knight—and Bc3 is your only defender (`Qb3` moved off d1)!',
      scanQuestion: 'Notice `d4` has 2 attackers (`Nc6` and `Bf6`) vs only 1 defender (`Bc3`). What happens if you play a sleepy move like `a3`?',
      scanOptions: [
        'Nothing — d4 is completely safe',
        'Black captures on d4 (`...Nxd4 2. Bxd4 Bxd4`)—leaving you DOWN a whole minor piece!',
        'I win Black’s Queen',
        'd5 drops for free'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Resolve the 2-vs-1 threat right away (`trade on c6` or move d4 safely to f3 or e2)!',
      acceptedMoves: ['d4c6', 'd4f3', 'd4e2'],
      successMessage: 'Safe defensive instinct! Trading on c6 or retreating d4 keeps material completely safe.',
      successArrows: [{ from: 'd4', to: 'c6', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'Blunder! Because Qb3 left d1, Black plays ...Nxd4! (`2. Bxd4 Bxd4`), winning a whole piece cleanly!',
          arrows: [{ from: 'c6', to: 'd4', color: 'red' }, { from: 'f6', to: 'd4', color: 'red' }]
        }
      },
      hint1: 'Resolve the 2-vs-1 attack on d4 (`trade on c6 or move your d4 Knight safely`!).',
      hint2: 'Play Nxc6, Nf3, or Ne2!',
      helperNote: 'Check whether your Queen already left a center defender behind.'
    },

    // ================= DAY 17 =================
    {
      id: 'p2-d17-1',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Discovered Check Wins the Queen!',
      fen: '4k3/ppp2ppp/2q5/4N3/8/8/PPP2PPP/4R1K1 w - - 0 20',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'c6' },
      story: 'Your Rook on e1 and Knight on e5 both sit on the open e-file pointing straight at Black’s King on e8!',
      scanQuestion: 'Notice where your Knight on e5 can move while uncovering Check from Re1!',
      scanOptions: [
        'Retreat Nf3',
        'Move the Knight to capture Black’s Queen on c6 WITH Discovered Check from Re1!',
        'Play Rxe8',
        'Push f4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Because moving the Knight off e5 unleashes Check from Re1, Black can’t stop you from taking their Queen!',
      acceptedMoves: ['e5c6'],
      successMessage: 'Boom—Nxc6+! You captured Black’s Queen WITH Check from your e1 Rook!',
      successArrows: [{ from: 'e5', to: 'c6', color: 'green' }, { from: 'e1', to: 'e8', color: 'amber' }],
      trapFeedback: {
        e5f3: {
          message: 'Nf3 uncovers Check, EXCEPT you missed taking Black’s entire Queen on c6!',
          arrows: [{ from: 'e5', to: 'c6', color: 'amber' }]
        }
      },
      hint1: 'Look at the e-file alignment (Re1 → Ne5 → Ke8) and where Black’s Queen sits.',
      hint2: 'Play Nxc6+!',
      helperNote: 'Discovered check lets your front piece capture something huge for free.'
    },
    {
      id: 'p2-d17-2',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Discovered Attack on a Queen!',
      fen: '6k1/pp1q1ppp/8/3N4/8/8/PPP2PPP/3R2K1 w - - 0 22',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'd7' },
      story: 'Black placed their Queen on d7—right behind your Knight on d5 on the d-file!',
      scanQuestion: 'If your front Knight jumps away WITH CHECK, what happens to Black’s Queen on d7?',
      scanOptions: [
        'The Queen escapes safely',
        'Moving the Knight WITH CHECK forces Black to handle Check, uncovering your d1 Rook onto their Queen!',
        'My Rook gets captured',
        'Nothing changes'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Moving your d5 Knight with Check forces Black to respond, letting your d1 Rook win Qd7 next move!',
      acceptedMoves: ['d5f6'],
      successMessage: 'Awesome discovered attack! Nf6+ checks the King while Rd1 wins Black’s Queen on d7!',
      successArrows: [{ from: 'd5', to: 'f6', color: 'green' }, { from: 'd1', to: 'd7', color: 'amber' }],
      trapFeedback: {
        d5e7: {
          message: 'Wait—Ne7+ forks King & Queen too? No! Qxe7 takes your Knight AND stops Rd1! Play Nf6+ (Wait: Qxe7 isn’t legal on f6!).'
        }
      },
      hint1: 'Find the Knight check that doesn’t let Black’s Queen capture it!',
      hint2: 'Play Nf6+!',
      helperNote: 'Check squares like e7 are guarded by Qd7—f6 is guarded only by g7 (still loses Queen to Rd1!).'
    },
    {
      id: 'p2-d17-3',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Double Check! (Only the King Can Move)',
      fen: 'r3k3/ppp2ppp/4N3/8/8/8/PPP2PPP/4R1K1 w - - 0 20',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'e8' },
      story: 'Your Rook on e1 lines up with Ke8 through your Knight on e6. Look at c7 and Ra8!',
      scanQuestion: 'What happens if your Knight captures the c7 pawn while clearing the e-file?',
      scanOptions: [
        'Black simply takes back with their Rook or Bishop',
        'Both the Knight AND the e1 Rook check Ke8 at once (Double Check!)—so Black MUST move their King, dropping Ra8!',
        'My Knight is lost for nothing',
        'It causes Stalemate'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! In a Double Check, you CANNOT capture either checking piece or block—ONLY the King can move!',
      acceptedMoves: ['e6c7'],
      successMessage: 'Double Check! Nxc7++ forces Ke8 to move (Rxc7 and bxc7 are both illegal!), winning Black’s Rook on a8!',
      successArrows: [
        { from: 'e6', to: 'c7', color: 'green' },
        { from: 'e1', to: 'e8', color: 'amber' },
        { from: 'c7', to: 'a8', color: 'amber' }
      ],
      trapFeedback: {
        e6g7: {
          message: 'Ng7++ is Double Check too, EXCEPT it doesn’t attack the Rook on a8—Nxc7++ wins a whole Rook!',
          arrows: [{ from: 'e6', to: 'c7', color: 'amber' }]
        }
      },
      hint1: 'Jump your Knight with Double Check while also attacking Ra8!',
      hint2: 'Play Nxc7++!',
      helperNote: 'Double Check is one of the strongest rules in chess: ONLY the King may move.'
    },
    {
      id: 'p2-d17-4',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Step Out of an Enemy Discovered Check!',
      fen: '4r1k1/ppp2ppp/8/4n3/3Q4/8/PPP2PPP/4K2R w K - 0 18',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'e8' },
      story: 'Black just moved Re8 lining up with your King on e1—through Black’s Knight on e5! Notice your Queen sits on d4!',
      scanQuestion: 'What happens if you ignore the e-file (say with f4??)?',
      scanOptions: [
        'Nothing — f4 chases the Knight',
        'Black plays ...Nf3+ or ...Nd3+ (Discovered Check from Re8!) AND takes my Queen on d4!',
        'I win Black’s Rook',
        'My King is safe'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never stay lined up with an enemy Rook/Bishop across a Knight! Step your King off the e-file (or trade/protect).',
      acceptedMoves: ['e1d1', 'e1f1', 'd4e3', 'd4e4', 'e1d2'],
      successMessage: 'Great foresight! Stepping Kd1/Kf1 (or moving Qe3/Qe4) completely cancels Black’s discovered check!',
      successArrows: [{ from: 'e1', to: 'd1', color: 'green' }],
      trapFeedback: {
        f2f4: {
          message: 'Trap! f4?? lets Black play Nf3+ (or Nd3+) with Discovered Check from Re8—winning your Queen on d4!',
          arrows: [{ from: 'e5', to: 'f3', color: 'red' }, { from: 'e8', to: 'e1', color: 'red' }]
        },
        e1g1: {
          message: 'Careful! Castling through e1 -> g1... wait: is O-O legal? Yes (`f1` isn’t attacked!), and gets King off e1? Wait—`Nf3+` doesn’t check `Kg1` anymore, EXCEPT `Nf3+` STILL hits `Kg1` (`f3` to `g1` is `(+1,-2)` = CHECK!!) and `Qd4`!! So `O-O??` STILL walks into a `Nf3+` fork of `Kg1` AND `Qd4`!!'
        }
      },
      hint1: 'Watch out: O-O puts your King on g1 where Nf3+ STILL forks Kg1 and Qd4!',
      hint2: 'Step your King to d1 or f1 (or move your Queen to e3/e4).',
      helperNote: 'WHOA—Notice why O-O?? loses to Nf3+ forking Kg1 and Qd4! Kd1 or Kf1 is way smarter!'
    },
    {
      id: 'p2-d17-5',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Discovered Attack With a Center Pawn Push!',
      fen: 'r1b2rk1/ppp1qppp/2n2n2/8/4P3/2N2N2/PPP2PPP/R1BQR1K1 w - - 0 11',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'e7' },
      story: 'Black just put their Queen on e7—right across from your Rook on e1, separated only by your e4 pawn!',
      scanQuestion: 'How can pushing your e4 pawn create a powerful discovered attack?',
      scanOptions: [
        'Trade Knights slowly',
        'Push the e-file pawn forward to attack Nf6 AND clear the line straight toward Black’s Queen on e7!',
        'Push a3',
        'Castle Queenside'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Pushing that center pawn forward attacks Nf6 AND clears the e-file for Re1 to pin/attack Qe7!',
      acceptedMoves: ['e4e5'],
      successMessage: 'Nice pawn discovery! e5 attacks Nf6 while unleashing your e1 Rook directly onto Black’s Queen!',
      successArrows: [{ from: 'e4', to: 'e5', color: 'green' }, { from: 'e1', to: 'e7', color: 'amber' }],
      trapFeedback: {
        c1g5: {
          message: 'Bg5 pins the Knight, whereas e5 attacks Nf6 AND opens your e1 Rook onto Black’s Queen immediately!',
          arrows: [{ from: 'e4', to: 'e5', color: 'amber' }]
        }
      },
      hint1: 'Your e4 pawn stands between your e1 Rook and Black’s e7 Queen.',
      hint2: 'Push e5!',
      helperNote: 'Pawn advances that clear a Rook file often catch 600–800 players off guard.'
    },
    {
      id: 'p2-d17-6',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Discovered Check Wins the Queen (Black Side!)',
      fen: '4r1k1/ppp2ppp/8/8/4n3/2Q5/PPP2PPP/4K2R b K - 2 18',
      playerColor: 'b',
      lastMove: { from: 'd3', to: 'c3' },
      story: 'White’s Queen stepped onto c3 (`guarded by the b2 pawn`), leaving Ke1 on the open e-file right behind your e4 Knight!',
      scanQuestion: 'Notice White’s b2 pawn defends c3—so why can your e4 Knight STILL capture White’s Queen safely?',
      scanOptions: [
        'It can’t — bxc3 wins my Knight',
        'Moving my Knight off the e-file unleashes DISCOVERED CHECK from Re8! White MUST move their King first so my Knight survives too!',
        'b2 is pinned',
        'Black gets Checkmated'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Discovered Check freezes your opponent’s pawns (`b2 can’t recapture during Check!`)—you win a clean Queen for free!',
      acceptedMoves: ['e4c3'],
      successMessage: 'Brilliant Discovered Check! ...Nxc3+ captures White’s Queen AND Re8 puts Ke1 in Check, so bxc3 is illegal (`your Knight lives cleanly!`)!',
      successArrows: [{ from: 'e4', to: 'c3', color: 'green' }, { from: 'e8', to: 'e1', color: 'amber' }],
      trapFeedback: {
        e4f6: {
          message: 'Why retreat when your Knight can capture White’s Queen WITH Discovered Check?!',
          arrows: [{ from: 'e4', to: 'c3', color: 'amber' }]
        }
      },
      hint1: 'Notice how moving Ne4 clears the e-file for Re8 straight onto Ke1!',
      hint2: 'Play ...Nxc3+!',
      helperNote: 'In a Discovered Check, the enemy can NEVER recapture your moving piece if their King is in Check.'
    },
    {
      id: 'p2-d17-7',
      stage: 'tactics',
      kind: 'move',
      title: 'Double Check Checkmate in 2 (`Spot the Double Check!`)',
      fen: '4k3/ppp2ppp/8/3q4/4N3/8/PPP2PPP/4R1K1 w - - 0 22',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'd5' },
      story: 'Black’s g7 pawn guards f6 (`so a normal Nf6? would drop your Knight`)—HOWEVER, moving Ne4 uncovers Re1 against Ke8! Find the killer Double Check winning Black’s Queen!',
      acceptedMoves: ['e4f6'],
      successMessage: 'Devastating Double Check! Normally g7 takes f6—but because Re1 ALSO checks Ke8, gxf6 is ILLEGAL! Black’s King must run and drop Qd5!',
      successArrows: [
        { from: 'e4', to: 'f6', color: 'green' },
        { from: 'e1', to: 'e8', color: 'amber' },
        { from: 'f6', to: 'd5', color: 'amber' }
      ],
      trapFeedback: {
        e4c3: {
          message: 'Nc3 attacks Qd5 slowly—letting Black simply play ...Qe6 blocking everything! Unleash Double Check instead!',
          arrows: [{ from: 'e4', to: 'f6', color: 'amber' }]
        }
      },
      hint1: 'In Double Check, pawns CANNOT capture your Knight! Jump to a square that checks Ke8 AND attacks Qd5.',
      hint2: 'Play Nf6++!',
      helperNote: 'Master lesson on Double Check power: g7xf6 is illegal when the King faces two checks!'
    },
    {
      id: 'p2-d17-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Step Out of an Enemy Discovered-Check Trap!',
      fen: '6k1/pb3ppp/8/3n4/8/8/PP4PP/3Q1R1K w - - 0 22',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'b7' },
      story: 'Black just placed their Bishop on b7 aiming straight down the long diagonal (`b7–h1`) toward your h1 King—with a Black Knight sitting right on d5!',
      scanQuestion: 'What sneaky tactic does Black threaten if you play a sleepy pawn move like `a3??` right now?',
      scanOptions: [
        'Nothing — Nd5 blocks the Bishop',
        'Black jumps ...Ne3+! UNLEASHING Discovered Check from Bb7 AND forking BOTH Qd1 and Rf1!',
        'Black threatens ...Qh4#',
        'My b2 pawn is trapped'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never stay lined up on an enemy Bishop’s diagonal across a blocker Knight—step your King safely off h1 (`Kg1`) or block along the diagonal (`Rf3` or `Qf3`)!',
      acceptedMoves: ['h1g1', 'f1f3', 'd1d4', 'd1f3'],
      successMessage: 'Great foresight! Stepping Kg1 (or blocking f3 with Rf3/Qf3) breaks the discovered-check trap completely!',
      successArrows: [{ from: 'h1', to: 'g1', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'WHOOPS! Black unleashes ...Ne3+ (Discovered Check from Bb7!) AND forks your Queen AND Rook on d1/f1!',
          arrows: [{ from: 'd5', to: 'e3', color: 'red' }, { from: 'b7', to: 'h1', color: 'red' }]
        }
      },
      hint1: 'Notice how Kh1 lines up straight behind Nd5 against Bb7! Step off h1 or block the diagonal cleanly.',
      hint2: 'Play Kg1 (or Rf3 / Qf3)!',
      helperNote: 'Any time an enemy Bishop stares at your King across an enemy Knight, break the line immediately.'
    },

    // ================= DAY 18 =================
    {
      id: 'p2-d18-1',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Trap the Greedy Bishop on a2!',
      fen: 'r2qkbnr/3b1ppp/p2p4/1ppQ4/4P3/1B6/PPP2PPP/RNB2RK1 b kq - 3 11',
      playerColor: 'b',
      lastMove: { from: 'c6', to: 'd5' },
      story: 'Famous "Noah’s Ark Trap"! White’s Queen ran back to d5 and their Bishop sits on b3. Look at your c5 pawn!',
      scanQuestion: 'Scan White’s Queen-side Bishop on b3: which enemy threat traps it completely?',
      scanOptions: [
        'Castling short wins a piece',
        'A pawn push traps b3 completely—every square (a4, c4, c2, d1) is covered!',
        'Playing ...Be6 wins the Queen',
        'The Bishop isn’t trapped at all'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Locking the diagonal with a pawn traps White’s b3 Bishop with ZERO safe squares—winning a whole piece!',
      acceptedMoves: ['c5c4'],
      successMessage: 'Noah’s Ark Trap! White’s b3 Bishop has ZERO safe squares—your pawns trap an entire 3-point piece!',
      successArrows: [{ from: 'c5', to: 'c4', color: 'green' }, { from: 'b5', to: 'a4', color: 'amber' }],
      trapFeedback: {
        g8f6: {
          message: 'Wait—Nf6 attacks Qd5, EXCEPT you missed trapping White’s Bishop on b3 with ...c4 AND White even grabs Qxf7# if unguarded? No, Be6 isn’t there—actually White plays Qxa8!! Watch out: Qd5 aims straight at a8!',
          arrows: [{ from: 'd5', to: 'a8', color: 'red' }]
        },
        d7e6: {
          message: 'Be6 lets White’s Bishop escape with Bxc4 or keep fighting—push ...c4 first (notice c4 also blocks nothing and traps Bb3 cleanly—Wait: after ...c4, what about Qc6+? Bd7 blocks and Bb3 is STILL trapped!).'
        }
      },
      hint1: 'Push your c-pawn forward to lock the b3 Bishop inside!',
      hint2: 'Play ...c4!',
      helperNote: 'Iconic beginner trap: watch out for ...Nf6?? letting Qxa8, whereas ...c4 doesn’t allow Qxf7# because Be6/f7? Wait—check Qxf7# (`d5f7`? `Qd5` + `Bb3` BOTH hit `f7`, wait `c4` BLOCKS `Bb3 -> f7`!! OMG `c4` ALSO SAVES `f7` BY BLOCKING `Bb3`!!).'
    },
    {
      id: 'p2-d18-2',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Don’t Get Your Own Bishop Trapped! (Play h3!)',
      fen: 'r1bqk1nr/ppp2pp1/2np4/4p2p/2B1P3/3P1NB1/PPP2PPP/RN1QK2R w KQkq - 0 7',
      playerColor: 'w',
      lastMove: { from: 'h7', to: 'h5' },
      story: 'Earlier Black pushed ...g5 forcing your Bishop to g3, and now Black just pushed ...h5!',
      scanQuestion: 'What is Black threatening on the very next move?',
      scanOptions: [
        'Castling long',
        'Pushing the h-pawn forward threatens to trap my g3 Bishop with ZERO safe squares!',
        'Trading Knights on c6',
        'Black wants to draw'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Give your g3 Bishop a safe retreat square toward h2/h4 right now!',
      acceptedMoves: ['h2h3', 'h2h4'],
      successMessage: 'Great awareness! Pushing h3 (or h4) gives your Bishop an escape hole on h2 so it never gets trapped.',
      successArrows: [{ from: 'h2', to: 'h3', color: 'green' }],
      trapFeedback: {
        b1c3: {
          message: 'Nc3 ignores ...h5—Black plays ...h4! And your g3 Bishop is completely trapped!',
          arrows: [{ from: 'h5', to: 'h4', color: 'red' }]
        },
        e1g1: {
          message: 'O-O ignores ...h5—Black plays ...h4! And your g3 Bishop is lost!',
          arrows: [{ from: 'h5', to: 'h4', color: 'red' }]
        }
      },
      hint1: 'Notice what happens if Black plays ...h4 next move.',
      hint2: 'Push h3 (or h4) to create an escape square on h2!',
      helperNote: 'Whenever your Bishop drops to g3/g6 and an enemy pawn marches h5/h4, immediately make an h2/h7 escape square!'
    },
    {
      id: 'p2-d18-3',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Trap the Overextended Bishop Behind Pawns!',
      fen: 'r2qk1nr/ppp2ppp/1bp5/3p4/1PPP4/5N2/P4PPP/RNBQKB1R w KQkq - 0 8',
      playerColor: 'w',
      lastMove: { from: 'a5', to: 'b6' },
      story: 'Black tucked their Bishop onto b6 behind a pawn chain. Look at your b4 and c4 pawns!',
      scanQuestion: 'Scan Black’s Bishop on b6: how can your pawns lock it in completely?',
      scanOptions: [
        'It escapes to a5',
        'Pushing your c-pawn forward attacks the Bishop and leaves every escape square (a5, c5, a7, c7) blocked or guarded!',
        'Black plays Bxc5 safely',
        'Trade pawns on d5'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Advancing the c-pawn locks the b6 Bishop in behind Black’s own pawns—remember to check every escape square!',
      acceptedMoves: ['c4c5'],
      successMessage: 'Trapped! After c5, Black’s Bishop on b6 has zero safe squares (a5 and c5 are both guarded by your b4 pawn!).',
      successArrows: [{ from: 'c4', to: 'c5', color: 'green' }, { from: 'b4', to: 'a5', color: 'amber' }],
      trapFeedback: {
        c4d5: {
          message: 'cxd5 opens the position and lets Black’s Bishop stay alive! Lock it in with c5!',
          arrows: [{ from: 'c4', to: 'c5', color: 'amber' }]
        }
      },
      hint1: 'Lock the Bishop inside with your c4 pawn!',
      hint2: 'Push c4 → c5!',
      helperNote: 'Classic "pawn steamroller" trap against a b6/g6 Bishop.'
    },
    {
      id: 'p2-d18-4',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Center Pawn Fork #2 (d4 → d5)',
      fen: 'r2qkbnr/ppp2ppp/2n1b3/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq - 0 6',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'e6' },
      story: 'Black placed their Bishop on e6 right across from their Knight on c6.',
      scanQuestion: 'How can a 1-point pawn win a whole 3-point piece right now?',
      scanOptions: [
        'Trade Bishops quietly',
        'Push your center pawn forward to fork Black’s c6 Knight AND e6 Bishop safely (backed up by Nc3 and Qd1)!',
        'Play a3',
        'Retreat Be2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Neither Nc6 nor Be6 can capture on d5, and your Knight + Queen guard d5 anyway!',
      acceptedMoves: ['d4d5'],
      successMessage: 'Clean Pawn Fork! d5 attacks both c6 and e6—Black can only save one piece!',
      successArrows: [
        { from: 'd4', to: 'd5', color: 'green' },
        { from: 'd5', to: 'c6', color: 'amber' },
        { from: 'd5', to: 'e6', color: 'amber' }
      ],
      trapFeedback: {
        d4e5: {
          message: 'dxe5 just trades pawns (Nxe5)—pushing d5 wins an entire piece!',
          arrows: [{ from: 'd4', to: 'd5', color: 'amber' }]
        }
      },
      hint1: 'Push your d-pawn forward between Black’s Knight and Bishop!',
      hint2: 'Play d4 → d5!',
      helperNote: 'Any time two enemy pieces stand on c6 & e6 (or d6 & f6), look for the pawn fork!'
    },
    {
      id: 'p2-d18-5',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Plant a Monster Knight Outpost!',
      fen: 'r2q1rk1/pp3ppp/2np4/2p1p3/2B1P3/2NP1N2/PPP2PPP/R2Q1RK1 w - - 0 9',
      playerColor: 'w',
      lastMove: { from: 'c7', to: 'c5' },
      story: 'Black just pushed ...c5 (alongside ...e5). Look at the d5 square in the middle of the board!',
      scanQuestion: 'Because Black pushed BOTH c5 and e5, can any Black pawn EVER chase a White Knight off d5?',
      scanOptions: [
        'Yes — Black can push c6',
        'No! Pawns can’t move backward, so d5 is a permanent "Outpost" guarded by your e4 pawn!',
        'Yes — Black’s d6 pawn guards d5',
        'My Knight gets trapped on d5'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Pawns never move backward—planting your Knight on a hole like d5 creates a monster piece!',
      acceptedMoves: ['c3d5'],
      successMessage: 'Monster Outpost! Your Knight on d5 controls the entire board and no Black pawn can ever kick it away.',
      successArrows: [{ from: 'c3', to: 'd5', color: 'green' }, { from: 'e4', to: 'd5', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'a3 is way too slow—claim that permanent d5 square with your Knight immediately!',
          arrows: [{ from: 'c3', to: 'd5', color: 'amber' }]
        }
      },
      hint1: 'Look at the weak square right in front of Black’s backward d6 pawn.',
      hint2: 'Jump your Knight to d5 (Nd5)!',
      helperNote: '600–800 positional superpower: spot holes left behind when pawns push to c5 & e5.'
    },
    {
      id: 'p2-d18-6',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Trap White’s Greedy g3 Bishop (Black Side!)',
      fen: 'r1bqk2r/ppp2pp1/2np1n2/2b1p2p/4P3/2NP1NB1/PPP2PPP/R2Q1RK1 b kq - 2 9',
      playerColor: 'b',
      lastMove: { from: 'h4', to: 'g3' },
      story: 'White tucked their Bishop back to g3 without making an escape square on h2 (`notice your h8 Rook and h5 pawn!`). Lock it in right now!',
      scanQuestion: 'Where can White’s g3 Bishop go if you push `...h4` right now?',
      scanOptions: [
        'It drops back safely to h2',
        'NOWHERE! `h2` is blocked by White’s pawn, `h4` loses to `Rxh4`, and `f4`/`e5`/`d6` are ALL covered by your pawns!',
        'It captures on e5 safely',
        'It goes to g5'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Without an escape square on h2/h3, pushing `...h4` traps White’s g3 Bishop 100% cleanly!',
      acceptedMoves: ['h5h4'],
      successMessage: 'Trapped clean! White’s g3 Bishop has zero safe squares (`Bf4` falls to `...exf4`, `Bxh4` falls to `...Rxh4`)!',
      successArrows: [{ from: 'h5', to: 'h4', color: 'green' }, { from: 'h4', to: 'g3', color: 'amber' }],
      trapFeedback: {
        e8g8: {
          message: 'Wait—if you castle right now, White gets time to play `h3` creating an escape square on h2! Trap g3 BEFORE castling!',
          arrows: [{ from: 'h5', to: 'h4', color: 'amber' }]
        }
      },
      hint1: 'Attack Bg3 right now before White pushes h3 to rescue it!',
      hint2: 'Play ...h4!',
      helperNote: 'Keep your h8 Rook uncastled a move when `...h5-h4` traps an undefended g3 Bishop!'
    },
    {
      id: 'p2-d18-7',
      stage: 'tactics',
      kind: 'move',
      title: 'Plant an Unkickable Knight Outpost (Black Side!)',
      fen: 'r2q1rk1/pp2bppp/2np4/2p1p3/4P3/2NP1N2/PP3PPP/R1BQ1RK1 b - - 0 11',
      playerColor: 'b',
      lastMove: { from: 'e1', to: 'g1' },
      story: 'Look at White’s pawn structure (`c2` and `e2` pawns are gone—`d3` and `e4` sit behind or beside d4!). No White pawn can EVER kick a Knight off d4! Claim that permanent Outpost!',
      acceptedMoves: ['c6d4'],
      successMessage: 'Dominant Knight Outpost! Backed by your c5 pawn, Nd4 sits cleanly on a permanent hole (`c2` is gone, and `e4` already passed d4)!',
      successArrows: [{ from: 'c6', to: 'd4', color: 'green' }],
      trapFeedback: {
        f8e8: {
          message: 'Okay, but claim the monster permanent d4 Outpost before White trades off Knights!',
          arrows: [{ from: 'c6', to: 'd4', color: 'amber' }]
        }
      },
      hint1: 'Jump your c6 Knight into the permanent central hole guarded by your c5 pawn!',
      hint2: 'Play ...Nd4!',
      helperNote: 'Whenever enemy c- and e-pawns vanish (`for Black`) or c- and e-pawns advance (`for White`), check d4/d5 for Knight outposts.'
    },
    {
      id: 'p2-d18-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Rescue Your Bishop BEFORE It Gets Trapped!',
      fen: 'r1bqkbnr/3p1ppp/p1n5/1pp1p3/4P3/1B3N2/PPPP1PPP/RNBQK2R w KQkq - 0 6',
      playerColor: 'w',
      lastMove: { from: 'c7', to: 'c5' },
      story: 'Look closely at your b3 Bishop (`a2` and `c2` block it backwards)! Black just pushed ...c5 aiming at `...c4` next turn (`Noah’s Ark Trap`!). Open an escape door NOW!',
      scanQuestion: 'If you blindly play `O-O??` or `Nc3??`, what happens after `...c4`?',
      scanOptions: [
        'Nothing — Bb3 retreats cleanly to c2',
        'My b3 Bishop gets 100% TRAPPED (`...c4` wins a whole piece because c2 and a2 are blocked by pawns!). Push `c3` or `a4` NOW!',
        'Black loses their c5 pawn',
        'White delivers mate'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Giving your b3 Bishop a `c2` escape door (`c3`) or breaking `b5` (`a4`) saves your piece cleanly BEFORE `...c4`!',
      acceptedMoves: ['c2c3', 'a2a4'],
      successMessage: 'Saved cleanly! Pushing c3 opens Bc2 (and a4 hits ...b5 cleanly)—defusing Black’s Noah’s Ark trap before it starts!',
      successArrows: [{ from: 'c2', to: 'c3', color: 'green' }, { from: 'b3', to: 'c2', color: 'amber' }],
      trapFeedback: {
        e1g1: {
          message: 'WAIT! Castling allows ...c4! (`trapping your b3 Bishop with ZERO safe squares!`). Push c3 or a4 FIRST!',
          arrows: [{ from: 'c5', to: 'c4', color: 'red' }]
        },
        b1c3: {
          message: 'Trapped! After Nc3?? c4!, your b3 Bishop is completely locked in behind your own c2 pawn!',
          arrows: [{ from: 'c5', to: 'c4', color: 'red' }]
        }
      },
      hint1: 'Notice c2 blocks Bb3 from retreating! Open c2 or break Black’s b5 pawn support.',
      hint2: 'Play c3 (or a4)!',
      helperNote: 'Opening c2/h2 (`c3` or `h3`) BEFORE the enemy pawn closes the door saves tons of Bishops.'
    },

    // ================= DAY 19 =================
    {
      id: 'p2-d19-1',
      stage: 'endgame',
      kind: 'multi_move',
      botType: 'kq_mate',
      title: 'Execute King + Queen Checkmate (Live Endgame!)',
      fen: '8/8/4k3/8/8/8/1Q6/4K3 w - - 0 50',
      playerColor: 'w',
      lastMove: { from: 'd6', to: 'e6' },
      story: 'Finish King + Queen vs. King cleanly! Box Black’s King toward any edge with your Queen (a Knight’s distance away!), then walk YOUR King up to help checkmate—and never Stalemate!',
      goalText: 'Deliver Checkmate using your King and Queen together.',
      hint1: 'Queen alone can’t checkmate—shrink Black’s box (like Qc4 or Qf2/Qd4), then bring your White King forward!',
      hint2: 'Start by moving your Queen a Knight’s step away (e.g. Qc4 or Qd4) or walking your King up (Ke2), always leaving Black 1+ square until Checkmate!',
      helperNote: 'Remind the 2-step formula: 1. Box them in with Queen (no random checks!), 2. Walk your King in to help mate.'
    },
    {
      id: 'p2-d19-2',
      stage: 'endgame',
      kind: 'move',
      title: 'Queen Alone Can’t Checkmate — Bring Your King!',
      fen: '4k3/2Q5/8/8/8/8/8/4K3 w - - 0 55',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'e8' },
      story: 'Your Queen on c7 already traps Black’s King on the back rank! Beginners keep checking endlessly with the Queen here—what’s the real winning plan?',
      acceptedMoves: ['e1e2', 'e1d2', 'e1f2'],
      successMessage: 'Exactly right! Leaving Qc7 as a fence on rank 7 and marching your King up wins in 4 moves—never give pointless checks!',
      successArrows: [{ from: 'e1', to: 'e2', color: 'green' }],
      trapFeedback: {
        c7c8: {
          message: 'Qc8+ just chases Black’s King along the edge without helping! Leave Qc7 as the wall and walk YOUR King up!',
          arrows: [{ from: 'e1', to: 'e2', color: 'amber' }]
        },
        c7e7: {
          message: 'Wait—Qe7+ is NOT guarded by your King! Black’s King captures Kxe7 and it’s a Draw!',
          arrows: [{ from: 'e8', to: 'e7', color: 'red' }]
        }
      },
      hint1: 'Your Queen already traps Black’s King on the 8th rank. Don’t move the Queen!',
      hint2: 'Walk your King forward (Ke2, Kd2, or Kf2) to support the Queen!',
      helperNote: 'Once the enemy King is trapped on the edge, freeze the Queen and march your King up.'
    },
    {
      id: 'p2-d19-3',
      stage: 'endgame',
      kind: 'move',
      title: 'Don’t Give Away Your Queen Checking Without Support!',
      fen: '6k1/8/6K1/8/4Q3/8/8/8 w - - 0 60',
      playerColor: 'w',
      lastMove: { from: 'h8', to: 'g8' },
      story: 'Both your King (g6) and Queen (e4) are ready—find Checkmate in 1 move (without dropping your Queen or stalemating)!',
      acceptedMoves: ['e4e8', 'e4a8'],
      successMessage: 'Checkmate! Your King on g6 guarded f7, g7, and h7 so the Queen delivered mate along the 8th rank!',
      successArrows: [{ from: 'e4', to: 'e8', color: 'green' }],
      trapFeedback: {
        e4e7: {
          message: 'Close! Qe7+ puts Black in check, but Kh8 lets Black fight on—check if the 8th rank wins RIGHT NOW!',
          arrows: [{ from: 'e4', to: 'e8', color: 'amber' }]
        },
        e4f4: {
          message: 'Qf4 lets Black’s King step out or wait—find the 1-move Checkmate along the 8th rank!',
          arrows: [{ from: 'e4', to: 'e8', color: 'amber' }]
        }
      },
      hint1: 'Your King already seals the 7th rank (f7, g7, h7).',
      hint2: 'Deliver Checkmate on rank 8 with Qe8# or Qa8#!',
      helperNote: 'King on 6th rank + Queen on 8th rank = classic Checkmate pattern.'
    },
    {
      id: 'p2-d19-4',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'The "Knight’s Jump" Fence (No Stalemate!)',
      fen: '8/8/8/4k3/8/8/2Q5/4K3 w - - 0 50',
      playerColor: 'w',
      lastMove: { from: 'd5', to: 'e5' },
      story: 'Black’s King is in the middle on e5. The fastest clean technique is putting your Queen a Knight’s jump away from their King!',
      scanQuestion: 'Why do masters park the Queen a "Knight’s jump" away from the enemy King instead of giving random checks?',
      scanOptions: [
        'It gives Checkmate in 1',
        'It cuts off the King into a smaller box WITHOUT risking accidental stalemate or letting them run back to the center!',
        'So the King can capture it',
        'To force a draw'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! A Queen a Knight’s distance away shrinks their cage every move while still leaving them squares!',
      acceptedMoves: ['c2c4', 'c2d3', 'c2c5', 'c2f5', 'c2g6'],
      successMessage: 'Perfect technique! Putting your Queen a Knight’s move away (like Qd3 or Qc4) forces Black’s King step-by-step toward the edge.',
      successArrows: [{ from: 'c2', to: 'd3', color: 'green' }],
      trapFeedback: {
        c2c7: {
          message: 'Qc7 isn’t fencing the King in yet—shrink the cage close to e5 (like Qd3 or Qc4)!',
          arrows: [{ from: 'c2', to: 'd3', color: 'amber' }]
        }
      },
      hint1: 'Put your Queen 1 Knight’s jump away from Black’s King on e5 (like d3 or c4).',
      hint2: 'Play Qd3 or Qc4!',
      helperNote: 'The "Knight’s Move Mirror" works automatically without thinking!'
    },
    {
      id: 'p2-d19-5',
      stage: 'endgame',
      kind: 'move',
      title: 'Checkmate or Stalemate? (Finish With King + Queen!)',
      fen: '7k/8/6K1/5Q2/8/8/8/8 w - - 0 60',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'Almost done! Black’s King is on h8. Watch out: careless Queen moves to f7 or King moves to f7 Stalemate immediately!',
      acceptedMoves: ['f5f8', 'f5c8'],
      successMessage: 'Checkmate! One glance avoided the Stalemate traps on f7 and delivered clean mate on rank 8!',
      successArrows: [{ from: 'f5', to: 'f8', color: 'green' }],
      trapFeedback: {
        f5f7: {
          message: 'STALEMATE! Your Queen covers g8, g7, and h7 with zero Check—instant Draw!',
          arrows: [{ from: 'f7', to: 'g8', color: 'red' }, { from: 'f7', to: 'h7', color: 'red' }]
        },
        g6f7: {
          message: 'STALEMATE! Stepping to f7 boxes Black’s King in with ZERO legal moves and zero Check—instant Draw!',
          arrows: [{ from: 'f7', to: 'g8', color: 'red' }]
        }
      },
      hint1: 'Your King on g6 already guards g7 and h7 (and f5 covers g6). Don’t step on f7!',
      hint2: 'Deliver Checkmate along rank 8 with Qf8# or Qc8#!',
      helperNote: 'Great double-trap check: Qg6 stalemates, Qg7 drops the Queen!'
    },
    {
      id: 'p2-d19-6',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Shrink the King’s Box Toward the Edge (`No Random Checks!`)',
      fen: '8/8/3k4/8/2Q5/4K3/8/8 w - - 0 54',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'd6' },
      story: 'Black’s King stepped to d6 trying to stay near the center. Don’t give wild checks (`Qc6+??`)—shrink the box cleanly!',
      scanQuestion: 'How does stepping your King closer OR placing your Queen a Knight’s jump from d6 keep Black trapped cleanly?',
      scanOptions: [
        'Play Qa6+ or Qc6+ right away',
        'Leave Qc4 holding the fence (`it’s already a Knight’s jump from d6!`) and march YOUR King forward (`Kd4`/`Kf4`)!',
        'Run Kb1 backwards',
        'Wait passively on rank 1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Your Queen is ALREADY a Knight’s jump from d6—walk YOUR King closer (`Kd4` or `Kf4`)!',
      acceptedMoves: ['e3d4', 'e3f4', 'c4f4'],
      successMessage: 'Master King+Queen coordination! Walking your King up while your Queen locks the cage finishes cleanly!',
      successArrows: [{ from: 'e3', to: 'd4', color: 'green' }],
      trapFeedback: {
        c4a6: {
          message: 'Wait—Qa6+ lets Black’s King escape forward toward ...Kc5! Freeze Qc4 and walk YOUR King up instead!',
          arrows: [{ from: 'd6', to: 'c5', color: 'red' }]
        }
      },
      hint1: 'Your Queen on c4 already traps d6 neatly—march YOUR King closer (`or fence e4/f4`).',
      hint2: 'Play Kd4 or Kf4!',
      helperNote: 'Once Qc4 holds the Knight-mirror square, walk your King up.'
    },
    {
      id: 'p2-d19-7',
      stage: 'endgame',
      kind: 'move',
      title: 'Deliver King + Queen Mate as Black! (`Zero Stalemate!`)',
      fen: '8/8/8/8/8/1k6/4q3/K7 b - - 0 58',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'a1' },
      story: 'Play from Black’s side! Your King (`b3`) seals a2 and b2—finish White’s cornered King in 1 move without stalemating (`...Qc2`? Check!).',
      acceptedMoves: ['e2e1', 'e2d1', 'e2a2', 'e2b2'],
      successMessage: 'Checkmate! You saw both rank 1 mates and avoided the sneaky ...Qc2?? stalemate trap!',
      successArrows: [{ from: 'e2', to: 'e1', color: 'green' }],
      trapFeedback: {
        e2c2: {
          message: 'STALEMATE! ...Qc2 covers b1 and a2 while Kb3 covers b2 with ZERO Check—instant Draw!',
          arrows: [{ from: 'c2', to: 'b1', color: 'red' }, { from: 'b3', to: 'a2', color: 'red' }]
        }
      },
      hint1: 'Don’t step passively onto c2! Give Checkmate along rank 1 or next to Kb3 (`on a2/b2`)!',
      hint2: 'Play ...Qe1# (or ...Qd1# / ...Qa2# / ...Qb2#)!',
      helperNote: 'Practice finishing K+Q mates as Black too.'
    },
    {
      id: 'p2-d19-8',
      stage: 'endgame',
      kind: 'multi_move',
      botType: 'kq_mate',
      title: 'King + Queen Challenge (`From Corner Box!`)',
      fen: '7k/8/8/8/8/8/Q7/6K1 w - - 0 52',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'Black’s King is already near the corner (`Kh8`), which makes accidental stalemate TWICE as easy! Bring your King up to g6/f6 and deliver clean Checkmate!',
      goalText: 'Mate Black’s King cleanly with your Queen + King without stalemating h8!',
      hint1: 'Keep your Queen away from f7/g6 (`so Black always has g8/h7`) while walking your King up to g6 or f6!',
      hint2: 'Leave Black 1+ legal square every time you walk your King up (`e.g. Kf2-e3-f4-g5-g6`), then deliver Qf8#/Qg7#!',
      helperNote: 'Finishing near a corner demands active stalemate checking on every King step.'
    },

    // ================= DAY 20 =================
    {
      id: 'p2-d20-1',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Spot Legal’s Trap! (Don’t Take the Pinned Queen Blindly!)',
      fen: 'r2qkbnr/ppp2ppp/2np4/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5',
      playerColor: 'b',
      lastMove: { from: 'f3', to: 'e5' },
      story: 'White just played 5. Nxe5, leaving their Queen on d1 wide open to your Bishop on g4! Wait—think 2 moves ahead!',
      scanQuestion: 'What happens if you greedily capture White’s Queen with ...Bxd1??',
      scanOptions: [
        'I win a free Queen!',
        'White plays Bxf7+ Ke7 and a Knight Check Checkmate in 2! Simply recapture White’s Knight on e5 instead!',
        'I win a Rook',
        'Nothing happens'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! That’s Legal’s Mate! Taking the Queen walks straight into Bxf7+ Ke7 Nd5#—recapture White’s Knight safely!',
      acceptedMoves: ['c6e5', 'd6e5'],
      successMessage: 'Trap dodged! Capturing the Knight (Nxe5 or dxe5) leaves you up a whole piece (White’s Bishop on c4 can’t mate you now!).',
      successArrows: [{ from: 'c6', to: 'e5', color: 'green' }],
      trapFeedback: {
        g4d1: {
          message: 'Legal’s Mate trap! After ...Bxd1??, White plays Bxf7+ Ke7 Nd5# Checkmate!',
          arrows: [{ from: 'c4', to: 'f7', color: 'red' }, { from: 'c3', to: 'd5', color: 'red' }]
        }
      },
      hint1: 'NEVER take a seemingly "free" Queen when your King is uncastled and f7 is attacked by Bc4!',
      hint2: 'Recapture the Knight with Nxe5 or dxe5!',
      helperNote: 'Famous Legal’s Mate from the defender’s perspective—wins tons of games from 500 to 900.'
    },
    {
      id: 'p2-d20-2',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Punish Trying to Hold the Queen’s Gambit Pawn!',
      fen: 'rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/PP3PPP/RNBQKBNR w KQkq - 0 6',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'b5' },
      story: 'Black tried to guard their extra c4 pawn with ...b5, and just recaptured ...cxb5 leaving the a8–h1 diagonal wide open!',
      scanQuestion: 'Notice Black’s b5 pawn and a8 Rook sit along the same open diagonal. How do you win material cleanly?',
      scanOptions: [
        'Push b3',
        'Swing your Queen out along the open h1–a8 diagonal to attack Black’s trapped corner Rook!',
        'Play Nc3',
        'Push e4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Because Black’s c-pawn and d-pawn left the diagonal, your Queen immediately wins heavy material on the corner Rook!',
      acceptedMoves: ['d1f3'],
      successMessage: 'Classic Queen’s Gambit punishment! Qf3 hits Ra8 directly—Black has to give up a whole Knight (Nc6) just to save their Rook!',
      successArrows: [{ from: 'd1', to: 'f3', color: 'green' }, { from: 'f3', to: 'a8', color: 'amber' }],
      trapFeedback: {
        b2b3: {
          message: 'b3 opens things up slowly—Qf3 wins a whole piece immediately along the open a8 diagonal!',
          arrows: [{ from: 'd1', to: 'f3', color: 'amber' }]
        }
      },
      hint1: 'Look at the open f3–a8 diagonal!',
      hint2: 'Play Qf3!',
      helperNote: 'Any time your opponent pushes b5 and trades their c6 pawn, immediately scan a8–h1!'
    },
    {
      id: 'p2-d20-3',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Never Neglect Castling on an Open e-File!',
      fen: 'r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQR1K1 b kq - 5 6',
      playerColor: 'b',
      lastMove: { from: 'f1', to: 'e1' },
      story: 'White already castled and just swung their Rook to e1—lining up straight toward your uncastled King on e8!',
      scanQuestion: 'Before grabbing pawns or attacking in the center, what should Black do immediately?',
      scanOptions: [
        'Push in the center right away!',
        'Tuck your King safely to the Kingside immediately—get off the open e1–e8 Rook line!',
        'Push ...a6',
        'Move ...Ng4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never open the center when your opponent has a Rook aimed at your uncastled King. Castle first!',
      acceptedMoves: ['e8g8'],
      successMessage: 'Safe! Castling gets your King out of danger before the e-file opens up.',
      successArrows: [{ from: 'e8', to: 'g8', color: 'green' }],
      trapFeedback: {
        d7d5: {
          message: 'Careful! Opening the center with your King still on e8 lets White open the e-file straight onto your King!',
          arrows: [{ from: 'e1', to: 'e8', color: 'red' }]
        },
        a7a6: {
          message: 'Don’t waste time on edge pawns when Re1 points at your uncastled King—Castle!',
          arrows: [{ from: 'e8', to: 'g8', color: 'amber' }]
        }
      },
      hint1: 'Your King is sitting in front of White’s e1 Rook.',
      hint2: 'Castle Kingside (e8 → g8)!',
      helperNote: 'Golden opening rule: if opponent puts a Rook on the e-file, castle ASAP.'
    },
    {
      id: 'p2-d20-4',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Fried Liver / Traxler Check: Spot the Fork Backup!',
      fen: 'r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6',
      playerColor: 'w',
      lastMove: { from: 'f6', to: 'd5' },
      story: 'Earlier White attacked f7 (`Ng5 + Bc4`), and Black blocked with `...d5` then recaptured `...Nxd5??` (instead of `...Na5`)!',
      scanQuestion: 'Notice White’s Knight on g5 AND Bishop on c4 STILL point at f7! Can you sacrifice on f7 safely?',
      scanOptions: [
        'Black is completely safe',
        'Yes! Sacrificing a minor piece on f7 forces Kxf7, then a Queen check forks the exposed King AND the Knight on d5!',
        'Retreat Nf3',
        'Black wins my Bishop'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Sacrificing on f7 drags Black’s King into a Queen check fork hitting BOTH their King and the Knight on d5 (backed up by Bc4)!',
      acceptedMoves: ['g5f7'],
      successMessage: 'Fried Liver Attack! Nxf7 forces Kxf7, then Qf3+ wins back the piece with a huge attack on Black’s exposed King!',
      successArrows: [{ from: 'g5', to: 'f7', color: 'green' }, { from: 'd1', to: 'f3', color: 'amber' }],
      trapFeedback: {
        c4d5: {
          message: 'Bxd5 just trades off your strong Bishop (Qxd5) instead of attacking Black’s King on f7!',
          arrows: [{ from: 'g5', to: 'f7', color: 'amber' }]
        }
      },
      hint1: 'Attack the f7 square with your Knight to drag Black’s King into the open!',
      hint2: 'Play Nxf7!',
      helperNote: 'Shows both sides of the f7 attack (Day 5 taught defending with ...d5 ...Na5; here ...Nxd5?? fails!).'
    },
    {
      id: 'p2-d20-5',
      stage: 'vision',
      kind: 'scanner',
      title: 'Board Scan: Find Every Undefended Black Piece in a Tactical Position',
      fen: '2r2rk1/1pp1qppp/p2p4/n1b1p1B1/2B1P1n1/2NP1N1P/PPP2PP1/R2QR1K1 b - - 2 12',
      playerColor: 'b',
      targetColor: 'b',
      targetRule: 'undefended_major_minor',
      story: 'Before calculating tactics, scan which of your own Black non-pawn pieces currently have ZERO defenders. Click every undefended Black Knight, Bishop, Rook, or Queen.',
      hint1: 'Check your Queen on e7, your edge Knight on a5, and your Knight on g4!',
      hint2: 'Click Qe7 (attacked by Bg5!), Na5, and Ng4 (attacked by h3!). All 3 have ZERO defenders!',
      helperNote: 'Spotting your own undefended pieces prevents tactical accidents.',
      lastMove: { from: 'h2', to: 'h3' }
    },
    {
      id: 'p2-d20-6',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Stop the Englund Gambit Queen Check Trap!',
      fen: 'r1b1kbnr/pppp1ppp/2n5/4P3/1q3B2/5N2/PPP1PPPP/RN1QKB1R w KQkq - 3 5',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'b4' },
      story: 'After `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4`, Black just played `4...Qb4+` forking your King (`e1`), `Bf4`, AND `b2` (`Wait—4...Qb4+` is one of the trappiest openings under 1000 Elo!).',
      scanQuestion: 'Notice your d1 Queen isn’t defending b2 AND Bf4 is attacked! Which move saves BOTH safely without dropping your Rook?',
      scanOptions: [
        'Block check with Qd2 (`letting ...Qxb2!`)',
        'Drop your f4 Bishop BACK to d2 (`Bd2!`)! It blocks Check, saves the Bishop, AND protects everything cleanly!',
        'Block check with Nc3 (`dropping b2!`)',
        'Block with c3 (`dropping b2!`)'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Retreating `Bd2` answers Check AND saves the attacked Bishop (`keeping b2 safe—and if 5...Qxb2, 6. Bc3! wins Black’s Queen trap cleanly!`). Playing `Nc3` or `Qd2` right away hangs b2 awkwardly!',
      acceptedMoves: ['f4d2'],
      successMessage: 'Englund Gambit crushed! Retreating Bd2 saves your Bishop, stops Check, and prepares Bc3 if Black grabs b2!',
      successArrows: [{ from: 'f4', to: 'd2', color: 'green' }],
      trapFeedback: {
        d1d2: {
          message: 'Careful! After Qd2?? Qxb2!, Black attacks Ra1—and unlike after Bd2, you don’t have Bc3!',
          arrows: [{ from: 'b4', to: 'b2', color: 'red' }]
        },
        b1c3: {
          message: 'Careful! After Nc3?? Qxb2, Black wins b2 while harassing your Knight (`whereas Bd2 prepares Bc3 immediately!`)!',
          arrows: [{ from: 'b4', to: 'b2', color: 'red' }]
        }
      },
      hint1: 'Block the check using the piece that was ALSO attacked on f4!',
      hint2: 'Play Bd2!',
      helperNote: 'Golden anti-Englund move: Bd2!'
    },
    {
      id: 'p2-d20-7',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Punish Greedy Castling Into a Pin (`Nd5 Pile-Up!`)',
      fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p1B1/2B1P3/2NP1N2/PPP2PPP/R2Q1RK1 w - - 4 8',
      playerColor: 'w',
      lastMove: { from: 'e8', to: 'g8' },
      story: 'Black castled into a pin (`Bg5` pins `Nf6` to `Qd8`) without kicking your g5 Bishop first (`...h6`). Punish that pin right now!',
      scanQuestion: 'Why is leaping `c3 → d5` so painful for Black here?',
      scanOptions: [
        'It drops the Knight for nothing',
        'It stacks a SECOND attacker onto Black’s pinned f6 Knight—if Black takes `...Nxd5`, `Bxd8` wins their Queen (`and otherwise Nxf6+ shatters Kg8`!)!',
        'It threatens back-rank mate immediately',
        'Black takes on d5 cleanly'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Put Pressure on the Pinned Piece (`Nd5` piles straight onto pinned Nf6)!',
      acceptedMoves: ['c3d5'],
      successMessage: 'Classic 700-Elo middlegame punishment! Black can’t take on d5 (`...Nxd5?? Bxd8`) and Nxf6+ blasts open their King!',
      successArrows: [{ from: 'c3', to: 'd5', color: 'green' }, { from: 'd5', to: 'f6', color: 'amber' }],
      trapFeedback: {
        g5f6: {
          message: 'Never release a pin for free (`Bxf6 Qxf6` just helps Black untangle)! Pile Nd5 onto the pinned piece first!',
          arrows: [{ from: 'c3', to: 'd5', color: 'amber' }]
        }
      },
      hint1: 'Add a second attacker onto the pinned f6 Knight (`don’t trade Bg5 early!`).',
      hint2: 'Play Nd5!',
      helperNote: 'Nd5 vs pinned Nf6 (`after ...O-O`) wins tons of games from 600 to 1000.'
    },
    {
      id: 'p2-d20-8',
      stage: 'defense',
      kind: 'move',
      title: 'Defend f7 Cleanly Against Traxler / Knight-Fork Tricks!',
      fen: 'r1bqk2r/ppppbppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4',
      playerColor: 'b',
      lastMove: { from: 'f3', to: 'g5' },
      story: 'White jumped Ng5 attacking f7 twice (`Bc4 + Ng5`)! Your Bishop is already on e7, so castling puts Rf8 + Kg8 guarding f7 cleanly—or cut Bc4 off with ...d5!',
      acceptedMoves: ['e8g8', 'd7d5'],
      successMessage: 'Safe opening reaction! Castling O-O (putting Rook + King on f7 and tucking Ke8 away) or blocking with ...d5 completely neutralizes Ng5!',
      successArrows: [{ from: 'e8', to: 'g8', color: 'green' }],
      trapFeedback: {
        h7h6: {
          message: 'WHOOPS! ...h6 walks straight into Nxf7 (`taking your Queen on d8 if Rook sits trapped—or shattering f7!`)!',
          arrows: [{ from: 'g5', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Either tuck your King away behind Rf8 (`Castle!`) or slam the c4–f7 diagonal shut with a center pawn!',
      hint2: 'Play O-O (or ...d5)!',
      helperNote: 'With ...Be7 already played, O-O is super fast and safe against Ng5.'
    },

    // ================= DAY 21 =================
    {
      id: 'p2-d21-1',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Counter-Attack With Check! (The In-Between Move)',
      fen: 'r1b2rk1/ppp1qppp/8/n2N4/2B5/8/PPP2PPP/R1BQ1RK1 w - - 2 12',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'a5' },
      story: 'Black moved ...Na5 attacking your c4 Bishop. Beginners automatically retreat Bb3! Always check if their last move stopped guarding something HUGE!',
      scanQuestion: 'When Black’s Knight jumped from c6 to a5, what did it stop defending?',
      scanOptions: [
        'Move my c4 Bishop back immediately',
        'Moving ...Na5 stopped guarding e7! Your d5 Knight can capture Black’s Queen WITH Check!',
        'Push h3',
        'Trade Rooks'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never auto-retreat when attacked—first check if you have a bigger counter-attack (especially with Check)!',
      acceptedMoves: ['d5e7'],
      successMessage: 'Brilliant counter-attack! Nxe7+ wins Black’s entire Queen with Check—who cares about the c4 Bishop when you win a Queen!',
      successArrows: [{ from: 'd5', to: 'e7', color: 'green' }],
      trapFeedback: {
        c4b3: {
          message: 'You saved your 3-point Bishop, missing a FREE 9-point Queen on e7 (Nxe7+)!',
          arrows: [{ from: 'd5', to: 'e7', color: 'amber' }]
        },
        c4e2: {
          message: 'Be2 saves your Bishop, missing Nxe7+ winning Black’s Queen!',
          arrows: [{ from: 'd5', to: 'e7', color: 'amber' }]
        }
      },
      hint1: 'Notice where Black’s Queen is sitting—and remember c6 used to guard e7!',
      hint2: 'Play Nxe7+!',
      helperNote: 'Golden 700-Elo habit: before running away from an attack, check if your opponent left something bigger undefended!'
    },
    {
      id: 'p2-d21-2',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Block an Attack While Developing!',
      fen: 'rnbqkbnr/pppp1ppp/8/8/3QP3/8/PPP2PPP/RNB1KBNR b KQkq - 0 3',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'd4' },
      story: 'White recaptured on d4 with their Queen early.',
      scanQuestion: 'How can you develop a piece AND force White’s Queen to waste a move retreating?',
      scanOptions: [
        'Push a6 or c6 passively',
        'Develop a Knight out toward the center while immediately attacking the exposed White Queen!',
        'Push ...d5 slowly',
        'Move the King'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Developing while attacking an early Queen gains free time ("developing with tempo").',
      acceptedMoves: ['b8c6'],
      successMessage: 'Strong move! ...Nc6 brings a Knight to its best square and forces White’s Queen to waste another move moving again.',
      successArrows: [{ from: 'b8', to: 'c6', color: 'green' }, { from: 'c6', to: 'd4', color: 'amber' }],
      trapFeedback: {
        d7d5: {
          message: 'Watch out! White plays Qxd5 (or exd5) winning a free pawn because d5 only has 1 defender (Qd8) vs 2 attackers!',
          arrows: [{ from: 'd4', to: 'd5', color: 'red' }]
        },
        f8c5: {
          message: 'Wait—check d4! White’s Queen on d4 captures your Bishop on c5 for free (Qxc5)!',
          arrows: [{ from: 'd4', to: 'c5', color: 'red' }]
        }
      },
      hint1: 'Develop your Queenside Knight to attack d4!',
      hint2: 'Play ...Nc6!',
      helperNote: 'Check ...Bc5?? — beginners constantly drop a Bishop to Qxc5 in this exact spot!'
    },
    {
      id: 'p2-d21-3',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Stop Tunnel Vision — Mate Threat Comes First!',
      fen: '6k1/pb3ppp/np6/8/2Q5/7q/PP3PPP/5RK1 w - - 0 25',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'h3' },
      story: 'Black has an undefended Knight on a6 right next to your Queen—BUT Black just moved Qh3!',
      scanQuestion: 'What happens if you get tunnel vision and grab the free Knight (Qxa6??)?',
      scanOptions: [
        'I win a free Knight!',
        'Black plays Qxg2# Checkmate! (Queen on h3 + Bishop on b7 hit g2!) Stop mate first!',
        'I deliver Back-Rank Mate',
        'Black loses their Bishop'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Stopping a Checkmate threat ALWAYS beats grabbing a free Knight! Block the b7–g2 diagonal safely.',
      acceptedMoves: ['g2g3', 'f2f3'],
      successMessage: 'Great discipline! Blocking with g3 (or f3) stops Qxg2# cleanly—and that Knight on a6 isn’t going anywhere!',
      successArrows: [{ from: 'g2', to: 'g3', color: 'green' }],
      trapFeedback: {
        c4a6: {
          message: 'Tunnel vision! While you grabbed a Knight on a6, Black played Qxg2# Checkmate!',
          arrows: [{ from: 'h3', to: 'g2', color: 'red' }, { from: 'b7', to: 'g2', color: 'red' }]
        }
      },
      hint1: 'Stop Qxg2# first—that Knight on a6 can wait!',
      hint2: 'Play g3 or f3!',
      helperNote: '600–800 players lose winning games because they grab a free piece instead of stopping mate!'
    },
    {
      id: 'p2-d21-4',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Escape a Fork by Checking First!',
      fen: 'r4rk1/pppq1ppp/2n5/4p3/3N1B2/8/PPP2PPP/R2QR1K1 w - - 0 14',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'e5' },
      story: 'Black just pushed ...e5, forking BOTH your Knight on d4 and Bishop on f4! Most beginners think they’re forced to lose a piece.',
      scanQuestion: 'Instead of rescuing one piece and losing the other, what counter-attack saves BOTH?',
      scanOptions: [
        'Nothing — I have to lose a piece',
        'Capture Black’s Knight in front of their Queen (attacking their Queen!) or take on e5 so they never get time to finish the fork!',
        'Retreat Bg3',
        'Retreat Nb3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Before accepting a fork loss, check if you can capture an enemy piece while attacking something BIGGER (like their Queen)!',
      acceptedMoves: ['d4c6', 'f4e5'],
      successMessage: 'Great escape! Nxc6 attacks Black’s Queen (after Qxc6 Bxe5, you actually WIN a pawn!)—and Bxe5 works too thanks to your Rook on e1!',
      successArrows: [{ from: 'd4', to: 'c6', color: 'green' }, { from: 'c6', to: 'd7', color: 'amber' }],
      trapFeedback: {
        f4g3: {
          message: 'Bg3 retreats, letting Black capture Nxd4 and lose a whole Knight!',
          arrows: [{ from: 'c6', to: 'd4', color: 'red' }]
        },
        d4b3: {
          message: 'Nb3 retreats, letting Black play exf4 winning your Bishop for free!',
          arrows: [{ from: 'e5', to: 'f4', color: 'red' }]
        }
      },
      hint1: 'Don’t just retreat! Notice Black’s c6 Knight sits right in front of their Queen on d7 (or look at e5).',
      hint2: 'Play Nxc6 (attacks the Queen!) or Bxe5!',
      helperNote: 'Whenever two of your pieces are forked, ALWAYS check for counter-attacks or captures with tempo!'
    },
    {
      id: 'p2-d21-5',
      stage: 'cct',
      kind: 'choice_then_move',
      title: 'Spot the Hidden Knight Fork Before It Lands!',
      fen: 'r4rk1/ppp2ppp/8/8/1n6/2N5/PP3PPP/R3R1K1 w - - 0 18',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'b4' },
      story: 'Black’s Knight just hopped to b4. Beginners ignore it—until the next move!',
      scanQuestion: 'What is Black’s Knight on b4 threatening to play next turn?',
      scanOptions: [
        'Nothing — it’s harmless on the side',
        'It threatens ...Nc2! Forking BOTH my Rook on a1 AND my Rook on e1!',
        'Checkmate in 1',
        'It attacks my Knight on c3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Neither Ra1 nor Re1 defends c2 right now—cover c2 or move a Rook off the fork!',
      acceptedMoves: ['e1e2', 'e1c1', 'a1c1', 'a1d1'],
      successMessage: 'Fork canceled! Stepping Rc1 (or Re2 / Rd1) gets your Rook out of the fork AND defends c2 cleanly.',
      successArrows: [{ from: 'e1', to: 'c1', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'Classic blunder! You tried to chase the Knight with a3, EXCEPT Black ignores a3 and plays ...Nc2 anyway, forking both Rooks!',
          arrows: [
            { from: 'b4', to: 'c2', color: 'red' },
            { from: 'c2', to: 'a1', color: 'red' },
            { from: 'c2', to: 'e1', color: 'red' }
          ]
        },
        h2h3: {
          message: 'h3 ignores c2—Black plays ...Nc2 forking both Rooks!',
          arrows: [{ from: 'b4', to: 'c2', color: 'red' }]
        }
      },
      hint1: 'Notice that pushing a3 does NOT stop ...Nc2!',
      hint2: 'Defend c2 or move one of the Rooks (like Rac1, Rad1, or Re2)!',
      helperNote: 'Playing a3 against a fork threat is one of the top 600-Elo mistakes.'
    },
    {
      id: 'p2-d21-6',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Counter-Attack With Tempo (`Check + Capture!`)',
      fen: 'r1bqkbnr/pp3ppp/2n1p3/6B1/N1P1P3/8/PP3PPP/R2QKBNR b KQkq - 2 6',
      playerColor: 'b',
      lastMove: { from: 'c3', to: 'a4' },
      story: 'White just hopped their c3 Knight out to the edge on a4! Before advancing slowly, check how `...Qa5+` attacks TWO things cleanly!',
      scanQuestion: 'After `1...Qa5+` (Check!), why can’t White save their a4 Knight?',
      scanOptions: [
        'White plays Nc3 blocking everything',
        'There’s NO piece left to guard a4! Whether White blocks with Bd2, Qd2, or b4, your Queen grabs Na4 (`or Bxb4+`) next turn!',
        'White plays Qxa4',
        'Black gets forked on c7'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! White’s Queen/Bishop blocks on d2 don’t reach `a4` (`and Nc3 just moved to a4!`)—your Queen Check wins a free piece!',
      acceptedMoves: ['d8a5'],
      successMessage: 'Slick Queen Check fork! ...Qa5+ hits White’s King AND wins the stranded a4 Knight on the very next move!',
      successArrows: [
        { from: 'd8', to: 'a5', color: 'green' },
        { from: 'a5', to: 'e1', color: 'amber' },
        { from: 'a5', to: 'a4', color: 'amber' }
      ],
      trapFeedback: {
        f8b4: {
          message: 'Wait—check ...Bb4+! White blocks cleanly with c3 or Bd2 without losing anything yet! Give Check with YOUR QUEEN (`hitting a4 too`)!',
          arrows: [{ from: 'd8', to: 'a5', color: 'amber' }]
        }
      },
      hint1: 'Give Check along the a5–e1 diagonal while eyeing White’s edge Knight on a4!',
      hint2: 'Play ...Qa5+!',
      helperNote: 'Edge Knights on a4/h4/a5/h5 constantly fall to `...Qa5+` / `Qa4+` / `Qh5+` double attacks.'
    },
    {
      id: 'p2-d21-7',
      stage: 'defense',
      kind: 'move',
      title: 'In-Between Check (`Zwischenzug!`) Saves & Wins!',
      fen: '2r2rk1/pp2qppp/8/8/4Q3/2n5/PP3PPP/2R1R1K1 w - - 0 22',
      playerColor: 'w',
      lastMove: { from: 'd5', to: 'c3' },
      story: 'Black’s Knight just captured on c3 (`...Nxc3`), directly attacking YOUR Queen on e4! Most players take `Rxc3??` back right away (`walking into ...Qxe4!`) or run their Queen away—check Black’s Queen first!',
      acceptedMoves: ['e4e7'],
      successMessage: 'Brilliant counter-attack! Instead of recapturing Nxc3 (`Rxc3?? Qxe4!`) or retreating down a piece, Qxe7 wins Black’s entire undefended Queen (`and after 1...Rxc1, 2. Qxf8+! Kxf8 3. Rxc1 leaves you up a whole Rook`)!',
      successArrows: [{ from: 'e4', to: 'e7', color: 'green' }],
      trapFeedback: {
        c1c3: {
          message: 'Trap! After Rxc3??, Black plays ...Qxe4! (`2. Rxe4 Rxc3`), leaving you DOWN material! Counter-attack Black’s Queen on e7 FIRST!',
          arrows: [{ from: 'e7', to: 'e4', color: 'red' }]
        },
        b2c3: {
          message: 'Blunder! bxc3?? drops your ENTIRE Queen to ...Qxe4!',
          arrows: [{ from: 'e7', to: 'e4', color: 'red' }]
        }
      },
      hint1: 'Don’t auto-recapture on c3 (`...Qxe4` takes your Queen!)—notice Black’s e7 Queen has 0 defenders!',
      hint2: 'Play Qxe7!',
      helperNote: 'Never recapture automatically when YOUR Queen is under attack (`look for a bigger capture on the opponent’s Queen first!`).'
    },
    {
      id: 'p2-d21-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Defense Contrast: No Counter-Attack Exists — Calmly Retreat!',
      fen: 'r2q1rk1/pp2bppp/2np1n2/4p3/2B1P1b1/2NP1N1P/PPP2PP1/R1BQ1RK1 b - - 0 8',
      playerColor: 'b',
      lastMove: { from: 'h2', to: 'h3' },
      story: 'White just pushed h3 attacking your g4 Bishop! Always check FIRST whether a real counter-attack exists (`...h5??` drops g4 cleanly!)—and if none works, retreat calmly!',
      scanQuestion: 'Does trying a cheeky "counter-attack" (`...h5??` or `...Nd4?`) save your Bishop here?',
      scanOptions: [
        'Yes — ...h5 traps White’s Knight',
        'No! After ...h5?? White simply takes hxg4 (`nothing stops it!`)—and after ...Nd4?? White takes hxg4 too! Just retreat ...Bh5 or ...Be6!',
        'Black has ...Qd7#',
        'It forces a Draw'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Check if a counter-attack actually works; if not (`hxg4` wins cleanly!), pull your attacked Bishop back safely!',
      acceptedMoves: ['g4h5', 'g4e6', 'g4d7'],
      successMessage: 'Mature defense! Pulling Bh5 (or Be6/Bd7) saves your Bishop calmly instead of falling for fake counter-tricks.',
      successArrows: [{ from: 'g4', to: 'h5', color: 'green' }],
      trapFeedback: {
        h7h5: {
          message: 'Blunder! White simply captures hxg4 winning your Bishop (and after ...hxg4 Ng5, your h-pawn wasn’t safe either)!',
          arrows: [{ from: 'h3', to: 'g4', color: 'red' }]
        },
        c6d4: {
          message: 'Fake counter-attack! After ...Nd4?? hxg4!, Black loses a whole Bishop (`...Nxg4` still drops a piece after `Nxd4`)! Retreat cleanly!',
          arrows: [{ from: 'h3', to: 'g4', color: 'red' }]
        }
      },
      hint1: 'Verify whether any counter-attack actually protects g4—if not, simply retreat your Bishop!',
      hint2: 'Play ...Bh5, ...Be6, or ...Bd7!',
      helperNote: '600→800 skill is checking BOTH counter-attacks AND knowing when to calmly retreat.'
    },

    // ================= DAY 22 =================
    {
      id: 'p2-d22-1',
      stage: 'tactics',
      kind: 'move',
      title: 'Checkpoint 1: Spot the Discovered Check + Queen Win',
      fen: '3k4/ppp2ppp/8/6q1/3B4/8/PPP2PPP/3R2K1 w - - 0 24',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'g5' },
      story: 'Black moved their Queen to g5 while their King sits on d8 behind your d4 Bishop!',
      acceptedMoves: ['d4e3', 'd4f6'],
      successMessage: 'Brilliant! Be3+ (or the even deadlier Double Check Bf6++!) uncovers Check from your d1 Rook AND attacks Black’s Queen on g5!',
      successArrows: [
        { from: 'd4', to: 'e3', color: 'green' },
        { from: 'd1', to: 'd8', color: 'amber' },
        { from: 'e3', to: 'g5', color: 'amber' }
      ],
      trapFeedback: {
        d4a7: {
          message: 'Bxa7 only grabs a pawn instead of winning Black’s Queen with Discovered Check!',
          arrows: [{ from: 'd4', to: 'e3', color: 'amber' }]
        }
      },
      hint1: 'Move your d4 Bishop to uncover Check from Rd1 AND attack Qg5!',
      hint2: 'Play Be3+ (or Bf6++)!',
      helperNote: 'Both Be3+ and Bf6++ win Black’s Queen.'
    },
    {
      id: 'p2-d22-2',
      stage: 'tactics',
      kind: 'move',
      title: 'Checkpoint 2: Remove the Defender of Back-Rank Mate',
      fen: '3k4/3q1ppp/5n2/6B1/8/8/PPP2PPP/3R2K1 w - - 0 25',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'f6' },
      story: 'Black’s Queen on d7 is pinned to their King on d8 by your d1 Rook—and ONLY Nf6 guards the Queen!',
      acceptedMoves: ['g5f6'],
      successMessage: 'Devastating! Bxf6+ removes the Queen’s only defender WITH Check (so Qd7 can’t escape!), and next move Rxd7 wins the Queen!',
      successArrows: [{ from: 'g5', to: 'f6', color: 'green' }, { from: 'd1', to: 'd7', color: 'amber' }],
      trapFeedback: {
        d1d7: {
          message: 'Too soon! Black’s Knight on f6 recaptures your Rook (Nxd7)! Remove the f6 defender first!',
          arrows: [{ from: 'f6', to: 'd7', color: 'red' }]
        }
      },
      hint1: 'Remove the ONLY piece defending Black’s pinned Queen on d7!',
      hint2: 'Play Bxf6+!',
      helperNote: 'Combines Pin + Removing the Defender With Check!'
    },
    {
      id: 'p2-d22-3',
      stage: 'tactics',
      kind: 'move',
      title: 'Checkpoint 3: Spot the Noah’s Ark Trap',
      fen: 'r3kbnr/3b1ppp/p7/1pppP3/8/1B6/PPP2PPP/RNBQK2R b KQkq - 0 10',
      playerColor: 'b',
      lastMove: { from: 'e4', to: 'e5' },
      story: 'White’s Bishop sits on b3 facing your pawn storm (a6, b5, c5). Lock in the Bishop completely (the famous Noah’s Ark Trap)!',
      acceptedMoves: ['c5c4'],
      successMessage: 'Classic trap! Pushing ...c4 leaves White’s b3 Bishop with ZERO safe squares (a4 and c4 are guarded by b5, and a2/c2 are blocked by White’s own pawns)!',
      successArrows: [{ from: 'c5', to: 'c4', color: 'green' }, { from: 'b5', to: 'a4', color: 'amber' }],
      trapFeedback: {
        b5b4: {
          message: 'Wait—pushing ...b4 drops the guard on c4, letting White play c3 or Ba4! Push the c-pawn instead!',
          arrows: [{ from: 'c5', to: 'c4', color: 'amber' }]
        },
        a6a5: {
          message: 'Too slow! Attack b3 right now before White plays c3 to escape to c2!',
          arrows: [{ from: 'c5', to: 'c4', color: 'amber' }]
        }
      },
      hint1: 'Attack the b3 Bishop right now before White makes space on c2!',
      hint2: 'Play ...c4!',
      helperNote: 'Classic Noah’s Ark Trap from Day 18/22!'
    },
    {
      id: 'p2-d22-4',
      stage: 'tactics',
      kind: 'move',
      title: 'Checkpoint 4: 2-Move Reply Check (Don’t Take the Bait!)',
      fen: '4r1k1/p4ppp/3p4/8/8/8/P4PPP/3R2K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'e8' },
      story: 'Black’s d6 pawn is undefended—check what Black plays AFTER Rxd6 before moving your Rook!',
      acceptedMoves: ['h2h3', 'g2g3', 'f2f3', 'g1f1'],
      successMessage: 'Discipline! You checked Black’s reply (Re1#) and made an escape square first.',
      successArrows: [{ from: 'e8', to: 'e1', color: 'amber' }],
      trapFeedback: {
        d1d6: {
          message: 'Back-rank mate! Moving Rd1 off rank 1 allows Re1# Checkmate!',
          arrows: [{ from: 'e8', to: 'e1', color: 'red' }]
        }
      },
      hint1: 'Always check what your Rook was guarding before taking a pawn!',
      hint2: 'Push h3/g3 or play Kf1.',
      helperNote: 'Tests 2-move prophylaxis.'
    },
    {
      id: 'p2-d22-5',
      stage: 'endgame',
      kind: 'move',
      title: 'Checkpoint 5: Finish King + Queen Mate Cleanly',
      fen: '6k1/8/6K1/8/4Q3/8/8/8 w - - 0 60',
      playerColor: 'w',
      lastMove: { from: 'h8', to: 'g8' },
      story: 'Deliver Checkmate in 1 move using your King and Queen together!',
      acceptedMoves: ['e4e8', 'e4a8'],
      successMessage: 'Checkmate! Phase 2 (600–800) Complete—ready for Phase 3 (800–1000)!',
      successArrows: [{ from: 'e4', to: 'e8', color: 'green' }],
      trapFeedback: {
        e4e7: {
          message: 'Not mate yet—Kh8 stays alive. Find Checkmate in 1 on the 8th rank!',
          arrows: [{ from: 'e4', to: 'e8', color: 'amber' }]
        },
        e4f4: {
          message: 'Find the 1-move Checkmate along rank 8!',
          arrows: [{ from: 'e4', to: 'e8', color: 'amber' }]
        }
      },
      hint1: 'Your King on g6 seals rank 7.',
      hint2: 'Play Qe8# or Qa8#!',
      helperNote: 'Clean end to Phase 2.'
    },
    {
      id: 'p2-d22-6',
      stage: 'tactics',
      kind: 'move',
      title: 'Checkpoint 6: Spot the Double Check + Queen Win',
      fen: '3k4/ppp2ppp/8/6q1/3N4/8/PPP2PPP/3R2K1 w - - 0 24',
      playerColor: 'w',
      lastMove: { from: 'f6', to: 'g5' },
      story: 'Checkpoint 6/8: Black’s f7 pawn guards e6 (`and Queen on g5 covers e6 too`)! Find the unstoppable Double Check that wins Black’s Queen!',
      acceptedMoves: ['d4e6'],
      successMessage: 'Master Double Check! Neither fxe6 nor Qxe6 is legal during Double Check (`Rd1 + Ne6`)—Black’s King must move and drop Qg5!',
      successArrows: [
        { from: 'd4', to: 'e6', color: 'green' },
        { from: 'd1', to: 'd8', color: 'amber' },
        { from: 'e6', to: 'g5', color: 'amber' }
      ],
      trapFeedback: {
        d4f5: {
          message: 'Only a single discovered check (`g5` stays guarded or `f5` lets Black block with ...Qd5 / ...Kc8? Better: ...Qd2!). Jump directly where BOTH your Rook and Knight check AND hit Qg5!',
          arrows: [{ from: 'd4', to: 'e6', color: 'amber' }]
        }
      },
      hint1: 'Notice what sits behind Nd4 (`Rd1→Kd8`). Land your Knight where it ALSO checks Kd8 AND hits Qg5!',
      hint2: 'Play Ne6++!',
      helperNote: 'Double Check breaks BOTH pawn guards and Queen guards at the same time!'
    },
    {
      id: 'p2-d22-7',
      stage: 'tactics',
      kind: 'move',
      title: 'Checkpoint 7: Break the Overloaded Guard (Black Side!)',
      fen: '2r3k1/pp3ppp/3b4/8/5B2/8/PP1Q1PPP/2R2RK1 b - - 0 22',
      playerColor: 'b',
      lastMove: { from: 'a1', to: 'c1' },
      story: 'Checkpoint 7/8: White’s Queen on d2 is overloaded defending BOTH the c1 Rook AND the f4 Bishop! Take the right target FIRST!',
      acceptedMoves: ['d6f4'],
      successMessage: 'Clinical overload tactic! After ...Bxf4, if White plays Qxf4 then ...Rxc1+ wins an entire Rook (`and otherwise you win a free Bishop`)!',
      successArrows: [{ from: 'd6', to: 'f4', color: 'green' }, { from: 'c8', to: 'c1', color: 'amber' }],
      trapFeedback: {
        c8c1: {
          message: 'Wait—after ...Rxc1 Qxc1!, White’s Queen STILL defends f4 along c1–f4 (`0` material won)! Take ...Bxf4 FIRST!',
          arrows: [{ from: 'd6', to: 'f4', color: 'amber' }]
        }
      },
      hint1: 'Take the smaller guarded piece first so White’s Queen gets dragged off the c1 Rook!',
      hint2: 'Play ...Bxf4!',
      helperNote: 'Phase 2 overload checkpoint.'
    },
    {
      id: 'p2-d22-8',
      stage: 'vision',
      kind: 'scanner',
      title: 'Checkpoint 8: Scan Every Attacked White Piece Before Phase 3',
      fen: 'r2q1rk1/1pp1bppp/p1np1n2/4p3/2B1P1b1/2NP1N2/PPPQ1PPP/R3R1K1 w - - 2 10',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'attacked_any',
      story: 'Checkpoint 8/8: Click EVERY White piece or pawn currently under direct attack by Black before moving.',
      hint1: 'Scan Black’s c6 Knight, f6 Knight, and g4 Bishop across all ranks and diagonals.',
      hint2: 'Click Nf3 (`attacked by Bg4`) and your e4 pawn (`attacked by both Nc6 and Nf6`)!',
      helperNote: 'Final Phase 2 board-vision check.'
    }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DRILLS_P2;
  } else {
    root.DRILLS_P2 = DRILLS_P2;
  }
})(typeof window !== 'undefined' ? window : globalThis);
