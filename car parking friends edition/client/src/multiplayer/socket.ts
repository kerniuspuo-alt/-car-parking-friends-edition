import { io, Socket } from 'socket.io-client';
import type { CarId } from '../data/cars';
import type { CarCustomization } from '../data/parts';
import type { MultiplayerPlayer } from '../store/gameStore';

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(window.location.origin, {
      path: '/socket.io',
      transports: ['websocket', 'polling'],
    });
  }
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export interface JoinRoomPayload {
  roomId: string;
  player: {
    name: string;
    carId: CarId;
    customization: CarCustomization;
  };
}

export function joinRoom(payload: JoinRoomPayload, onPlayersUpdate: (players: MultiplayerPlayer[]) => void) {
  const s = getSocket();

  s.emit('joinRoom', payload);

  s.on('playersUpdate', onPlayersUpdate);

  return () => {
    s.off('playersUpdate', onPlayersUpdate);
  };
}

export function sendPlayerMove(data: {
  x: number;
  z: number;
  rotation: number;
  velocity: number;
}) {
  getSocket().emit('playerMove', data);
}

export function leaveRoom() {
  if (socket?.connected) {
    socket.emit('leaveRoom');
  }
}

export function getAvailableRooms(callback: (rooms: Array<{ id: string; playerCount: number }>) => void) {
  const s = getSocket();
  s.emit('getRooms');
  s.once('roomsList', callback);
}
