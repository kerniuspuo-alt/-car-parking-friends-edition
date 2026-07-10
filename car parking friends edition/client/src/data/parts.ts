export type PartCategory =
  | 'bodyColor'
  | 'roofColor'
  | 'wheelStyle'
  | 'wheelColor'
  | 'rimSize'
  | 'spoiler'
  | 'hood'
  | 'frontBumper'
  | 'rearBumper'
  | 'sideSkirts'
  | 'exhaust'
  | 'windowTint'
  | 'decal'
  | 'headlightColor'
  | 'underglow'
  | 'licensePlate';

export interface PartOption {
  id: string;
  name: string;
  price: number;
  value: string | number;
}

export interface PartCategoryDef {
  id: PartCategory;
  name: string;
  icon: string;
  options: PartOption[];
}

export const PART_CATEGORIES: PartCategoryDef[] = [
  {
    id: 'bodyColor',
    name: 'Body Paint',
    icon: '🎨',
    options: [
      { id: 'white', name: 'Pearl White', price: 0, value: '#f0f0f0' },
      { id: 'black', name: 'Midnight Black', price: 500, value: '#1a1a1a' },
      { id: 'red', name: 'Racing Red', price: 800, value: '#cc2222' },
      { id: 'blue', name: 'Ocean Blue', price: 800, value: '#2266cc' },
      { id: 'green', name: 'Forest Green', price: 800, value: '#228833' },
      { id: 'yellow', name: 'Sunburst Yellow', price: 1000, value: '#ddcc22' },
      { id: 'orange', name: 'Flame Orange', price: 1000, value: '#ee7722' },
      { id: 'purple', name: 'Royal Purple', price: 1200, value: '#7722aa' },
      { id: 'pink', name: 'Hot Pink', price: 1200, value: '#ee44aa' },
      { id: 'gold', name: '24K Gold', price: 5000, value: '#d4af37' },
      { id: 'chrome', name: 'Chrome Mirror', price: 8000, value: '#c0c0c0' },
    ],
  },
  {
    id: 'roofColor',
    name: 'Roof Color',
    icon: '🏠',
    options: [
      { id: 'same', name: 'Match Body', price: 0, value: 'same' },
      { id: 'black-roof', name: 'Black Roof', price: 600, value: '#111111' },
      { id: 'white-roof', name: 'White Roof', price: 600, value: '#eeeeee' },
      { id: 'carbon', name: 'Carbon Fiber', price: 3000, value: '#333333' },
    ],
  },
  {
    id: 'wheelStyle',
    name: 'Wheel Style',
    icon: '⭕',
    options: [
      { id: 'standard', name: 'Standard', price: 0, value: 'standard' },
      { id: 'sport5', name: 'Sport 5-Spoke', price: 1500, value: 'sport5' },
      { id: 'deepDish', name: 'Deep Dish', price: 2500, value: 'deepDish' },
      { id: 'offroad', name: 'Off-Road', price: 2000, value: 'offroad' },
      { id: 'luxury', name: 'Luxury Multi', price: 3500, value: 'luxury' },
      { id: 'racing', name: 'Racing Slick', price: 4000, value: 'racing' },
    ],
  },
  {
    id: 'wheelColor',
    name: 'Wheel Color',
    icon: '🔘',
    options: [
      { id: 'silver', name: 'Silver', price: 0, value: '#aaaaaa' },
      { id: 'black-w', name: 'Matte Black', price: 400, value: '#222222' },
      { id: 'gold-w', name: 'Gold', price: 1500, value: '#d4af37' },
      { id: 'red-w', name: 'Red Accent', price: 800, value: '#cc2222' },
      { id: 'blue-w', name: 'Blue Accent', price: 800, value: '#2266cc' },
    ],
  },
  {
    id: 'rimSize',
    name: 'Rim Size',
    icon: '📏',
    options: [
      { id: '16', name: '16 inch', price: 0, value: 16 },
      { id: '18', name: '18 inch', price: 1200, value: 18 },
      { id: '20', name: '20 inch', price: 2500, value: 20 },
      { id: '22', name: '22 inch', price: 4000, value: 22 },
    ],
  },
  {
    id: 'spoiler',
    name: 'Spoiler',
    icon: '🦅',
    options: [
      { id: 'none', name: 'None', price: 0, value: 'none' },
      { id: 'lip', name: 'Lip Spoiler', price: 800, value: 'lip' },
      { id: 'duck', name: 'Duck Tail', price: 1500, value: 'duck' },
      { id: 'gt', name: 'GT Wing', price: 3000, value: 'gt' },
      { id: 'drift', name: 'Drift Wing', price: 4500, value: 'drift' },
    ],
  },
  {
    id: 'hood',
    name: 'Hood',
    icon: '🔧',
    options: [
      { id: 'stock', name: 'Stock', price: 0, value: 'stock' },
      { id: 'scoop', name: 'Hood Scoop', price: 1200, value: 'scoop' },
      { id: 'carbon-hood', name: 'Carbon Hood', price: 3500, value: 'carbon' },
      { id: 'vents', name: 'Dual Vents', price: 2000, value: 'vents' },
    ],
  },
  {
    id: 'frontBumper',
    name: 'Front Bumper',
    icon: '⬆️',
    options: [
      { id: 'stock-f', name: 'Stock', price: 0, value: 'stock' },
      { id: 'sport-f', name: 'Sport Splitter', price: 1500, value: 'sport' },
      { id: 'aggressive-f', name: 'Aggressive', price: 2500, value: 'aggressive' },
      { id: 'offroad-f', name: 'Off-Road Guard', price: 2000, value: 'offroad' },
    ],
  },
  {
    id: 'rearBumper',
    name: 'Rear Bumper',
    icon: '⬇️',
    options: [
      { id: 'stock-r', name: 'Stock', price: 0, value: 'stock' },
      { id: 'sport-r', name: 'Sport Diffuser', price: 1500, value: 'sport' },
      { id: 'aggressive-r', name: 'Aggressive', price: 2500, value: 'aggressive' },
      { id: 'tow-r', name: 'Tow Hook', price: 800, value: 'tow' },
    ],
  },
  {
    id: 'sideSkirts',
    name: 'Side Skirts',
    icon: '↔️',
    options: [
      { id: 'none-s', name: 'None', price: 0, value: 'none' },
      { id: 'subtle-s', name: 'Subtle', price: 600, value: 'subtle' },
      { id: 'wide-s', name: 'Wide Body', price: 2000, value: 'wide' },
      { id: 'carbon-s', name: 'Carbon', price: 3000, value: 'carbon' },
    ],
  },
  {
    id: 'exhaust',
    name: 'Exhaust',
    icon: '💨',
    options: [
      { id: 'stock-e', name: 'Stock', price: 0, value: 'stock' },
      { id: 'dual-e', name: 'Dual Tips', price: 1000, value: 'dual' },
      { id: 'quad-e', name: 'Quad Tips', price: 2000, value: 'quad' },
      { id: 'side-e', name: 'Side Exit', price: 3500, value: 'side' },
    ],
  },
  {
    id: 'windowTint',
    name: 'Window Tint',
    icon: '🕶️',
    options: [
      { id: 'clear', name: 'Clear', price: 0, value: 0 },
      { id: 'light', name: 'Light (25%)', price: 300, value: 0.25 },
      { id: 'medium', name: 'Medium (50%)', price: 500, value: 0.5 },
      { id: 'dark', name: 'Dark (75%)', price: 800, value: 0.75 },
      { id: 'limo', name: 'Limo (95%)', price: 1200, value: 0.95 },
    ],
  },
  {
    id: 'decal',
    name: 'Decals',
    icon: '🏁',
    options: [
      { id: 'none-d', name: 'None', price: 0, value: 'none' },
      { id: 'racing-stripe', name: 'Racing Stripes', price: 1500, value: 'stripe' },
      { id: 'flames', name: 'Flames', price: 2000, value: 'flames' },
      { id: 'number', name: 'Racing Number', price: 800, value: 'number' },
      { id: 'camo', name: 'Camo Wrap', price: 4000, value: 'camo' },
    ],
  },
  {
    id: 'headlightColor',
    name: 'Headlights',
    icon: '💡',
    options: [
      { id: 'white-h', name: 'White LED', price: 0, value: '#ffffff' },
      { id: 'yellow-h', name: 'Yellow Halogen', price: 400, value: '#ffee88' },
      { id: 'blue-h', name: 'Blue Xenon', price: 1200, value: '#88ccff' },
      { id: 'purple-h', name: 'Purple RGB', price: 2000, value: '#cc88ff' },
    ],
  },
  {
    id: 'underglow',
    name: 'Underglow',
    icon: '✨',
    options: [
      { id: 'none-u', name: 'None', price: 0, value: 'none' },
      { id: 'blue-u', name: 'Blue Glow', price: 1500, value: '#0088ff' },
      { id: 'red-u', name: 'Red Glow', price: 1500, value: '#ff0044' },
      { id: 'green-u', name: 'Green Glow', price: 1500, value: '#00ff44' },
      { id: 'rainbow-u', name: 'RGB Cycle', price: 5000, value: 'rainbow' },
    ],
  },
  {
    id: 'licensePlate',
    name: 'License Plate',
    icon: '🔖',
    options: [
      { id: 'default-p', name: 'PARK 001', price: 0, value: 'PARK 001' },
      { id: 'custom-p', name: 'FRIENDS', price: 500, value: 'FRIENDS' },
      { id: 'pro-p', name: 'PRO PARK', price: 500, value: 'PRO PARK' },
      { id: 'vip-p', name: 'VIP ONLY', price: 1000, value: 'VIP ONLY' },
    ],
  },
];

export type CarCustomization = Record<PartCategory, string | number>;

export const DEFAULT_CUSTOMIZATION: CarCustomization = {
  bodyColor: '#f0f0f0',
  roofColor: 'same',
  wheelStyle: 'standard',
  wheelColor: '#aaaaaa',
  rimSize: 16,
  spoiler: 'none',
  hood: 'stock',
  frontBumper: 'stock',
  rearBumper: 'stock',
  sideSkirts: 'none',
  exhaust: 'stock',
  windowTint: 0,
  decal: 'none',
  headlightColor: '#ffffff',
  underglow: 'none',
  licensePlate: 'PARK 001',
};

export function getPartOption(category: PartCategory, optionId: string): PartOption | undefined {
  const cat = PART_CATEGORIES.find((c) => c.id === category);
  return cat?.options.find((o) => o.id === optionId);
}

export function getAllDefaultOwnedParts(): string[] {
  const owned: string[] = [];
  for (const cat of PART_CATEGORIES) {
    const free = cat.options.find((o) => o.price === 0);
    if (free) owned.push(`${cat.id}:${free.id}`);
  }
  return owned;
}
