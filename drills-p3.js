/* Anti-Blunder Chess - Phase 3 Drills (Days 23-30: 800 -> 1000 Elo) */
(function (root) {
  const DRILLS_P3 = [
    // ================= DAY 23 =================
    {
      id: 'p3-d23-1',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'You Castled — Now Connect Your Rooks!',
      fen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPPB1PPP/R2Q1RK1 w - - 2 9',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'd6' },
      story: 'Every minor piece is out and your King is castled. Beginners stall here with random edge pawn moves (`a3` or `h3`). What finishes your setup?',
      scanQuestion: 'Two Rooks sitting separately are half as strong. How do you complete development right now?',
      scanOptions: [
        'Push a2 → a3 on the edge of the board',
        'Lift your Queen off rank 1 so your a1 and f1 Rooks finally see and protect each other!',
        'Trade your active c4 Bishop blindly',
        'Push g2 → g4 to weaken your own King'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Moving your Queen to a safe 2nd-rank square connects both Rooks so they can swing quickly to open files.',
      acceptedMoves: ['d1e2', 'd1e1', 'd1c1'],
      successMessage: 'Connected Rooks! Your setup is complete—now Ra1 and Rf1 back each other up and are ready to seize files.',
      successArrows: [{ from: 'a1', to: 'f1', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'Don’t waste time on an unprovoked flank pawn! Connect your Rooks by lifting the Queen.',
          arrows: [{ from: 'd1', to: 'e2', color: 'amber' }]
        },
        g2g4: {
          message: 'Pushing pawns in front of your own castled King weakens safety for nothing! Lift your Queen to connect Rooks.',
          arrows: [{ from: 'd1', to: 'e2', color: 'amber' }]
        }
      },
      hint1: 'Look at your first rank: only one piece still stands between Ra1 and Rf1.',
      hint2: 'Play Qe2 (or Qc1) to connect your Rooks!',
      helperNote: '800-Elo milestone habit: castled King + connected Rooks = ready for the middlegame.'
    },
    {
      id: 'p3-d23-2',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Help Your Sleeping Corner Pieces!',
      fen: 'r2q1rk1/pp1bbppp/2n1pn2/3p4/3P4/2NBPN2/PPQ2PPP/R1B2RK1 w - - 2 11',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'd7' },
      story: 'Your Queen, Knights, and d3 Bishop are active—but check your Queen-side back rank. Which pieces still have ZERO activity?',
      scanQuestion: 'At 800→1000 Elo, how do you choose a plan when nothing is under immediate attack?',
      scanOptions: [
        'Push h3 to pass the turn',
        'Ask "Which of my pieces is sleeping?"—develop the c1 Bishop so Ra1 can join the fight!',
        'Move your active d3 Bishop backwards',
        'Push g3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Ask "What is my worst-placed piece?"—developing Bc1 activates BOTH your Bishop and corner Rook.',
      acceptedMoves: ['c1d2', 'b2b3'],
      successMessage: 'Great middlegame plan! Bringing your last minor piece into play connects both Rooks and readies Ra1.',
      successArrows: [{ from: 'c1', to: 'd2', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Wait—Black isn’t pinning f3 right now! Develop your sleeping Bishop (or prepare it) before wasting turns.',
          arrows: [{ from: 'c1', to: 'd2', color: 'amber' }]
        },
        d3e2: {
          message: 'Don’t retreat an active Bishop when your c1 Bishop hasn’t even moved once!',
          arrows: [{ from: 'c1', to: 'd2', color: 'amber' }]
        }
      },
      hint1: 'Two White pieces on the Queenside haven’t moved yet.',
      hint2: 'Develop your dark-squared Bishop with Bd2 (or prepare Bb2 via b3)!',
      helperNote: 'Whenever you feel stuck in the middlegame, find your laziest piece and improve it.'
    },
    {
      id: 'p3-d23-3',
      stage: 'vision',
      kind: 'scanner',
      title: 'Post-Castling Board Scan: Spot Undefended Targets',
      fen: 'r2q1rk1/1ppp1ppp/p4n2/n1b1p1B1/2B1P3/2NP1N2/PPP1QPPP/R3K2R w KQ - 2 10',
      playerColor: 'w',
      targetColor: 'b',
      targetRule: 'undefended_major_minor',
      story: 'Before picking an attacking plan, scan Black’s camp! Click every Black non-pawn piece (Knight, Bishop, Rook, Queen) with ZERO defenders.',
      hint1: 'Look at the edge Knight (`a5`) and Black’s active Bishop on c5!',
      hint2: 'Click BOTH Na5 and Bc5—neither has a defender right now (Ra8 is guarded by Qd8 and Nf6 by Qd8 & g7)!',
      helperNote: 'Scanning opponent weaknesses gives you tactical targets for your middlegame plan.'
    },
    {
      id: 'p3-d23-4',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Counter a Flank Rush by Striking the Center!',
      fen: 'r1bq1rk1/ppp1bpp1/2np1n1p/4p3/2B1P2P/2NP1N2/PPP2PP1/R1BQ1RK1 b - - 0 8',
      playerColor: 'b',
      lastMove: { from: 'h2', to: 'h4' },
      story: 'White just threw their h-pawn forward (`h4`) hoping to attack on the wing before finishing central setup. How does a 1000-Elo player punish flank attacks?',
      scanQuestion: 'How do you best respond when your opponent launches an early side/wing pawn attack?',
      scanOptions: [
        'Panic and push side pawns to mirror them',
        'Counter-attack straight through the CENTER while White’s pieces aren’t ready!',
        'Run your King back into the corner (...Kh8)',
        'Waste a move with ...a6'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Golden rule: "Meet a wing attack by counter-striking in the center!"',
      acceptedMoves: ['d6d5', 'c8g4'],
      successMessage: 'Master mindset! Striking in the center immediately puts White’s wing pawn storm on defense.',
      successArrows: [{ from: 'd6', to: 'd5', color: 'green' }],
      trapFeedback: {
        a7a6: {
          message: 'Passive! Don’t creep on the edge while you can seize the center!',
          arrows: [{ from: 'd6', to: 'd5', color: 'amber' }]
        },
        g8h8: {
          message: 'Why hide in the corner when you have zero real danger yet? Strike the center or pin White’s Knight!',
          arrows: [{ from: 'd6', to: 'd5', color: 'amber' }]
        }
      },
      hint1: 'White pushed a pawn on the h-file—open the center right in front of them!',
      hint2: 'Strike the center with ...d5 (or pin Nf3 with ...Bg4)!',
      helperNote: 'Flank attacks backfire when the defender breaks open the middle.'
    },
    {
      id: 'p3-d23-5',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Put Your Rook Where It Has Future Work!',
      fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PPQB1PPP/R4RK1 w - - 2 10',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'd5' },
      story: 'Hold on—look at your Rooks (`a1` and `f1`). Both the c-file and e-file point toward key central battles!',
      scanQuestion: 'Where should a Rook stand in the middlegame?',
      scanOptions: [
        'Keep it tucked on a1 forever',
        'Swing your a1 Rook to a central/semi-open file (c1 or d1) or f1 Rook to e1!',
        'Put your Rook on a4 where it gets trapped',
        'Push h4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Put Rooks on open or soon-to-be-open files (`c1`, `d1`, `e1`) facing enemy Pawns or Queens!',
      acceptedMoves: ['a1c1', 'a1d1', 'f1e1'],
      successMessage: 'Active Rook! Rooks belong on central and open files where they build pressure straight through the board.',
      successArrows: [{ from: 'a1', to: 'c1', color: 'green' }],
      trapFeedback: {
        a2a3: {
          message: 'Slow edge push! Put your unused Rooks onto central files instead.',
          arrows: [{ from: 'a1', to: 'c1', color: 'amber' }]
        }
      },
      hint1: 'Look at your corner Rooks—swing one toward the c-, d-, or e-file.',
      hint2: 'Play Rac1 (or Rad1 / Rfe1)!',
      helperNote: 'Rooks love open lines, not blocked corners.'
    },
    {
      id: 'p3-d23-6',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Connect Your Rooks (`Black Perspective!`)',
      fen: 'r2q1rk1/pp1bbppp/2np1n2/4p3/2B1P3/2NP1N2/PPPB1PPP/R2Q1RK1 b - - 4 9',
      playerColor: 'b',
      lastMove: { from: 'c1', to: 'd2' },
      story: 'Every minor piece (`Nc6, Nf6, Bd7, Be7`) is developed and you already castled! Don’t creep side pawns (`...h6`/`...a6`)—connect your Rooks!',
      scanQuestion: 'What finishes your opening development right now?',
      scanOptions: [
        'Push ...a6 on the edge',
        'Lift your Queen off rank 8 (`...Qc7` or `...Qc8`) so Ra8 and Rf8 see each other!',
        'Trade ...Nxe4 prematurely',
        'Push ...g5'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Moving your Queen onto c7 or c8 clears the 8th rank and connects your Rooks cleanly!',
      acceptedMoves: ['d8c7', 'd8c8'],
      successMessage: 'Back rank connected! Now Ra8 and Rf8 protect each other and stand ready for central files.',
      successArrows: [{ from: 'a8', to: 'f8', color: 'green' }],
      trapFeedback: {
        a7a6: {
          message: 'Slow wing move! Lift Qd8 first to finish connecting your Rooks!',
          arrows: [{ from: 'd8', to: 'c7', color: 'amber' }]
        }
      },
      hint1: 'Only one piece stands between Ra8 and Rf8 on the 8th rank.',
      hint2: 'Play ...Qc7 or ...Qc8!',
      helperNote: 'Same Rook-connection rule applies cleanly as Black too.'
    },
    {
      id: 'p3-d23-7',
      stage: 'midgame',
      kind: 'move',
      title: 'Improve Your Worst Piece (`Sleeping c1 Bishop!`)',
      fen: 'r2q1rk1/pp1bbppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 2 10',
      playerColor: 'w',
      lastMove: { from: 'c8', to: 'd7' },
      story: 'White’s pieces are nicely centralized except ONE minor piece sitting passively behind pawns (`Bc1`!)—help it join the game (`Bd2` or `b3→Bb2`)!',
      acceptedMoves: ['c1d2', 'b2b3'],
      successMessage: 'Good positional sense! Developing Bc1 (`or preparing b3 → Bb2`!) finishes connecting your back rank cleanly.',
      successArrows: [{ from: 'b2', to: 'b3', color: 'green' }, { from: 'c1', to: 'b2', color: 'amber' }],
      trapFeedback: {
        h2h3: {
          message: 'Wasted wing pawn! Activate your sleepy c1 Bishop instead (`Bd2` or `b3` aiming for `Bb2`)!',
          arrows: [{ from: 'b2', to: 'b3', color: 'amber' }]
        }
      },
      hint1: 'Which White minor piece has still made 0 moves (`blocked by e3 and d4`)?',
      hint2: 'Play Bd2 or b3 (preparing Bb2)!',
      helperNote: 'Notice when d4+e3 blocks Bc1: `b3 + Bb2` unlocks the long diagonal!'
    },
    {
      id: 'p3-d23-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Finish Development Before Wing Storms!',
      fen: 'r1bqk2r/pp1nbppp/2p1pn2/3p4/3PP3/2N2N2/PPPB1PPP/R2QKB1R w KQkq - 2 7',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'd7' },
      story: 'You’re ahead in central space (`e4 + d4`). Beginners often rush `g4??` or `h4??` here while their own King is STILL stuck on e1! Prioritize smoothly.',
      scanQuestion: 'What’s wrong with throwing `g4??` forward before finishing your setup?',
      scanOptions: [
        'Nothing — wing attacks always win',
        'Your King is still in the center (`e1`) and Bf1 hasn’t moved—develop (`Bd3`/`Be2` toward `O-O`) FIRST!',
        'g4 drops a Queen',
        'It causes Stalemate'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never launch wild flank pawn storms (`g4`) with an uncastled King—develop your Bishop toward O-O!',
      acceptedMoves: ['f1d3', 'f1e2', 'e4e5'],
      successMessage: 'Structured 900-Elo buildup! Developing Bd3/Be2 readies castling and central control before any wing rush.',
      successArrows: [{ from: 'f1', to: 'd3', color: 'green' }],
      trapFeedback: {
        g2g4: {
          message: 'Careless! Pushing g4 weakens your Kingside before you even developed Bf1 or castled! Develop calmly!',
          arrows: [{ from: 'f1', to: 'd3', color: 'amber' }]
        }
      },
      hint1: 'Keep your Kingside pawns calm—develop your light Bishop (`getting ready to castle`).',
      hint2: 'Play Bd3 (or Be2)!',
      helperNote: 'King safety + full minor-piece development comes BEFORE flank pawn storms.'
    },

    // ================= DAY 24 =================
    {
      id: 'p3-d24-1',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Seize the Only Open File Immediately!',
      fen: '6k1/ppp1ppp1/7p/8/8/7P/PPP1PPP1/R4RK1 w - - 0 18',
      playerColor: 'w',
      lastMove: { from: 'h7', to: 'h6' },
      story: 'Spot the "highway" down the middle of the board: one vertical file has ZERO pawns from either side blocking it!',
      scanQuestion: 'Which file is completely OPEN right now, and why does it matter?',
      scanOptions: [
        'The e-file — push e4',
        'The d-file has ZERO pawns! Moving a Rook onto d1 controls the entire open highway!',
        'The a-file — push a3',
        'No file is open'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! A file with zero pawns is an open highway straight into the opponent’s camp—put a Rook on it first!',
      acceptedMoves: ['a1d1', 'f1d1'],
      successMessage: 'Highway claimed! Your Rook now controls the entire d-file and prepares to invade Black’s 7th rank!',
      successArrows: [{ from: 'a1', to: 'd1', color: 'green' }, { from: 'd1', to: 'd8', color: 'amber' }],
      trapFeedback: {
        h3h4: {
          message: 'Don’t push flank pawns and let Black claim the open d-file first! Put a Rook on d1!',
          arrows: [{ from: 'a1', to: 'd1', color: 'amber' }]
        },
        a2a3: {
          message: 'Too slow! Seize the open d-file with a Rook immediately!',
          arrows: [{ from: 'a1', to: 'd1', color: 'amber' }]
        }
      },
      hint1: 'Find the file with NO pawns at all on it.',
      hint2: 'Put either Rook onto d1 (Rad1 or Rfd1)!',
      helperNote: 'Control of an open file decides countless 800–1000 games.'
    },
    {
      id: 'p3-d24-2',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Double Your Rooks ("Heavy Artillery")!',
      fen: '3r2k1/pp2qppp/8/8/8/8/PP1R1PPP/R5K1 w - - 0 22',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'e7' },
      story: 'Black is guarding the d-file with Rd8 + Qe7. If you trade Rooks cleanly right now (Rxd8+), Black keeps control of the d-file (`Qxd8`)!',
      scanQuestion: 'Instead of surrendering the open d-file with a quick trade, how do you build overwhelming pressure?',
      scanOptions: [
        'Trade immediately on d8',
        'Bring your BACK Rook behind your front Rook so you attack d8 TWICE!',
        'Retreat Rd2 back to d1',
        'Push g3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Doubling Rooks on the open file lets YOU keep control (if Black trades, your second Rook recaptures on d8!).',
      acceptedMoves: ['a1d1'],
      successMessage: 'Doubled Rooks! Now Black cannot escape losing control of the open d-file (and Qxd8 would drop to Rxd8)!',
      successArrows: [{ from: 'a1', to: 'd1', color: 'green' }, { from: 'd1', to: 'd8', color: 'amber' }],
      trapFeedback: {
        d2d8: {
          message: 'Wait—after Rxd8+ Qxd8, you gave Black the entire open d-file! Double Rooks behind yours first!',
          arrows: [{ from: 'a1', to: 'd1', color: 'amber' }]
        }
      },
      hint1: 'Use your sleeping Rook on a1 to back up Rd2 along the d-file!',
      hint2: 'Play Rad1!',
      helperNote: 'Keep the tension and double Rooks before trading on an open file.'
    },
    {
      id: 'p3-d24-3',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Invade the 7th Rank! ("Pig on the 7th")',
      fen: '4k3/p4ppp/1p6/8/8/1P6/P4PPP/3R2K1 w - - 0 25',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'e8' },
      story: 'The d-file is wide open and Black has zero defense on their 7th rank—where ALL of their base pawns live!',
      scanQuestion: 'What makes putting a Rook on your opponent’s 7th rank (`rank 7`) so deadly?',
      scanOptions: [
        'Rooks belong on rank 1 only',
        'Your Rook traps Black’s King on the back rank AND attacks their unmoved pawns from the side!',
        'It gives Checkmate immediately',
        'To hide from the Black King'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! A Rook on the 7th rank hems in the enemy King AND gobbles base pawns (a7, f7, g7) sideways!',
      acceptedMoves: ['d1d7'],
      successMessage: '7th-rank invasion! Rd7 traps Black’s King on the edge and attacks BOTH a7 and f7 simultaneously!',
      successArrows: [
        { from: 'd1', to: 'd7', color: 'green' },
        { from: 'd7', to: 'a7', color: 'amber' },
        { from: 'd7', to: 'f7', color: 'amber' }
      ],
      trapFeedback: {
        d1e1: {
          message: 'Re1+ only gives a harmless Check—Kf8 saves everything. Invade the 7th rank instead!',
          arrows: [{ from: 'd1', to: 'd7', color: 'amber' }]
        },
        h2h3: {
          message: 'Don’t creep on the wing when the 7th rank is wide open!',
          arrows: [{ from: 'd1', to: 'd7', color: 'amber' }]
        }
      },
      hint1: 'Drive your d1 Rook all the way onto Black’s pawn line!',
      hint2: 'Play Rd7!',
      helperNote: 'A Rook on the 7th rank is worth at least an extra pawn in pressure.'
    },
    {
      id: 'p3-d24-4',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Challenge the Enemy Rook on the Open File!',
      fen: '2r3k1/pp3ppp/8/8/8/6P1/PP3PKP/3R4 w - - 0 24',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'c8' },
      story: 'Black just seized the open c-file and threatens `...Rc2` next turn, wiping out your b2 and f2 pawns!',
      scanQuestion: 'How do you stop Black’s Rook from invading your 2nd rank (`...Rc2`)?',
      scanOptions: [
        'Push b3 and hide passively',
        'Swing your Rook directly onto the open c-file to challenge Black’s Rook and stop invasion!',
        'Run Rd7 immediately without checking c2',
        'Push a3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never leave an open file uncontested when an enemy Rook is about to invade your 2nd rank—meet it on the file!',
      acceptedMoves: ['d1c1', 'd1d2'],
      successMessage: 'Great defense! Contending the c-file immediately blocks ...Rc2 (and if Rxc1, your King still guards everything safely!).',
      successArrows: [{ from: 'd1', to: 'c1', color: 'green' }],
      trapFeedback: {
        b2b3: {
          message: 'b3 still allows ...Rc2!! invading your 2nd rank and eating f2/a2!',
          arrows: [{ from: 'c8', to: 'c2', color: 'red' }]
        },
        d1d7: {
          message: 'Careful! Rd7 ignores ...Rc2 hitting f2 AND b2!',
          arrows: [{ from: 'c8', to: 'c2', color: 'red' }]
        }
      },
      hint1: 'Block Black’s open c-file before ...Rc2 lands!',
      hint2: 'Play Rc1 (or Rd2)!',
      helperNote: 'Contest open files before the enemy Rook drops onto your 2nd rank.'
    },
    {
      id: 'p3-d24-5',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Stop Enemy 7th/2nd-Rank Invasion Before Pawn Hunting!',
      fen: '4r1k1/pp3pp1/7p/8/8/7P/PP3PP1/3R2K1 w - - 0 26',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'e8' },
      story: 'It’s tempting to throw `Rd7` straight at Black’s pawns—but check what happens if Black replies `...Re2`!',
      scanQuestion: 'Why is activating your King toward e2 stronger than greedily rushing to the 7th rank right away?',
      scanOptions: [
        'Rooks are weaker on rank 7',
        'Without covering e2 first, ...Re2 invades your 2nd rank attacking BOTH b2 and f2!',
        'Kf1 threatens Checkmate',
        'Black threatens Qxe1#'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Step your King toward the center to cover e2 BEFORE rushing forward with your Rook!',
      acceptedMoves: ['g1f1'],
      successMessage: 'Prophylaxis + Endgame King activation! Kf1 stops ...Re2 cold and activates your King toward the center!',
      successArrows: [{ from: 'g1', to: 'f1', color: 'green' }, { from: 'f1', to: 'e2', color: 'amber' }],
      trapFeedback: {
        d1d7: {
          message: 'Greedy! After Rd7 Re2!, Black attacks BOTH b2 and f2 and eats your entire camp!',
          arrows: [{ from: 'e8', to: 'e2', color: 'red' }, { from: 'e2', to: 'b2', color: 'red' }]
        }
      },
      hint1: 'Where is Black’s e8 Rook trying to jump next move?',
      hint2: 'Play Kf1 to block e2 AND activate your King!',
      helperNote: 'Endgame bonus: King steps forward AND blocks enemy Rook entry.'
    },
    {
      id: 'p3-d24-6',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Claim the Open c-File First (`Black Side!`)',
      fen: 'r4rk1/pp1n1ppp/3qp3/3p4/3P4/3QP3/PP1N1PPP/R4RK1 b - - 2 14',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'd2' },
      story: 'Scan all 8 files vertically (`a` through `h`). Exactly ONE file has ZERO pawns from either White or Black!',
      scanQuestion: 'Which vertical column is a completely open Rook highway right now?',
      scanOptions: [
        'The d-file',
        'The c-file (`0 pawns`!) — put your Rook onto c8 FIRST before White plays Rac1!',
        'The e-file',
        'No file is open'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Zero pawns stand on the c-file—claim it immediately with a Rook before White grabs it!',
      acceptedMoves: ['a8c8', 'f8c8'],
      successMessage: 'File seized! With Black claiming c8 first, White must fight from behind for c-file control.',
      successArrows: [{ from: 'a8', to: 'c8', color: 'green' }, { from: 'c8', to: 'c2', color: 'amber' }],
      trapFeedback: {
        h7h6: {
          message: 'Slow! White plays Rac1 next turn and steals the ONLY open file on the board!',
          arrows: [{ from: 'a8', to: 'c8', color: 'amber' }]
        }
      },
      hint1: 'Find the file with NO pawns at all (`no a, b, d, e... only c!`).',
      hint2: 'Play ...Rac8 (or ...Rfc8)!',
      helperNote: 'Open-file racing (`who puts a Rook there first`) decides middlegames.'
    },
    {
      id: 'p3-d24-7',
      stage: 'midgame',
      kind: 'move',
      title: 'Double Pigs on the 7th Rank! (`Both Rooks Together!`)',
      fen: '6k1/p1R2ppp/1p6/8/8/1P6/P4PPP/3R2K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'g8' },
      story: 'Your c7 Rook already stands on rank 7 (`and Black has 0 Rooks left on the board!`). Bring your second Rook up onto the 7th rank (`Double Pigs on the 7th!`)!',
      acceptedMoves: ['d1d7'],
      successMessage: 'Devastating! Two Rooks side-by-side on rank 7 (`Rc7 + Rd7`) overwhelm f7 and win every pawn (`or force Checkmate!`)!',
      successArrows: [{ from: 'd1', to: 'd7', color: 'green' }, { from: 'd7', to: 'f7', color: 'amber' }],
      trapFeedback: {
        c7a7: {
          message: 'Rxa7 grabs 1 pawn slowly when Rd7 (`doubling BOTH Rooks on rank 7!`) crushes f7 and threatens mate immediately!',
          arrows: [{ from: 'd1', to: 'd7', color: 'amber' }]
        }
      },
      hint1: 'Join your c7 Rook on the 7th rank with your d1 Rook!',
      hint2: 'Play Rd7!',
      helperNote: 'Two Rooks together on rank 7 is nicknamed "pigs on the 7th"—practically unbeatable!'
    },
    {
      id: 'p3-d24-8',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Neutralize White’s Open-File Control Immediately!',
      fen: 'r5k1/pp3pp1/7p/8/8/7P/PP3PP1/2R3K1 b - - 0 24',
      playerColor: 'b',
      lastMove: { from: 'a1', to: 'c1' },
      story: 'White just seized the open c-file (`Rc1`), ready to drop `Rc7` onto your 7th rank next turn! Challenge that file right away!',
      scanQuestion: 'What happens if you play a passive edge pawn like `...a6??` instead of contesting the c-file?',
      scanOptions: [
        'Black stays solid',
        'White invades with Rc7 attacking b7 (`and freeing rank 7 pressure!`). Put YOUR Rook on `c8` right now to contest!',
        'Black traps Rc1',
        'c7 drops anyway'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never leave the open file unopposed (`...Rc8` challenges `Rc1` and blocks `Rc7` cleanly)!',
      acceptedMoves: ['a8c8'],
      successMessage: 'Active defense! Challenging on c8 stops Rc7 cold—if White trades on c8, you’re completely equal!',
      successArrows: [{ from: 'a8', to: 'c8', color: 'green' }],
      trapFeedback: {
        a7a6: {
          message: 'Passive! Next turn White plays Rc7 tying down b7 and dominating your entire 7th rank!',
          arrows: [{ from: 'c1', to: 'c7', color: 'red' }]
        }
      },
      hint1: 'Meet White’s Rook head-on along the open c-file!',
      hint2: 'Play ...Rc8!',
      helperNote: 'Rule vs open-file threat: oppose the file before they enter rank 7/2.'
    },

    // ================= DAY 25 =================
    {
      id: 'p3-d25-1',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Attack the Base of Black’s Pawn Chain!',
      fen: 'r1bqkb1r/pp3ppp/2n1pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq - 0 5',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'e6' },
      story: 'Black built a sturdy pawn duo (`e6` backing up `d5`). Don’t just stare passively at `d5`—chip away at it with a side-center pawn break!',
      scanQuestion: 'Which pawn break challenges Black’s d5 stronghold cleanly without weakening your King?',
      scanOptions: [
        'Push g4 on the Kingside',
        'Push your c-pawn two squares to put immediate pressure on d5 and open lines for your Queenside!',
        'Push h4',
        'Push a3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! In Queen’s Pawn structures, hitting the base of their chain from the side challenges the center right away!',
      acceptedMoves: ['c2c4'],
      successMessage: 'Grandmaster positional strike! c4 undermines Black’s central d5 grip and fights for space.',
      successArrows: [{ from: 'c2', to: 'c4', color: 'green' }, { from: 'c4', to: 'd5', color: 'amber' }],
      trapFeedback: {
        g2g4: {
          message: 'Never rip open your own Kingside when the battle is on c4/d5!',
          arrows: [{ from: 'c2', to: 'c4', color: 'amber' }]
        },
        a2a3: {
          message: 'Too passive—attack Black’s d5 center directly with your c-pawn!',
          arrows: [{ from: 'c2', to: 'c4', color: 'amber' }]
        }
      },
      hint1: 'Use your c2 pawn to challenge Black’s d5 pawn.',
      hint2: 'Play c4!',
      helperNote: 'Golden pawn-break rule: hit central pawn chains from the side (c4 vs d5, or ...c5 vs d4).'
    },
    {
      id: 'p3-d25-2',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Blow Open the Center vs. an Uncastled King!',
      fen: 'r1bqk2r/ppp2ppp/2n1pn2/3p4/3P4/2NBPN2/PPP2PPP/R1BQR1K1 w kq - 0 9',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'c6' },
      story: 'Compare Kings: YOUR King is castled safely behind Re1, while Black’s King is still stuck on e8! Break the center wide open!',
      scanQuestion: 'Why is this the exact moment to play a central pawn break on the e-file?',
      scanOptions: [
        'It hides my Bishop',
        'My King is already safe and Re1 faces e8—opening the center punishes Black’s uncastled King!',
        'I should wait until Black castles first',
        'Pushing h3 is safer'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never leave an uncastled enemy King comfortable—open central lines while YOUR Rook is already on e1!',
      acceptedMoves: ['e3e4'],
      successMessage: 'Boom! e4 cracks the e-file open right in front of Black’s uncastled King!',
      successArrows: [{ from: 'e3', to: 'e4', color: 'green' }, { from: 'e1', to: 'e8', color: 'amber' }],
      trapFeedback: {
        h2h3: {
          message: 'Waiting lets Black castle away to safety! Crack open the center RIGHT NOW!',
          arrows: [{ from: 'e3', to: 'e4', color: 'amber' }]
        }
      },
      hint1: 'Prepare to open the e-file with your e3 pawn!',
      hint2: 'Play e4!',
      helperNote: 'Open lines when ahead in King safety and development.'
    },
    {
      id: 'p3-d25-3',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Keep the Tension! (Don’t Help Your Opponent Develop)',
      fen: 'r1bqk2r/ppp1bppp/2n1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 2 6',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'e7' },
      story: 'Notice the pawn tension (`c4` vs `d5`). Many 700–800 players panic and immediately chop `cxd5` without a reason!',
      scanQuestion: 'What goes wrong if you release the tension too early with `cxd5`?',
      scanOptions: [
        'You win a pawn',
        'After cxd5 exd5, Black’s trapped c8 Bishop gets a free diagonal AND Black loses all center pressure—just develop and keep tension!',
        'Black’s Queen falls',
        'It puts Black in check'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Keeping tension forces Black to worry about d5 on every move while you develop smoothly!',
      acceptedMoves: ['c1g5', 'e2e3', 'c1f4'],
      successMessage: 'Master restraint! Keeping central tension lets your Bishops enter actively without helping Black’s c8 Bishop.',
      successArrows: [{ from: 'c1', to: 'g5', color: 'green' }],
      trapFeedback: {
        c4d5: {
          message: 'Wait! Wait—cxd5 exd5 relieves ALL Black tension and opens the c8–h3 diagonal for Black’s Bishop for free! Develop instead!',
          arrows: [{ from: 'c8', to: 'g4', color: 'red' }]
        }
      },
      hint1: 'Don’t trade pawns automatically (`"to take is a mistake"` unless it wins something!). Develop your dark Bishop or play e3!',
      hint2: 'Play Bg5, Bf4, or e3 while keeping the c4–d5 tension!',
      helperNote: '800→1000 secret: whoever releases pawn tension first for nothing usually helps the opponent.'
    },
    {
      id: 'p3-d25-4',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'The 3-vs-3 Pawn Breakthrough!',
      fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 40',
      playerColor: 'w',
      lastMove: { from: 'h8', to: 'g8' },
      story: 'You have 3 pawns on the 5th rank facing Black’s 3 pawns on the 7th rank—far away from Black’s King! One shocking push creates an unstoppable Queen!',
      scanQuestion: 'Which pawn sacrifices itself first so another pawn slips straight through to promotion?',
      scanOptions: [
        'Walk your King for 6 moves (`Kf2`)',
        'Push the MIDDLE pawn first! Whichever way Black captures back, one of your edge pawns slips straight through!',
        'Push the edge pawn on the a-file',
        'It’s an automatic Draw'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Advancing the center-most of the three pawns splits Black’s defenders so one side pawn promotes by force!',
      acceptedMoves: ['b5b6'],
      successMessage: 'Brilliant pawn breakthrough! Pushing b6 forces one pawn straight to promotion (1...cxb6 2. a6 bxa6 3. c6 -> Queen, or 2. c6 bxc6 3. a6 -> Queen)!',
      successArrows: [{ from: 'b5', to: 'b6', color: 'green' }, { from: 'c5', to: 'c6', color: 'amber' }],
      trapFeedback: {
        a5a6: {
          message: 'Wait—a6 allows ...b6!! locking all 3 pawns completely (`b5` blocked, `c5` blocked, `a6` blocked)! Push the middle pawn instead!',
          arrows: [{ from: 'b5', to: 'b6', color: 'amber' }]
        },
        c5c6: {
          message: 'c6 allows ...b6!! freezing your breakthrough! Break with the MIDDLE pawn (`b6`) first!',
          arrows: [{ from: 'b5', to: 'b6', color: 'amber' }]
        }
      },
      hint1: 'Attack both Black defenders at once by pushing the middle pawn!',
      hint2: 'Play b6!',
      helperNote: 'Classic 3-vs-3 pawn breakthrough pattern—memorize b6!!'
    },
    {
      id: 'p3-d25-5',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Push Your Passed Pawn! ("Passed Pawns Must Be Pushed")',
      fen: '1r4k1/5ppp/8/2P5/8/8/5PPP/2R3K1 w - - 0 35',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'b8' },
      story: 'No enemy pawn can stop your c5 passed pawn, and your Rook backs it up cleanly along the c-file!',
      scanQuestion: 'How do you make Black panic and tie down their Rook and King immediately?',
      scanOptions: [
        'Push h3 passively',
        'Push your passed pawn forward backed by the Rook behind it—every step paralyzes Black’s pieces!',
        'Retreat Rc2',
        'Move Kf1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! A passed pawn backed by a Rook behind it gets stronger with every single step forward!',
      acceptedMoves: ['c5c6'],
      successMessage: 'Passed pawns must be pushed! Now c7 is threatened next turn and Black’s Rook must go completely passive.',
      successArrows: [{ from: 'c5', to: 'c6', color: 'green' }],
      trapFeedback: {
        c1c2: {
          message: 'Why shuffle your Rook when it’s ALREADY behind your passed c-pawn? Push the pawn!',
          arrows: [{ from: 'c5', to: 'c6', color: 'amber' }]
        }
      },
      hint1: 'Your Rook already sits behind the passed pawn—march the pawn forward!',
      hint2: 'Play c6!',
      helperNote: 'Nimzowitsch rule: a passed pawn is a criminal that must be pushed (or blockaded)!'
    },
    {
      id: 'p3-d25-6',
      stage: 'midgame',
      kind: 'choice_then_move',
      title: 'Strike White’s Center Chain With ...c5! (`Black Side`)',
      fen: 'r1bqk2r/ppp1bppp/4pn2/3pP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 0 6',
      playerColor: 'b',
      lastMove: { from: 'c2', to: 'c3' },
      story: 'White built a strong pawn wall (`d4 → e5`). Don’t sit cramped behind it! Strike the base of their chain (`d4`) cleanly.',
      scanQuestion: 'Which pawn break immediately challenges White’s `d4` center (`breaking out for your Queenside`)?',
      scanOptions: [
        'Push ...h6 defensively',
        'Push your c-pawn (`two squares`) to attack `d4` at the base of White’s pawn chain!',
        'Push ...a5',
        'Play ...Ne4 right away without pawn support'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! In closed center chains (`White d4+e5`), hitting the base with `...c5` (`opening lines against d4`) is the #1 break!',
      acceptedMoves: ['c7c5'],
      successMessage: 'Text-book center break! Pushing ...c5 undermines d4 immediately (`putting White under pressure`).',
      successArrows: [{ from: 'c7', to: 'c5', color: 'green' }, { from: 'c5', to: 'd4', color: 'amber' }],
      trapFeedback: {
        h7h6: {
          message: 'Way too passive! White keeps squeezing while your Queenside sits cramped—strike d4 with ...c5!',
          arrows: [{ from: 'c7', to: 'c5', color: 'amber' }]
        }
      },
      hint1: 'Attack White’s d4 pawn from the c-file!',
      hint2: 'Play ...c5!',
      helperNote: 'Same chain-base rule for Black: always break with ...c5 (or ...f6) vs d4–e5!'
    },
    {
      id: 'p3-d25-7',
      stage: 'midgame',
      kind: 'move',
      title: 'Don’t Lock Your Own Bishops by Pushing `d5??`!',
      fen: 'r2qk2r/pp2bppp/2n1pn2/2pp4/3PP3/2N2N2/PPP2PPP/R1BQ1RK1 w - - 2 9',
      playerColor: 'w',
      lastMove: { from: 'c7', to: 'c5' },
      story: 'Black just played ...c5 while their King STILL sits uncastled on e8! Don’t help Black develop ...Bxc5 by taking `dxc5??`—crack open the e-file (`or push forward!`)!',
      acceptedMoves: ['e4d5', 'e4e5', 'c1g5'],
      successMessage: 'Great central judgment! Breaking open e5/d5 keeps pressure straight onto Black’s uncastled King without giving Be7 a free move to c5!',
      successArrows: [{ from: 'e4', to: 'd5', color: 'green' }],
      trapFeedback: {
        d4c5: {
          message: 'Wait—dxc5 lets Black recapture ...Bxc5 (`developing their Bishop for free AND fixing their center!`). Hit e5 or exd5 instead!',
          arrows: [{ from: 'e7', to: 'c5', color: 'red' }]
        }
      },
      hint1: 'Don’t capture c5 (`it helps Be7 reach c5 for free!`). Strike in the middle with e4→e5 or exd5!',
      hint2: 'Play exd5, e5, or Bg5!',
      helperNote: 'Never release a central capture in a way that develops the opponent’s Bishop for free.'
    },
    {
      id: 'p3-d25-8',
      stage: 'endgame',
      kind: 'move',
      title: 'Support Your Passed Pawn Candidate With `b4` (`Majority Push!`)',
      fen: '6k1/pp3ppp/8/8/1PP5/8/P4PPP/6K1 w - - 0 32',
      playerColor: 'w',
      lastMove: { from: 'h8', to: 'g8' },
      story: 'Notice the pawn count on the Queenside: YOU have 3 pawns (`a2, b4, c4`) vs Black’s 2 pawns (`a7, b7`)! Create a passed pawn by pushing the **unopposed candidate** (`c5!`)!',
      acceptedMoves: ['c4c5'],
      successMessage: 'Majority technique! Rule: in a 3-vs-2 pawn majority, push the pawn with NO opposing pawn in front (`c5`) to create a passed pawn cleanly!',
      successArrows: [{ from: 'c4', to: 'c5', color: 'green' }],
      trapFeedback: {
        b4b5: {
          message: 'Wait—pushing the opposed b-pawn first (`b5?`) makes `c4` fall behind (`after ...b6!` it’s paralyzed)! Advance the unopposed `c4` candidate first!',
          arrows: [{ from: 'c4', to: 'c5', color: 'amber' }]
        }
      },
      hint1: 'In a 3-vs-2 majority (`a,b,c vs a,b`), push the pawn that has NO opposing Black pawn on its file (`c-file`!).',
      hint2: 'Play c5!',
      helperNote: '800→1000 endgame rule: always push your "candidate" (the pawn with an empty file ahead).'
    },

    // ================= DAY 26 =================
    {
      id: 'p3-d26-1',
      stage: 'endgame',
      kind: 'multi_move',
      botType: 'kp_race',
      title: 'Convert King + Pawn Endgame (Live Bot!)',
      fen: '8/8/4k3/8/3K4/4P3/8/8 w - - 0 45',
      playerColor: 'w',
      lastMove: { from: 'e7', to: 'e6' },
      story: '100% essential 1000-Elo skill! Never push your pawn first—march YOUR King ahead (take "nose-to-nose" Opposition on e4, then e5, then e6!) so your pawn promotes to a Queen safely.',
      goalText: 'Promote your e-pawn safely to a Queen (or deliver Checkmate)—if Black captures it or Stalemates, retry!',
      hint1: 'Step in front of your pawn first (`Ke4`), directly facing Black’s King with 1 square between you!',
      hint2: '1. Ke4! Then follow Black forward (`Ke5` -> `Ke6` or around the side) until your King clears the e8 promotion square, then push e4–e8=Q!',
      helperNote: 'Remind the 2 King+Pawn laws: King ALWAYS leads the pawn, and step across from the enemy King (Opposition) so THEY must step aside!'
    },
    {
      id: 'p3-d26-2',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'The Rule of the Square! (Can You Catch the Pawn?)',
      fen: '8/6k1/8/p7/8/5K2/8/8 w - - 0 50',
      playerColor: 'w',
      lastMove: { from: 'a6', to: 'a5' },
      story: 'Black’s a5 pawn wants to sprint down `a5 → a1` (4 steps). Imagine the `5×5` square `a5–e5–e1–a1`. Right now your King on f3 is just OUTSIDE the square!',
      scanQuestion: 'How do you test the "Rule of the Square" without calculating 6 moves in your head?',
      scanOptions: [
        'Run forward to g4',
        'If your King can step INSIDE the pawn’s square (onto the e-file right now!), you catch it cleanly before it promotes!',
        'Retreat back to h1',
        'It’s impossible to catch any passed pawn'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Because it’s YOUR turn, stepping onto e4, e3, or e2 puts your King INSIDE the `a5–e5–e1–a1` square—catching `a1` by 1 tempo!',
      acceptedMoves: ['f3e3', 'f3e4', 'f3e2'],
      successMessage: 'Inside the Square! Even if Black pushes `...a4 → a3 → a2 → a1`, your King reaches the pawn right on time!',
      successArrows: [{ from: 'f3', to: 'e3', color: 'green' }, { from: 'e3', to: 'a1', color: 'amber' }],
      trapFeedback: {
        f3f4: {
          message: 'Wait—staying on f4 keeps you OUTSIDE Black’s `a5–e5–e1–a1` square! After ...a4, Black wins the race (`a1=Q`)!',
          arrows: [{ from: 'a5', to: 'a1', color: 'red' }]
        },
        f3g4: {
          message: 'Wrong direction! Black’s pawn marches down `a4–a3–a2–a1` unchecked!',
          arrows: [{ from: 'a5', to: 'a1', color: 'red' }]
        }
      },
      hint1: 'Count from `a5` down to `a1` (4 squares), then 4 files across (`b, c, d, e`). Step onto the e-file!',
      hint2: 'Play Ke3 (or Ke4 / Ke2) to step inside the Square!',
      helperNote: 'The Rule of the Square saves minutes of calculation in endgames.'
    },
    {
      id: 'p3-d26-3',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Lead With Your King — Don’t Push the Pawn Into a Draw!',
      fen: '4k3/8/3P4/3K4/8/8/8/8 w - - 0 50',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'e8' },
      story: 'Almost promoted! Your pawn sits on d6 and your King on d5. One careless check gives Black a Draw (`1. d7+ Kd8 2. Kd6` Stalemate, or `2. Ke6` still draws? Wait: check!).',
      scanQuestion: 'What happens if you push your pawn forward with Check right now instead of leading with your King?',
      scanOptions: [
        'White promotes immediately',
        'Black’s King steps right in front of the pawn (`Kd8`), setting up a Draw/Stalemate trap! Walk YOUR King to the 6th rank first!',
        'White wins faster',
        'It’s Checkmate'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Put YOUR King onto the 6th rank beside your pawn first so it controls the promotion square!',
      acceptedMoves: ['d5c6', 'd5e6'],
      successMessage: 'Clean technique! Putting your King onto c6 or e6 controls d8 completely—next move `d7` wins cleanly without any stalemate!',
      successArrows: [{ from: 'd5', to: 'e6', color: 'green' }],
      trapFeedback: {
        d6d7: {
          message: 'Classic blunder! Pushing d7+ forces ...Kd8 (`in front of your pawn!`), letting Black hold the Draw cleanly (`2. Kd6` = Stalemate)!',
          arrows: [{ from: 'e8', to: 'd8', color: 'red' }]
        }
      },
      hint1: 'Keep the pawn on d6 for 1 move and step your King onto the 6th rank!',
      hint2: 'Play Ke6 or Kc6!',
      helperNote: 'King on the 6th rank in front/next to a 6th-rank pawn guarantees promotion!'
    },
    {
      id: 'p3-d26-4',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Take Direct Opposition ("Step Nose-to-Nose!")',
      fen: '8/8/3k4/8/8/2K1P3/8/8 w - - 0 46',
      playerColor: 'w',
      lastMove: { from: 'c7', to: 'd6' },
      story: 'Black’s King sits on d6 trying to keep yours out. You only win this pawn endgame if you take "Opposition"—stepping directly face-to-face with 1 empty square between the Kings!',
      scanQuestion: 'Where do you move your King so Black’s King is forced to give ground ("whoever moves next loses the stare-down")?',
      scanOptions: [
        'Push e4 immediately',
        'Step straight onto `d4` — face-to-face across from `d6` with 1 square between Kings!',
        'Step back to c2',
        'Walk to b4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Moving face-to-face onto d4 puts Black on the move—their King MUST step aside (`...Ke6` lets you invade `Kc5`; `...Kc6` lets you invade `Ke5`)!',
      acceptedMoves: ['c3d4'],
      successMessage: 'Direct Opposition! Because Black must move next from `d6`, whichever way their King steps aside, YOUR King marches forward onto the 5th rank!',
      successArrows: [{ from: 'c3', to: 'd4', color: 'green' }],
      trapFeedback: {
        e3e4: {
          message: 'Never push the pawn ahead of your King! Black plays ...Ke5 stopping everything cleanly!',
          arrows: [{ from: 'd6', to: 'e5', color: 'red' }]
        },
        c3d3: {
          message: 'Kd3 allows Black to play ...Kd5! taking Opposition AGAINST you and blocking your advance!',
          arrows: [{ from: 'd6', to: 'd5', color: 'red' }]
        }
      },
      hint1: 'Face Black’s King directly along the d-file (`1` empty square between you on d5).',
      hint2: 'Play Kd4!',
      helperNote: 'Direct Opposition = same file/rank, 1 empty square between Kings, and you just moved there.'
    },
    {
      id: 'p3-d26-5',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Edge-Pawn Draw Warning vs. Outflanking!',
      fen: '8/8/5k2/8/4K1P1/8/8/8 w - - 0 46',
      playerColor: 'w',
      lastMove: { from: 'g7', to: 'f6' },
      story: 'Your g4 pawn is safe, and Black’s King stands on f6. Watch out: pushing g5+ blindly drops the pawn (`...Kxg5`), and stepping back lets Black eat it too!',
      scanQuestion: 'How do you walk YOUR King in front of `g4` safely without hanging your pawn?',
      scanOptions: [
        'Push g5+ right away',
        'Step UP next to your pawn directly facing Black’s King (1 square between Kings = Opposition)!',
        'Retreat backward to d3',
        'Push g5+ so Kings trade'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Step directly opposite Black’s King across `f5`—taking Opposition while safeguarding your g4 pawn!',
      acceptedMoves: ['e4f4'],
      successMessage: 'Awesome! Kf4 puts YOUR King directly across from f6 (Opposition!) while backing up your g-pawn so it can advance safely!',
      successArrows: [{ from: 'e4', to: 'f4', color: 'green' }],
      trapFeedback: {
        g4g5: {
          message: 'Careful! Black’s King on f6 simply captures Kxg5! Always check if your pawn is defended!',
          arrows: [{ from: 'f6', to: 'g5', color: 'red' }]
        },
        e4d4: {
          message: 'Passive! Stepping away lets Black play ...Kg5 winning your g4 pawn next turn!',
          arrows: [{ from: 'f6', to: 'g5', color: 'red' }]
        }
      },
      hint1: 'Face Black’s f6 King across f5 (`Direct Opposition`) right next to your pawn!',
      hint2: 'Play Kf4!',
      helperNote: 'Watch out for both g5+?? Kxg5 and stepping too far away from your pawn.'
    },
    {
      id: 'p3-d26-6',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Hold the Draw From Below (`Take Opposition as Black!`)',
      fen: '8/8/3k4/8/8/3KP3/8/8 b - - 0 48',
      playerColor: 'b',
      lastMove: { from: 'c3', to: 'd3' },
      story: 'You’re down a pawn (`e3`). You CAN still save a clean Draw if you block White’s King using Direct Opposition!',
      scanQuestion: 'Where must your King step (`facing White’s d3 King`) so White can NEVER take Opposition cleanly?',
      scanOptions: [
        'Retreat ...Ke6 letting White forward',
        'Step right to `d5` (`face-to-face across d4`)—taking Direct Opposition and blocking White’s advance!',
        'Step sideways to c6',
        'Walk back to e7'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Taking Opposition (`...Kd5`) forces White to move first—if `1. e4+` then `1...Ke5`, holding the Draw 100% cleanly!',
      acceptedMoves: ['d6d5'],
      successMessage: 'Text-book defensive Opposition! After ...Kd5, if e4+ then ...Ke5 blockades completely; if Kc3 then ...Ke4/Ke5 holds cleanly!',
      successArrows: [{ from: 'd6', to: 'd5', color: 'green' }],
      trapFeedback: {
        d6e6: {
          message: 'Passive! After ...Ke6??, White steps Kd4! seizing Opposition against you and promoting e3!',
          arrows: [{ from: 'd3', to: 'd4', color: 'red' }]
        },
        d6c6: {
          message: 'Sideways ...Kc6?? gives White Kd4 / Ke4, winning Opposition cleanly!',
          arrows: [{ from: 'd3', to: 'd4', color: 'red' }]
        }
      },
      hint1: 'Step straight forward on the d-file facing Kd3 across 1 square (`d4`)!',
      hint2: 'Play ...Kd5!',
      helperNote: 'King+Pawn defense saves half-points you thought were completely lost!'
    },
    {
      id: 'p3-d26-7',
      stage: 'endgame',
      kind: 'move',
      title: 'Rule of the Square (Black Side — Catch the Runaway Pawn!)',
      fen: '8/8/8/2k5/7P/8/8/6K1 b - - 0 50',
      playerColor: 'b',
      lastMove: { from: 'h3', to: 'h4' },
      story: 'White’s h4 pawn wants to sprint up `h4 → h8` (`4` steps: draw the `5×5` square `h4–d4–d8–h8`). Step INSIDE that square right now to catch it!',
      acceptedMoves: ['c5d5', 'c5d6', 'c5d4'],
      successMessage: 'Caught cleanly! Stepping onto the d-file enters the `h4–d4–d8–h8` Square so Black stops h8 just in time!',
      successArrows: [{ from: 'c5', to: 'd5', color: 'green' }, { from: 'd5', to: 'h8', color: 'amber' }],
      trapFeedback: {
        c5c6: {
          message: 'Outside the Square! After ...Kc6?? 2. h5 Kd7 3. h6 Ke7 4. h7 Kf7 5. h8=Q!, you arrive 1 move too late!',
          arrows: [{ from: 'h4', to: 'h8', color: 'red' }]
        }
      },
      hint1: 'Count 4 files left from the h-file (`h → g → f → e → d`). Step onto the d-file right now!',
      hint2: 'Play ...Kd5 (or ...Kd6 / ...Kd4)!',
      helperNote: 'Check the Square on BOTH offense and defense.'
    },
    {
      id: 'p3-d26-8',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Distant Opposition! (`Same Color/Odd Distance Rule`)',
      fen: '5k2/8/8/8/8/3P4/8/4K3 w - - 0 42',
      playerColor: 'w',
      lastMove: { from: 'e8', to: 'f8' },
      story: 'Both Kings are still far apart! Remember: Opposition works at LONG distance too (`step onto their SAME vertical file with an ODD number of empty squares between you`)!',
      scanQuestion: 'Black’s King sits on f8. How do you take Distant Opposition right now so YOU win the eventual face-to-face stare-down?',
      scanOptions: [
        'Step to d2 toward the d-pawn',
        'Step onto `f2` — matching Black’s f-file with 5 empty squares between Kings (`odd gap = Opposition!`)!',
        'Push d4 immediately',
        'Step backward to f1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Matching Black on the f-file with 5 squares (`an odd number!`) between Kings forces Black backward step-by-step all the way to `Kf4 vs Kf6`!',
      acceptedMoves: ['e1f2'],
      successMessage: 'Grandmaster distant opposition! Now if Black plays ...Kf7 you play Kf3 (`keeping odd distance`), and if ...Ke7 you invade toward the d-pawn (`Ke3`)!',
      successArrows: [{ from: 'e1', to: 'f2', color: 'green' }, { from: 'f2', to: 'f8', color: 'amber' }],
      trapFeedback: {
        e1d2: {
          message: 'Wait—after Kd2?? Ke7!, Black blocks you (`and when you try Ke3/Ke4, Black steps Ke6/Ke5 holding Opposition cleanly!`). Claim the f-file (`Kf2`) first!',
          arrows: [{ from: 'f8', to: 'e7', color: 'red' }]
        },
        d3d4: {
          message: 'Never push your pawn early! Take Opposition with your King first (`Kf2`)!',
          arrows: [{ from: 'e1', to: 'f2', color: 'amber' }]
        }
      },
      hint1: 'Face Black’s f8 King along the SAME f-file with an odd number (`5`) of empty squares between you!',
      hint2: 'Play Kf2!',
      helperNote: 'Simple rule: same file + odd empty squares (`1, 3, or 5`) between Kings when YOU just moved there = Opposition.'
    },

    // ================= DAY 27 =================
    {
      id: 'p3-d27-1',
      stage: 'endgame',
      kind: 'multi_move',
      botType: 'kr_mate',
      title: 'Execute King + Rook Checkmate (Live Bot!)',
      fen: '8/3k4/8/8/R7/4K3/8/8 w - - 0 50',
      playerColor: 'w',
      lastMove: { from: 'c7', to: 'd7' },
      story: 'No Queen needed! Shrink the enemy King’s box rank-by-rank (or file-by-file) using your Rook, walk YOUR King up to cut off escapes, and deliver Checkmate against an edge!',
      goalText: 'Deliver Checkmate with your King and Rook (never leave your Rook undefended next to Black’s King!).',
      hint1: 'Don’t waste time on random checks (`Ra7+` just lets Black run!). First build a fence (`Ra5` or `Kd4` / `Kd3` bringing your King in!).',
      hint2: 'Cut off the rank/file with your Rook, walk your King up toward theirs, use a "Rook waiting move" if needed, and deliver mate along the edge!',
      helperNote: 'Standard 800→1000 technique: 1. Rook builds fence, 2. King walks in, 3. Shrink box without checks.'
    },
    {
      id: 'p3-d27-2',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Build a Fence — Stop Giving Pointless Rook Checks!',
      fen: '8/4k3/8/8/1R6/4K3/8/8 w - - 0 50',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'e7' },
      story: 'Black’s King sits on rank 7 (`e7`). Beginners play `Re4+` or `Rb7+` here, chasing the King everywhere instead of trapping it!',
      scanQuestion: 'How do you shrink Black’s King into a smaller cage cleanly in 1 move?',
      scanOptions: [
        'Give Check on e4 immediately',
        'Slide your Rook quietly onto the 6th rank—building a wall locking Black’s King onto ranks 7 and 8 without any Check!',
        'Retreat Rb1',
        'Step Kf3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Putting your Rook one rank below their King builds an invisible wall across the whole 6th rank!',
      acceptedMoves: ['b4b6'],
      successMessage: 'Invisible wall! With Rb6 sealing rank 6, Black’s King can NEVER cross back toward the center!',
      successArrows: [{ from: 'b4', to: 'b6', color: 'green' }, { from: 'b6', to: 'h6', color: 'amber' }],
      trapFeedback: {
        b4e4: {
          message: 'Pointless check! Re4+ lets Black step to d6 or f6 right back into the center of the board!',
          arrows: [{ from: 'e7', to: 'd6', color: 'red' }]
        }
      },
      hint1: 'Lock Black’s King onto ranks 7 and 8 without giving Check!',
      hint2: 'Play Rb6!',
      helperNote: 'In K+R vs K, quiet cutoff moves are way stronger than checks.'
    },
    {
      id: 'p3-d27-3',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'The "Waiting Rook Move" Trick!',
      fen: '3k4/7R/4K3/8/8/8/8/8 w - - 0 55',
      playerColor: 'w',
      lastMove: { from: 'e8', to: 'd8' },
      story: 'Black just stepped to d8 (`away from your King!`) so `Rh8+` fails (`...Kc7`?! Wait: `Kc7`? No, let’s keep Black locked on rank 8!). Look closely: if you play `Rh8+` right now, Black runs to `c7`!',
      scanQuestion: 'How do you keep rank 7 locked AND force Black’s King to walk right back or corner itself?',
      scanOptions: [
        'Give Check on h8 right away!',
        'Play a quiet waiting slide ALONG the 7th rank—keeping the wall sealed so Black’s King is forced toward the corner!',
        'Step Ke5 backwards',
        'Offer a Draw'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Sliding the Rook along rank 7 wastes 1 turn harmlessly while keeping the wall locked—pushing Black’s King toward the corner!',
      acceptedMoves: ['h7g7', 'h7f7', 'h7e7', 'h7b7', 'h7a7'],
      successMessage: 'Text-book waiting move! Black can only retreat `...Kc8`, and you stay tight on rank 6 for Checkmate in 2–3 moves!',
      successArrows: [{ from: 'h7', to: 'g7', color: 'green' }],
      trapFeedback: {
        h7h8: {
          message: 'Wait—Check lets Black slip out onto the 7th rank (`1...Kc7`), breaking your whole fence!',
          arrows: [{ from: 'd8', to: 'c7', color: 'red' }]
        }
      },
      hint1: 'Keep your Rook on the 7th rank! Slide it 1 square along rank 7 instead of checking on rank 8.',
      hint2: 'Play Rg7 (or Rf7 / Ra7)!',
      helperNote: 'A waiting move along the cutoff rank passes the turn without giving up your wall.'
    },
    {
      id: 'p3-d27-4',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Rook Alone Can’t Checkmate — Bring Your King!',
      fen: '4k3/R7/8/8/8/8/4K3/8 w - - 0 52',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'e8' },
      story: 'Your Rook on a7 already traps Black’s King on the back rank! Now bring your only remaining helper into action.',
      scanQuestion: 'How do you make fast progress from here?',
      scanOptions: [
        'Keep checking along rank 8 (`Ra8+`)',
        'Leave your Rook holding rank 7 as a fence and march YOUR King forward toward rank 6!',
        'Drop your Rook back to a1',
        'Shuffle back to d1'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Once the enemy King is fenced on rank 8, freeze the Rook and sprint your King up to the 6th rank!',
      acceptedMoves: ['e2e3', 'e2d3', 'e2f3'],
      successMessage: 'Fastest path to mate! Keeping Ra7 frozen while marching your King forward finishes in just 4–5 moves.',
      successArrows: [{ from: 'e2', to: 'e3', color: 'green' }],
      trapFeedback: {
        a7a8: {
          message: 'Ra8+ just knocks Black’s King left or right on rank 8 without bringing your King closer to help!',
          arrows: [{ from: 'e2', to: 'e3', color: 'amber' }]
        }
      },
      hint1: 'Your Rook already cut off rank 7—march YOUR King upward!',
      hint2: 'Play Ke3 (or Kd3 / Kf3)!',
      helperNote: 'Exactly like K+Q mate: Rook cuts off, King marches in.'
    },
    {
      id: 'p3-d27-5',
      stage: 'endgame',
      kind: 'move',
      title: 'Deliver Rook + King Mate — Zero Stalemate!',
      fen: 'k7/6R1/1K6/8/8/8/8/8 w - - 0 58',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'a8' },
      story: 'Black’s King is cornered on a8 (`1` step away from mate!). Deliver Checkmate in 1 move—and do NOT stalemate on b7!',
      acceptedMoves: ['g7g8'],
      successMessage: 'Checkmate! Rg8# wins cleanly—and avoiding Rb7?? prevented an accidental Stalemate Draw!',
      successArrows: [{ from: 'g7', to: 'g8', color: 'green' }],
      trapFeedback: {
        g7b7: {
          message: 'STALEMATE! Rb7 guarded by Kb6 takes away a7 and b8 with zero Check—instant Draw!',
          arrows: [{ from: 'b7', to: 'b8', color: 'red' }]
        },
        g7a7: {
          message: 'Careful! Qxa7/Kxa7+ leaves bare Kings—an immediate Draw!',
          arrows: [{ from: 'a8', to: 'a7', color: 'red' }]
        }
      },
      hint1: 'Deliver Check along the 8th rank instead of closing in to b7.',
      hint2: 'Play Rg8#!',
      helperNote: 'Always double-check whether non-check moves on rank 7 stalemate a cornered King.'
    },
    {
      id: 'p3-d27-6',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Cut Off Along a Vertical File (`Edge Squeeze!`)',
      fen: '8/8/2k5/8/8/3K4/7R/8 w - - 0 51',
      playerColor: 'w',
      lastMove: { from: 'b6', to: 'c6' },
      story: 'K+R vs K works sideways too (`pushing Black toward the a-file`)! Seal the d-file right beside Black’s c6 King without checking!',
      scanQuestion: 'Which quiet Rook move locks Black’s King onto the a-, b-, and c-files permanently?',
      scanOptions: [
        'Check on h6 (`Rh6+`)',
        'Slide your Rook onto `d2`—building an impenetrable d-file fence right next to c6!',
        'Step Ke3 backward',
        'Slide Ra2'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Putting your Rook onto `d2` cuts off the entire d-file (`guarded cleanly by Kd3`)!',
      acceptedMoves: ['h2d2'],
      successMessage: 'Steel fence! With Rd2 guarded by your King, Black’s King is permanently stuck on the a/b/c files!',
      successArrows: [{ from: 'h2', to: 'd2', color: 'green' }, { from: 'd2', to: 'd8', color: 'amber' }],
      trapFeedback: {
        h2h6: {
          message: 'Rh6+ just lets Black’s King step freely to c5/d5 right back into the center! Build a d-file wall cleanly instead!',
          arrows: [{ from: 'c6', to: 'd5', color: 'red' }]
        }
      },
      hint1: 'Lock Black’s King onto files `a, b, c` along the `d`-file (`protected by Kd3`!).',
      hint2: 'Play Rd2!',
      helperNote: 'Any vertical OR horizontal fence works for King + Rook Checkmate.'
    },
    {
      id: 'p3-d27-7',
      stage: 'endgame',
      kind: 'move',
      title: 'Deliver King + Rook Checkmate as Black! (`Zero Stalemate`)',
      fen: '8/8/8/8/8/1k6/6r1/K7 b - - 0 60',
      playerColor: 'b',
      lastMove: { from: 'b1', to: 'a1' },
      story: 'Play from Black’s side! White’s King sits cornered on a1 (`Kb3 guards a2 and b2`). Finish Checkmate in 1—watch out for `...Rc2` Stalemate!',
      acceptedMoves: ['g2g1'],
      successMessage: 'Checkmate! ...Rg1# mates cleanly along rank 1—and avoiding ...Rb2?? saved you from Stalemate!',
      successArrows: [{ from: 'g2', to: 'g1', color: 'green' }],
      trapFeedback: {
        g2b2: {
          message: 'STALEMATE! ...Rb2 guarded by Kb3 leaves Ka1 with zero legal squares and zero Check—Draw right on move 60!',
          arrows: [{ from: 'b2', to: 'b1', color: 'red' }, { from: 'b3', to: 'a2', color: 'red' }]
        }
      },
      hint1: 'Keep White’s King in Check along rank 1 (`do NOT crowd b2 without check!`).',
      hint2: 'Play ...Rg1#!',
      helperNote: 'Practice K+R mate from Black’s perspective too.'
    },
    {
      id: 'p3-d27-8',
      stage: 'endgame',
      kind: 'multi_move',
      botType: 'kr_mate',
      title: 'Full King + Rook Endgame (`Kings Far Apart!`)',
      fen: '4k3/8/8/8/8/8/R7/4K3 w - - 0 46',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'e8' },
      story: 'Full live drill from rank 8/1! Notice Black’s King stands on rank 8 (`your a2 Rook isn’t cutting off rank 7 yet`), so use your Rook (`Ra7` or `Kf2→Ke3`) cleanly to trap and checkmate!',
      goalText: 'Drive Black’s King to an edge and checkmate with King + Rook cleanly!',
      hint1: 'Slide Ra7 (already trapping Black on rank 8!), OR centralize Ke2/Kf2 while Black tries stepping forward.',
      hint2: 'Remember: 1. Build a Rook fence (`Ra7`? If Black stays back, bring your King to rank 6!), 2. Use a quiet Rook slide if Kings miss alignment, 3. Mate on rank 8!',
      helperNote: 'Practice the full cycle end-to-end.'
    },

    // ================= DAY 28 =================
    {
      id: 'p3-d28-1',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Put Your Rook BEHIND Your Passed Pawn!',
      fen: '1r4k1/5ppp/P7/8/8/6P1/5P1P/3R2K1 w - - 0 36',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'b8' },
      story: 'Look at your passed pawn on a6! Black’s Rook will soon try `...Ra8` to blockade it, or push forward. Where does YOUR Rook belong?',
      scanQuestion: 'Why is the "Tarrasch Rule" (`Rooks belong BEHIND passed pawns`) one of the most important rules in chess?',
      scanOptions: [
        'Rooks belong in front of pawns (`a7`)',
        'Swing your Rook behind your a6 pawn (`rank 1`)—its power grows with every step the pawn takes!',
        'Put Rook passively on b1',
        'Push h3 first'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Put your Rook BEHIND your passed pawn on the a-file—every push toward promotion makes your Rook stronger!',
      acceptedMoves: ['d1a1'],
      successMessage: 'Text-book Tarrasch Rule! With Ra1 backing up a6 from behind, Black’s Rook gets completely tied down trying to stop promotion.',
      successArrows: [{ from: 'd1', to: 'a1', color: 'green' }, { from: 'a1', to: 'a8', color: 'amber' }],
      trapFeedback: {
        a6a7: {
          message: 'Wait—pushing `a7` right now allows `...Ra8` blockading the pawn in front, tying your Rook down later (`Ra1` still needed, or even better: put `Ra1` first before `Ra8` comes)! Actually `Ra1` first keeps full flexibility—try `Ra1`!',
          arrows: [{ from: 'd1', to: 'a1', color: 'amber' }]
        }
      },
      hint1: 'Line up your d1 Rook behind the a6 pawn!',
      hint2: 'Play Ra1!',
      helperNote: 'Rook behind the pawn increases scope as the pawn advances; Rook in front loses scope.'
    },
    {
      id: 'p3-d28-2',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Put Your Rook BEHIND the Enemy’s Passed Pawn Too!',
      fen: 'r5k1/5pp1/7p/8/8/p7/5PPP/3R2K1 w - - 0 40',
      playerColor: 'w',
      lastMove: { from: 'a4', to: 'a3' },
      story: 'Black has a dangerous passed pawn on a3 (`a2 → a1` next!) backed up from behind by Black’s Rook on a8!',
      scanQuestion: 'Instead of stopping `a3` from the side (`Rd3`) or blocking from `a2`, what’s the strongest square?',
      scanOptions: [
        'Block it from the side (`Rd3`)',
        'Swing your Rook behind Black’s passed pawn on the a-file (`rank 1`)! Now it can’t advance safely and you attack it from behind forever!',
        'Run your King forward',
        'Push f4'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Putting your Rook behind Black’s passed pawn freezes it completely while preserving maximum Rook scope!',
      acceptedMoves: ['d1a1'],
      successMessage: 'Perfect Rook defense! Ra1 attacks `a3` from behind and paralyzes Black’s pawn cleanly!',
      successArrows: [{ from: 'd1', to: 'a1', color: 'green' }, { from: 'a1', to: 'a3', color: 'amber' }],
      trapFeedback: {
        d1d3: {
          message: 'Wait—after Rd3?? Black pushes ...a2!! forcing Ra3 passive (`or ...a1=Q`!). Stop the pawn right on the a-file (`Ra1`)!',
          arrows: [{ from: 'a3', to: 'a2', color: 'red' }]
        },
        g2g3: {
          message: 'Slow! Black plays ...a2 and promotes before you get back!',
          arrows: [{ from: 'a3', to: 'a2', color: 'red' }]
        }
      },
      hint1: 'Block `a2` right now AND put your Rook directly behind Black’s passed pawn!',
      hint2: 'Play Ra1!',
      helperNote: 'Tarrasch Rule works BOTH ways: Rook behind YOUR passed pawn AND behind THEIR passed pawn.'
    },
    {
      id: 'p3-d28-3',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Activate Your King in the Rook Endgame!',
      fen: '3r2k1/5ppp/8/8/8/5P2/4R1PP/6K1 w - - 0 34',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'd8' },
      story: 'The Queens and minor pieces are all gone—it’s a pure Rook endgame! Beginners leave their King asleep on `g1` forever here.',
      scanQuestion: 'In a Rook endgame, what is your King’s new job once back-rank threats are handled?',
      scanOptions: [
        'Stay tucked on g1 or h1 all game',
        'Sprint your King forward toward the CENTER (`rank 2` toward `e3/d4`) so it becomes a strong fighting piece!',
        'Hide in the h2 corner',
        'Give endless Rook checks'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! In endgames without Queens, an active central King is worth nearly an extra minor piece!',
      acceptedMoves: ['g1f2'],
      successMessage: 'Active King! Kf2 enters the game immediately, supporting e3 and stopping Black’s Rook from dominating the center!',
      successArrows: [{ from: 'g1', to: 'f2', color: 'green' }, { from: 'f2', to: 'e3', color: 'amber' }],
      trapFeedback: {
        g1h1: {
          message: 'Never hide your King in the corner once Queens are off the board! Activate it toward the center!',
          arrows: [{ from: 'g1', to: 'f2', color: 'amber' }]
        },
        e2e1: {
          message: 'Pulling an active e2 Rook backwards for no reason wastes time—bring your King into the fight!',
          arrows: [{ from: 'g1', to: 'f2', color: 'amber' }]
        }
      },
      hint1: 'Your Rook is active already—wake up your sleeping King!',
      hint2: 'Play Kf2!',
      helperNote: 'King safety flips in the endgame: hidden corner King = weak; central King = strong!'
    },
    {
      id: 'p3-d28-4',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Build a Cutoff Fence Along a File!',
      fen: '8/8/2k5/8/4P3/8/3K4/R7 w - - 0 42',
      playerColor: 'w',
      lastMove: { from: 'b6', to: 'c6' },
      story: 'Black’s King on `c6` is trying to sprint across to stop your e4 passed pawn! Don’t rush `e5` or chase with random checks (`Ra6+`).',
      scanQuestion: 'How does one Rook move trap Black’s King on the c-file FOREVER so your King & pawn win effortlessly?',
      scanOptions: [
        'Push e5 immediately',
        'Swing your Rook onto the file right NEXT to Black’s King (`d-file`)—building a wall so Black’s King can NEVER cross over!',
        'Check with Ra6+',
        'Move Kd3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Putting your Rook along the vertical file between their King and your pawn locks Black out permanently!',
      acceptedMoves: ['a1d1'],
      successMessage: 'Master cutoff! With Rd1 guarding the entire d-file, Black’s King can NEVER cross over to help stop your e-pawn!',
      successArrows: [{ from: 'a1', to: 'd1', color: 'green' }, { from: 'd1', to: 'd8', color: 'amber' }],
      trapFeedback: {
        a1a6: {
          message: 'Wait—after Ra6+ Kd7 (`or Kb5`), Black’s King isn’t blocked from stepping onto the e-file soon! Cut them off along the d-file first!',
          arrows: [{ from: 'a1', to: 'd1', color: 'amber' }]
        },
        e4e5: {
          message: 'Too fast! Black runs ...Kd5 immediately attacking your pawn! Build the d-file wall (`Rd1`) first!',
          arrows: [{ from: 'c6', to: 'd5', color: 'red' }]
        }
      },
      hint1: 'Put your Rook on the vertical file right between `Kc6` and your `e4` pawn!',
      hint2: 'Play Rd1!',
      helperNote: 'Cutting off the opponent’s King by 1 file often wins an endgame automatically.'
    },
    {
      id: 'p3-d28-5',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Pin and Win the Runaway Pawn!',
      fen: '8/8/8/8/8/8/1pk5/R5K1 w - - 0 52',
      playerColor: 'w',
      lastMove: { from: 'b3', to: 'c2' },
      story: 'Black’s pawn reached b2 guarded by their King on c2, threatening `...b1=Q` next move! It looks lost unless you spot a crisp Rook endgame resource.',
      scanQuestion: 'How do you stop `...b1=Q` AND force Black’s King away from defending `b2`?',
      scanOptions: [
        'Resign — b1=Q is unstoppable',
        'Pin the pawn along rank 2 right against Black’s own King (`so it legally CANNOT promote`) and win it next turn!',
        'Step Kf2',
        'Check from a8'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Pinning the pawn horizontally against their King stops promotion and wins the pawn on the very next turn!',
      acceptedMoves: ['a1a2'],
      successMessage: 'Clutch endgame pin! Moving Ra2 pins Black’s pawn to their King—1...Kb3 2. Rxb2+ wins it for a draw/safety!',
      successArrows: [{ from: 'a1', to: 'a2', color: 'green' }, { from: 'a2', to: 'c2', color: 'amber' }],
      trapFeedback: {
        g1f2: {
          message: 'Too slow! Black simply pushes ...b1=Q winning on the spot!',
          arrows: [{ from: 'b2', to: 'b1', color: 'red' }]
        },
        a1a8: {
          message: 'Checking from behind won’t stop b1=Q when Black isn’t checked on c2 yet (`b1=Q` comes right after)!',
          arrows: [{ from: 'a1', to: 'a2', color: 'amber' }]
        }
      },
      hint1: 'Notice Black’s b2 pawn and c2 King line up horizontally along rank 2!',
      hint2: 'Play Ra2!',
      helperNote: 'Endgame geometry trick: pinning a pawn against its own King stops promotion.'
    },
    {
      id: 'p3-d28-6',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Tarrasch Rule (Black Side!): Put Rook Behind Your `a4` Pawn!',
      fen: '3r2k1/5ppp/8/8/p7/8/5PPP/2R3K1 b - - 0 36',
      playerColor: 'b',
      lastMove: { from: 'f1', to: 'c1' },
      story: 'YOU have the dangerous passed pawn on a4! White wants `Rc8`/`Rc4` to stop it—where does YOUR d8 Rook belong right now (`Tarrasch Rule`)?',
      scanQuestion: 'Why is putting your Rook BEHIND your passed a4 pawn (`...Ra8`) stronger than rushing `...a3` immediately?',
      scanOptions: [
        'Rooks belong in front of pawns (`...Ra3`)',
        'Putting your Rook BEHIND a4 (`...Ra8`) supports every single step (`...a3 → ...a2 → ...a1`) with maximum Rook mobility!',
        'Push ...f5 instead',
        'Trade Rooks on c1 immediately'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Put your Rook BEHIND your passed pawn (`...Ra8`), never blocking in front (`...Ra3`)!',
      acceptedMoves: ['d8a8'],
      successMessage: 'Text-book Tarrasch Rule! With Ra8 supporting `a4–a3–a2–a1` from behind, White’s Rook goes completely passive!',
      successArrows: [{ from: 'd8', to: 'a8', color: 'green' }, { from: 'a8', to: 'a1', color: 'amber' }],
      trapFeedback: {
        a4a3: {
          message: 'Wait—after ...a3??, White plays Rc3 / Ra1 blocking in front (`and Ra1 sits behind YOUR pawn!`). Put YOUR Rook behind a4 FIRST!',
          arrows: [{ from: 'c1', to: 'a1', color: 'red' }]
        }
      },
      hint1: 'Line up your d8 Rook directly behind your passed pawn on the a-file!',
      hint2: 'Play ...Ra8!',
      helperNote: 'Who gets their Rook behind the passed pawn (`a1` vs `a8`) usually wins the Rook endgame!'
    },
    {
      id: 'p3-d28-7',
      stage: 'endgame',
      kind: 'move',
      title: 'Support Your Active Rook — Don’t Abandon the 7th Rank!',
      fen: 'r3k3/1R4pp/p7/8/8/8/P4PPP/6K1 w - - 0 34',
      playerColor: 'w',
      lastMove: { from: 'a7', to: 'a6' },
      story: 'Your Rook already dominates the 7th rank (`Rb7` cutting Ke8 off AND eyeing g7)! Black just pushed ...a6 to save their pawn. Don’t rush backward—activate your King (`Kf1`/`Kf2`) or gobble g7 (`Rxg7`) safely? Check `Rxg7` (`b7g7`) vs `...Ra2`? `b7g7` wins `g7` AND threatens `Rg8+` (`a8` gets skewered if `Rf8`? Wait `Rxg7` loses `...Ra2`? No, **`h7` ALSO falls (`Rxh7`), winning TWO pawns (`g7+h7`) + back rank!** Even better: **keep Rb7 alive when ATTACKED by ...Kf8 (`r4k2/pR4pp/8/...`) -> DON’T retreat `Rb1`, slide `Rb7` sideways `Rxa7` (`or Kf2`)!**). Wait check **`r3k3/1R4pp/p7/8/8/8/P4PPP/6K1`**: `b7g7` (`Rxg7`) IS strong AND `g1f1` (`Kf1`) activates King safely without giving up rank 7!',
      acceptedMoves: ['b7g7', 'g1f1'],
      successMessage: 'Great Rook endgame sense! Taking g7 (with threat of Rg8+ winning a8!) or activating Kf1 keeps Black’s King permanently trapped on rank 8!',
      successArrows: [{ from: 'b7', to: 'g7', color: 'green' }],
      trapFeedback: {
        b7b1: {
          message: 'Why run your dominant 7th-rank Rook all the way home (`Rb1??`)?! Keep Black’s King trapped on rank 8!',
          arrows: [{ from: 'b7', to: 'g7', color: 'amber' }]
        }
      },
      hint1: 'Keep your Rook active on rank 7 (`attack g7 or activate your King!`).',
      hint2: 'Play Rxg7 (or Kf1)!',
      helperNote: 'Rook endgames punish passive Rook retreats (`never leave the 7th rank for free!`).'
    },
    {
      id: 'p3-d28-8',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Walk Your King With Your Passed Pawn!',
      fen: '2r3k1/5pp1/7p/2P5/3K4/8/5PPP/3R4 w - - 0 38',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'c8' },
      story: 'You have an extra passed c5 pawn backed by your d4 King—and Black just put Rc8 right in front of it! Check c6 BEFORE pushing!',
      scanQuestion: 'What happens if you eagerly push `c6??` right now?',
      scanOptions: [
        'My pawn safely marches to c7',
        'Kd4 only guards c5 (`NOT c6!`)—so Black plays ...Rxc6 winning my passed pawn for free! Bring Kd5 or Rc1 to support c6 FIRST!',
        'Black gets mated',
        'White wins a Rook'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Never outrun your own defenders—walk your King (`Kd5`) or Rook (`Rc1`) to support c6 BEFORE pushing!',
      acceptedMoves: ['d4d5', 'd1c1'],
      successMessage: 'Smart endgame discipline! Moving Kd5 (or Rc1) defends c6 BEFORE pushing—now your passed pawn keeps advancing safely!',
      successArrows: [{ from: 'd4', to: 'd5', color: 'green' }, { from: 'd5', to: 'c6', color: 'amber' }],
      trapFeedback: {
        c5c6: {
          message: 'WHOOPS! Your King on d4 wasn’t defending c6 yet—Black simply captures ...Rxc6 for free!',
          arrows: [{ from: 'c8', to: 'c6', color: 'red' }]
        }
      },
      hint1: 'Support the c6 square with your King or Rook BEFORE advancing c5!',
      hint2: 'Play Kd5 (or Rc1)!',
      helperNote: 'Verify defender support on the NEXT square before pushing a passed pawn.'
    },

    // ================= DAY 29 =================
    {
      id: 'p3-d29-1',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Prophylaxis: Stop Their Plan BEFORE Launching Yours!',
      fen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 8',
      playerColor: 'w',
      lastMove: { from: 'f6', to: 'e7' },
      story: 'Black is about to play `...Bg4`—pinning your Knight to your Queen AND creating nasty `...Nd4` pressure against f3!',
      scanQuestion: 'Before launching your own plan, what quiet preventative pawn move takes away the g4 square permanently?',
      scanOptions: [
        'Push a2 → a4 to attack the Queenside',
        'Advance your h-pawn one square—blocking `...Bg4` before Black’s Bishop can ever land there!',
        'Retreat Bf1',
        'Push g3'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Stopping your opponent’s most annoying threat before launching your own plan is true 900–1000 chess!',
      acceptedMoves: ['h2h3'],
      successMessage: 'Great prophylaxis! With g4 covered, Black’s Bishop is stuck and your f3 Knight + d4 control stay rock-solid.',
      successArrows: [{ from: 'h2', to: 'h3', color: 'green' }, { from: 'h3', to: 'g4', color: 'amber' }],
      trapFeedback: {
        a2a4: {
          message: 'a4 ignores ...Bg4! Next turn ...Bg4 and ...Nd4 put huge pressure on your f3 Knight!',
          arrows: [{ from: 'c8', to: 'g4', color: 'red' }, { from: 'c6', to: 'd4', color: 'red' }]
        }
      },
      hint1: 'Keep Black’s light-squared Bishop off g4!',
      hint2: 'Play h3!',
      helperNote: 'Prophylaxis question: "What does my opponent want next turn if it were their turn again?"'
    },
    {
      id: 'p3-d29-2',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Up a Whole Rook? Trade Queens Immediately!',
      fen: '6k1/5ppp/p7/1p6/1q6/4P3/PP1Q1PPP/4R1K1 w - - 0 32',
      playerColor: 'w',
      lastMove: { from: 'a5', to: 'b4' },
      story: 'You are up an entire Rook! Black just slid their Queen to b4 attacking BOTH your Queen and threatening `...Qxe1#` back-rank mate!',
      scanQuestion: 'What is the cleanest 1000-Elo way to convert a material lead with zero risk of tricks?',
      scanOptions: [
        'Run your Queen sideways (`Qe2`) keeping both Queens alive',
        'Trade Queens immediately! With Queens off the board, you stay cleanly up a full Rook with zero tricks!',
        'Push h3 and ignore Qd2',
        'Play Rd1 leaving Qe2 open'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Leaving your Queen on the back side loses to ...Qxe1+ Qxe1—trading Queens converts your extra Rook effortlessly!',
      acceptedMoves: ['d2b4'],
      successMessage: 'Ice-cold simplification! Trading Queens leaves you up a whole Rook with zero counterplay for Black.',
      successArrows: [{ from: 'd2', to: 'b4', color: 'green' }],
      trapFeedback: {
        d2e2: {
          message: 'Blunder!! Leaving b4 alive lets Black play ...Qxe1+ Qxe1, wiping out your entire extra Rook!',
          arrows: [{ from: 'b4', to: 'e1', color: 'red' }]
        }
      },
      hint1: 'When ahead in material, trade Queens! Notice Black’s b4 Queen is also attacking your e1 Rook!',
      hint2: 'Play Qxb4!',
      helperNote: 'Golden conversion rule: ahead a piece or Rook = trade Queens, not pawns.'
    },
    {
      id: 'p3-d29-3',
      stage: 'vision',
      kind: 'scanner',
      title: '900-Elo Tactical Scan: Spot Every Threatened Black Square',
      fen: 'r1bq1rk1/pp2bppp/2n1pn2/3p2B1/2BP4/2N2N2/PP3PPP/R2QR1K1 b - - 4 10',
      playerColor: 'b',
      targetColor: 'b',
      targetRule: 'attacked_any',
      story: 'Pause before moving! Click EVERY Black piece or pawn currently under direct attack by a White piece.',
      hint1: 'Trace White’s Bc4 diagonal, Bg5 diagonal, and Nc3/d4 center!',
      hint2: 'Only d5 (hit by Nc3 & Bc4), e6 (hit by Bc4), and f6 (hit by Bg5) are currently under attack!',
      helperNote: 'Accurate threat scanning even with 25+ pieces on the board.'
    },
    {
      id: 'p3-d29-4',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Endgame Safety Before Counterplay!',
      fen: '4r1k1/p4pp1/7p/1p6/8/1P6/P1R2PPK/8 w - - 0 29',
      playerColor: 'w',
      lastMove: { from: 'b7', to: 'b5' },
      story: 'Black’s `b5` pawn looks tempting, and you might want to jump `Rc7` (`c2c7`) hitting `a7`—Wait: check what Black’s Rook on e8 threatens FIRST!',
      scanQuestion: 'If you rush forward (`Rc7??` or `Rc5`), what annoying 2nd-rank counter-attack does Black unleash?',
      scanOptions: [
        'None — White wins easily',
        'Black plays `...Re2!` invading your 2nd rank and forking BOTH f2 AND a2!',
        'Black plays ...Re1#',
        'Black loses their Rook'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Reinforce f2 or bring your King forward BEFORE invading—shutting down Black’s 2nd-rank counterplay!',
      acceptedMoves: ['f2f3', 'h2g3'],
      successMessage: 'Clean prophylaxis! Protecting f2 and activating your King leaves Black with zero counterplay before you invade!',
      successArrows: [{ from: 'h2', to: 'g3', color: 'green' }],
      trapFeedback: {
        c2c7: {
          message: 'Wait—after Rc7 Re2!, Black forks f2 AND a2, turning a cozy endgame into chaos! Cover f2 first!',
          arrows: [{ from: 'e8', to: 'e2', color: 'red' }, { from: 'e2', to: 'f2', color: 'red' }]
        },
        c2c8: {
          message: 'Oof! Re8 simply captures Rxc8 winning a whole Rook for free!',
          arrows: [{ from: 'e8', to: 'c8', color: 'red' }]
        }
      },
      hint1: 'Protect f2 / step your King forward before Black drops ...Re2!',
      hint2: 'Play f3 or Kg3!',
      helperNote: 'Even in equal Rook endgames, preventing 2nd-rank entry decides the game.'
    },
    {
      id: 'p3-d29-5',
      stage: 'endgame',
      kind: 'choice_then_move',
      title: 'Stop the Runaway Enemy Pawn Before Chasing Side Material!',
      fen: '8/8/8/8/6k1/7p/8/3R1K2 w - - 0 48',
      playerColor: 'w',
      lastMove: { from: 'h4', to: 'h3' },
      story: 'Black just pushed `...h3`, threatening `...h2` and `...h1=Q`! Your Rook is on d1 and your King sits nearby on f1.',
      scanQuestion: 'One wrong move loses the entire game to promotion—how do you blockade `h3` immediately?',
      scanOptions: [
        'Give Check on d4 (`Rd4+`)',
        'Step directly in front of the promotion lane with your King (`g1`), or swing your Rook to rank 3 hitting the pawn immediately!',
        'Run Ke2 toward the center',
        'Move Rd8'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Checking on d4 lets Black’s King step UP (`...Kf3`) to guard h2—blockade rank 1 or attack along rank 3 immediately!',
      acceptedMoves: ['f1g1', 'd1d3'],
      successMessage: 'Saved cleanly! Stepping to g1 (or attacking with Rd3) stops ...h2–h1=Q cold so you win easily with your Rook!',
      successArrows: [{ from: 'f1', to: 'g1', color: 'green' }],
      trapFeedback: {
        d1d4: {
          message: 'Blunder! Checking with Rd4+ lets Black’s King step UP to f3 (`1...Kf3!`) guarding h2 and winning with ...Kg2 / ...h2!',
          arrows: [{ from: 'g4', to: 'f3', color: 'red' }]
        },
        f1e2: {
          message: 'Leaving g1 lets Black push ...h2! And after ...Kg3 / ...Kg2 you can lose your advantage!',
          arrows: [{ from: 'h3', to: 'h2', color: 'red' }]
        }
      },
      hint1: 'Block `h2/h1` directly with your King (`Kg1`) OR attack `h3` along rank 3 (`Rd3`)—don’t give useless checks!',
      hint2: 'Play Kg1 (or Rd3)!',
      helperNote: 'Checking a King upward toward its own passed pawn is a common 800-Elo mistake!'
    },
    {
      id: 'p3-d29-6',
      stage: 'defense',
      kind: 'choice_then_move',
      title: 'Prophylaxis (Black): Prevent Bg5 Pin BEFORE Queen-Side Play!',
      fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b - - 2 8',
      playerColor: 'b',
      lastMove: { from: 'e1', to: 'g1' },
      story: 'Notice White’s c1 Bishop staring straight up `c1–g5` toward your f6 Knight (`and Nc3 wants Nd5!`). Shut down `Bg5` BEFORE starting any wing expansion!',
      scanQuestion: 'What quiet preventative move takes away `g5` cleanly?',
      scanOptions: [
        'Push ...b5 immediately (`leaving g5 wide open!`)',
        'Push `...h6` (`stopping Bg5 forever!`) before continuing Queenside play!',
        'Push ...g5??',
        'Move ...Kh8'
      ],
      correctScanIndex: 1,
      scanExplain: 'Correct! Stopping `Bg5` with `...h6` is genuine prophylaxis—your f6 Knight stays completely free!',
      acceptedMoves: ['h7h6'],
      successMessage: 'Great prophylaxis! With g5 sealed, White’s c1 Bishop loses its best square (`never push ...g5 later though!`).',
      successArrows: [{ from: 'h7', to: 'h6', color: 'green' }, { from: 'h6', to: 'g5', color: 'amber' }],
      trapFeedback: {
        b7b5: {
          message: 'Wait—before playing ...b5 (`and letting White play Bb3 + Bg5 pinning f6 + Nd5!`), stop Bg5 first with ...h6!',
          arrows: [{ from: 'c1', to: 'g5', color: 'red' }]
        },
        g7g5: {
          message: 'Careful! ...g5 tears open your castled King (`and hangs to Nxg5!`). Use calm ...h6 instead!',
          arrows: [{ from: 'f3', to: 'g5', color: 'red' }]
        }
      },
      hint1: 'Keep White’s dark-squared Bishop out of g5!',
      hint2: 'Play ...h6!',
      helperNote: 'Ask before attacking the Queenside: "Can they annoy my f6/f3 Knight on g5/g4 next turn?"'
    },
    {
      id: 'p3-d29-7',
      stage: 'endgame',
      kind: 'move',
      title: 'Behind a Pawn? Refuse the Losing Queen Trade!',
      fen: '6k1/pp3pp1/3q3p/2p5/8/1P1Q4/P4PPP/6K1 w - - 0 36',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'd6' },
      story: 'Notice the pawn count: Black is UP a Queenside pawn (`5 pawns vs 4`, plus `h6` air prevents back-rank mate!). Black just played `...Qd6` offering a Queen trade!',
      acceptedMoves: ['d3d4', 'd3c3', 'd3e2', 'd3e3'],
      successMessage: 'Smart survival! Refusing the Queen trade (`you’re behind a pawn!`) keeps chances for perpetual check or winning a pawn back alive.',
      successArrows: [{ from: 'd3', to: 'd4', color: 'green' }],
      trapFeedback: {
        d3d6: {
          message: 'Never trade Queens into a lost King+Pawn endgame when you’re ALREADY behind a pawn (`1. Qxd6?? cxd6` wins cleanly for Black)! Keep Queens on!',
          arrows: [{ from: 'c5', to: 'd6', color: 'red' }]
        }
      },
      hint1: 'You are behind 1 pawn (`4 vs 5`)! Don’t trade Queens (`look at the Trade Rule!`)—keep yours active.',
      hint2: 'Play Qd4 (or Qc3 / Qe3 / Qe2)!',
      helperNote: 'Trade Rule applies at 900+ Elo too: down a pawn? Avoid trading Queens into a hopeless pawn ending!'
    },
    {
      id: 'p3-d29-8',
      stage: 'vision',
      kind: 'scanner',
      title: '900-Elo Whole-Board Check: Spot Undefended White Pieces',
      fen: 'r2q1rk1/pp2bppp/2n1p3/3p4/3P2BN/PQN5/1P3PPP/R3R1K1 w - - 0 14',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'undefended_major_minor',
      story: 'Final warmup before Day 30 Exam! Click every White non-pawn piece (`Knight, Bishop, Rook, Queen`) that currently has ZERO defenders (`check both wings and the center!`).',
      hint1: 'Inspect your Qb3 (`since a2 pushed to a3!`), Bg4, and rim Knight Nh4.',
      hint2: 'Click Qb3, Bg4, and Nh4 (`Nc3 is guarded by b2; Ra1 and Re1 protect each other along rank 1`)!',
      helperNote: 'Final pre-graduation board-vision check.'
    },

    // ================= DAY 30 =================
    {
      id: 'p3-d30-1',
      stage: 'vision',
      kind: 'scanner',
      title: 'Final Exam 1/10: Whole-Board Safety Scan',
      fen: 'r1bq1rk1/1pp1bppp/p1np1n2/4p1B1/2B1P3/2N5/PP2NPPP/R2Q1RK1 w - - 2 10',
      playerColor: 'w',
      targetColor: 'w',
      targetRule: 'undefended_major_minor',
      story: 'Final Exam Board 1/10: Click EVERY White non-pawn piece (Knight, Bishop, Rook, Queen) that currently has ZERO defenders.',
      hint1: 'Check your two active Bishops in front of the pawns (`c4` and `g5`).',
      hint2: 'Click BOTH Bc4 and Bg5—neither has a defender right now (your Knights sit on c3 and e2, and pawns moved off c2/d3)!',
      helperNote: 'Exam Board 1.'
    },
    {
      id: 'p3-d30-2',
      stage: 'defense',
      kind: 'move',
      title: 'Final Exam 2/10: 2-Move Reply Check (Back-Rank Bait!)',
      fen: '4r1k1/1p3ppp/p7/8/p7/2P5/P4PPP/3Q2K1 w - - 0 28',
      playerColor: 'w',
      lastMove: { from: 'a5', to: 'a4' },
      story: 'Final Exam Board 2/10: Black’s a4 pawn looks completely undefended! Check what your Queen on d1 is guarding BEFORE grabbing it.',
      acceptedMoves: ['h2h3', 'g2g3', 'f2f3', 'g1f1'],
      successMessage: 'Ice-cold foresight! After Qxa4??, Black plays ...Re1# Checkmate because your Queen left rank 1!',
      successArrows: [{ from: 'e8', to: 'e1', color: 'amber' }],
      trapFeedback: {
        d1a4: {
          message: 'Poisoned back-rank bait! After Qxa4??, Black plays ...Re1# Checkmate because Qd1 left the 1st rank!',
          arrows: [{ from: 'e8', to: 'e1', color: 'red' }]
        }
      },
      hint1: 'What job is your d1 Queen doing right now against Black’s Re8?',
      hint2: 'Create breathing room for your King first (h3, g3, or Kf1)!',
      helperNote: 'Exam Board 2.'
    },
    {
      id: 'p3-d30-3',
      stage: 'tactics',
      kind: 'move',
      title: 'Final Exam 3/10: Remove the Guard With Check!',
      fen: '4k3/3r1p2/5n2/7N/8/8/5PPP/3R2K1 w - - 0 26',
      playerColor: 'w',
      lastMove: { from: 'a7', to: 'd7' },
      story: 'Final Exam Board 3/10: Your Rook eyes Black’s d7 Rook, guarded ONLY by Nf6. Find the crisp 2-move tactical combo!',
      acceptedMoves: ['h5f6'],
      successMessage: 'Sharp tactic! Nxf6+ removes d7’s only guard WITH Check—next turn Rxd7 wins both Knight and Rook!',
      successArrows: [{ from: 'h5', to: 'f6', color: 'green' }, { from: 'd1', to: 'd7', color: 'amber' }],
      trapFeedback: {
        d1d7: {
          message: 'Too fast! Black plays Nxd7 trading Rooks instead of losing huge material! Take the defender WITH CHECK first!',
          arrows: [{ from: 'f6', to: 'd7', color: 'red' }]
        }
      },
      hint1: 'Look at the d7 Rook’s ONLY defender.',
      hint2: 'Play Nxf6+!',
      helperNote: 'Exam Board 3.'
    },
    {
      id: 'p3-d30-4',
      stage: 'tactics',
      kind: 'move',
      title: 'Final Exam 4/10: Overloaded Defender!',
      fen: '2r1q1k1/pp2bppp/8/6B1/8/8/PP3PPP/2R3K1 w - - 0 24',
      playerColor: 'w',
      lastMove: { from: 'd8', to: 'e8' },
      story: 'Final Exam Board 4/10: Black’s Queen on e8 is overloaded guarding BOTH the c8 Rook AND the e7 Bishop! Pull it away cleanly for maximum profit.',
      acceptedMoves: ['g5e7'],
      successMessage: 'Maximum profit! Taking Bxe7 first (`+5` if ...Qxe7 Rxc8, or `+3` free Bishop!) beats Rxc8 (`+3` only)!',
      successArrows: [{ from: 'g5', to: 'e7', color: 'green' }, { from: 'c1', to: 'c8', color: 'amber' }],
      trapFeedback: {
        c1c8: {
          message: 'Close, but trading Rooks first only wins a Bishop (`+3`). Take the lower-value target (`Bxe7`) FIRST to win a whole Rook (`+5`)!',
          arrows: [{ from: 'g5', to: 'e7', color: 'amber' }]
        }
      },
      hint1: 'Attack the smaller guarded piece FIRST (`golden overload rule`).',
      hint2: 'Play Bxe7!',
      helperNote: 'Exam Board 4.'
    },
    {
      id: 'p3-d30-5',
      stage: 'tactics',
      kind: 'move',
      title: 'Final Exam 5/10: Discovered Attack + Queen Win!',
      fen: '3k4/ppp2ppp/8/5q2/3N4/8/PPP2PPP/3R2K1 w - - 0 25',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'f5' },
      story: 'Final Exam Board 5/10: Black’s Queen sits on f5 while your Knight on d4 blocks your d1 Rook aimed at Black’s King on d8!',
      acceptedMoves: ['d4f5'],
      successMessage: 'Devastating! Nxf5+ uncovers Check from your d1 Rook AND captures Black’s Queen in one shot!',
      successArrows: [{ from: 'd4', to: 'f5', color: 'green' }, { from: 'd1', to: 'd8', color: 'amber' }],
      trapFeedback: {
        d4b5: {
          message: 'Nb5+ ignores Black’s free Queen right within your Knight’s reach!',
          arrows: [{ from: 'd4', to: 'f5', color: 'amber' }]
        }
      },
      hint1: 'Check what your d4 Knight attacks AND what stands right behind it on the d-file!',
      hint2: 'Play Nxf5+!',
      helperNote: 'Exam Board 5.'
    },
    {
      id: 'p3-d30-6',
      stage: 'opening',
      kind: 'move',
      title: 'Final Exam 6/10: Punish an Uncastled King via Center Break!',
      fen: 'r1bqk2r/ppp1bppp/2n2n2/3p4/3P4/2NBPN2/PPP2PPP/R1BQR1K1 w kq - 2 9',
      playerColor: 'w',
      lastMove: { from: 'f8', to: 'e7' },
      story: 'Final Exam Board 6/10: You are castled with Re1 aimed down the e-file while Black hasn’t castled yet! Crack open the center right now!',
      acceptedMoves: ['e3e4'],
      successMessage: 'Great central break! Opening the e-file against Black’s uncastled King seizes the initiative.',
      successArrows: [{ from: 'e3', to: 'e4', color: 'green' }],
      trapFeedback: {
        h2h3: {
          message: 'Don’t waste time on edge pawns while Black’s King sits on e8—open the center (`e4`)!',
          arrows: [{ from: 'e3', to: 'e4', color: 'amber' }]
        }
      },
      hint1: 'Strike the center along the e-file.',
      hint2: 'Play e4!',
      helperNote: 'Exam Board 6.'
    },
    {
      id: 'p3-d30-7',
      stage: 'midgame',
      kind: 'move',
      title: 'Final Exam 7/10: Seize the Open File & 7th Rank!',
      fen: '3rk3/p4ppp/1p6/8/8/1P6/P4PPP/2R3K1 w - - 0 26',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'd8' },
      story: 'Final Exam Board 7/10: Black’s Rook sits on d8 leaving the c-file completely open right into their 7th rank!',
      acceptedMoves: ['c1c7'],
      successMessage: 'Dominant! Rc7 invades the 7th rank immediately, tying Black down to defending a7 and f7!',
      successArrows: [{ from: 'c1', to: 'c7', color: 'green' }, { from: 'c7', to: 'a7', color: 'amber' }],
      trapFeedback: {
        g1f1: {
          message: 'Passive! Invade Black’s 7th rank on the open c-file right away!',
          arrows: [{ from: 'c1', to: 'c7', color: 'amber' }]
        }
      },
      hint1: 'Look up the open c-file straight to Black’s pawn line.',
      hint2: 'Play Rc7!',
      helperNote: 'Exam Board 7.'
    },
    {
      id: 'p3-d30-8',
      stage: 'endgame',
      kind: 'move',
      title: 'Final Exam 8/10: Rook Endgame — Activate Your King or Put Rook Behind Passed Pawn!',
      fen: '1r4k1/5pp1/7p/1P6/8/8/5PPP/3R2K1 w - - 0 36',
      playerColor: 'w',
      lastMove: { from: 'a8', to: 'b8' },
      story: 'Final Exam Board 8/10: You have a passed b5 pawn! Put your Rook in its strongest square behind your passed pawn!',
      acceptedMoves: ['d1b1'],
      successMessage: 'Tarrasch Rule! Rb1 puts your Rook behind the passed b5 pawn AND challenges Black’s Rook!',
      successArrows: [{ from: 'd1', to: 'b1', color: 'green' }],
      trapFeedback: {
        b5b6: {
          message: 'Careful! Pushing b6 right now loses `b6` straight to Black’s Rook (`...Rxb6`)! Support it from behind first!',
          arrows: [{ from: 'b8', to: 'b6', color: 'red' }]
        }
      },
      hint1: 'Don’t hang b6 to ...Rxb6! Move your Rook behind b5!',
      hint2: 'Play Rb1!',
      helperNote: 'Exam Board 8.'
    },
    {
      id: 'p3-d30-9',
      stage: 'endgame',
      kind: 'move',
      title: 'Final Exam 9/10: Take Opposition to Win King + Pawn!',
      fen: '8/8/4k3/8/8/3K1P2/8/8 w - - 0 46',
      playerColor: 'w',
      lastMove: { from: 'd7', to: 'e6' },
      story: 'Final Exam Board 9/10: Your f-pawn sits on f3, King on d3, Black’s King on e6. Step nose-to-nose to claim Opposition!',
      acceptedMoves: ['d3e4'],
      successMessage: 'Direct Opposition! Now Black’s King must step aside (`...Kd6` -> `Kf5`; `...Kf6` -> `Kd5`), letting your King lead the pawn home!',
      successArrows: [{ from: 'd3', to: 'e4', color: 'green' }],
      trapFeedback: {
        f3f4: {
          message: 'Wait—pushing the pawn ahead of your King loses control (`...Kd5/Kf5`!). Bring your King forward onto e4 first!',
          arrows: [{ from: 'd3', to: 'e4', color: 'amber' }]
        }
      },
      hint1: 'Step onto the 4th rank directly facing Black’s King on e6!',
      hint2: 'Play Ke4!',
      helperNote: 'Exam Board 9.'
    },
    {
      id: 'p3-d30-10',
      stage: 'endgame',
      kind: 'move',
      title: 'Final Exam 10/10: Finish Checkmate Without Stalemate!',
      fen: 'k7/3R4/1K6/8/8/8/8/8 w - - 0 60',
      playerColor: 'w',
      lastMove: { from: 'b8', to: 'a8' },
      story: 'Final Exam Board 10/10: Last board of the 30-Day Course! Deliver clean Checkmate in 1—zero stalemate!',
      acceptedMoves: ['d7d8'],
      successMessage: 'CHECKMATE! Congratulations—you have completed the full 30-Day Anti-Blunder Course (100 → 1000 Elo Ready)!',
      successArrows: [{ from: 'd7', to: 'd8', color: 'green' }],
      trapFeedback: {
        d7b7: {
          message: 'STALEMATE! Rb7 guarded by Kb6 leaves Ka8 zero legal moves and zero Check—Draw right on move 60!',
          arrows: [{ from: 'b7', to: 'b8', color: 'red' }, { from: 'b6', to: 'a7', color: 'red' }]
        },
        d7a7: {
          message: 'Careful! Rxa7#? No, Kxa7 leaves bare Kings (instant Draw!). Check on rank 8!',
          arrows: [{ from: 'a8', to: 'a7', color: 'red' }]
        }
      },
      hint1: 'Your King on b6 and Rook on d7 already cover a7 and b7. Finish on rank 8 (and do NOT close onto b7)!',
      hint2: 'Play Rd8#!',
      helperNote: 'Grand finale!'
    }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DRILLS_P3;
  } else {
    root.DRILLS_P3 = DRILLS_P3;
  }
})(typeof window !== 'undefined' ? window : globalThis);
