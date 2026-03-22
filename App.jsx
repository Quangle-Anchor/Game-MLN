import React, { useState } from 'react';
import './App.css';

const initialBoard = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  type: 'normal',
  label: i === 0 ? 'START' : i === 29 ? 'V? ÐÍCH' : \\\
}));

// Apply special tiles
const specialTiles = [
  { id: 4, type: 'speed_up', icon: '?' },
  { id: 8, type: 'lucky', icon: '??' },
  { id: 11, type: 'lag', icon: '?' },
  { id: 15, type: 'swap', icon: '??' },
  { id: 18, type: 'steal', icon: '??' },
  { id: 22, type: 'speed_up', icon: '?' },
  { id: 25, type: 'lag', icon: '?' },
  { id: 27, type: 'lucky', icon: '??' }
];

specialTiles.forEach(t => {
  initialBoard[t.id - 1].type = t.type;
  initialBoard[t.id - 1].icon = t.icon;
});

const playersData = [
  { id: 1, name: 'UK', flag: '????', position: 1, color: '#012169' },
  { id: 2, name: 'USA', flag: '????', position: 1, color: '#E0162B' },
  { id: 3, name: 'Japan', flag: '????', position: 1, color: '#BC002D' },
  { id: 4, name: 'Vietnam', flag: '????', position: 1, color: '#DA251D' }
];

export default function App() {
  const [board] = useState(initialBoard);
  const [players, setPlayers] = useState(playersData);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);

  const rollDice = () => {
    const steps = Math.floor(Math.random() * 6) + 1;
    const currentPlayer = players[activePlayerIndex];
    let newPos = currentPlayer.position + steps;
    if (newPos > 30) newPos = 30;

    const updatedPlayers = [...players];
    updatedPlayers[activePlayerIndex].position = newPos;

    // Optional: implement logic for special tiles here
    setPlayers(updatedPlayers);
    setActivePlayerIndex((activePlayerIndex + 1) % players.length);
  };

  return (
    <div className="game-wrapper">
      <nav className="navbar">
        <div className="nav-logo">??</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#rules">Rules</a></li>
          <li><a href="#leaderboard">Leaderboard</a></li>
        </ul>
      </nav>

      <div className="game-container">
        <header className="game-header">
          <div className="banner">
            <div className="gears left-gear">??</div>
            <div className="banner-content">
              ?????<br/>
              CU?C ÐUA CÔNG NGHI?P HÓA
            </div>
            <div className="gears right-gear">??</div>
          </div>
        </header>

        <main className="board-section">
          <div className="wheat-fields"></div>
          <div className="track-container">
            {board.map((tile, index) => {
              // Create winding pattern using flex order or positioning
              const row = Math.floor(index / 10);
              const isEvenRow = row % 2 === 0;
              const posInRow = index % 10;
              const flexOrder = isEvenRow ? index : row * 10 + (9 - posInRow);

              return (
                <div key={tile.id} className={\	ile \\} style={{ order: flexOrder }}>
                  <span className="tile-number">{tile.label}</span>
                  {tile.icon && <span className="tile-icon">{tile.icon}</span>}
                  
                  <div className="players-on-tile">
                    {players.filter(p => p.position === tile.id).map(p => (
                      <div key={p.id} className="player-token" style={{ backgroundColor: p.color }} title={p.name}>
                        {p.flag}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </main>

        <div className="controls">
          <button className="roll-btn" onClick={rollDice}>ROLL DICE ??</button>
          <div className="current-turn">Current Turn: {players[activePlayerIndex].flag} {players[activePlayerIndex].name}</div>
        </div>

        <section className="legend-section">
          <h3>?? LEGEND</h3>
          <div className="legend-grid">
            <div className="legend-item"><span className="icon">?</span> Lightning Bolt: SPEED UP +3 STEPS</div>
            <div className="legend-item"><span className="icon">??</span> Circular Arrows: POSITION SWAP</div>
            <div className="legend-item"><span className="icon">?</span> Exclamation Mark: LAG BEHIND -2 STEPS</div>
            <div className="legend-item"><span className="icon">??</span> Crossed Swords: COMPETITION STEAL 2 STEPS</div>
            <div className="legend-item"><span className="icon">??</span> Gift Box: LUCKY RE-ROLL</div>
          </div>
        </section>
      </div>
    </div>
  );
}
