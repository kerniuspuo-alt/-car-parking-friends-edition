import { useState, useEffect } from 'react';
import { getAvailableRooms } from '../multiplayer/socket';
import { useGameStore } from '../store/gameStore';

export function MultiplayerLobby() {
  const { playerName, selectedCar, joinMultiplayerRoom, setScreen } = useGameStore();

  const [rooms, setRooms] = useState<Array<{ id: string; playerCount: number }>>([]);
  const [roomInput, setRoomInput] = useState('');
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      getAvailableRooms(setRooms);
    }, 2000);
    getAvailableRooms(setRooms);
    return () => clearInterval(interval);
  }, []);

  const handleJoin = (roomId: string) => {
    if (!roomId.trim()) return;
    setConnecting(true);
    joinMultiplayerRoom(roomId.trim());
  };

  return (
    <div className="screen multiplayer-screen">
      <div className="multiplayer-header">
        <button className="back-btn" onClick={() => setScreen('menu')}>← Back</button>
        <h2>Multiplayer</h2>
      </div>

      <div className="multiplayer-content">
        <div className="multiplayer-info">
          <h3>Drive with Friends!</h3>
          <p>Create or join a room to park together in an open lot. Show off your customized ride!</p>
          <div className="player-badge">
            <span>🚗 {playerName}</span>
            <span>Driving: {selectedCar}</span>
          </div>
        </div>

        <div className="room-panel">
          <h3>Create / Join Room</h3>
          <div className="room-input-row">
            <input
              className="room-input"
              value={roomInput}
              onChange={(e) => setRoomInput(e.target.value)}
              placeholder="Room name (e.g. friends-lobby)"
              maxLength={24}
            />
            <button
              className="menu-btn primary"
              onClick={() => handleJoin(roomInput || 'main-lobby')}
              disabled={connecting}
            >
              {connecting ? 'Connecting...' : 'Join Room'}
            </button>
          </div>

          <button
            className="quick-join-btn"
            onClick={() => handleJoin('main-lobby')}
          >
            Quick Join: main-lobby
          </button>

          <div className="active-rooms">
            <h4>Active Rooms</h4>
            {rooms.length === 0 ? (
              <p className="no-rooms">No active rooms. Create one!</p>
            ) : (
              rooms.map((room) => (
                <div key={room.id} className="room-item" onClick={() => handleJoin(room.id)}>
                  <span className="room-name">{room.id}</span>
                  <span className="room-players">{room.playerCount} player{room.playerCount !== 1 ? 's' : ''}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
