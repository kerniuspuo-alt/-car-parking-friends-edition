import { useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { joinRoom, leaveRoom, sendPlayerMove } from '../multiplayer/socket';
import { useGameStore } from '../store/gameStore';
import { MultiplayerScene } from '../game/GameScene';

export function MultiplayerGameScreen() {
  const {
    playerName,
    selectedCar,
    customization,
    multiplayerRoom,
    multiplayerPlayers,
    setMultiplayerPlayers,
    leaveMultiplayerRoom,
  } = useGameStore();

  useEffect(() => {
    if (!multiplayerRoom) return;

    const cleanup = joinRoom(
      {
        roomId: multiplayerRoom,
        player: { name: playerName, carId: selectedCar, customization },
      },
      setMultiplayerPlayers
    );

    return () => {
      cleanup();
      leaveRoom();
    };
  }, [multiplayerRoom, playerName, selectedCar, customization, setMultiplayerPlayers]);

  const handleMove = useCallback(
    (data: { x: number; z: number; rotation: number; velocity: number }) => {
      sendPlayerMove(data);
    },
    []
  );

  const otherPlayers = multiplayerPlayers.filter((p) => p.name !== playerName);

  return (
    <div className="game-screen">
      <Canvas shadows camera={{ position: [0, 5, -8], fov: 60 }}>
        <MultiplayerScene
          carId={selectedCar}
          customization={customization}
          otherPlayers={otherPlayers}
          onMove={handleMove}
        />
      </Canvas>

      <div className="game-hud">
        <div className="hud-top">
          <button className="back-btn hud-back" onClick={leaveMultiplayerRoom}>✕ Leave</button>
          <h3 className="level-name">Room: {multiplayerRoom}</h3>
          <div className="hud-stats">
            <span>👥 {multiplayerPlayers.length} online</span>
          </div>
        </div>
        <div className="hud-bottom">
          <p className="controls-reminder">WASD to drive · Space to brake · Explore the lot with friends!</p>
        </div>
      </div>
    </div>
  );
}
