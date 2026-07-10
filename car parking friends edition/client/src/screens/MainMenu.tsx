import { useGameStore } from '../store/gameStore';

export function MainMenu() {
  const { playerName, money, setPlayerName, setScreen } = useGameStore();

  return (
    <div className="screen menu-screen">
      <div className="menu-bg" />
      <div className="menu-content">
        <h1 className="game-title">
          <span className="title-car">CAR PARKING</span>
          <span className="title-friends">FRIENDS EDITION</span>
        </h1>

        <div className="player-info">
          <input
            className="name-input"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Enter your name"
            maxLength={16}
          />
          <div className="money-display">
            <span className="money-icon">💰</span>
            <span className="money-amount">${money.toLocaleString()}</span>
          </div>
        </div>

        <nav className="menu-buttons">
          <button className="menu-btn primary" onClick={() => setScreen('levels')}>
            <span className="btn-icon">🅿️</span>
            Single Player Levels
          </button>
          <button className="menu-btn" onClick={() => setScreen('garage')}>
            <span className="btn-icon">🔧</span>
            Garage & Customization
          </button>
          <button className="menu-btn multiplayer" onClick={() => setScreen('multiplayer')}>
            <span className="btn-icon">👥</span>
            Multiplayer
          </button>
        </nav>

        <div className="controls-hint">
          <p>WASD / Arrow Keys to drive · Space to brake</p>
        </div>
      </div>
    </div>
  );
}
