import type { CarDefinition } from '../data/cars';
import type { CarCustomization } from '../data/parts';

export interface CarState {
  x: number;
  z: number;
  rotation: number;
  velocity: number;
  steering: number;
}

export interface CarInput {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  brake: boolean;
}

const MAX_STEER = 0.6;
const STEER_SPEED = 3.5;
const FRICTION = 0.96;
const BRAKE_FRICTION = 0.88;

export function createCarState(x: number, z: number, rotation: number): CarState {
  return { x, z, rotation, velocity: 0, steering: 0 };
}

export function updateCarPhysics(
  state: CarState,
  input: CarInput,
  car: CarDefinition,
  dt: number
): CarState {
  const accel = (car.stats.acceleration / 100) * 12;
  const maxSpeed = (car.stats.speed / 100) * 18;
  const handling = car.stats.handling / 100;

  let { x, z, rotation, velocity, steering } = state;

  const targetSteer =
    (input.left ? MAX_STEER : 0) + (input.right ? -MAX_STEER : 0);
  steering += (targetSteer - steering) * STEER_SPEED * dt;

  if (input.forward) velocity += accel * dt;
  if (input.backward) velocity -= accel * 0.6 * dt;

  velocity = Math.max(-maxSpeed * 0.4, Math.min(maxSpeed, velocity));

  const friction = input.brake ? BRAKE_FRICTION : FRICTION;
  velocity *= Math.pow(friction, dt * 60);

  if (Math.abs(velocity) > 0.05) {
    const steerEffect = steering * handling * (velocity > 0 ? 1 : -1);
    rotation += steerEffect * Math.abs(velocity) * 0.08 * dt;
  }

  x += Math.sin(rotation) * velocity * dt;
  z += Math.cos(rotation) * velocity * dt;

  return { x, z, rotation, velocity, steering };
}

export function getCarCorners(
  x: number,
  z: number,
  rotation: number,
  width: number,
  length: number
): Array<{ x: number; z: number }> {
  const hw = width / 2;
  const hl = length / 2;
  const corners = [
    { x: -hw, z: -hl },
    { x: hw, z: -hl },
    { x: hw, z: hl },
    { x: -hw, z: hl },
  ];
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  return corners.map((c) => ({
    x: x + c.x * cos + c.z * sin,
    z: z + -c.x * sin + c.z * cos,
  }));
}

export function checkBoxCollision(
  ax: number,
  az: number,
  aw: number,
  al: number,
  aRot: number,
  bx: number,
  bz: number,
  bw: number,
  bl: number,
  bRot: number
): boolean {
  const cornersA = getCarCorners(ax, az, aRot, aw, al);
  const cornersB = getCarCorners(bx, bz, bRot, bw, bl);

  for (const ca of cornersA) {
    if (pointInRotatedRect(ca.x, ca.z, bx, bz, bw, bl, bRot)) return true;
  }
  for (const cb of cornersB) {
    if (pointInRotatedRect(cb.x, cb.z, ax, az, aw, al, aRot)) return true;
  }
  return false;
}

function pointInRotatedRect(
  px: number,
  pz: number,
  cx: number,
  cz: number,
  w: number,
  l: number,
  rot: number
): boolean {
  const dx = px - cx;
  const dz = pz - cz;
  const cos = Math.cos(-rot);
  const sin = Math.sin(-rot);
  const lx = dx * cos + dz * sin;
  const lz = -dx * sin + dz * cos;
  return Math.abs(lx) <= w / 2 && Math.abs(lz) <= l / 2;
}

export function checkParkingSuccess(
  carX: number,
  carZ: number,
  carRot: number,
  carWidth: number,
  carLength: number,
  spot: { x: number; z: number; width: number; length: number; rotation: number },
  velocity: number
): boolean {
  if (Math.abs(velocity) > 0.3) return false;

  const dist = Math.hypot(carX - spot.x, carZ - spot.z);
  if (dist > 1.5) return false;

  let angleDiff = Math.abs(carRot - spot.rotation) % (Math.PI * 2);
  if (angleDiff > Math.PI) angleDiff = Math.PI * 2 - angleDiff;
  if (angleDiff > 0.4 && Math.abs(angleDiff - Math.PI) > 0.4) return false;

  const corners = getCarCorners(carX, carZ, carRot, carWidth, carLength);
  return corners.every((c) =>
    pointInRotatedRect(c.x, c.z, spot.x, spot.z, spot.width + 0.3, spot.length + 0.3, spot.rotation)
  );
}

export function resolveObstacleCollision(
  state: CarState,
  width: number,
  length: number,
  obstacles: Array<{ x: number; z: number; width: number; length: number; rotation?: number }>
): { state: CarState; collided: boolean } {
  let collided = false;
  let { x, z, rotation, velocity, steering } = state;

  for (const obs of obstacles) {
    if (
      checkBoxCollision(
        x, z, width, length, rotation,
        obs.x, obs.z, obs.width, obs.length, obs.rotation ?? 0
      )
    ) {
      collided = true;
      velocity *= -0.3;
      const dx = x - obs.x;
      const dz = z - obs.z;
      const dist = Math.hypot(dx, dz) || 1;
      x += (dx / dist) * 0.3;
      z += (dz / dist) * 0.3;
    }
  }

  return { state: { x, z, rotation, velocity, steering }, collided };
}

export function customizationToDisplay(customization: CarCustomization) {
  return customization;
}
