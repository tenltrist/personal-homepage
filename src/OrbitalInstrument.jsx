import { useEffect, useId, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  APPROVED_CROP as CROP, CAMERA_FOV, NODE_STEPS, RIG_CENTER, TRANSITION_MS, WINDOW_CENTER, WINDOW_RADIUS,
  YAW_LIMIT as MAX_YAW, cameraDistance, clamp, createBandGeometry,
  easeInOutCubic, placeLabel, projectPoint, RINGS, ringModel, stationPoint, stepWeights,
} from './orbitalMath.js';

const APPROVED_IMAGE = './assets/yujie-galaxy-A-v34.png';
// The full approved image is used unchanged; only the circular viewport crops it.
// 480px source crop enlarges the original face; no face replacement or image processing.
const FRAME_MS = 1000 / 30;
const AMBIENT_FRAME_MS = 1000 / 12;
const LIGHT_CYCLE_MS = 10000;
const FALLBACK_STATIONS = [[22, 30], [64, 19], [73, 71]];
const WORDS = {
  zh: {
    title: '个人轨道仪', canvas: '真实三维轨道仪：三层金属环与信号、判断、作品三颗球体。',
    help: '横向拖动或用左右方向键旋转；Home 复位。纵向滑动可滚动页面。',
    illustration: '静态原版插画 · 非 3D 熊',
    image: '已批准的原版插画：宇航熊、四颗光球与月面。',
    imageError: '原版插画暂不可用', fallback: '三维视图暂不可用，仍可选择下方节点。',
    stations: ['信号', '判断', '作品'], select: '选择',
  },
  en: {
    title: 'Personal orbital instrument', canvas: 'Real 3D instrument: three metal rings and spheres for signal, review and artifact.',
    help: 'Drag horizontally or use Left and Right to rotate; Home resets. Swipe vertically to scroll the page.',
    illustration: 'Approved static illustration · not a 3D bear',
    image: 'Approved original illustration: astronaut bear, four orbs and lunar surface.',
    imageError: 'Original illustration unavailable', fallback: '3D view unavailable. The three nodes remain selectable.',
    stations: ['Signal', 'Review', 'Artifact'], select: 'Select',
  },
};

/** PBR sculpture. All moving rings, bevels, spheres and mounts are real geometry. */
function createRenderer(canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 60);
  const geometries = new Set(), materials = new Set();
  let renderer, environmentTarget, room, pmrem, key;
  let previousWidth = 0, previousHeight = 0, previousDpr = 0;
  let previousPose = '';
  let destroyed = false;
  const geometry = (value) => { geometries.add(value); return value; };
  const material = (value) => { materials.add(value); return value; };
  const metal = (color, roughness, metalness = 1) => material(new THREE.MeshStandardMaterial({
    color, roughness, metalness, envMapIntensity: 1.25,
  }));
  const addMesh = (shape, finish, parent = scene, castShadow = true) => {
    const mesh = new THREE.Mesh(geometry(shape), finish);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    geometries.forEach((value) => value.dispose());
    materials.forEach((value) => value.dispose());
    scene.traverse((object) => { if (object.isInstancedMesh) object.dispose(); });
    key?.shadow.dispose();
    environmentTarget?.dispose();
    room?.dispose();
    pmrem?.dispose();
    renderer?.renderLists.dispose();
    renderer?.dispose();
    scene.clear();
  };
  try {
    renderer = new THREE.WebGLRenderer({
      canvas, alpha: true, antialias: true, depth: true, stencil: false,
      powerPreference: 'low-power', preserveDrawingBuffer: false,
    });
    renderer.debug.onShaderError = () => { throw new Error('Orbital shader unavailable'); };
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;
    pmrem = new THREE.PMREMGenerator(renderer);
    room = new RoomEnvironment();
    environmentTarget = pmrem.fromScene(room, 0.035);
    scene.environment = environmentTarget.texture;
    scene.environmentIntensity = 0.95;
    room.dispose(); room = null;
    pmrem.dispose(); pmrem = null;

    key = new THREE.DirectionalLight(0xffead1, 4.1);
    key.position.set(-3.5, 6, 5);
    key.target.position.set(0, -0.2, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -3.8, right: 3.8, top: 3.8, bottom: -3.8, near: 0.5, far: 18 });
    key.shadow.normalBias = 0.025;
    key.shadow.bias = -0.00015;
    key.shadow.radius = 3;
    scene.add(key, key.target);
    const fill = new THREE.DirectionalLight(0xb0c5df, 1.15);
    fill.position.set(4, 1, -3);
    scene.add(fill, new THREE.HemisphereLight(0xc8d7e5, 0x17191e, 0.65));

    const silver = metal(0x96a2ad, 0.28, 0.95);
    const ivory = metal(0xcac2b4, 0.28, 0.93);
    const slate = metal(0x516477, 0.3);
    const dark = metal(0x252e38, 0.34, 0.88);
    const copper = metal(0xa7704c, 0.29);
    const engraving = metal(0x3b4650, 0.4, 0.7);
    const rig = new THREE.Group();
    rig.position.set(...RIG_CENTER);
    scene.add(rig);
    const rings = RINGS.map((spec, index) => {
      const group = new THREE.Group();
      group.matrixAutoUpdate = false;
      rig.add(group);
      if (index === 2) {
        addMesh(new THREE.TorusGeometry(spec.radius, 0.022, 12, 160), copper, group);
      } else {
        addMesh(createBandGeometry(spec.radius, spec.width, spec.depth), index === 0 ? silver : ivory, group);
        // Fine edge lips plus actual raised, dark calibration marks on the broad face.
        for (const side of [-1, 1]) {
          const lip = addMesh(new THREE.TorusGeometry(spec.radius + side * spec.width / 2, 0.009, 8, 160),
            index === 0 ? ivory : copper, group, false);
          lip.position.z = spec.depth / 2 + 0.003;
        }
        const count = index === 0 ? 96 : 60;
        const ticks = new THREE.InstancedMesh(geometry(new THREE.BoxGeometry(0.006, 1, 0.002)), engraving, count);
        const dummy = new THREE.Object3D();
        for (let j = 0; j < count; j += 1) {
          const angle = j / count * Math.PI * 2;
          const radius = spec.radius - spec.width * 0.09;
          dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, spec.depth / 2 + 0.012);
          dummy.rotation.z = angle - Math.PI / 2;
          dummy.scale.set(1, spec.width * (j % 6 === 0 ? 0.73 : 0.28), 1);
          dummy.updateMatrix();
          ticks.setMatrixAt(j, dummy.matrix);
        }
        ticks.instanceMatrix.needsUpdate = true;
        group.add(ticks);
      }
      return group;
    });
    const spheres = [
      addMesh(new THREE.SphereGeometry(0.20, 40, 28), metal(0x697d90, 0.25)),
      addMesh(new THREE.SphereGeometry(0.17, 40, 28), metal(0xb8835e, 0.26)),
      addMesh(new THREE.IcosahedronGeometry(0.22, 1), metal(0xb5b2aa, 0.32)),
    ];
    const stationColors = spheres.map((sphere) => sphere.material.color.clone());
    const collars = spheres.map((_, index) => addMesh(
      new THREE.TorusGeometry([0.223, 0.193, 0.243][index], 0.009, 8, 64), copper, scene, false,
    ));

    // A fixed, camera-facing porthole. HTML inside it is explicitly an illustration,
    // not a texture-warped or re-generated face. The aperture always stays clear.
    const bezel = new THREE.Group();
    bezel.position.set(...WINDOW_CENTER);
    bezel.scale.setScalar(WINDOW_RADIUS / 1.01);
    scene.add(bezel);
    addMesh(createBandGeometry(1.079, 0.12, 0.07), dark, bezel);
    addMesh(new THREE.TorusGeometry(1.145, 0.018, 12, 128), silver, bezel);
    const innerLip = addMesh(new THREE.TorusGeometry(1.017, 0.009, 10, 128), copper, bezel);
    innerLip.position.z = 0.035;
    for (let j = 0; j < 8; j += 1) {
      const angle = j / 8 * Math.PI * 2;
      const screw = addMesh(new THREE.SphereGeometry(0.019, 10, 8), copper, bezel, false);
      screw.position.set(Math.cos(angle) * 1.08, Math.sin(angle) * 1.08, 0.044);
    }

    // Low, weight-bearing plinth and its gimbal support: not a free-floating wireframe.
    const plinth = addMesh(new THREE.CylinderGeometry(1.22, 1.43, 0.23, 96), dark);
    plinth.position.y = -2.23;
    const deck = addMesh(new THREE.CylinderGeometry(1.23, 1.25, 0.07, 96), silver);
    deck.position.y = -2.08;
    const inlay = addMesh(new THREE.TorusGeometry(1.19, 0.015, 10, 96), copper);
    inlay.rotation.x = Math.PI / 2;
    inlay.position.y = -2.038;
    const topPlate = addMesh(new THREE.CylinderGeometry(0.93, 0.99, 0.06, 80), dark);
    topPlate.position.y = -2.017;
    for (const side of [-1, 1]) {
      const start = new THREE.Vector3(side * 0.60, -1.99, -0.12);
      const end = new THREE.Vector3(side * 0.33, -1.51, -0.12);
      const direction = end.clone().sub(start);
      const arm = addMesh(new THREE.CylinderGeometry(0.045, 0.067, direction.length(), 16), ivory);
      arm.position.copy(start).add(end).multiplyScalar(0.5);
      arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      const joint = addMesh(new THREE.SphereGeometry(0.083, 20, 14), copper);
      joint.position.copy(end);
    }
    const caseIndicators = [0, 1, 2].map((index) => {
      const indicator = addMesh(new THREE.BoxGeometry(0.11, 0.012, 0.035), metal(0x52565c, 0.3));
      indicator.position.set((index - 1) * 0.18, -2.035, 0.98);
      return indicator;
    });
    const shadow = addMesh(new THREE.PlaneGeometry(7, 7), material(new THREE.ShadowMaterial({ opacity: 0.32 })), scene, false);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.35;
    shadow.receiveShadow = true;

    return {
      destroy,
      render({ width, height, yaw, mission, step, pose, lightPhase }) {
        const dpr = clamp(window.devicePixelRatio || 1, 1, 1.5);
        if (width !== previousWidth || height !== previousHeight || dpr !== previousDpr) {
          renderer.setPixelRatio(dpr);
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.zoom = 1.08;
          camera.position.set(0, 0.8, cameraDistance(width, height));
          camera.lookAt(0, 0.12, 0);
          camera.updateProjectionMatrix();
          camera.updateMatrixWorld();
          bezel.quaternion.copy(camera.quaternion);
          previousWidth = width; previousHeight = height; previousDpr = dpr;
        }
        const points = rings.map((group, index) => {
          const model = ringModel(index, yaw, mission, pose);
          group.matrix.copy(model);
          group.matrixWorldNeedsUpdate = true;
          const point = stationPoint(index, model);
          spheres[index].position.copy(point);
          spheres[index].quaternion.setFromRotationMatrix(model);
          const selected = NODE_STEPS[index] === step;
          spheres[index].material.color.copy(stationColors[index]).multiplyScalar(selected ? 1.1 : 0.88);
          spheres[index].material.roughness = selected ? 0.22 : 0.31;
          collars[index].position.copy(point);
          collars[index].quaternion.setFromRotationMatrix(model);
          const sphereScale = index === 1 ? 1 + pose[2] * 0.17 : index === 2 ? 1 + pose[3] * 0.12 : 1;
          spheres[index].scale.setScalar(sphereScale);
          collars[index].scale.setScalar(sphereScale);
          return projectPoint(point, camera, width, height);
        });
        caseIndicators.forEach((indicator, index) => {
          indicator.material.color.setHex(Math.round(mission) === index ? 0xd9c4a3 : 0x52565c);
        });
        // Lighting-only idle frames reuse the shadow map. The PMREM is generated
        // once: changing its sampling rotation does not rebake an environment map.
        const lightSweep = Math.sin(lightPhase);
        scene.environmentRotation.y = lightSweep * 0.04;
        fill.position.set(4 + lightSweep * 0.3, 1 + Math.sin(lightPhase + 0.6) * 0.12, -3 + lightSweep * 0.45);
        fill.intensity = 1.15 + lightSweep * 0.045;
        const poseSignature = [yaw, mission, ...pose].join(',');
        renderer.shadowMap.needsUpdate = poseSignature !== previousPose;
        previousPose = poseSignature;
        renderer.render(scene, camera);
        const center = new THREE.Vector3(...WINDOW_CENTER);
        const right = new THREE.Vector3(WINDOW_RADIUS, 0, 0).applyQuaternion(camera.quaternion).add(center);
        const projectedCenter = projectPoint(center, camera, width, height);
        return {
          points, center: projectedCenter,
          aperture: (projectPoint(right, camera, width, height).x - projectedCenter.x) * 2,
        };
      },
    };
  } catch (error) {
    destroy();
    throw error;
  }
}

/**
 * Three.js PBR armillary + explicitly static, unmodified illustration viewport.
 * No global CSS, auto-orbit, remote assets/services or React frame updates.
 * Nodes map to workflow steps 0 / 2 / 3; orchestration (1) is a distinct ring pose.
 * All clicks are requests only: artifact gating belongs to the parent.
 */
export default function OrbitalInstrument({ motion = true, step = 0, missionIndex = 0, onSelectStep, language = 'zh' }) {
  const words = WORDS[language === 'en' ? 'en' : 'zh'];
  const selectedStep = clamp(Number.isFinite(step) ? Math.round(step) : 0, 0, 3);
  const mission = clamp(Number.isFinite(missionIndex) ? Math.round(missionIndex) : 0, 0, 2);
  const helpId = useId();
  const stageRef = useRef(null), canvasRef = useRef(null), apertureRef = useRef(null);
  const hotspotRefs = useRef([]), imageRef = useRef(null), engineRef = useRef(null);
  const optionsRef = useRef({ motion, step: selectedStep, mission });
  const [status, setStatus] = useState('loading');
  const [imageState, setImageState] = useState('loading');

  useEffect(() => {
    optionsRef.current = { motion, step: selectedStep, mission };
    engineRef.current?.invalidate();
  }, [motion, selectedStep, mission]);

  useEffect(() => {
    if (imageRef.current?.complete) setImageState(imageRef.current.naturalWidth ? 'ready' : 'error');
    const stage = stageRef.current, canvas = canvasRef.current;
    let renderer = null, disposed = false, lost = false;
    let frame = 0, timer = 0, lastFrame = -Infinity;
    let lightPhase = 0, lightClock = null, scheduledCadence = FRAME_MS;
    let width = 0, height = 0, yaw = 0, targetYaw = 0, renderedMission = optionsRef.current.mission;
    let pointer = null;
    let pose = stepWeights(optionsRef.current.step);
    let poseFrom = [...pose], poseTarget = [...pose];
    let lastStep = optionsRef.current.step, poseStarted = -Infinity;
    const initialRect = stage.getBoundingClientRect();
    let intersecting = initialRect.bottom > 0 && initialRect.top < window.innerHeight
      && initialRect.right > 0 && initialRect.left < window.innerWidth;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cancel = () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      frame = 0;
      timer = 0;
      lightClock = null; // Freeze phase on pause; never include hidden-tab wall time.
    };
    const releasePointer = () => {
      const id = pointer?.id;
      pointer = null;
      if (id !== undefined && stage.hasPointerCapture?.(id)) stage.releasePointerCapture(id);
      stage.removeAttribute('data-dragging');
    };
    const visible = () => !disposed && !lost && intersecting && !document.hidden && width > 0 && height > 0;
    const staticPositions = () => {
      apertureRef.current?.style.removeProperty('--oi-aperture');
      apertureRef.current?.style.removeProperty('left');
      apertureRef.current?.style.removeProperty('top');
      hotspotRefs.current.forEach((button, index) => {
        if (!button) return;
        button.style.left = `${FALLBACK_STATIONS[index][0]}%`;
        button.style.top = `${FALLBACK_STATIONS[index][1]}%`;
        button.style.removeProperty('--oi-label-x');
        button.style.removeProperty('--oi-label-y');
      });
    };
    const fail = () => {
      cancel();
      releasePointer();
      renderer?.destroy();
      renderer = null;
      staticPositions();
      if (!disposed) setStatus('fallback');
    };
    const drawFrame = (now) => {
      frame = 0;
      if (!visible() || !renderer) return;
      const options = optionsRef.current;
      const ease = options.motion && !reduced.matches;
      if (ease) {
        if (lightClock !== null) {
          lightPhase = (lightPhase + Math.min(now - lightClock, 160) / LIGHT_CYCLE_MS * Math.PI * 2) % (Math.PI * 2);
        }
        lightClock = now;
      } else {
        lightClock = null;
      }
      const elapsed = Number.isFinite(lastFrame) ? Math.min(now - lastFrame, 80) : FRAME_MS;
      const blend = ease ? 1 - Math.exp(-elapsed / 72) : 1;
      yaw += (targetYaw - yaw) * blend;
      renderedMission += (options.mission - renderedMission) * blend;
      if (options.step !== lastStep) {
        poseFrom = [...pose];
        poseTarget = stepWeights(options.step);
        poseStarted = now;
        lastStep = options.step;
      }
      const progress = ease ? clamp((now - poseStarted) / TRANSITION_MS, 0, 1) : 1;
      const mix = easeInOutCubic(progress);
      pose = poseTarget.map((value, index) => poseFrom[index] + (value - poseFrom[index]) * mix);
      const movingInput = Math.abs(targetYaw - yaw) > 0.0005 || Math.abs(options.mission - renderedMission) > 0.0005;
      const settling = movingInput || progress < 1;
      if (!movingInput) { yaw = targetYaw; renderedMission = options.mission; }
      lastFrame = now;
      try {
        const result = renderer.render({ width, height, yaw, mission: renderedMission, step: options.step, pose, lightPhase });
        apertureRef.current?.style.setProperty('--oi-aperture', `${result.aperture.toFixed(2)}px`);
        if (apertureRef.current) {
          apertureRef.current.style.left = `${result.center.x.toFixed(2)}px`;
          apertureRef.current.style.top = `${result.center.y.toFixed(2)}px`;
        }
        result.points.forEach((point, index) => {
          const button = hotspotRefs.current[index];
          if (!button) return;
          // The exact same world-space station goes through the WebGL camera.
          // No per-frame setState and no disconnected CSS-orbit approximation.
          button.style.left = `${point.x.toFixed(2)}px`;
          button.style.top = `${point.y.toFixed(2)}px`;
          const label = placeLabel(point, result.center, result.aperture / 2, width, height, index);
          button.style.setProperty('--oi-label-x', `${label.x.toFixed(2)}px`);
          button.style.setProperty('--oi-label-y', `${label.y.toFixed(2)}px`);
        });
        if (settling && ease) invalidate();
        else if (ease) invalidate(false);
      } catch {
        fail();
      }
    };
    function invalidate(urgent = true) {
      if (!visible() || !renderer || frame) return;
      const cadence = urgent === false ? AMBIENT_FRAME_MS : FRAME_MS;
      if (timer) {
        if (cadence >= scheduledCadence) return;
        window.clearTimeout(timer);
        timer = 0;
      }
      scheduledCadence = cadence;
      const delay = Math.max(0, cadence - (performance.now() - lastFrame));
      timer = window.setTimeout(() => {
        timer = 0;
        if (visible() && renderer) frame = window.requestAnimationFrame(drawFrame);
      }, delay);
    }
    const measure = () => {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!('IntersectionObserver' in window)) {
        intersecting = rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
      }
      if (!visible()) { cancel(); releasePointer(); } else invalidate();
    };
    const initialize = () => {
      if (disposed) return;
      try {
        renderer = createRenderer(canvas);
        setStatus('ready');
        measure();
      } catch {
        fail();
      }
    };
    const onLost = (event) => {
      event.preventDefault(); // Opt into restoration; keep the semantic fallback interactive.
      lost = true;
      fail();
    };
    const onRestored = () => { lost = false; initialize(); };
    const onVisibility = () => {
      if (document.hidden) { cancel(); releasePointer(); } else measure();
    };
    const onPointerDown = (event) => {
      if (!renderer || event.isPrimary === false || event.button !== 0 || event.target.closest('button')) return;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw: targetYaw, dragging: false };
      if (event.pointerType === 'mouse') stage.focus({ preventScroll: true });
      // Do not preventDefault or capture here: vertical touch gestures belong to the page.
    };
    const onPointerMove = (event) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
      if (!pointer.dragging) {
        if (Math.abs(dy) > 7 && Math.abs(dy) > Math.abs(dx)) { releasePointer(); return; }
        if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(dy) * 1.15) return;
        pointer.dragging = true;
        stage.setPointerCapture?.(event.pointerId);
        stage.setAttribute('data-dragging', 'true');
      }
      if (event.cancelable) event.preventDefault();
      targetYaw = clamp(pointer.yaw + dx / Math.max(width, 260) * 2.7, -MAX_YAW, MAX_YAW);
      invalidate();
    };
    const onPointerEnd = (event) => { if (event.pointerId === pointer?.id) releasePointer(); };
    const onPointerLeave = () => { if (pointer && !pointer.dragging) releasePointer(); };
    const onKeyDown = (event) => {
      if (event.target !== stage || !renderer || event.altKey || event.ctrlKey || event.metaKey) return;
      if (!['ArrowLeft', 'ArrowRight', 'Home'].includes(event.key)) return;
      event.preventDefault();
      targetYaw = event.key === 'Home' ? 0 : clamp(targetYaw + (event.key === 'ArrowLeft' ? -0.14 : 0.14), -MAX_YAW, MAX_YAW);
      invalidate();
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerEnd);
    stage.addEventListener('pointercancel', onPointerEnd);
    stage.addEventListener('lostpointercapture', onPointerEnd);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('blur', releasePointer);
    reduced.addEventListener?.('change', invalidate);
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(stage);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      if (intersecting) measure(); else { cancel(); releasePointer(); }
    }) : null;
    observer?.observe(stage);
    if (!observer) window.addEventListener('scroll', measure, { passive: true });
    engineRef.current = { invalidate };
    initialize();
    return () => {
      disposed = true;
      cancel();
      releasePointer();
      observer?.disconnect();
      resizeObserver?.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerEnd);
      stage.removeEventListener('pointercancel', onPointerEnd);
      stage.removeEventListener('lostpointercapture', onPointerEnd);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('blur', releasePointer);
      reduced.removeEventListener?.('change', invalidate);
      renderer?.destroy();
      renderer = null;
      engineRef.current = null;
    };
  }, []);

  return (
    <div className="oi-instrument" data-oi-status={status} data-oi-mission={mission} data-oi-step={selectedStep}>
      <style>{STYLES}</style>
      <div ref={stageRef} className="oi-stage" role="group" tabIndex={0} aria-label={words.title} aria-describedby={helpId}>
        <canvas ref={canvasRef} className="oi-canvas" role="img" aria-label={words.canvas} aria-hidden={status !== 'ready'}>
          {words.canvas} {words.fallback}
        </canvas>
        {status !== 'ready' && (
          <svg className="oi-static-rings" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <ellipse cx="300" cy="300" rx="228" ry="125" transform="rotate(-28 300 300)" />
            <ellipse cx="300" cy="300" rx="138" ry="220" transform="rotate(-30 300 300)" />
            <ellipse cx="300" cy="300" rx="195" ry="151" transform="rotate(34 300 300)" />
            <circle cx="300" cy="300" r="107" />
          </svg>
        )}
        <div ref={apertureRef} className="oi-aperture">
          {imageState !== 'error' ? (
            <img
              ref={imageRef} className="oi-approved-image" src={APPROVED_IMAGE} alt={words.image}
              draggable={false} decoding="async" onLoad={() => setImageState('ready')} onError={() => setImageState('error')}
              style={{ width: `${CROP.width / CROP.size * 100}%`, height: `${CROP.height / CROP.size * 100}%`, left: `${-CROP.x / CROP.size * 100}%`, top: `${-CROP.y / CROP.size * 100}%` }}
            />
          ) : <span className="oi-image-error" role="status">{words.imageError}</span>}
        </div>
        <div className="oi-hotspots" role="group" aria-label={language === 'en' ? 'Workflow nodes' : '工作流程节点'}>
          {words.stations.map((name, index) => (
            <button
              key={index} ref={(node) => { hotspotRefs.current[index] = node; }} type="button"
              className="oi-hotspot" style={{ left: `${FALLBACK_STATIONS[index][0]}%`, top: `${FALLBACK_STATIONS[index][1]}%` }}
              aria-label={`${words.select} ${String(NODE_STEPS[index] + 1).padStart(2, '0')} · ${name}`} aria-pressed={selectedStep === NODE_STEPS[index]}
              data-complete={selectedStep > NODE_STEPS[index] ? 'true' : 'false'} onClick={() => onSelectStep?.(NODE_STEPS[index])}
            >
              <span className="oi-hotspot-target" aria-hidden="true" />
              <span className="oi-hotspot-label"><span className="oi-node-number">0{NODE_STEPS[index] + 1}</span>{name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="oi-caption">
        {status === 'fallback' && <span>{words.fallback}</span>}
        <span className="oi-illustration-label">{words.illustration}</span>
      </div>
      <p id={helpId} className="oi-sr-only">{words.help}</p>
      <span className="oi-sr-only" role="status">{status === 'fallback' ? words.fallback : ''}</span>
    </div>
  );
}

const STYLES = `
  .oi-instrument {
    position: relative; isolation: isolate; width: 100%; min-width: 0;
    height: var(--oi-height, 100%); min-height: 330px; max-height: 650px;
    color: #d9dcd9; background: transparent; overflow: hidden;
    font-family: inherit; --oi-copper: #b99473;
  }
  .oi-instrument *, .oi-instrument *::before, .oi-instrument *::after { box-sizing: border-box; }
  .oi-instrument .oi-stage {
    position: absolute; inset: 0; outline: none;
    touch-action: pan-y; user-select: none; -webkit-user-select: none;
    cursor: grab; border-radius: 16px;
    background: radial-gradient(ellipse at 50% 50%, rgba(15, 21, 28, .22), transparent 65%);
  }
  .oi-instrument .oi-stage:focus-visible { outline: 1px solid #c6b9a8; outline-offset: -5px; }
  .oi-instrument .oi-stage[data-dragging='true'] { cursor: grabbing; }
  .oi-instrument .oi-canvas, .oi-instrument .oi-static-rings { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
  .oi-instrument .oi-canvas { background: transparent; touch-action: pan-y; }
  .oi-instrument[data-oi-status='fallback'] .oi-canvas { visibility: hidden; }
  .oi-instrument .oi-static-rings { pointer-events: none; fill: none; stroke: #66717c; stroke-width: 1.5; opacity: .7; }
  .oi-instrument .oi-static-rings ellipse:nth-child(2) { stroke: #a2917c; stroke-width: 5; }
  .oi-instrument .oi-static-rings circle { stroke: #b99473; stroke-width: 3; }
  .oi-instrument .oi-aperture {
    position: absolute; z-index: 2; left: 50%; top: 50%;
    width: var(--oi-aperture, 32%); aspect-ratio: 1; transform: translate(-50%, -50%);
    border-radius: 50%; overflow: hidden; clip-path: circle(50%);
    pointer-events: none; background: #060a0e;
    box-shadow: 0 0 0 1px rgba(191, 168, 138, .6);
  }
  .oi-instrument .oi-approved-image {
    position: absolute; display: block; max-width: none !important; max-height: none !important;
    margin: 0; padding: 0; border: 0; border-radius: 0; opacity: 1;
    object-fit: fill; pointer-events: none;
  }
  .oi-instrument .oi-image-error {
    position: absolute; inset: 18%; display: grid; place-items: center;
    text-align: center; color: #b7b4af; font-size: 12px; line-height: 1.7;
  }
  .oi-instrument .oi-hotspots { position: absolute; z-index: 3; inset: 0; pointer-events: none; }
  .oi-instrument .oi-hotspot {
    all: unset; box-sizing: border-box; position: absolute; width: 44px; height: 44px;
    transform: translate(-50%, -50%); display: grid; place-items: center;
    color: #d9dcd9; cursor: pointer; pointer-events: auto; touch-action: pan-y;
    font-family: inherit; border-radius: 50%; -webkit-tap-highlight-color: transparent;
  }
  .oi-instrument .oi-hotspot-target {
    width: 34px; height: 34px; border: 1px solid rgba(188, 185, 173, .3);
    border-radius: 50%; background: transparent;
  }
  .oi-instrument .oi-hotspot[aria-pressed='true'] .oi-hotspot-target { border-color: #c0a183; }
  .oi-instrument .oi-hotspot:hover .oi-hotspot-target { border-color: #ece1d0; }
  .oi-instrument .oi-hotspot:focus-visible { outline: 2px solid #e1c7a4; outline-offset: 3px; }
  .oi-instrument .oi-hotspot-label {
    position: absolute; left: 50%; top: 50%;
    transform: translate(var(--oi-label-x, -43px), var(--oi-label-y, 25px));
    width: 86px; height: 23px; justify-content: center;
    display: flex; gap: 6px; align-items: center; white-space: nowrap;
    font-size: 11px; line-height: 1.5; letter-spacing: .1em; font-weight: 400;
    padding: 3px 7px; border-radius: 2px; background: rgba(5, 9, 14, .82);
  }
  .oi-instrument .oi-node-number { color: #a59a8d; font-size: 9px; letter-spacing: .03em; }
  .oi-instrument .oi-hotspot[data-complete='true'] .oi-node-number { color: #d3b794; }
  .oi-instrument .oi-caption {
    position: absolute; left: 12px; right: 12px; bottom: 5px;
    display: flex; flex-wrap: wrap; justify-content: center; gap: 5px 18px;
    text-align: center; color: #aaaeb0; font-size: 10px; line-height: 1.7; letter-spacing: .07em;
  }
  .oi-instrument .oi-illustration-label { color: #959da4; }
  .oi-instrument .oi-sr-only {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
  }
  .oi-instrument[data-oi-status='fallback'] .oi-stage { cursor: default; }
  @media (max-width: 480px) {
    .oi-instrument .oi-caption { font-size: 9px; gap: 2px 10px; }
    .oi-instrument .oi-hotspot-label { font-size: 10px; letter-spacing: .04em; }
  }
  @media (prefers-reduced-motion: reduce) {
    .oi-instrument *, .oi-instrument *::before, .oi-instrument *::after { animation: none !important; transition: none !important; }
  }
`;
