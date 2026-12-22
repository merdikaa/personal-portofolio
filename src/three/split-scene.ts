import {
  Group,
  Mesh,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
  type Material,
} from "three";
import type { ModelName } from "@/data/projects";
import {
  createDitherMaterial,
  createFillMaterial,
  createLineMaterial,
  createShellMaterial,
  type DitherCell,
} from "./materials";
import { createModel, FINISHED_LAYER, WIREFRAME_LAYER, type ModelMaterials } from "./models";

export type SplitScene = {
  /** 0 to 1: how far across the canvas the line sits. */
  setSplit: (value: number) => void;
  /** Pointer position, -1 to 1 on both axes. */
  setPointer: (x: number, y: number) => void;
  resize: (width: number, height: number, area: Area) => void;
  start: () => void;
  stop: () => void;
  dispose: () => void;
};

type Options = {
  canvas: HTMLCanvasElement;
  models: ModelName[];
  split: number;
  /** When false the scene only redraws if something changes. */
  animate: boolean;
};

/** Free band of the canvas, as fractions of its height from the top. */
export type Area = { top: number; bottom: number };

type Placement = { x: number; y: number; scale: number };

const FIELD_OF_VIEW = 28;
const CAMERA_DISTANCE = 11;
/** Height of the pawn at scale 1, with room for its tilt and sway. */
const TALLEST_OBJECT = 3.05;
const VIEW_HEIGHT = 2 * CAMERA_DISTANCE * Math.tan((FIELD_OF_VIEW * Math.PI) / 360);

/** Where each object goes, in world units, so it stays inside the free area. */
function getPlacements(count: number, aspect: number, area: Area): Placement[] {
  const viewWidth = VIEW_HEIGHT * aspect;
  const areaHeight = VIEW_HEIGHT * (area.bottom - area.top);
  const y = VIEW_HEIGHT * (0.5 - (area.top + area.bottom) / 2);
  const fitHeight = areaHeight / TALLEST_OBJECT;

  if (count === 1) {
    return [{ x: 0, y, scale: Math.min(viewWidth / 3, fitHeight) }];
  }

  const tall = aspect < 0.9;
  const middle = Math.min(viewWidth / (tall ? 6 : 9.2), fitHeight);
  const side = middle * (tall ? 0.76 : 1.05);
  const spread = viewWidth * (tall ? 0.315 : 0.31);
  // On narrow screens the outer two step up and down to form a diagonal
  const step = tall ? areaHeight * 0.17 : 0;
  return [
    { x: -spread, y: y + step, scale: side },
    { x: 0, y, scale: middle },
    { x: spread, y: y - step, scale: side },
  ];
}

/**
 * Draws the same objects twice from the same camera: as wireframes to the left
 * of the line and as finished, dithered surfaces to the right of it.
 */
export function createSplitScene({ canvas, models, split, animate }: Options): SplitScene {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" });
  renderer.autoClear = false;
  renderer.setScissorTest(true);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 1, 30);
  camera.position.z = CAMERA_DISTANCE;

  const cell: DitherCell = { value: 2 };
  const surfaces: Material[] = [];
  const materials: ModelMaterials = {
    fill: createFillMaterial(),
    shell: createShellMaterial(),
    wire: createLineMaterial(0xffffff, 1.5),
    ink: createLineMaterial(0x000000, 1.75),
    surface: (tone, gloss) => {
      const material = createDitherMaterial(cell, tone, gloss);
      surfaces.push(material);
      return material;
    },
  };

  const stage = new Group();
  const objects = models.map((name) => createModel(name, materials));
  for (const object of objects) stage.add(object.root);
  scene.add(stage);

  const pointer = { x: 0, y: 0 };
  let width = 1;
  let height = 1;
  let free: Area = { top: 0, bottom: 1 };
  let screenRatio = 0;
  let line = split;
  let frame = 0;
  let running = false;
  let previous = 0;
  let elapsed = 0;

  function draw() {
    const lineX = Math.round(width * line);

    if (lineX > 0) {
      renderer.setScissor(0, 0, lineX, height);
      renderer.setClearColor(0x000000, 1);
      renderer.clear();
      camera.layers.set(WIREFRAME_LAYER);
      renderer.render(scene, camera);
    }
    if (lineX < width) {
      renderer.setScissor(lineX, 0, width - lineX, height);
      renderer.setClearColor(0xffffff, 1);
      renderer.clear();
      camera.layers.set(FINISHED_LAYER);
      renderer.render(scene, camera);
    }
  }

  function resize(nextWidth: number, nextHeight: number, area: Area) {
    width = Math.max(nextWidth, 1);
    height = Math.max(nextHeight, 1);
    free = area;
    screenRatio = window.devicePixelRatio || 1;
    const pixelRatio = Math.min(screenRatio, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    cell.value = Math.max(Math.round(1.5 * pixelRatio), 2);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    getPlacements(objects.length, camera.aspect, free).forEach((placement, index) => {
      const { root } = objects[index];
      root.position.set(placement.x, placement.y, 0);
      root.scale.setScalar(placement.scale);
    });
    if (!running) draw();
  }

  function update(delta: number) {
    elapsed += delta;
    // Ease the whole group towards the pointer
    const ease = 1 - Math.exp(-delta * 4);
    stage.rotation.y += (pointer.x * 0.16 - stage.rotation.y) * ease;
    stage.rotation.x += (pointer.y * 0.1 - stage.rotation.x) * ease;
    objects.forEach((object, index) => {
      object.spinner.rotation.y = object.restAngle + Math.sin(elapsed * 0.35 + index * 1.4) * 0.5;
    });
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    // Moving to another monitor changes the pixel density but not the page size
    if (window.devicePixelRatio !== screenRatio) resize(width, height, free);
    update(delta);
    draw();
  }

  return {
    setSplit(value) {
      line = value;
      if (!running) draw();
    },
    setPointer(x, y) {
      pointer.x = x;
      pointer.y = y;
    },
    resize,
    start() {
      if (!animate || running) return;
      running = true;
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      scene.traverse((child) => {
        if (child instanceof Mesh) child.geometry.dispose();
      });
      for (const material of [
        materials.fill,
        materials.shell,
        materials.wire,
        materials.ink,
        ...surfaces,
      ]) {
        material.dispose();
      }
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
