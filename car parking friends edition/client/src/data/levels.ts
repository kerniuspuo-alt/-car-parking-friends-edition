export interface ParkingSpot {
  x: number;
  z: number;
  width: number;
  length: number;
  rotation: number;
}

export interface Obstacle {
  x: number;
  z: number;
  width: number;
  length: number;
  height: number;
  rotation?: number;
  color?: string;
}

export interface LevelDefinition {
  id: number;
  name: string;
  description: string;
  reward: number;
  timeLimit: number;
  startPosition: { x: number; z: number; rotation: number };
  parkingSpot: ParkingSpot;
  obstacles: Obstacle[];
  parkedCars: Array<{ x: number; z: number; rotation: number; color: string }>;
  environment: 'city' | 'mall' | 'airport' | 'suburban' | 'industrial';
}

export const LEVELS: LevelDefinition[] = [
  {
    id: 1,
    name: 'First Steps',
    description: 'A wide open spot. Just pull in gently.',
    reward: 500,
    timeLimit: 60,
    startPosition: { x: -8, z: 0, rotation: 0 },
    parkingSpot: { x: 0, z: 0, width: 2.5, length: 5, rotation: 0 },
    obstacles: [],
    parkedCars: [],
    environment: 'suburban',
  },
  {
    id: 2,
    name: 'Neighbor\'s Driveway',
    description: 'Park between two cars without scratching them.',
    reward: 800,
    timeLimit: 90,
    startPosition: { x: -10, z: 0, rotation: 0 },
    parkingSpot: { x: 0, z: 0, width: 2.5, length: 5, rotation: 0 },
    obstacles: [],
    parkedCars: [
      { x: -3.5, z: 0, rotation: 0, color: '#2266cc' },
      { x: 3.5, z: 0, rotation: 0, color: '#cc2222' },
    ],
    environment: 'suburban',
  },
  {
    id: 3,
    name: 'Reverse Challenge',
    description: 'Back into the spot. Watch your mirrors!',
    reward: 1200,
    timeLimit: 90,
    startPosition: { x: 0, z: -10, rotation: 0 },
    parkingSpot: { x: 0, z: 5, width: 2.5, length: 5, rotation: Math.PI },
    obstacles: [],
    parkedCars: [
      { x: -3.5, z: 5, rotation: Math.PI, color: '#333333' },
      { x: 3.5, z: 5, rotation: Math.PI, color: '#eeeeee' },
    ],
    environment: 'city',
  },
  {
    id: 4,
    name: 'Mall Parking',
    description: 'Navigate around pillars to reach your spot.',
    reward: 1500,
    timeLimit: 120,
    startPosition: { x: -12, z: -8, rotation: Math.PI / 2 },
    parkingSpot: { x: 4, z: 4, width: 2.5, length: 5, rotation: 0 },
    obstacles: [
      { x: 0, z: 0, width: 0.8, length: 0.8, height: 3, color: '#888888' },
      { x: -4, z: 4, width: 0.8, length: 0.8, height: 3, color: '#888888' },
      { x: 4, z: -4, width: 0.8, length: 0.8, height: 3, color: '#888888' },
    ],
    parkedCars: [
      { x: -3.5, z: 4, rotation: 0, color: '#228833' },
      { x: 8, z: 4, rotation: 0, color: '#7722aa' },
    ],
    environment: 'mall',
  },
  {
    id: 5,
    name: 'Parallel Pro',
    description: 'Classic parallel parking between two cars.',
    reward: 2000,
    timeLimit: 120,
    startPosition: { x: -8, z: -3, rotation: 0 },
    parkingSpot: { x: 0, z: 0, width: 2.2, length: 5, rotation: Math.PI / 2 },
    obstacles: [],
    parkedCars: [
      { x: 0, z: -4, rotation: Math.PI / 2, color: '#1a1a1a' },
      { x: 0, z: 4, rotation: Math.PI / 2, color: '#ddcc22' },
    ],
    environment: 'city',
  },
  {
    id: 6,
    name: 'Tight Squeeze',
    description: 'Barely enough room. Precision is everything.',
    reward: 2500,
    timeLimit: 150,
    startPosition: { x: -10, z: 0, rotation: 0 },
    parkingSpot: { x: 0, z: 0, width: 2.2, length: 4.8, rotation: 0 },
    obstacles: [
      { x: -6, z: 3, width: 8, length: 0.3, height: 0.5, color: '#666666' },
      { x: 6, z: -3, width: 8, length: 0.3, height: 0.5, color: '#666666' },
    ],
    parkedCars: [
      { x: -3, z: 0, rotation: 0, color: '#ee7722' },
      { x: 3, z: 0, rotation: 0, color: '#2266cc' },
    ],
    environment: 'city',
  },
  {
    id: 7,
    name: 'Airport Runway',
    description: 'Long approach, angled spot near the terminal.',
    reward: 3000,
    timeLimit: 150,
    startPosition: { x: -20, z: 0, rotation: 0 },
    parkingSpot: { x: 5, z: -5, width: 2.5, length: 5, rotation: -Math.PI / 4 },
    obstacles: [
      { x: 0, z: 5, width: 2, length: 10, height: 1, color: '#aaaaaa' },
      { x: -5, z: -8, width: 15, length: 0.5, height: 0.3, color: '#ffff00' },
    ],
    parkedCars: [
      { x: 8, z: 2, rotation: -Math.PI / 4, color: '#ffffff' },
      { x: 2, z: 8, rotation: -Math.PI / 4, color: '#cc2222' },
    ],
    environment: 'airport',
  },
  {
    id: 8,
    name: 'Industrial Zone',
    description: 'Navigate crates and containers to the loading bay.',
    reward: 3500,
    timeLimit: 180,
    startPosition: { x: -15, z: 10, rotation: -Math.PI / 2 },
    parkingSpot: { x: 0, z: -5, width: 3, length: 6, rotation: 0 },
    obstacles: [
      { x: -5, z: 0, width: 2, length: 2, height: 2, color: '#8B4513' },
      { x: 5, z: 2, width: 3, length: 2, height: 2.5, color: '#556677' },
      { x: -2, z: 5, width: 1.5, length: 1.5, height: 1.5, color: '#8B4513' },
      { x: 8, z: -2, width: 2, length: 4, height: 2, color: '#556677' },
    ],
    parkedCars: [
      { x: -6, z: -5, rotation: 0, color: '#333333' },
    ],
    environment: 'industrial',
  },
  {
    id: 9,
    name: 'Multi-Level Madness',
    description: 'Spiral ramp down to the bottom level spot.',
    reward: 4000,
    timeLimit: 180,
    startPosition: { x: 0, z: 15, rotation: Math.PI },
    parkingSpot: { x: 0, z: -10, width: 2.5, length: 5, rotation: 0 },
    obstacles: [
      { x: -6, z: 5, width: 0.5, length: 12, height: 0.3, color: '#ffff00' },
      { x: 6, z: 5, width: 0.5, length: 12, height: 0.3, color: '#ffff00' },
      { x: -6, z: -5, width: 0.5, length: 12, height: 0.3, color: '#ffff00' },
      { x: 6, z: -5, width: 0.5, length: 12, height: 0.3, color: '#ffff00' },
    ],
    parkedCars: [
      { x: -3.5, z: -10, rotation: 0, color: '#ee44aa' },
      { x: 3.5, z: -10, rotation: 0, color: '#228833' },
      { x: -3.5, z: 0, rotation: 0, color: '#7722aa' },
      { x: 3.5, z: 0, rotation: 0, color: '#ddcc22' },
    ],
    environment: 'mall',
  },
  {
    id: 10,
    name: 'Master Parker',
    description: 'The ultimate challenge. Every obstacle, zero margin.',
    reward: 5000,
    timeLimit: 240,
    startPosition: { x: -18, z: 12, rotation: -Math.PI / 4 },
    parkingSpot: { x: 2, z: -2, width: 2.2, length: 4.8, rotation: Math.PI / 2 },
    obstacles: [
      { x: -5, z: -5, width: 1, length: 8, height: 0.5, color: '#666666' },
      { x: 5, z: 5, width: 1, length: 8, height: 0.5, color: '#666666' },
      { x: 0, z: 8, width: 12, length: 0.5, height: 0.5, color: '#666666' },
      { x: -8, z: 0, width: 0.8, length: 0.8, height: 3, color: '#888888' },
      { x: 8, z: 0, width: 0.8, length: 0.8, height: 3, color: '#888888' },
    ],
    parkedCars: [
      { x: 2, z: -7, rotation: Math.PI / 2, color: '#1a1a1a' },
      { x: 2, z: 3, rotation: Math.PI / 2, color: '#cc2222' },
      { x: -3, z: 2, rotation: 0, color: '#2266cc' },
      { x: 7, z: -2, rotation: Math.PI, color: '#228833' },
    ],
    environment: 'city',
  },
];

export function getLevel(id: number): LevelDefinition | undefined {
  return LEVELS.find((l) => l.id === id);
}

export function calculateReward(baseReward: number, timeUsed: number, timeLimit: number, collisions: number): number {
  const timeBonus = Math.max(0, Math.floor((timeLimit - timeUsed) / timeLimit * baseReward * 0.5));
  const collisionPenalty = collisions * 100;
  return Math.max(100, baseReward + timeBonus - collisionPenalty);
}
