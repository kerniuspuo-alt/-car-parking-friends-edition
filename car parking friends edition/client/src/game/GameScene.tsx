import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { CarModel, StaticParkedCar } from './CarModel';
import { getCar } from '../data/cars';
import type { LevelDefinition } from '../data/levels';
import {
  createCarState,
  updateCarPhysics,
  resolveObstacleCollision,
  checkParkingSuccess,
  type CarInput,
  type CarState,
} from './physics';
import type { CarCustomization } from '../data/parts';
import type { CarId } from '../data/cars';

const ENV_COLORS: Record<string, { ground: string; sky: string; accent: string }> = {
  suburban: { ground: '#4a7c59', sky: '#87ceeb', accent: '#8B7355' },
  city: { ground: '#555555', sky: '#6699bb', accent: '#444444' },
  mall: { ground: '#666666', sky: '#99aabb', accent: '#888888' },
  airport: { ground: '#999999', sky: '#aabbcc', accent: '#ffff00' },
  industrial: { ground: '#776655', sky: '#889999', accent: '#556677' },
};

interface LevelSceneProps {
  level: LevelDefinition;
  carId: CarId;
  customization: CarCustomization;
  onComplete: (timeUsed: number, collisions: number) => void;
  onCollision: () => void;
}

export function LevelScene({ level, carId, customization, onComplete, onCollision }: LevelSceneProps) {
  const car = getCar(carId);
  const carRef = useRef<THREE.Group>(null);
  const stateRef = useRef<CarState>(
    createCarState(level.startPosition.x, level.startPosition.z, level.startPosition.rotation)
  );
  const inputRef = useRef<CarInput>({ forward: false, backward: false, left: false, right: false, brake: false });
  const collisionsRef = useRef(0);
  const timeRef = useRef(0);
  const completedRef = useRef(false);
  const { camera } = useThree();
  const env = ENV_COLORS[level.environment];

  useEffect(() => {
    const keys = new Set<string>();

    const onKeyDown = (e: KeyboardEvent) => {
      keys.add(e.code);
      updateInput();
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.code);
      updateInput();
    };
    const updateInput = () => {
      inputRef.current = {
        forward: keys.has('KeyW') || keys.has('ArrowUp'),
        backward: keys.has('KeyS') || keys.has('ArrowDown'),
        left: keys.has('KeyA') || keys.has('ArrowLeft'),
        right: keys.has('KeyD') || keys.has('ArrowRight'),
        brake: keys.has('Space'),
      };
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const allObstacles = [
    ...level.obstacles,
    ...level.parkedCars.map((pc) => ({
      x: pc.x,
      z: pc.z,
      width: 1.8,
      length: 4.2,
      rotation: pc.rotation,
    })),
  ];

  useFrame((_, delta) => {
    if (completedRef.current) return;

    timeRef.current += delta;

    let newState = updateCarPhysics(stateRef.current, inputRef.current, car, delta);
    const resolved = resolveObstacleCollision(
      newState,
      car.dimensions.width,
      car.dimensions.length,
      allObstacles
    );
    if (resolved.collided) {
      collisionsRef.current++;
      onCollision();
    }
    stateRef.current = resolved.state;
    newState = resolved.state;

    if (carRef.current) {
      carRef.current.position.set(newState.x, 0, newState.z);
      carRef.current.rotation.y = newState.rotation;
    }

    const camOffset = new THREE.Vector3(
      Math.sin(newState.rotation) * -8,
      5,
      Math.cos(newState.rotation) * -8
    );
    const targetPos = new THREE.Vector3(newState.x, 0, newState.z).add(camOffset);
    camera.position.lerp(targetPos, 0.08);
    camera.lookAt(newState.x, 0.5, newState.z);

    if (
      checkParkingSuccess(
        newState.x,
        newState.z,
        newState.rotation,
        car.dimensions.width,
        car.dimensions.length,
        level.parkingSpot,
        newState.velocity
      )
    ) {
      completedRef.current = true;
      onComplete(timeRef.current, collisionsRef.current);
    }
  });

  return (
    <>
      <color attach="background" args={[env.sky]} />
      <fog attach="fog" args={[env.sky, 30, 80]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 20, 10]} intensity={1.2} castShadow shadow-mapSize={[2048, 2048]} />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.01, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={env.ground} />
      </mesh>

      {/* Parking spot marker */}
      <group position={[level.parkingSpot.x, 0.02, level.parkingSpot.z]} rotation={[0, level.parkingSpot.rotation, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[level.parkingSpot.width, level.parkingSpot.length]} />
          <meshStandardMaterial color="#00ff8833" transparent opacity={0.4} />
        </mesh>
        <lineSegments rotation={[-Math.PI / 2, 0, 0]}>
          <edgesGeometry args={[new THREE.PlaneGeometry(level.parkingSpot.width, level.parkingSpot.length)]} />
          <lineBasicMaterial color="#00ff88" />
        </lineSegments>
        <Text
          position={[0, 0.5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.5}
          color="#00ff88"
          anchorX="center"
          anchorY="middle"
        >
          PARK HERE
        </Text>
      </group>

      {/* Obstacles */}
      {level.obstacles.map((obs, i) => (
        <mesh
          key={`obs-${i}`}
          position={[obs.x, obs.height / 2, obs.z]}
          rotation={[0, obs.rotation ?? 0, 0]}
          castShadow
        >
          <boxGeometry args={[obs.width, obs.height, obs.length]} />
          <meshStandardMaterial color={obs.color ?? env.accent} />
        </mesh>
      ))}

      {/* Parked cars */}
      {level.parkedCars.map((pc, i) => (
        <group key={`pc-${i}`} position={[pc.x, 0, pc.z]} rotation={[0, pc.rotation, 0]}>
          <StaticParkedCar car={getCar('sedan')} color={pc.color} />
        </group>
      ))}

      {/* Player car */}
      <group ref={carRef}>
        <CarModel car={car} customization={customization} />
      </group>
    </>
  );
}

interface MultiplayerSceneProps {
  carId: CarId;
  customization: CarCustomization;
  otherPlayers: Array<{
    id: string;
    name: string;
    carId: CarId;
    customization: CarCustomization;
    position: { x: number; y: number; z: number };
    rotation: number;
  }>;
  onMove: (data: { x: number; z: number; rotation: number; velocity: number }) => void;
}

export function MultiplayerScene({ carId, customization, otherPlayers, onMove }: MultiplayerSceneProps) {
  const car = getCar(carId);
  const carRef = useRef<THREE.Group>(null);
  const stateRef = useRef<CarState>(createCarState(0, 0, 0));
  const inputRef = useRef<CarInput>({ forward: false, backward: false, left: false, right: false, brake: false });
  const { camera } = useThree();
  const onMoveRef = useRef(onMove);
  onMoveRef.current = onMove;

  useEffect(() => {
    const keys = new Set<string>();
    const onKeyDown = (e: KeyboardEvent) => { keys.add(e.code); updateInput(); };
    const onKeyUp = (e: KeyboardEvent) => { keys.delete(e.code); updateInput(); };
    const updateInput = () => {
      inputRef.current = {
        forward: keys.has('KeyW') || keys.has('ArrowUp'),
        backward: keys.has('KeyS') || keys.has('ArrowDown'),
        left: keys.has('KeyA') || keys.has('ArrowLeft'),
        right: keys.has('KeyD') || keys.has('ArrowRight'),
        brake: keys.has('Space'),
      };
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const staticObstacles = useRef([
    { x: -8, z: -8, width: 2, length: 4, rotation: 0 },
    { x: 8, z: -8, width: 2, length: 4, rotation: 0 },
    { x: -8, z: 8, width: 2, length: 4, rotation: 0 },
    { x: 8, z: 8, width: 2, length: 4, rotation: 0 },
    { x: 0, z: -15, width: 20, length: 1, rotation: 0 },
    { x: 0, z: 15, width: 20, length: 1, rotation: 0 },
    { x: -15, z: 0, width: 1, length: 20, rotation: 0 },
    { x: 15, z: 0, width: 1, length: 20, rotation: 0 },
  ]);

  useFrame((_, delta) => {
    let newState = updateCarPhysics(stateRef.current, inputRef.current, car, delta);
    const resolved = resolveObstacleCollision(
      newState,
      car.dimensions.width,
      car.dimensions.length,
      staticObstacles.current
    );
    stateRef.current = resolved.state;

    if (carRef.current) {
      carRef.current.position.set(resolved.state.x, 0, resolved.state.z);
      carRef.current.rotation.y = resolved.state.rotation;
    }

    const camOffset = new THREE.Vector3(
      Math.sin(resolved.state.rotation) * -8,
      5,
      Math.cos(resolved.state.rotation) * -8
    );
    camera.position.lerp(
      new THREE.Vector3(resolved.state.x, 0, resolved.state.z).add(camOffset),
      0.08
    );
    camera.lookAt(resolved.state.x, 0.5, resolved.state.z);

    onMoveRef.current({
      x: resolved.state.x,
      z: resolved.state.z,
      rotation: resolved.state.rotation,
      velocity: resolved.state.velocity,
    });
  });

  return (
    <>
      <color attach="background" args={['#6699bb']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 20, 10]} intensity={1.2} castShadow />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#555555" />
      </mesh>

      {/* Parking lot lines */}
      {[-6, 0, 6].map((x) =>
        [-6, 0, 6].map((z) => (
          <group key={`spot-${x}-${z}`} position={[x, 0.02, z]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[2.5, 5]} />
              <meshStandardMaterial color="#ffffff" transparent opacity={0.3} />
            </mesh>
          </group>
        ))
      )}

      {/* Parked obstacle cars */}
      {staticObstacles.current.slice(0, 4).map((obs, i) => (
        <group key={i} position={[obs.x, 0, obs.z]}>
          <StaticParkedCar car={getCar('sedan')} color={['#cc2222', '#2266cc', '#228833', '#ddcc22'][i]} />
        </group>
      ))}

      <group ref={carRef}>
        <CarModel car={car} customization={customization} />
      </group>

      {otherPlayers.map((player) => (
        <group
          key={player.id}
          position={[player.position.x, 0, player.position.z]}
          rotation={[0, player.rotation, 0]}
        >
          <CarModel car={getCar(player.carId)} customization={player.customization} />
          <Text position={[0, 2.5, 0]} fontSize={0.3} color="#ffffff" anchorX="center">
            {player.name}
          </Text>
        </group>
      ))}
    </>
  );
}

export function GaragePreview({ carId, customization }: { carId: CarId; customization: CarCustomization }) {
  const car = getCar(carId);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.3;
  });

  return (
    <>
      <color attach="background" args={['#1a1a2e']} />
      <ambientLight intensity={0.4} />
      <spotLight position={[5, 8, 5]} angle={0.4} intensity={1.5} castShadow />
      <pointLight position={[-3, 3, -3]} intensity={0.5} color="#4488ff" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.01, 0]}>
        <circleGeometry args={[4, 32]} />
        <meshStandardMaterial color="#222233" metalness={0.8} roughness={0.2} />
      </mesh>
      <group ref={groupRef} position={[0, 0, 0]}>
        <CarModel car={car} customization={customization} underglowPhase={0} />
      </group>
    </>
  );
}
