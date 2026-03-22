import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import './App.css';

const TRACK_ROWS = [
  [1, 2, 3, 4, 5, 6, 7, 8],
  [16, 15, 14, 13, 12, 11, 10, 9],
  [17, 18, 19, 20, 21, 22, 23, 24],
];

const TRACK_LENGTH = 24;

const SPECIALS = {
  4: 'speed',
  7: 'swap',
  11: 'lag',
  14: 'steal',
  18: 'gift',
  21: 'speed',
  23: 'swap',
};

const SPECIAL_ICON = {
  speed: '⚡',
  swap: '⟳',
  lag: '❗',
  steal: '⚔',
  gift: '🎁',
};

const PLAYERS_TEMPLATE = [
  { id: 1, name: 'UK Horse', flag: '🇬🇧', piece: '🐎', color: '#1f4f9a', position: 1 },
  { id: 2, name: 'USA Horse', flag: '🇺🇸', piece: '🐎', color: '#a63224', position: 1 },
  { id: 3, name: 'Japan Horse', flag: '🇯🇵', piece: '🐎', color: '#1f1f1f', position: 1 },
  { id: 4, name: 'Vietnam Horse', flag: '🇻🇳', piece: '🐎', color: '#b11f25', position: 1 },
];

const TRIVIA = [
  {
    question: 'In which country did the Industrial Revolution begin?',
    options: ['A. UK', 'B. France', 'C. USA', 'D. Germany'],
    answer: 'A. UK',
  },
  {
    question: 'Which invention is most associated with James Watt?',
    options: ['A. Telegraph', 'B. Steam engine improvements', 'C. Light bulb', 'D. Cotton gin'],
    answer: 'B. Steam engine improvements',
  },
  {
    question: 'Which industry was transformed early by mechanization?',
    options: ['A. Textile', 'B. Aerospace', 'C. Software', 'D. Tourism'],
    answer: 'A. Textile',
  },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function buildCells() {
  return TRACK_ROWS.flat().map((value) => ({
    id: value,
    type: SPECIALS[value] || 'normal',
  }));
}

function GameBoard() {
  const cells = useMemo(buildCells, []);
  const [players, setPlayers] = useState(PLAYERS_TEMPLATE);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [round, setRound] = useState(1);
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [hasRolled, setHasRolled] = useState(false);
  const [winner, setWinner] = useState('');
  const [status, setStatus] = useState('CURRENT TURN: TURN 1 (UK Horse)');
  const [trivia, setTrivia] = useState(null);

  const active = players[currentPlayer];

  const stepMove = async (playerIndex, delta, interval = 240) => {
    const direction = Math.sign(delta);
    const steps = Math.abs(delta);
    let finalPosition = players[playerIndex].position;

    for (let step = 0; step < steps; step += 1) {
      await delay(interval);
      finalPosition = Math.max(1, Math.min(TRACK_LENGTH, finalPosition + direction));

      setPlayers((prev) => {
        const next = prev.map((player) => ({ ...player }));
        next[playerIndex].position = finalPosition;
        return next;
      });
    }

    return finalPosition;
  };

  const nextTurn = () => {
    setHasRolled(false);
    setCurrentPlayer((prev) => {
      const next = (prev + 1) % PLAYERS_TEMPLATE.length;
      if (next === 0) {
        setRound((r) => r + 1);
      }
      return next;
    });
  };

  const openTrivia = (cellId) => {
    const random = TRIVIA[Math.floor(Math.random() * TRIVIA.length)];
    setTrivia({ ...random, cellId });
  };

  const applyCellEffect = async (playerIndex, landedCellId) => {
    const type = SPECIALS[landedCellId];

    if (!type) {
      setStatus(`Landed on cell ${landedCellId}. Answer trivia to continue.`);
      openTrivia(landedCellId);
      return;
    }

    if (type === 'speed') {
      setStatus('Lightning cell: speeding up +3 steps.');
      const after = await stepMove(playerIndex, 3, 180);
      if (after >= TRACK_LENGTH) {
        setWinner(players[playerIndex].name);
        setStatus(`${players[playerIndex].name} wins at VỀ ĐÍCH.`);
        return;
      }
      nextTurn();
      return;
    }

    if (type === 'lag') {
      setStatus('Exclamation cell: moving back -2 steps.');
      await stepMove(playerIndex, -2, 180);
      nextTurn();
      return;
    }

    if (type === 'swap') {
      setStatus('Circular arrows: swapping with the leading opponent.');
      setPlayers((prev) => {
        const next = prev.map((player) => ({ ...player }));
        const me = next[playerIndex];

        const opponentIndexes = next
          .map((player, idx) => ({ idx, pos: player.position }))
          .filter((entry) => entry.idx !== playerIndex)
          .sort((a, b) => b.pos - a.pos);

        const leader = opponentIndexes[0];
        if (leader) {
          const temp = me.position;
          me.position = next[leader.idx].position;
          next[leader.idx].position = temp;
        }

        return next;
      });
      await delay(280);
      nextTurn();
      return;
    }

    if (type === 'steal') {
      setStatus('Crossed swords: +2 for you, -2 for nearest opponent.');
      let victimIndex = -1;

      setPlayers((prev) => {
        const next = prev.map((player) => ({ ...player }));
        const me = next[playerIndex];

        const nearestOpponent = next
          .map((player, idx) => ({ idx, dist: Math.abs(player.position - me.position) }))
          .filter((entry) => entry.idx !== playerIndex)
          .sort((a, b) => a.dist - b.dist)[0];

        if (nearestOpponent) {
          victimIndex = nearestOpponent.idx;
        }

        return next;
      });

      await stepMove(playerIndex, 2, 180);

      if (victimIndex >= 0) {
        setPlayers((prev) => {
          const next = prev.map((player) => ({ ...player }));
          next[victimIndex].position = Math.max(1, next[victimIndex].position - 2);
          return next;
        });
      }

      nextTurn();
      return;
    }

    if (type === 'gift') {
      setStatus('Gift cell: lucky re-roll activated. Roll again now.');
      setHasRolled(false);
      return;
    }
  };

  const rollDice = async () => {
    if (winner || hasRolled || isRolling || trivia) {
      return;
    }

    setHasRolled(true);
    setIsRolling(true);

    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(roll);
    setStatus(`${players[currentPlayer].name} rolled ${roll}. Moving...`);

    const currentPosition = players[currentPlayer].position;
    const allowed = Math.max(0, Math.min(roll, TRACK_LENGTH - currentPosition));
    const landed = await stepMove(currentPlayer, allowed, 220);

    setIsRolling(false);

    if (landed >= TRACK_LENGTH) {
      setWinner(players[currentPlayer].name);
      setStatus(`${players[currentPlayer].name} wins at VỀ ĐÍCH.`);
      return;
    }

    await applyCellEffect(currentPlayer, landed);
  };

  const answerTrivia = (selected) => {
    if (!trivia) {
      return;
    }

    const correct = selected === trivia.answer;
    if (correct) {
      setStatus('Correct answer. Turn complete.');
    } else {
      setStatus('Incorrect answer. Moving back 1 step.');
      setPlayers((prev) => {
        const next = prev.map((player) => ({ ...player }));
        next[currentPlayer].position = Math.max(1, next[currentPlayer].position - 1);
        return next;
      });
    }

    setTrivia(null);
    nextTurn();
  };

  const resetGame = () => {
    setPlayers(PLAYERS_TEMPLATE);
    setCurrentPlayer(0);
    setRound(1);
    setDiceValue(1);
    setIsRolling(false);
    setHasRolled(false);
    setWinner('');
    setStatus('CURRENT TURN: TURN 1 (UK Horse)');
    setTrivia(null);
  };

  return (
    <div className="game-page">
      <header className="browser-bar">
        <div className="tabs-row">
          <span className="tab active">CUỘC ĐUA CÔNG NGHIỆP HÓA</span>
          <span className="tab">Trivia</span>
          <span className="tab">Session</span>
        </div>
        <nav className="top-nav" aria-label="Top navigation">
          <a href="#">HOME</a>
          <a href="#">RULES</a>
          <a href="#">LEADERBOARD</a>
        </nav>
      </header>

      <section className="board-wrap">
        <div className="ribbon-title">
          <h1>CUỘC ĐUA CÔNG NGHIỆP HÓA</h1>
          <p>THE INDUSTRIALIZATION RACE</p>
        </div>

        <div className="board-controls">
          <p className="turn-label">
            CURRENT TURN: TURN {round} ({active.name})
          </p>
          <motion.button
            className={`roll-btn ${!hasRolled && !isRolling && !trivia && !winner ? 'pulse' : ''}`}
            onClick={rollDice}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            animate={!hasRolled && !isRolling && !trivia && !winner ? { scale: [1, 1.05, 1] } : { scale: 1 }}
            transition={{ duration: 1.2, repeat: !hasRolled && !isRolling && !trivia && !winner ? Infinity : 0 }}
          >
            {isRolling ? 'ROLLING...' : 'ROLL DICE'}
          </motion.button>
          <motion.button className="reset-btn" onClick={resetGame} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
            RESET
          </motion.button>
        </div>

        <div className="status-row">
          <div className="dice-zone">
            <motion.div
              className={`dice3d ${isRolling ? 'rolling' : ''}`}
              animate={
                isRolling
                  ? { rotateX: [0, 180, 360], rotateY: [0, 240, 520], rotateZ: [0, 90, 180] }
                  : { rotateX: -18, rotateY: 26, rotateZ: 0 }
              }
              transition={{ duration: 0.95, ease: 'easeInOut' }}
            >
              <div className="face front">{diceValue}</div>
              <div className="face back">{diceValue}</div>
              <div className="face right">{diceValue}</div>
              <div className="face left">{diceValue}</div>
              <div className="face top">{diceValue}</div>
              <div className="face bottom">{diceValue}</div>
            </motion.div>
          </div>
          <motion.p className="status-text" key={winner ? `winner-${winner}` : status} initial={{ opacity: 0.3 }} animate={{ opacity: 1 }}>
            {winner ? `Winner: ${winner}` : status}
          </motion.p>
        </div>

        <LayoutGroup>
          <div className="path-board" role="list" aria-label="Winding board path">
            <div className="s-track row-bottom" />
            <div className="s-track row-mid" />
            <div className="s-track row-top" />

            <div className="path-sign start">START</div>
            <div className="path-sign finish">VỀ ĐÍCH</div>

            {cells.map((cell) => {
              const playersOnCell = players.filter((player) => player.position === cell.id);

              return (
                <motion.div
                  key={cell.id}
                  role="listitem"
                  className={`cell cell-${cell.id} ${cell.type !== 'normal' ? `special ${cell.type}` : ''}`}
                  whileHover={{ y: -3, scale: 1.02 }}
                >
                  <span className="cell-number">{cell.id}</span>
                  {cell.type !== 'normal' && <span className="cell-icon">{SPECIAL_ICON[cell.type]}</span>}

                  <div className="piece-stack">
                    {playersOnCell.map((player, index) => (
                      <motion.span
                        key={player.id}
                        layoutId={`player-token-${player.id}`}
                        className="piece"
                        style={{
                          borderColor: player.color,
                          transform: `translate(${index * 10}px, ${-index * 8}px)`,
                        }}
                        title={player.name}
                        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      >
                        {player.piece}{player.flag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </LayoutGroup>
      </section>

      <AnimatePresence>
        {trivia && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="trivia-modal"
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <h2>Trivia Cell {trivia.cellId}</h2>
              <p>{trivia.question}</p>
              <div className="option-list">
                {trivia.options.map((option) => (
                  <motion.button key={option} onClick={() => answerTrivia(option)} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    {option}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GameBoard;
