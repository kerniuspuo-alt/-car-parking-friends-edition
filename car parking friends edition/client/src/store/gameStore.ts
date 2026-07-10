import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CarId } from '../data/cars';
import {
  DEFAULT_CUSTOMIZATION,
  getAllDefaultOwnedParts,
  type CarCustomization,
  type PartCategory,
} from '../data/parts';

export type Screen = 'menu' | 'garage' | 'levels' | 'game' | 'multiplayer' | 'multiplayerGame';

export interface PlayerProfile {
  name: string;
  money: number;
  ownedCars: CarId[];
  selectedCar: CarId;
  customization: CarCustomization;
  ownedParts: string[];
  completedLevels: number[];
  levelStars: Record<number, number>;
  totalEarned: number;
}

interface GameState {
  screen: Screen;
  currentLevel: number | null;
  playerName: string;
  money: number;
  ownedCars: CarId[];
  selectedCar: CarId;
  customization: CarCustomization;
  ownedParts: string[];
  completedLevels: number[];
  levelStars: Record<number, number>;
  totalEarned: number;

  multiplayerRoom: string | null;
  multiplayerPlayers: MultiplayerPlayer[];

  setScreen: (screen: Screen) => void;
  setPlayerName: (name: string) => void;
  startLevel: (levelId: number) => void;
  completeLevel: (levelId: number, reward: number, stars: number) => void;
  addMoney: (amount: number) => void;
  spendMoney: (amount: number) => boolean;
  buyCar: (carId: CarId, price: number) => boolean;
  selectCar: (carId: CarId) => void;
  buyPart: (category: PartCategory, optionId: string, price: number) => boolean;
  equipPart: (category: PartCategory, value: string | number) => void;
  ownsPart: (category: PartCategory, optionId: string) => boolean;
  joinMultiplayerRoom: (roomId: string) => void;
  leaveMultiplayerRoom: () => void;
  setMultiplayerPlayers: (players: MultiplayerPlayer[]) => void;
  resetProgress: () => void;
}

export interface MultiplayerPlayer {
  id: string;
  name: string;
  carId: CarId;
  customization: CarCustomization;
  position: { x: number; y: number; z: number };
  rotation: number;
  velocity: number;
}

const initialState = {
  screen: 'menu' as Screen,
  currentLevel: null as number | null,
  playerName: 'Driver',
  money: 1000,
  ownedCars: ['sedan'] as CarId[],
  selectedCar: 'sedan' as CarId,
  customization: { ...DEFAULT_CUSTOMIZATION },
  ownedParts: getAllDefaultOwnedParts(),
  completedLevels: [] as number[],
  levelStars: {} as Record<number, number>,
  totalEarned: 0,
  multiplayerRoom: null as string | null,
  multiplayerPlayers: [] as MultiplayerPlayer[],
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setScreen: (screen) => set({ screen }),

      setPlayerName: (name) => set({ playerName: name }),

      startLevel: (levelId) => set({ screen: 'game', currentLevel: levelId }),

      completeLevel: (levelId, reward, stars) => {
        const state = get();
        const completed = state.completedLevels.includes(levelId)
          ? state.completedLevels
          : [...state.completedLevels, levelId];
        const prevStars = state.levelStars[levelId] ?? 0;
        set({
          money: state.money + reward,
          totalEarned: state.totalEarned + reward,
          completedLevels: completed,
          levelStars: { ...state.levelStars, [levelId]: Math.max(prevStars, stars) },
          screen: 'levels',
          currentLevel: null,
        });
      },

      addMoney: (amount) => set((s) => ({ money: s.money + amount, totalEarned: s.totalEarned + amount })),

      spendMoney: (amount) => {
        const state = get();
        if (state.money < amount) return false;
        set({ money: state.money - amount });
        return true;
      },

      buyCar: (carId, price) => {
        const state = get();
        if (state.ownedCars.includes(carId)) return false;
        if (!get().spendMoney(price)) return false;
        set({ ownedCars: [...state.ownedCars, carId], selectedCar: carId });
        return true;
      },

      selectCar: (carId) => {
        if (get().ownedCars.includes(carId)) set({ selectedCar: carId });
      },

      buyPart: (category, optionId, price) => {
        const key = `${category}:${optionId}`;
        if (get().ownedParts.includes(key)) return true;
        if (!get().spendMoney(price)) return false;
        set((s) => ({ ownedParts: [...s.ownedParts, key] }));
        return true;
      },

      equipPart: (category, value) =>
        set((s) => ({ customization: { ...s.customization, [category]: value } })),

      ownsPart: (category, optionId) => get().ownedParts.includes(`${category}:${optionId}`),

      joinMultiplayerRoom: (roomId) => set({ multiplayerRoom: roomId, screen: 'multiplayerGame' }),

      leaveMultiplayerRoom: () => set({ multiplayerRoom: null, multiplayerPlayers: [], screen: 'multiplayer' }),

      setMultiplayerPlayers: (players) => set({ multiplayerPlayers: players }),

      resetProgress: () => set({ ...initialState, ownedParts: getAllDefaultOwnedParts() }),
    }),
    { name: 'car-parking-friends-save' }
  )
);
