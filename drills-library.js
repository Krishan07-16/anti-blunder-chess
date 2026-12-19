/* Anti-Blunder Chess - Practice Library Exclusive Bonus Drills (36 Non-Course Puzzles) */
(function (root) {
  const DRILLS_LIBRARY = [
    // ================= STAGE 1: VISION (6 FRESH DRILLS) =================
    {
      id: 'lib-vis-1',
      stage: 'vision',
      kind: 'scanner',
      title: 'Bonus Scan: Find Undefended Black Pieces',
      fen: 'r3k2r/ppp1qppp/2np1n2/4p3/1bB1P1b1/2NP1N2/PPP2PPP/R1BQ1RK1 w kq - 2 7',
      playerColor: 'w',
      targetColor: 'b',
      targetRule: 'undefended_major_minor',
      story: 'Scan Black’s entire half of the board! Click every non-pawn Black piece (Knight, Bishop, Rook, Queen) that has ZERO defenders right now.',
      hint1: 'Check BOTH corner Rooks on a8 and h8 now that Black’s Queen moved to e7 (and double-check whether anything guards b4!).',
      hint2: 'Ra8 and Rh8 each have 0 defenders! (Qe7 defends b4; Nc6, Nf6, Qe7, and Bg4 are all protected.)',
      helperNote: 'Spot both exposed Bishops and unguarded corner Rooks once a Queen moves off d8.'
    },
    {
      id: 'lib-vis-2',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Notice the Exposed Queen on h4!',
      fen: 'rnb1k1nr/pppp1ppp/8/4p3/1bB1P2q/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'h4' },
      story: 'Black threw their Queen out to h4 hoping for cheap tricks on e4 or f2. Stop and scan before playing anything defensive!',
      scanQuestion: 'How many Black pieces are defending the Queen on h4?',
      scanOptions: [
        'ZERO defenders — h4 is completely unprotected!',
        '1 defender — Black’s Bishop guards h4',
        '1 defender — the h7 pawn guards h4',
        'White is in trouble and must defend e4'
      ],
      correctScanIndex: 0,
      scanExplain: 'Correct! Zero Black pieces defend h4, and your Knight on f3 directly sees that square!',
      acceptedMoves: ['f3h4'],
      successMessage: 'Boom! Nxh4 captures Black’s entire Queen (9 points) for free.',
      successArrows: [{ from: 'f3', to: 'h4', color: 'green' }],
      trapFeedback: {
        d2d3: {
          message: 'Wait — you defended e4 quietly when Black’s Queen was completely free on h4!',
          arrows: [{ from: 'f3', to: 'h4', color: 'amber' }]
        }
      },
      hint1: 'Check where your f3 Knight can jump!',
      hint2: 'Capture the Queen with Nxh4.',
      helperNote: 'Always scan opponent Queen moves for 0 defenders.'
    },
    {
      id: 'lib-vis-3',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Long-Diagonal Corner Rook Radar',
      fen: 'rn1qk2r/p1pp1p1p/5np1/1p6/3P4/2N3P1/PPP1PPBP/R1BQK1NR w KQkq - 0 7',
      playerColor: 'w',
      lastMove: { from: 'b7', to: 'b5' },
      story: 'Black just pushed their pawn off b7 to b5! Look all the way from g2 across the long diagonal.',
      scanQuestion: 'What valuable corner piece did ...b5 just leave completely exposed?',
      scanOptions: [
        'Nothing — b5 just attacks slowly',
        'The Black Rook on a8! Pushing ...b5 unblocked the g2–a8 diagonal!',
        'My Bishop on g2 is trapped',
        'Black’s Queen on d8 is hanging'
      ],
      correctScanIndex: 1,
      scanExplain: 'Spot on! Corner Bishops on g2/b2 fire across 7 squares cleanly whenever b7/g7 pawns move!',
      acceptedMoves: ['g2a8'],
      successMessage: 'Sniper vision! Bxa8 takes a clean free Rook (5 points).',
      successArrows: [{ from: 'g2', to: 'a8', color: 'green' }],
      trapFeedback: {
        e2e4: {
          message: 'Playing e4 misses the completely free corner Rook on a8!',
          arrows: [{ from: 'g2', to: 'a8', color: 'amber' }]
        }
      },
      hint1: 'Look at your Bishop on g2 and trace diagonally to a8.',
      hint2: 'Play Bxa8!',
      helperNote: 'Fianchetto Bishops love open corner diagonals.'
    },
    {
      id: 'lib-vis-4',
      stage: 'vision',
      kind: 'scanner',
      title: 'Bonus Scan: Which White Pieces or Pawns Are Under Attack?',
      fen: 'r1bq1rk1/ppp2ppp/3p1n2/4p3/1bBnP3/2NP1N2/PPP1QPPP/R1B2RK1 w - - 3 8',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'attacked_any',
      story: 'Black jumped ...Nd4 into the center alongside ...Bb4! Before replying, click EVERY White piece or pawn currently attacked by Black.',
      hint1: 'Look at Black’s Knight on d4 (center forks!), Black’s Bishop on b4, and Nf6 eyeing e4.',
      hint2: 'Nd4 attacks Qe2, Nf3, and c2! Plus Bb4 attacks Nc3 and Nf6 attacks e4 (5 targets total).',
      helperNote: 'Notice a single central Knight attacks up to 8 squares at once.'
    },
    {
      id: 'lib-vis-5',
      stage: 'vision',
      kind: 'move',
      title: 'Spot the Free Bishop Left on c5',
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2BPP3/5N2/PPP2PPP/RNBQK2R w KQkq - 0 4',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'c5' },
      story: 'Black developed ...Bc5 forgetting that your d4 pawn is already eyeing c5!',
      acceptedMoves: ['d4c5'],
      successMessage: 'Clean free Bishop! Always look at what enemy pieces just walked onto squares attacked by your pawns.',
      successArrows: [{ from: 'd4', to: 'c5', color: 'green' }],
      trapFeedback: {
        b1c3: {
          message: 'Nc3 develops nicely, but Black left a FREE Bishop sitting on c5!',
          arrows: [{ from: 'd4', to: 'c5', color: 'amber' }]
        }
      },
      hint1: 'Look at your d4 pawn — what enemy piece did it just attack?',
      hint2: 'Play dxc5!',
      helperNote: 'Pawn captures are easy to overlook when planning piece development.'
    },
    {
      id: 'lib-vis-6',
      stage: 'vision',
      kind: 'choice_then_move',
      title: 'Don’t Fear a Queen Walking Right Into Your Knight!',
      fen: 'rnbqkb1r/pppp1ppp/5n2/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 2 3',
      playerColor: 'b',
      lastMove: { from: 'd1', to: 'h5' },
      story: 'White played an early Scholar-style Qh5! Beginners panic and play ...g6 or ...Qe7 — scan f6 first!',
      scanQuestion: 'Can your Knight on f6 safely take the White Queen on h5 right now?',
      scanOptions: [
        'No — the Queen is protected',
        'Yes! Nothing guards h5, so Nxh5 wins a FREE Queen!',
        'No — Qh5 threatens Checkmate immediately',
        'I must play ...g6 first'
      ],
      correctScanIndex: 1,
      scanExplain: 'Always ask: "Did my opponent move onto an unprotected square attacked by MY piece?"',
      acceptedMoves: ['f6h5'],
      successMessage: 'Instant win! Nxh5 wins the Queen for free because White never checked what f6 attacks.',
      successArrows: [{ from: 'f6', to: 'h5', color: 'green' }],
      trapFeedback: {
        g7g6: {
          message: '...g6 chases away a Queen you could have captured FOR FREE with Nxh5!',
          arrows: [{ from: 'f6', to: 'h5', color: 'amber' }]
        }
      },
      hint1: 'Trace your Knight on f6 to the edge of the board.',
      hint2: 'Play Nxh5!',
      helperNote: 'Beginners often miss diagonal/L-jump captures against early Queen raids.'
    },

    // ================= STAGE 2: DEFENSE / CCT (6 FRESH DRILLS) =================
    {
      id: 'lib-def-1',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Shut Down the c4 + g5 Attack on f7!',
      fen: 'r1bqkbnr/pp1p1ppp/2n5/2p1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 1 4',
      playerColor: 'b',
      lastMove: { from: 'f3', to: 'g5' },
      story: 'White just jumped Ng5 alongside Bc4! Black already has ...Nc6 out, so both Ng5 and Bc4 aim at f7.',
      scanQuestion: 'What is White threatening next move if you ignore it?',
      scanOptions: [
        'Checkmate on h5',
        'Capturing f7 with Bishop or Knight, smashing your King safety and forking pieces!',
        'Winning my Queen',
        'Nothing serious'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Block the Bc4 diagonal immediately or kick the attack before f7 falls.',
      acceptedMoves: ['g8h6', 'd8e7', 'd7d5'],
      successMessage: 'Great defense! Developing ...Nh6 or blocking with ...d5 stops the f7 blow cleanly.',
      successArrows: [{ from: 'g8', to: 'h6', color: 'green' }],
      trapFeedback: {
        f8e7: {
          message: 'Oops! After ...Be7?, White grabs Bxf7+ followed by Ne6 winning your Queen!',
          arrows: [{ from: 'c4', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Which move either defends f7 or shuts down the Bc4 diagonal?',
      hint2: 'Play ...Nh6 or ...d5!',
      helperNote: 'Defend f7 actively rather than passively inviting Bxf7+.'
    },
    {
      id: 'lib-def-2',
      stage: 'defense',
      kind: 'move',
      title: 'Stop the Coming ...Nxc2+ King–Rook Fork!',
      fen: 'r1bqkb1r/pppp1ppp/5n2/4p3/1nB1P3/2N2Q2/PPPP1PPP/R1B1K1NR w KQkq - 5 6',
      playerColor: 'w',
      lastMove: { from: 'c6', to: 'b4' },
      story: 'Black just leaped ...Nb4! Before pushing forward, check what Black threatens on the very next turn.',
      acceptedMoves: ['c4b3', 'e1d1'],
      successMessage: 'Sharp eye! Moving Bb3 defends c2 from afar (or Kd1 breaks the fork), saving your c2 pawn and a1 Rook.',
      successArrows: [{ from: 'c4', to: 'b3', color: 'green' }],
      trapFeedback: {
        g1e2: {
          message: 'Watch out! ...Nxc2+ forks your King on e1 AND your Rook on a1!',
          arrows: [{ from: 'b4', to: 'c2', color: 'red' }, { from: 'c2', to: 'a1', color: 'red' }]
        },
        d2d3: {
          message: 'd3 leaves c2 completely undefended against ...Nxc2+ forking King and Rook!',
          arrows: [{ from: 'b4', to: 'c2', color: 'red' }]
        }
      },
      hint1: 'Where is Black’s Knight on b4 aiming?',
      hint2: 'Defend c2 with Bb3 (best!) or break the fork with Kd1.',
      helperNote: 'Always scan opponent Knight jumps onto c2/f2 and c7/f7.'
    },
    {
      id: 'lib-def-3',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Break the Pinned Knight Double Attack!',
      fen: 'r2qk2r/ppp2ppp/2n5/3np1B1/1b6/2N2N2/PPP2PPP/R2QKB1R w KQkq - 2 8',
      playerColor: 'w',
      lastMove: { from: 'c5', to: 'b4' },
      story: 'Look at your c3 Knight: Black has ...Bb4 AND ...Nd5 pressing it! Should you panic?',
      scanQuestion: 'Notice your Bishop on g5: what does breaking the pin or counter-attacking solve?',
      scanOptions: [
        'Nothing — I must sacrifice c3',
        'Moving Bd2 (or Qd2) unpins my Knight, OR Bxf6 takes away support — unpinning keeps everything safe!',
        'Castle right into ...Nxc3',
        'Push a3 without checking c3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Adding a defender + breaking the pin with Bd2/Qd2 stops Black from winning a piece.',
      acceptedMoves: ['g5d2', 'd1d2'],
      successMessage: 'Solid defense! Unpinning your Knight cleanly ends Black’s double attack.',
      successArrows: [{ from: 'g5', to: 'd2', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'Careful! After a3?, Black plays ...Nxc3 winning a Knight or smashing your pawns!',
          arrows: [{ from: 'd5', to: 'c3', color: 'red' }]
        }
      },
      hint1: 'Put your dark-squared Bishop or Queen between Ke1 and Bb4.',
      hint2: 'Play Bd2 (or Qd2).',
      helperNote: 'Interposing with a minor piece is the cleanest way to break an annoying pin.'
    },
    {
      id: 'lib-def-4',
      stage: 'defense',
      kind: 'move',
      title: 'Spot the Hidden Checkmate Threat on h2!',
      fen: 'r1b2rk1/ppp2ppp/2nb4/4p3/4P2q/2NP4/PPP1BPPP/R1BQ1RK1 w - - 0 9',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'h4' },
      story: 'Black just swung ...Qh4 to the kingside alongside ...Bd6! Check your castled King before touching the queenside.',
      acceptedMoves: ['g2g3', 'h2h3'],
      successMessage: 'Saved! Blocking or kicking the Queen with g3 (or pushing h3) prevents ...Qxh2# Checkmate!',
      successArrows: [{ from: 'g2', to: 'g3', color: 'green' }],
      trapFeedback: {
        c1e3: {
          message: 'Wait! You missed ...Qxh2# Checkmate on the next move (Bd6 backed up Qh4)!',
          arrows: [{ from: 'h4', to: 'h2', color: 'red' }, { from: 'd6', to: 'h2', color: 'red' }]
        },
        a2a3: {
          message: 'Never play quiet wing moves while ...Qh4 + ...Bd6 team up on h2! ...Qxh2# is mate.',
          arrows: [{ from: 'h4', to: 'h2', color: 'red' }]
        }
      },
      hint1: 'Look at what both Bd6 and Qh4 point at.',
      hint2: 'Play g3 (kicking the Queen!) or h3.',
      helperNote: 'Whenever enemy Queen + Bishop point at h2 or h7, check for mate first!'
    },
    {
      id: 'lib-def-5',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Don’t Allow a Free Piece — Rescue Your Bishop!',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/1P3N2/P1PP1PPP/RNBQKB1R w KQkq - 0 5',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'c5' },
      story: 'After 1. e4 e5 2. Nf3 Nc6 3. b3?! Nf6 4. Bb5? No — check your e4 pawn right now!',
      scanQuestion: 'Black just played ...Bc5 with ...Nf6 already eyeing e4! What needs defending?',
      scanOptions: [
        'Nothing is attacked',
        'My e4 pawn has 0 defenders right now — defend it or trade safely!',
        'My Knight on f3 is hanging',
        'I must push a3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Yes! Your e4 pawn has 0 defenders while Nf6 aims right at it. Guard e4 with Nc3 or d3!',
      acceptedMoves: ['b1c3', 'd2d3', 'f1d3'],
      successMessage: 'Clean prophylaxis! Nc3 or d3 defends e4 while getting another piece into the game.',
      successArrows: [{ from: 'b1', to: 'c3', color: 'green' }],
      trapFeedback: {
        c1b2: {
          message: 'Bb2 actually ignores e4 — ...Nxe4 wins a free central pawn AND attacks f2!',
          arrows: [{ from: 'f6', to: 'e4', color: 'red' }]
        }
      },
      hint1: 'Develop a Knight or push d3 to guard e4.',
      hint2: 'Play Nc3 or d3.',
      helperNote: 'Check center pawn defenders every single opening turn.'
    },
    {
      id: 'lib-def-6',
      stage: 'defense',
      kind: 'move',
      title: 'Ask the Pinned Bishop the Question (...h6)!',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p1B1/2B1P3/2NP4/PPP2PPP/R2QK1NR b KQkq - 2 5',
      playerColor: 'b',
      lastMove: { from: 'c1', to: 'g5' },
      story: 'White pinned your f6 Knight with Bg5, setting up annoying pressure with Nd5. Challenge the Bishop before castling!',
      acceptedMoves: ['h7h6', 'c5e7'],
      successMessage: 'Good habit! Pushing ...h6 forces the Bishop to commit (retreat or trade), easing the pin.',
      successArrows: [{ from: 'h7', to: 'h6', color: 'green' }],
      trapFeedback: {
        d7d6: {
          message: '...d6 allows White to pile straight onto your pinned f6 Knight with Nd5!',
          arrows: [{ from: 'c3', to: 'd5', color: 'red' }]
        }
      },
      hint1: 'Can a pawn attack the pinning Bishop on g5 safely?',
      hint2: 'Play ...h6 (or ...Be7).',
      helperNote: 'Pushing ...h6 prevents Nd5 ideas when you still haven’t castled.'
    },

    // ================= STAGE 3: OPENINGS (6 FRESH DRILLS) =================
    {
      id: 'lib-opn-1',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Punish Weakening f7 (Damiano Trap: 2...f6??)',
      fen: 'rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
      playerColor: 'w',
      lastMove: { from: 'f7', to: 'f6' },
      story: 'Black tried to guard e5 with ...f6?? — breaking Golden Rule #1 by exposing their King diagonal!',
      scanQuestion: 'Why is 3. Nxe5 winning cleanly here (even though f6 looks like a defender)?',
      scanOptions: [
        'It isn’t — fxe5 wins a Knight!',
        'If Black recaptures 3...fxe5, White unleashes 4. Qh5+ crushing Black’s King and winning Rook or Mate!',
        'Black’s Queen is on d8 defending',
        'White should retreat Nf3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Never push the f7/f2 pawn early! When your opponent does, sacrifice/capture on e5 to expose Qh5+!',
      acceptedMoves: ['f3e5'],
      successMessage: 'Devastating! Nxe5 wins on the spot — after ...fxe5, Qh5+ forks King and e5/h8!',
      successArrows: [{ from: 'f3', to: 'e5', color: 'green' }],
      trapFeedback: {
        f1c4: {
          message: 'Bc4 is playable, but 3. Nxe5 wins immediately because ...fxe5 drops the whole house to Qh5+!',
          arrows: [{ from: 'f3', to: 'e5', color: 'amber' }]
        }
      },
      hint1: 'Take the e5 pawn and check what Qh5+ does after ...fxe5!',
      hint2: 'Play Nxe5!',
      helperNote: 'Classic Damiano Trap every 600–1000 Elo player should know.'
    },
    {
      id: 'lib-opn-2',
      stage: 'opening',
      kind: 'move',
      title: 'The Center Fork Trick (Punish ...Bc5 Too Early!)',
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'c5' },
      story: 'Black developed ...Bc5 too fast with both e5 and c5 exposed! Beginners retreat or push d3 — find the famous Center Fork Trick.',
      acceptedMoves: ['f3e5'],
      successMessage: 'Brilliant! 4. Nxe5! If Black captures 4...Nxe5, White plays 5. d4! Forking Bishop and Knight to win the center cleanly!',
      successArrows: [{ from: 'f3', to: 'e5', color: 'green' }],
      trapFeedback: {
        f1b5: {
          message: 'Playable, but you missed the famous Center Fork Trick (Nxe5 followed by d4 winning back the piece with full central dominance)!',
          arrows: [{ from: 'f3', to: 'e5', color: 'amber' }]
        }
      },
      hint1: 'Take the e5 pawn right now — what happens after ...Nxe5 5. d4?',
      hint2: 'Play Nxe5!',
      helperNote: 'Whenever opponent develops Nc6 + Bc5 against your Nf3 + Nc3 with an e4 pawn, check Nxe5!'
    },
    {
      id: 'lib-opn-3',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Punish the Elephant Trap (Grab That Free Knight!)',
      fen: 'r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6',
      playerColor: 'b',
      lastMove: { from: 'c3', to: 'd5' },
      story: 'White thought your Knight on f6 was pinned by Bg5 — so White snapped a pawn with 6. Nxd5??! Check if the pin actually works!',
      scanQuestion: 'What happens if you take 6...Nxd5 and White takes your Queen (7. Bxd8)?',
      scanOptions: [
        'White wins my Queen — disaster!',
        'I unleash 7...Bb4+! White MUST block with Qd2, and I play Bxd2+ Kxd2 Kxd8 — winning a FULL extra Knight!',
        'Stalemate occurs',
        'I lose my Rook on h8'
      ],
      correctScanIndex: 1,
      scanExplain: 'Never trust a pin if the defender has an in-between Check! Here ...Bb4+ wins the Queen back with extra material!',
      acceptedMoves: ['f6d5'],
      successMessage: 'Brilliant! Nxd5 wins a clean Knight because 7. Bxd8 Bb4+ wins White’s Queen right back!',
      successArrows: [{ from: 'f6', to: 'd5', color: 'green' }],
      trapFeedback: {
        f8e7: {
          message: 'Why retreat passively? White’s Knight on d5 is completely free via ...Nxd5 (thanks to ...Bb4+)!',
          arrows: [{ from: 'f6', to: 'd5', color: 'amber' }]
        }
      },
      hint1: 'Remember the famous Elephant Trap tactical refutation.',
      hint2: 'Play ...Nxd5!',
      helperNote: 'Pins are NEVER absolute against non-King pieces when checks exist.'
    },
    {
      id: 'lib-opn-4',
      stage: 'opening',
      kind: 'move',
      title: 'Opening Principle: Finish Castling Before Pushing Attacks',
      fen: 'r1bqk2r/pppp1pp1/2n2n1p/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6',
      playerColor: 'w',
      lastMove: { from: 'h7', to: 'h6' },
      story: 'Your Knights and Bishop are out, and your King is still sitting in the middle on e1. Follow Golden Rule #2 now!',
      acceptedMoves: ['e1g1'],
      successMessage: 'Textbook opening discipline! Castling tucks your King away safely and activates your h1 Rook.',
      successArrows: [{ from: 'e1', to: 'g1', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Wait—why delay King safety with a slow wing pawn move when O-O is free right now?',
          arrows: [{ from: 'e1', to: 'g1', color: 'amber' }]
        }
      },
      hint1: 'Put your King into safety on the kingside.',
      hint2: 'Castle Kingside (O-O).',
      helperNote: 'Try to castle before Move 10 in every Rapid game.'
    },
    {
      id: 'lib-opn-5',
      stage: 'opening',
      kind: 'choice_then_move',
      title: 'Calm Defense Against Early Ng5 (Castle Safely!)',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQ1RK1 b kq - 5 5',
      playerColor: 'b',
      lastMove: { from: 'f3', to: 'g5' },
      story: 'White already played O-O and Ng5 targeting f7 — look at your own g8-h8 side before panicking!',
      scanQuestion: 'Notice your Bishop on c5 and Knight on f6 are already developed! How do you defend f7 AND tuck your King safely away in 1 move?',
      scanOptions: [
        'Resign — f7 cannot be saved',
        'Castle Kingside (...O-O)! Your h8 Rook lands on f8 and defends f7 immediately!',
        'Play ...Kf8 giving up castling',
        'Push ...h6?'
      ],
      correctScanIndex: 1,
      scanExplain: 'Castling doesn’t just hide your King — the Rook lands directly on f8 guarding f7!',
      acceptedMoves: ['e8g8', 'd7d5'],
      successMessage: 'Smooth! ...O-O instantly turns White’s attack on f7 into empty air (or ...d5 strikes the center!).',
      successArrows: [{ from: 'e8', to: 'g8', color: 'green' }],
      trapFeedback: {
        h7h6: {
          message: '...h6? blunders f7 immediately to Nxf7 (or Bxf7+)!',
          arrows: [{ from: 'g5', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Look at e8 and h8 — nothing stands between your King and Rook!',
      hint2: 'Play ...O-O (or ...d5)!',
      helperNote: 'When f7/f2 is attacked and the back rank is clear, castling often defends it automatically.'
    },
    {
      id: 'lib-opn-6',
      stage: 'opening',
      kind: 'move',
      title: 'Claim Both Central Squares When Allowed',
      fen: 'rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'e6' },
      story: 'Black responded with the French Defense (1...e6), giving up immediate challenge to d4.',
      acceptedMoves: ['d2d4'],
      successMessage: 'Golden Rule #1! Occupying both e4 and d4 controls huge central space cleanly.',
      successArrows: [{ from: 'd2', to: 'd4', color: 'green' }],
      trapFeedback: {
        f1c4: {
          message: 'Bc4 runs straight into ...d5 winning a tempo on your Bishop later! Put a pawn on d4 first.',
          arrows: [{ from: 'd2', to: 'd4', color: 'amber' }]
        }
      },
      hint1: 'Put your second center pawn onto the 4th rank.',
      hint2: 'Play 2. d4!',
      helperNote: 'When your opponent doesn’t contest d4/e4, stake out both center pawns.'
    },

    // ================= STAGE 4: TACTICS (6 FRESH DRILLS) =================
    {
      id: 'lib-tac-1',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Spot the Royal Triple Knight Fork!',
      fen: 'r3k2r/pp3ppp/4q3/3N4/8/8/PPPP1PPP/R1BQ1RK1 w kq - 0 12',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'e6' },
      story: 'Black’s King sits on e8, Queen on e6, and Rook on a8! Spot where your active Knight lands with Check.',
      scanQuestion: 'Which Knight jump puts Black’s King in Check while simultaneously attacking their Queen AND Rook?',
      scanOptions: [
        'Nf4 — attacking the Queen only',
        'Nc7+! Forking Ke8, Qe6, and Ra8 all on one move!',
        'Nxf7+ — attacking the corner',
        'Re1 — pinning instead'
      ],
      correctScanIndex: 1,
      scanExplain: 'Knight forks with Check (especially on c7 or f7) leave no time for the Queen to escape!',
      acceptedMoves: ['d5c7'],
      successMessage: 'Triple Fork! Nxc7+ checks the King and wins Black’s Queen next move.',
      successArrows: [
        { from: 'd5', to: 'c7', color: 'green' },
        { from: 'c7', to: 'e8', color: 'amber' },
        { from: 'c7', to: 'e6', color: 'amber' }
      ],
      trapFeedback: {
        d5f4: {
          message: 'Nf4 attacks the Queen, allowing ...Qe7 or ...Qd7 to escape safely! Check for a FORK with Check first.',
          arrows: [{ from: 'd5', to: 'c7', color: 'amber' }]
        }
      },
      hint1: 'Trace L-shapes from your d5 Knight toward e8.',
      hint2: 'Play Nc7+!',
      helperNote: 'c7 and f7 are classic Royal Fork landing squares.'
    },
    {
      id: 'lib-tac-2',
      stage: 'tactics',
      kind: 'move',
      title: 'X-Ray Bishop Skewer: King in Front of Rook!',
      fen: '6r1/8/4k3/8/8/1P1B4/8/1K6 w - - 0 40',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'e6' },
      story: 'Black’s King on e6 and Rook on g8 line up on the exact same dark-squared diagonal! Wait — make sure your Bishop is safe too.',
      acceptedMoves: ['d3c4'],
      successMessage: 'Slick Skewer! Bc4+ (backed up safely by your b3 pawn!) checks Black’s King and wins the Rook behind it.',
      successArrows: [{ from: 'd3', to: 'c4', color: 'green' }, { from: 'c4', to: 'g8', color: 'amber' }],
      trapFeedback: {
        d3e4: {
          message: 'Be4 misses the check — always line up the King in FRONT of the valuable piece along a diagonal!',
          arrows: [{ from: 'd3', to: 'c4', color: 'amber' }]
        }
      },
      hint1: 'Which move puts Ke6 in Check AND gets defended by your b3 pawn?',
      hint2: 'Play Bc4+!',
      helperNote: 'Notice how b3 guards c4 so Black’s King cannot simply take your Bishop.'
    },
    {
      id: 'lib-tac-3',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Pin the Exposed Queen Straight to Her King!',
      fen: '4k3/1p1q1ppp/4p3/2p5/8/4PQ2/1PP2PPP/4KB1R w K - 0 15',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'd7' },
      story: 'Black’s Queen is on d7 and their King is still on e8 (and c5 pawn already passed c6!).',
      scanQuestion: 'How do you win Black’s Queen immediately using an absolute pin?',
      scanOptions: [
        'Qf4 preparing slow moves',
        'Bb5! Pinning Qd7 directly to Ke8 — she cannot move away and ...c6 is impossible!',
        'Castle Kingside',
        'Push c4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Absolute pins against the King paralyze even a Queen — here Bb5 wins the Queen for just a Bishop!',
      acceptedMoves: ['f1b5'],
      successMessage: 'Clean pin! After Bb5, Black can only trade ...Qxb5 Qxb5 leaving you up a Queen for a Bishop!',
      successArrows: [{ from: 'f1', to: 'b5', color: 'green' }, { from: 'b5', to: 'e8', color: 'red' }],
      trapFeedback: {
        f3e4: {
          message: 'Qe4 leaves Black completely fine — spot the geometric line d7–e8!',
          arrows: [{ from: 'f1', to: 'b5', color: 'amber' }]
        }
      },
      hint1: 'Look at the f1–a6 diagonal cutting through d7 and e8.',
      hint2: 'Play Bb5!',
      helperNote: 'Whenever King and Queen sit diagonally adjacent, look for a Bishop pin.'
    },
    {
      id: 'lib-tac-4',
      stage: 'tactics',
      kind: 'move',
      title: 'Discovered Check + Queen Ambush!',
      fen: '7k/q7/8/8/3N4/8/1B3PPP/6K1 w - - 0 32',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'a7' },
      story: 'Notice your Bishop on b2 stares straight through your own d4 Knight toward Black’s King on h8!',
      acceptedMoves: ['d4c6'],
      successMessage: 'Double blow! Nc6+ uncovers Bishop Check on h8 AND attacks Black’s Queen on a7 at the same time!',
      successArrows: [{ from: 'd4', to: 'c6', color: 'green' }, { from: 'b2', to: 'h8', color: 'red' }],
      trapFeedback: {
        d4f5: {
          message: 'Nf5+ does discover check, wait — ...Kg8 simply moves away without losing the Queen! Aim the Knight at Qa7!',
          arrows: [{ from: 'd4', to: 'c6', color: 'amber' }]
        }
      },
      hint1: 'Move the d4 Knight WITH Discovered Check so it lands attacking Qa7!',
      hint2: 'Play Nc6+!',
      helperNote: 'Always look for Knight jumps that clear a Bishop/Rook check line.'
    },
    {
      id: 'lib-tac-5',
      stage: 'tactics',
      kind: 'move',
      title: 'Remove the Lone Defender Before Taking the Queen!',
      fen: '4k3/pp3ppp/5n2/3q2B1/8/8/PP3PPP/3R2K1 w - - 0 24',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'd5' },
      story: 'Your Rook aims at Black’s Queen on d5 — which currently has ONLY ONE defender (Nf6)!',
      acceptedMoves: ['g5f6'],
      successMessage: 'Text-book Remove the Defender! Bxf6 destroys Nf6 so Black either loses the Queen to Rxd5 or loses after ...Qxd1+ Rxd1!',
      successArrows: [{ from: 'g5', to: 'f6', color: 'green' }, { from: 'd1', to: 'd5', color: 'amber' }],
      trapFeedback: {
        d1d5: {
          message: 'Careful! 1. Rxd5?? Nxd5 throws away your Rook because Nf6 still defended d5!',
          arrows: [{ from: 'f6', to: 'd5', color: 'red' }]
        }
      },
      hint1: 'Destroy the piece guarding d5 first!',
      hint2: 'Play Bxf6!',
      helperNote: 'Never capture a guarded target before checking if you can eliminate its defender first.'
    },
    {
      id: 'lib-tac-6',
      stage: 'tactics',
      kind: 'choice_then_move',
      title: 'Back-Rank Decoy Sacrifice (Re8+!)',
      fen: '3r2k1/5ppp/8/8/Q7/8/5PPP/4R1K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'd8' },
      story: 'Black’s King on g8 has NO breathing hole (`f7/g7/h7`), but Rd8 guards the 8th rank! Can we pull the Rook away or overload it?',
      scanQuestion: 'Notice you have BOTH Re1 and Qa4 aiming toward e8! What happens if you force a trade on e8?',
      scanOptions: [
        'Nothing — Black defends e8 cleanly',
        '1. Re8+ Rxe8 (or 1. Qe8+ Rxe8) forces Checkmate on move 2 — Black cannot hold e8 twice!',
        'I must push h3 quietly first',
        'Trade into an equal Rook ending'
      ],
      correctScanIndex: 1,
      scanExplain: 'Two attackers vs one defender on an airless back rank = forced Checkmate!',
      acceptedMoves: ['e1e8', 'a4e8'],
      successMessage: 'Back-rank Checkmate in 2! After ...Rxe8, your remaining Queen/Rook recaptures on e8 for Mate.',
      successArrows: [{ from: 'e1', to: 'e8', color: 'green' }, { from: 'a4', to: 'e8', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'You didn’t need luft first — you already had immediate forced Checkmate on e8!',
          arrows: [{ from: 'e1', to: 'e8', color: 'amber' }]
        }
      },
      hint1: 'Pile both Rook and Queen onto e8!',
      hint2: 'Play Re8+ (or Qe8+).',
      helperNote: '2 attackers vs 1 defender on a trapped back rank always wins.'
    },

    // ================= STAGE 5: MIDGAME PLANNING (6 FRESH DRILLS) =================
    {
      id: 'lib-mid-1',
      stage: 'midgame',
      kind: 'move',
      title: 'Seize the Only Open File With Your Rook!',
      fen: 'r2q1rk1/ppp2ppp/2nb1n2/8/8/2NB1N2/PPPQ1PPP/R4RK1 w - - 0 11',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'd6' },
      story: 'The e-file has zero pawns left on it! Neither Black Rook controls e8 yet — follow golden positional strategy.',
      acceptedMoves: ['f1e1', 'a1e1'],
      successMessage: 'Clean positional play! Putting a Rook on the open e-file immediately claims central control and prepares doubling.',
      successArrows: [{ from: 'f1', to: 'e1', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Wait — let your Rooks claim the open e-file before Black puts ...Re8 on it first!',
          arrows: [{ from: 'f1', to: 'e1', color: 'amber' }]
        }
      },
      hint1: 'Look at the completely empty e-file.',
      hint2: 'Bring either Rook onto e1 (Rfe1 or Rae1).',
      helperNote: 'Open files belong to whoever puts a Rook there first.'
    },
    {
      id: 'lib-mid-2',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Plant Your Knight on an Eternal d5 Outpost!',
      fen: 'r2q1rk1/pp1nbppp/3pb3/2p1p3/4P3/2N1BP2/PPPQ2PP/R4RK1 w - - 0 12',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'e6' },
      story: 'Look at Black’s pawns (`c5`, `d6`, `e5`). Neither a `c`-pawn nor an `e`-pawn can ever kick a White piece off d5!',
      scanQuestion: 'Why is the d5 square such a dream Outpost for your Knight right now?',
      scanOptions: [
        'It isn’t — a pawn can kick me away',
        'No Black pawn can EVER attack d5, and my e4 pawn supports a monster Knight there!',
        'Black has an easy Knight trade only for free',
        'Wait for endgame'
      ],
      correctScanIndex: 1,
      scanExplain: 'An Outpost protected by your own pawn where enemy pawns can never chase it dominates the board!',
      acceptedMoves: ['c3d5'],
      successMessage: 'Strong positional sense! Nd5 locks down the center forever — if Black ever trades ...Bxd5, exd5 opens a deadly attack!',
      successArrows: [{ from: 'c3', to: 'd5', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'Why push flank pawns when d5 is an unchallengable dream square for your Knight?',
          arrows: [{ from: 'c3', to: 'd5', color: 'amber' }]
        }
      },
      hint1: 'Put your Knight straight onto the hole in Black’s pawn chain.',
      hint2: 'Play Nd5!',
      helperNote: 'Look for holes behind pushed pawns (like c5 + e5 leaving d5 wide open).'
    },
    {
      id: 'lib-mid-3',
      stage: 'midgame',
      kind: 'move',
      title: 'When Ahead a Full Piece, Force a Queen Trade!',
      fen: '4k3/pp3ppp/4q3/8/8/2N5/PPP1QPPP/6K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'e6' },
      story: 'You are up a full Knight (+3)! Black’s Queen is their only real source of counterplay or perpetual check tricks.',
      acceptedMoves: ['e2e6'],
      successMessage: 'Clinical conversion! Trading Queens (Qxe6+ fxe6) leaves you cleanly winning a piece-up endgame.',
      successArrows: [{ from: 'e2', to: 'e6', color: 'green' }],
      trapFeedback: {
        c3e4: {
          message: 'Why keep Black’s dangerous Queen on the board when Qxe6+ forces a risk-free winning endgame?',
          arrows: [{ from: 'e2', to: 'e6', color: 'amber' }]
        }
      },
      hint1: 'Remove Black’s strongest attacking piece cleanly!',
      hint2: 'Play Qxe6+!',
      helperNote: 'Up material = trade Queens and remove counterplay.'
    },
    {
      id: 'lib-mid-4',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Invade the 7th Rank Instead of Blindly Trading Rooks!',
      fen: 'r5k1/pp3ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 25',
      playerColor: 'w',
      lastMove: { from: 'h8', to: 'g8' },
      story: 'Material is completely dead even (1 Rook + 5 pawns each), and you own the open d-file!',
      scanQuestion: 'Compare 1. Rd8+ Rxd8 vs 1. Rd7. Why is Rd7 so much stronger when material is equal?',
      scanOptions: [
        'Rd8+ wins a pawn',
        'Rd8+ trades off your ONLY active Rook; Rd7 invades the 7th rank attacking b7 and f7 simultaneously!',
        'Rooks belong on rank 1',
        'Move Kg1 to f1 first'
      ],
      correctScanIndex: 1,
      scanExplain: 'Never swap off your active Rook for a sleepy corner Rook when equal — invade the 7th rank instead!',
      acceptedMoves: ['d1d7'],
      successMessage: 'Textbook Rook play! Rd7 paralyzes Black’s pieces and targets both b7 and f7.',
      successArrows: [{ from: 'd1', to: 'd7', color: 'green' }],
      trapFeedback: {
        d1d8: {
          message: '1. Rd8+ Rxd8 leaves 0 Rooks on the board and throws away all your open-file advantage!',
          arrows: [{ from: 'd1', to: 'd7', color: 'amber' }]
        }
      },
      hint1: 'Drop your Rook deep onto Black’s pawn rank!',
      hint2: 'Play Rd7!',
      helperNote: 'Equal material = keep active Rooks on the 7th rank ("Pigs on the 7th!").'
    },
    {
      id: 'lib-mid-5',
      stage: 'midgame',
      kind: 'move',
      title: 'Strike the Center With the Prepared d4 Break!',
      fen: 'r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/2PP1N2/PP1N1PPP/R1BQ1RK1 w - - 0 8',
      playerColor: 'w',
      lastMove: { from: 'e8', to: 'g8' },
      story: 'Everything is developed cleanly, your c3 pawn already supports d4, and your King is castled. Open lines now!',
      acceptedMoves: ['d3d4'],
      successMessage: 'Great timing! d4 opens the center while your pieces are castled and coordinated.',
      successArrows: [{ from: 'd3', to: 'd4', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Don’t waste turns on slow edge moves — your pieces are ready for d4 right now!',
          arrows: [{ from: 'd3', to: 'd4', color: 'amber' }]
        }
      },
      hint1: 'Which central pawn can now advance safely thanks to c3?',
      hint2: 'Play d4!',
      helperNote: 'Castled + c3/c6 built? Time for the central pawn break.'
    },
    {
      id: 'lib-mid-6',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Complete Opening & Connect Both Rooks!',
      fen: 'r2q1rk1/ppp2ppp/2nb1n2/3pp3/3PP3/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 8',
      playerColor: 'w',
      lastMove: { from: 'd6', to: 'd5' },
      story: 'Look at your back rank: only your dark-squared Bishop on c1 still sits between a1 and f1!',
      scanQuestion: 'What happens once you develop your last minor piece off the back rank?',
      scanOptions: [
        'Nothing changes',
        'Both Rooks connect on rank 1 so they protect each other and can race to open center files!',
        'You lose a Bishop automatically',
        'Your Queen gets stuck'
      ],
      correctScanIndex: 1,
      scanExplain: 'Connecting Rooks on the back rank is the bridge from opening into smooth middlegame play!',
      acceptedMoves: ['c1g5', 'c1e3'],
      successMessage: 'Clean development! With Bg5 (pinning f6!) or Be3, your Ra1 and Rf1 finally connect cleanly.',
      successArrows: [{ from: 'c1', to: 'g5', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'Why push a3 while Bc1 keeps your Rooks disconnected on rank 1?',
          arrows: [{ from: 'c1', to: 'g5', color: 'amber' }]
        }
      },
      hint1: 'Develop your last piece sitting on the 1st rank!',
      hint2: 'Play Bg5 (pinning Nf6) or Be3.',
      helperNote: 'Check "Did I connect my Rooks?" around Move 8–12.'
    },

    // ================= STAGE 6: ENDGAMES (6 FRESH DRILLS) =================
    {
      id: 'lib-end-1',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Finish Queen+King Mate Without Stalemate!',
      fen: '7k/8/6K1/8/5Q2/8/8/8 w - - 0 55',
      playerColor: 'w',
      lastMove: { from: 'g8', to: 'h8' },
      story: 'You are up a full Queen! Notice Black ONLY has their King left — one sloppy move triggers instant Stalemate Draw.',
      scanQuestion: 'Why is 1. Qf7?? a horrible Stalemate blunder — and what wins immediately instead?',
      scanOptions: [
        'Qf7 wins cleanly!',
        '1. Qf7?? removes Black’s ONLY legal move (g8) without Check = Draw! Instead 1. Qf8# (or Qh4#) wins on the spot!',
        'White must run their King back',
        'Give away the Queen first'
      ],
      correctScanIndex: 1,
      scanExplain: 'Always double-check: "Does the enemy King have a legal square, or is this Check?"',
      acceptedMoves: ['f4f8', 'f4b8', 'f4f6'],
      successMessage: 'Clinical Checkmate! Qf8# (or Qb8#) checks along the 8th rank while Kg6 seals g7 — zero Stalemate!',
      successArrows: [{ from: 'f4', to: 'f8', color: 'green' }],
      trapFeedback: {
        f4f7: {
          message: 'STALEMATE!! Black’s King on h8 has 0 legal moves and 0 Check — instant Draw from a dead-won game!',
          arrows: [{ from: 'f4', to: 'f7', color: 'red' }]
        }
      },
      hint1: 'Deliver Checkmate directly along the 8th rank without cutting off g8 quietly!',
      hint2: 'Play Qf8# (or Qb8#).',
      helperNote: 'Golden Endgame Rule: when opponent has only a King, either give CHECK or verify they still have a legal square.'
    },
    {
      id: 'lib-end-2',
      stage: 'endgame',
      kind: 'move',
      title: 'Tarrasch Rule: Put Your Rook BEHIND Your Passed Pawn!',
      fen: '1r6/2k5/8/P7/3K4/8/8/4R3 w - - 0 42',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'b8' },
      story: 'You have an outside passed Pawn on a5 racing toward a8! Remember the golden Rook Endgame principle.',
      acceptedMoves: ['e1a1'],
      successMessage: 'Tarrasch Rule mastered! Placing your Rook on a1 protects the a-pawn all the way to promotion without blocking it.',
      successArrows: [{ from: 'e1', to: 'a1', color: 'green' }, { from: 'a5', to: 'a8', color: 'amber' }],
      trapFeedback: {
        e1b1: {
          message: 'Trading on b1 drops your a5 pawn or lets Black block it! Get your Rook straight BEHIND a5 on a1.',
          arrows: [{ from: 'e1', to: 'a1', color: 'amber' }]
        }
      },
      hint1: 'Put your Rook directly behind the a5 pawn on the a-file.',
      hint2: 'Play Ra1!',
      helperNote: 'Rooks belong BEHIND passed pawns — both yours and your opponent’s!'
    },
    {
      id: 'lib-end-3',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Rule of the Square: Can Black Catch Your h-Pawn?',
      fen: '8/8/8/8/1k5P/8/8/K7 w - - 0 50',
      playerColor: 'w',
      lastMove: { from: 'a4', to: 'b4' },
      story: 'Look at your h4 pawn vs Black’s King on b4! Should you run your own King toward h4, or sprint with the pawn?',
      scanQuestion: 'Draw the 5×5 square from h4 to h8 (d4–d8–h8–h4). Is Black’s King on b4 inside that square?',
      scanOptions: [
        'Yes — Black catches the pawn easily',
        'No! Black’s King is miles outside the square — push h5 immediately and nobody can stop Queen promotion!',
        'My King on a1 must come help first',
        'It is a dead draw'
      ],
      correctScanIndex: 1,
      scanExplain: 'Count ranks to h8 from h5 (3 squares -> e5–h5–h8–e8): Black on b4 cannot touch the square!',
      acceptedMoves: ['h4h5'],
      successMessage: 'Unstoppable! After h5, even ...Kc5 only reaches f8 long after White promotes on h8.',
      successArrows: [{ from: 'h4', to: 'h8', color: 'green' }],
      trapFeedback: {
        a1b2: {
          message: 'If you waste a move walking Kb2, Black plays ...Kc5–d6–e7 stepping straight INTO your pawn’s square!',
          arrows: [{ from: 'b4', to: 'e7', color: 'red' }]
        }
      },
      hint1: 'Sprint with your passed pawn before Black steps closer!',
      hint2: 'Play h5!',
      helperNote: 'Rule of the Square saves tons of endgame calculation time.'
    },
    {
      id: 'lib-end-4',
      stage: 'endgame',
      kind: 'move',
      title: 'Lead With the King (Outflank to Escort the Pawn!)',
      fen: '8/3k4/8/3P4/3K4/8/8/8 w - - 0 45',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'd7' },
      story: 'In King + Pawn vs King endgames, your King MUST lead in front of the pawn! Walk around Black’s King.',
      acceptedMoves: ['d4c5', 'd4e5'],
      successMessage: 'Perfect King-led endgame! Stepping ahead to c5/e5 outflanks Black’s King so your d5 pawn marches safely to d8.',
      successArrows: [{ from: 'd4', to: 'e5', color: 'green' }],
      trapFeedback: {
        d5d6: {
          message: 'Wait — pushing d6+? leaves your King stuck BEHIND the pawn (`...Kd8` draws if played carelessly)! Lead with Kc5 or Ke5 first.',
          arrows: [{ from: 'd4', to: 'e5', color: 'amber' }]
        }
      },
      hint1: 'Step diagonally forward alongside/ahead of your d5 pawn!',
      hint2: 'Play Ke5 or Kc5!',
      helperNote: 'King in FRONT of the pawn wins; pawn pushed prematurely often draws!'
    },
    {
      id: 'lib-end-5',
      stage: 'endgame',
      kind: 'move',
      title: 'Cut Off Black’s King on the Edge (No Checking Spree!)',
      fen: '6k1/8/8/5K2/8/8/1Q6/8 w - - 0 52',
      playerColor: 'w',
      lastMove: { from: 'h8', to: 'g8' },
      story: 'Black’s King sits on the 8th rank! Cut off the entire 7th rank with your Queen (or step closer) instead of random checks.',
      acceptedMoves: ['b2b7', 'f5f6', 'b2g7'],
      successMessage: 'Clean technique! Cutting the 7th rank (Qb7) traps Black’s King on the edge, setting up forced Checkmate cleanly.',
      successArrows: [{ from: 'b2', to: 'b7', color: 'green' }],
      trapFeedback: {
        b2b8: {
          message: 'Qb8+ just pushes Black’s King around randomly instead of trapping it on rank 8 with Qb7 or stepping up Kf6!',
          arrows: [{ from: 'b2', to: 'b7', color: 'amber' }]
        }
      },
      hint1: 'Use your Queen to build a wall across the 7th rank, or march your King to f6.',
      hint2: 'Play Qb7 or Kf6!',
      helperNote: 'Cage first, bring King up second, mate third — zero stalemate!'
    },
    {
      id: 'lib-end-6',
      stage: 'endgame',
      kind: 'move',
      title: 'Rook Box Technique: Cut the Enemy King Along Rank 7!',
      fen: '4k3/8/8/8/8/4K3/8/R7 w - - 0 45',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'e8' },
      story: 'Winning Rook + King Checkmate takes patience: trap the Black King strictly on the 8th rank before bringing your King up!',
      acceptedMoves: ['a1a7'],
      successMessage: 'Master endgame technique! Ra7 locks Black’s King onto rank 8 so your King can walk straight to e6/d6 for Mate.',
      successArrows: [{ from: 'a1', to: 'a7', color: 'green' }],
      trapFeedback: {
        a1a8: {
          message: 'Ra8+ just lets Black’s King escape down toward rank 7 (`...Kd7` or `...Kf7`)! Cut off rank 7 cleanly with Ra7.',
          arrows: [{ from: 'a1', to: 'a7', color: 'amber' }]
        }
      },
      hint1: 'Build a horizontal barrier one rank below Black’s King.',
      hint2: 'Play Ra7!',
      helperNote: 'In K+R vs K, checking endlessly lets the enemy King slip away — build a fence first!'
    }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DRILLS_LIBRARY;
  } else {
    root.DRILLS_LIBRARY = DRILLS_LIBRARY;
  }
})(typeof window !== 'undefined' ? window : globalThis);
