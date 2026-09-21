import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { Euler, ExtrudeGeometry, Matrix4, Path, Shape, Vector3 } from 'three';

export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export const YAW_LIMIT = 0.48;
export const CAMERA_FOV = 35;
export const RIG_CENTER = [0, 0.28, 0];
export const WINDOW_CENTER = [0, 0.28, 0.65];
export const WINDOW_RADIUS = 0.92;
export const NODE_STEPS = [0, 2, 3];
export const TRANSITION_MS = 900;
export const APPROVED_CROP = { size: 480, x: 711.5, y: 337, width: 1916, height: 821 };

// Uneven stations leave the central illustration clear across the entire drag range.
export const RINGS = [
  { radius: 2.13, width: 0.235, depth: 0.082, tilt: [0.85, 0.08, -0.4], angle: 174 * Math.PI / 180 },
  { radius: 1.9, width: 0.095, depth: 0.055, tilt: [-0.15, 0.76, -0.35], angle: 80 * Math.PI / 180 },
  { radius: 2.22, width: 0.034, depth: 0.034, tilt: [-0.62, -0.30, 0.1], angle: 300 * Math.PI / 180 },
];

export function cameraDistance(width, height) {
  const halfAngle = Math.atan(Math.tan(CAMERA_FOV * Math.PI / 360) * Math.min(1, width / height));
  return 3.02 / Math.sin(halfAngle);
}

// Signal → orchestration opens the gimbals → judgment → concentric delivery.
// Euler poses are deliberately bounded so stations never sweep across the bear's face.
export const STEP_POSES = [
  [[0.85, 0.08, -0.40], [-0.15, 0.76, -0.35], [-0.62, -0.30, 0.10]],
  [[1.08, -0.12, -0.20], [0.24, 0.40, 0.10], [-0.42, -0.48, 0.32]],
  [[0.78, 0.12, -0.43], [0.08, 0.52, -0.36], [-0.70, -0.28, 0.14]],
  [[0.32, 0.08, -0.22], [-0.25, 0.15, -0.08], [0.18, -0.12, 0.20]],
];

export const stepWeights = (step) => [0, 1, 2, 3].map((index) => index === step ? 1 : 0);
export const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function ringModel(index, yaw = 0, mission = 0, weights = [1, 0, 0, 0]) {
  const angles = [0, 1, 2].map((axis) => STEP_POSES.reduce(
    (sum, pose, step) => sum + pose[index][axis] * weights[step], 0,
  ));
  const [x, y, z] = angles;
  return new Matrix4().makeRotationY(yaw).multiply(
    new Matrix4().makeRotationFromEuler(new Euler(x, y, z + mission * 0.028, 'ZYX')),
  ).scale(new Vector3(1.05, 1.05, 1.05));
}

export function stationPoint(index, model) {
  const { radius, angle, depth } = RINGS[index];
  return new Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, depth / 2 + 0.06)
    .applyMatrix4(model).add(new Vector3(...RIG_CENTER));
}

export function projectPoint(point, camera, width, height) {
  const p = point.clone().project(camera);
  return { x: (p.x * 0.5 + 0.5) * width, y: (0.5 - p.y * 0.5) * height, z: p.z };
}

/** Solid annulus with front/back faces, sidewalls and real bevels; never wireframe. */
export function createBandGeometry(radius, width, depth, segments = 96) {
  const shape = new Shape();
  shape.absarc(0, 0, radius + width / 2, 0, Math.PI * 2, false);
  const hole = new Path();
  hole.absarc(0, 0, radius - width / 2, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const bevel = Math.min(0.008, width / 5, depth / 5);
  const geometry = new ExtrudeGeometry(shape, {
    depth, steps: 1, curveSegments: segments,
    bevelEnabled: true, bevelSegments: 2, bevelSize: bevel, bevelThickness: bevel,
  });
  geometry.translate(0, 0, -depth / 2);
  const indexed = mergeVertices(geometry);
  geometry.dispose();
  return indexed;
}

/** Keep labels within the canvas and outside the protected illustration, not the anchors. */
export function placeLabel(point, center, radius, width, height, index) {
  const labelWidth = 86, labelHeight = 23;
  const above = { x: -43, y: -48 }, below = { x: -43, y: 25 };
  const left = { x: -112, y: -11.5 }, right = { x: 26, y: -11.5 };
  const candidates = index === 2 ? [below, right, left, above]
    : index === 0 ? [above, left, right, below] : [above, right, left, below];
  const safe = (offset) => {
    const x = point.x + offset.x, y = point.y + offset.y;
    const nearestX = clamp(center.x, x, x + labelWidth);
    const nearestY = clamp(center.y, y, y + labelHeight);
    return x >= 4 && x + labelWidth <= width - 4 && y >= 4 && y + labelHeight <= height - 24
      && Math.hypot(nearestX - center.x, nearestY - center.y) > radius + 4;
  };
  return candidates.find(safe) || {
    x: clamp(point.x - 43, 4, width - labelWidth - 4) - point.x,
    y: clamp(point.y < center.y ? point.y - 48 : point.y + 25, 4, height - labelHeight - 24) - point.y,
  };
}
