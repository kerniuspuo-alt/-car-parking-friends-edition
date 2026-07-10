import { useGameStore } from '../store/gameStore';
import { LEVELS } from '../data/levels';

export function LevelSelect() {
  const { money, completedLevels, levelStars, startLevel, setScreen } = useGameStore();

  return (
    <div className="screen levels-screen">
      <div className="levels-header">
        <button className="back-btn" onClick={() => setScreen('menu')}>← Back</button>
        <h2>Parking Levels</h2>
        <div className="money-display">
          <span className="money-icon">💰</span>
          <span className="money-amount">${money.toLocaleString()}</span>
        </div>
      </div>

      <div className="levels-grid">
        {LEVELS.map((level) => {
          const completed = completedLevels.includes(level.id);
          const stars = levelStars[level.id] ?? 0;
          const locked = level.id > 1 && !completedLevels.includes(level.id - 1);

          return (
            <div
              key={level.id}
              className={`level-card ${completed ? 'completed' : ''} ${locked ? 'locked' : ''}`}
              onClick={() => !locked && startLevel(level.id)}
            >
              <div className="level-number">{level.id}</div>
              <h3>{level.name}</h3>
              <p>{level.description}</p>
              <div className="level-meta">
                <span className="level-reward">💰 ${level.reward}</span>
                <span className="level-time">⏱ {level.timeLimit}s</span>
              </div>
              {completed && (
                <div className="level-stars">
                  {[1, 2, 3].map((s) => (
                    <span key={s} className={s <= stars ? 'star filled' : 'star'}>★</span>
                  ))}
                </div>
              )}
              {locked && <div className="lock-overlay">🔒</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
