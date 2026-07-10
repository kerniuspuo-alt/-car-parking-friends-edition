import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { CarDefinition } from '../data/cars';
import type { CarCustomization } from '../data/parts';

interface CarModelProps {
  car: CarDefinition;
  customization: CarCustomization;
  underglowPhase?: number;
}

export function CarModel({ car, customization, underglowPhase = 0 }: CarModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const underglowRef = useRef<THREE.PointLight>(null);

  const { width, length, height } = car.dimensions;
  const bodyColor = customization.bodyColor as string;
  const roofColor =
    customization.roofColor === 'same' ? bodyColor : (customization.roofColor as string);
  const wheelColor = customization.wheelColor as string;
  const rimSize = (customization.rimSize as number) / 16;
  const tint = customization.windowTint as number;
  const headlightColor = customization.headlightColor as string;

  useFrame((_, delta) => {
    if (underglowRef.current && customization.underglow === 'rainbow') {
      const hue = (underglowPhase + performance.now() * 0.001) % 1;
      underglowRef.current.color.setHSL(hue, 1, 0.5);
    }
  });

  const wheelRadius = 0.35 * rimSize;
  const wheelPositions: [number, number, number][] = [
    [-width * 0.4, wheelRadius, -length * 0.32],
    [width * 0.4, wheelRadius, -length * 0.32],
    [-width * 0.4, wheelRadius, length * 0.32],
    [width * 0.4, wheelRadius, length * 0.32],
  ];

  return (
    <group ref={groupRef}>
      {/* Body */}
      <mesh position={[0, height * 0.35, 0]} castShadow>
        <boxGeometry args={[width, height * 0.5, length * 0.85]} />
        <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Cabin / Roof */}
      <mesh position={[0, height * 0.72, -length * 0.05]} castShadow>
        <boxGeometry args={[width * 0.85, height * 0.45, length * 0.5]} />
        <meshStandardMaterial color={roofColor} metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Windows */}
      <mesh position={[0, height * 0.72, -length * 0.05]}>
        <boxGeometry args={[width * 0.86, height * 0.35, length * 0.48]} />
        <meshStandardMaterial
          color="#88bbee"
          transparent
          opacity={Math.max(0.15, 1 - tint)}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Hood */}
      {customization.hood === 'scoop' && (
        <mesh position={[0, height * 0.65, length * 0.28]} castShadow>
          <boxGeometry args={[width * 0.3, 0.15, 0.4]} />
          <meshStandardMaterial color={bodyColor} metalness={0.7} roughness={0.25} />
        </mesh>
      )}
      {customization.hood === 'carbon' && (
        <mesh position={[0, height * 0.58, length * 0.25]} castShadow>
          <boxGeometry args={[width * 0.9, 0.05, length * 0.35]} />
          <meshStandardMaterial color="#222222" metalness={0.8} roughness={0.2} />
        </mesh>
      )}
      {customization.hood === 'vents' && (
        <>
          <mesh position={[-width * 0.25, height * 0.58, length * 0.25]}>
            <boxGeometry args={[0.15, 0.03, 0.3]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
          <mesh position={[width * 0.25, height * 0.58, length * 0.25]}>
            <boxGeometry args={[0.15, 0.03, 0.3]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
        </>
      )}

      {/* Front Bumper */}
      {customization.frontBumper === 'sport' && (
        <mesh position={[0, height * 0.15, length * 0.48]} castShadow>
          <boxGeometry args={[width * 1.05, 0.12, 0.15]} />
          <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} />
        </mesh>
      )}
      {customization.frontBumper === 'aggressive' && (
        <mesh position={[0, height * 0.12, length * 0.5]} castShadow>
          <boxGeometry args={[width * 1.15, 0.18, 0.25]} />
          <meshStandardMaterial color="#222222" metalness={0.7} roughness={0.3} />
        </mesh>
      )}
      {customization.frontBumper === 'offroad' && (
        <mesh position={[0, height * 0.2, length * 0.48]} castShadow>
          <boxGeometry args={[width * 1.1, 0.25, 0.1]} />
          <meshStandardMaterial color="#444444" metalness={0.4} roughness={0.6} />
        </mesh>
      )}

      {/* Rear Bumper */}
      {customization.rearBumper === 'sport' && (
        <mesh position={[0, height * 0.12, -length * 0.48]} castShadow>
          <boxGeometry args={[width * 1.05, 0.1, 0.12]} />
          <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} />
        </mesh>
      )}
      {customization.rearBumper === 'aggressive' && (
        <mesh position={[0, height * 0.1, -length * 0.5]} castShadow>
          <boxGeometry args={[width * 1.15, 0.15, 0.2]} />
          <meshStandardMaterial color="#222222" metalness={0.7} roughness={0.3} />
        </mesh>
      )}

      {/* Side Skirts */}
      {customization.sideSkirts !== 'none' && (
        <>
          <mesh position={[-width * 0.52, height * 0.12, 0]} castShadow>
            <boxGeometry args={[0.06, 0.08, length * 0.7]} />
            <meshStandardMaterial
              color={customization.sideSkirts === 'carbon' ? '#333333' : bodyColor}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[width * 0.52, height * 0.12, 0]} castShadow>
            <boxGeometry args={[0.06, 0.08, length * 0.7]} />
            <meshStandardMaterial
              color={customization.sideSkirts === 'carbon' ? '#333333' : bodyColor}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </>
      )}

      {/* Spoiler */}
      {customization.spoiler === 'lip' && (
        <mesh position={[0, height * 0.58, -length * 0.44]} castShadow>
          <boxGeometry args={[width * 0.9, 0.04, 0.15]} />
          <meshStandardMaterial color={bodyColor} metalness={0.7} roughness={0.25} />
        </mesh>
      )}
      {customization.spoiler === 'duck' && (
        <mesh position={[0, height * 0.62, -length * 0.42]} castShadow>
          <boxGeometry args={[width * 0.7, 0.08, 0.2]} />
          <meshStandardMaterial color={bodyColor} metalness={0.7} roughness={0.25} />
        </mesh>
      )}
      {customization.spoiler === 'gt' && (
        <group position={[0, height * 0.65, -length * 0.42]}>
          <mesh position={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[width * 1.1, 0.04, 0.25]} />
            <meshStandardMaterial color={bodyColor} metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[-width * 0.45, 0.07, 0]} castShadow>
            <boxGeometry args={[0.04, 0.15, 0.04]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
          <mesh position={[width * 0.45, 0.07, 0]} castShadow>
            <boxGeometry args={[0.04, 0.15, 0.04]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
        </group>
      )}
      {customization.spoiler === 'drift' && (
        <group position={[0, height * 0.7, -length * 0.4]}>
          <mesh position={[0, 0.2, 0]} rotation={[0.3, 0, 0]} castShadow>
            <boxGeometry args={[width * 1.3, 0.05, 0.35]} />
            <meshStandardMaterial color={bodyColor} metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[-width * 0.55, 0.1, 0]} castShadow>
            <boxGeometry args={[0.05, 0.25, 0.05]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
          <mesh position={[width * 0.55, 0.1, 0]} castShadow>
            <boxGeometry args={[0.05, 0.25, 0.05]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
        </group>
      )}

      {/* Exhaust */}
      {customization.exhaust === 'dual' && (
        <>
          <mesh position={[-width * 0.25, height * 0.08, -length * 0.48]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.15, 8]} />
            <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[width * 0.25, height * 0.08, -length * 0.48]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.15, 8]} />
            <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.1} />
          </mesh>
        </>
      )}
      {customization.exhaust === 'quad' && (
        <>
          {[-0.35, -0.15, 0.15, 0.35].map((offset, i) => (
            <mesh
              key={i}
              position={[width * offset, height * 0.08, -length * 0.48]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.035, 0.035, 0.12, 8]} />
              <meshStandardMaterial color="#aaaaaa" metalness={0.9} roughness={0.1} />
            </mesh>
          ))}
        </>
      )}

      {/* Decals */}
      {customization.decal === 'stripe' && (
        <mesh position={[0, height * 0.45, 0]}>
          <boxGeometry args={[0.08, 0.01, length * 0.8]} />
          <meshStandardMaterial color="#cc2222" />
        </mesh>
      )}
      {customization.decal === 'number' && (
        <mesh position={[0, height * 0.46, length * 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.4, 0.4]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      )}

      {/* Headlights */}
      <pointLight
        position={[width * 0.3, height * 0.3, length * 0.42]}
        color={headlightColor}
        intensity={0.3}
        distance={3}
      />
      <pointLight
        position={[-width * 0.3, height * 0.3, length * 0.42]}
        color={headlightColor}
        intensity={0.3}
        distance={3}
      />
      <mesh position={[width * 0.35, height * 0.28, length * 0.43]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color={headlightColor} emissive={headlightColor} emissiveIntensity={2} />
      </mesh>
      <mesh position={[-width * 0.35, height * 0.28, length * 0.43]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color={headlightColor} emissive={headlightColor} emissiveIntensity={2} />
      </mesh>

      {/* Taillights */}
      <mesh position={[width * 0.35, height * 0.28, -length * 0.43]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[-width * 0.35, height * 0.28, -length * 0.43]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1.5} />
      </mesh>

      {/* Wheels */}
      {wheelPositions.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[wheelRadius, wheelRadius, 0.25 * rimSize, 16]} />
            <meshStandardMaterial color="#111111" roughness={0.9} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[wheelRadius * 0.65, wheelRadius * 0.65, 0.26 * rimSize, 8]} />
            <meshStandardMaterial color={wheelColor} metalness={0.9} roughness={0.15} />
          </mesh>
          {customization.wheelStyle === 'sport5' && (
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[wheelRadius * 0.5, wheelRadius * 0.5, 0.27 * rimSize, 5]} />
              <meshStandardMaterial color={wheelColor} metalness={0.95} roughness={0.1} />
            </mesh>
          )}
        </group>
      ))}

      {/* Underglow */}
      {customization.underglow !== 'none' && (
        <pointLight
          ref={underglowRef}
          position={[0, 0.05, 0]}
          color={customization.underglow === 'rainbow' ? '#ff0088' : (customization.underglow as string)}
          intensity={1.5}
          distance={4}
        />
      )}

      {/* License plate */}
      <mesh position={[0, height * 0.2, -length * 0.44]}>
        <boxGeometry args={[0.35, 0.1, 0.02]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export function StaticParkedCar({
  car,
  color,
}: {
  car: CarDefinition;
  color: string;
}) {
  const { width, length, height } = car.dimensions;
  return (
    <group>
      <mesh position={[0, height * 0.35, 0]} castShadow>
        <boxGeometry args={[width, height * 0.5, length * 0.85]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, height * 0.72, -length * 0.05]} castShadow>
        <boxGeometry args={[width * 0.85, height * 0.45, length * 0.5]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.45} />
      </mesh>
    </group>
  );
}
