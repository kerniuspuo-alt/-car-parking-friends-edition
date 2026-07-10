# Car Parking Friends Edition

A 3D browser parking game inspired by Car Parking Multiplayer — with full car customization, level progression, money rewards, and online multiplayer.

## Features

- **6 unlockable cars** — Sedan, Compact, Sport, SUV, Muscle, and Pickup Truck
- **16 customizable part categories** — Body paint, roof, wheels, rims, spoiler, hood, bumpers, side skirts, exhaust, window tint, decals, headlights, underglow, license plate, and more
- **10 parking levels** — Increasing difficulty from open lots to master challenges
- **Money economy** — Earn cash for completing levels (bonus for speed, penalty for collisions)
- **Garage shop** — Spend earnings on new cars and parts
- **Online multiplayer** — Create or join rooms and drive with friends in a shared parking lot

## Controls

| Key | Action |
|-----|--------|
| W / ↑ | Accelerate |
| S / ↓ | Reverse |
| A / ← | Steer left |
| D / → | Steer right |
| Space | Brake |

## Quick Start

```bash
# Install dependencies
npm install

# Run client + server together
npm run dev
```

- **Game:** http://localhost:5173
- **Server:** http://localhost:3001

## Production

```bash
npm run build
npm start
```

## Multiplayer

1. Open the game in two browser tabs (or share with a friend on the same network)
2. Go to **Multiplayer** → join the same room name (e.g. `main-lobby`)
3. Drive around together — your custom car and name appear for other players

## Project Structure

```
├── client/          React + Three.js game
│   └── src/
│       ├── data/    Cars, parts, levels
│       ├── game/    3D scenes, physics, car models
│       ├── screens/ UI screens
│       └── store/   Save data (localStorage)
└── server/          Socket.io multiplayer server
```
