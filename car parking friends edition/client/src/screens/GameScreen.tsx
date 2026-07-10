import { useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import { getLevel, calculateReward } from '../data/levels';
import { LevelScene } from '../game/GameScene';

export function GameScreen() {
  const { currentLevel, selectedCar, customization, completeLevel, setScreen } = useGameStore();
  const [collisions, setCollisions] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [reward, setReward] = useState(0);
  const [stars, setStars] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const level = currentLevel ? getLevel(currentLevel) : null;

  const handleComplete = useCallback(
    (timeUsed: number, cols: number) => {
      if (!level) return;
      const earned = calculateReward(level.reward, timeUsed, level.timeLimit, cols);
      const starCount =
        cols === 0 && timeUsed < level.timeLimit * 0.5
          ? 3
          : cols <= 1 && timeUsed < level.timeLimit * 0.75
            ? 2
            : 1;
      setReward(earned);
      setStars(starCount);
      setElapsed(timeUsed);
      setShowComplete(true);
    },
    [level]
  );

  const handleFinish = () => {
    if (level) completeLevel(level.id, reward, stars);
  };

  const handleCollision = useCallback(() => {
    setCollisions((c) => c + 1);
  }, []);

  if (!level) {
    return (
      <div className="screen">
        <button onClick={() => setScreen('levels')}>Back to Levels</button>
      </div>
    );
  }

  return (
    <div className="game-screen">
      <Canvas shadows camera={{ position: [0, 5, -8], fov: 60 }}>
        <LevelScene
          level={level}
          carId={selectedCar}
          customization={customization}
          onComplete={handleComplete}
          onCollision={handleCollision}
        />
      </Canvas>

      <div className="game-hud">
        <div className="hud-top">
          <button className="back-btn hud-back" onClick={() => setScreen('levels')}>✕ Quit</button>
          <h3 className="level-name">{level.name}</h3>
          <div className="hud-stats">
            <span className="collision-count">💥 {collisions}</span>
          </div>
        </div>
        <div className="hud-bottom">
          <p className="controls-reminder">WASD to drive · Space to brake · Park in the green zone</p>
        </div>
      </div>

      {showComplete && (
        <div className="complete-overlay">
          <div className="complete-card">
            <h2>Level Complete!</h2>
            <div className="complete-stars">
              {[1, 2, 3].map((s) => (
                <span key={s} className={s <= stars ? 'star filled big' : 'star big'}>★</span>
              ))}
            </div>
            <div className="complete-stats">
              <p>Time: {elapsed.toFixed(1)}s</p>
              <p>Collisions: {collisions}</p>
            </div>
            <div className="reward-display">
              <span className="reward-label">Earned</span>
              <span className="reward-amount">+${reward.toLocaleString()}</span>
            </div>
            <button className="menu-btn primary" onClick={handleFinish}>
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
