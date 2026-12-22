import {
  BoxGeometry,
  BufferGeometry,
  CylinderGeometry,
  EdgesGeometry,
  Group,
  LatheGeometry,
  Matrix4,
  Mesh,
  SphereGeometry,
  Vector2,
  Vector3,
  type Material,
} from "three";
import type { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import type { ModelName } from "@/data/projects";

/** Each object exists twice and the camera sees one set of layers at a time. */
export const WIREFRAME_LAYER = 1;
export const FINISHED_LAYER = 2;

export type ModelMaterials = {
  fill: Material;
  shell: Material;
  wire: LineMaterial;
  ink: LineMaterial;
  surface: (tone: number, gloss?: number) => Material;
};

/** Flat list of xyz pairs: every six numbers are one line segment. */
type Segments = number[];

type Part = {
  geometry: BufferGeometry;
  /** Lines drawn on the wireframe side. */
  wire: Segments;
  /** Black detail lines drawn on the finished side. */
  ink?: Segments;
  /** Larger copy that gives the finished side its outline. */
  shell?: BufferGeometry;
  /** 0 is black, 1 is white. */
  tone: number;
  gloss?: number;
  matrix?: Matrix4;
};

const SIDES = 48;
const OUTLINE = 0.022;

function edges(geometry: BufferGeometry): Segments {
  const source = new EdgesGeometry(geometry, 30);
  const segments = Array.from(source.getAttribute("position").array);
  source.dispose();
  return segments;
}

function ring(radius: number, y: number): Segments {
  const segments: Segments = [];
  for (let i = 0; i < SIDES; i++) {
    const a = (i / SIDES) * Math.PI * 2;
    const b = ((i + 1) / SIDES) * Math.PI * 2;
    segments.push(
      Math.sin(a) * radius, y, Math.cos(a) * radius,
      Math.sin(b) * radius, y, Math.cos(b) * radius,
    );
  }
  return segments;
}

/** Vertical lines that follow a turned profile, spaced evenly around it. */
function meridians(profile: Vector2[], count: number): Segments {
  const segments: Segments = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    for (let j = 0; j < profile.length - 1; j++) {
      const a = profile[j];
      const b = profile[j + 1];
      segments.push(a.x * sin, a.y, a.x * cos, b.x * sin, b.y, b.x * cos);
    }
  }
  return segments;
}

function polyline(points: [number, number, number][]): Segments {
  const segments: Segments = [];
  for (let i = 0; i < points.length - 1; i++) segments.push(...points[i], ...points[i + 1]);
  return segments;
}

function toLines(segments: Segments, material: LineMaterial, layer: number) {
  const geometry = new LineSegmentsGeometry();
  geometry.setPositions(segments);
  const lines = new LineSegments2(geometry, material);
  lines.layers.set(layer);
  return lines;
}

function assemble(parts: Part[], materials: ModelMaterials) {
  const group = new Group();

  for (const part of parts) {
    const holder = new Group();
    if (part.matrix) holder.applyMatrix4(part.matrix);

    const fill = new Mesh(part.geometry, materials.fill);
    fill.layers.set(WIREFRAME_LAYER);
    holder.add(fill, toLines(part.wire, materials.wire, WIREFRAME_LAYER));

    const surface = new Mesh(part.geometry, materials.surface(part.tone, part.gloss));
    surface.layers.set(FINISHED_LAYER);
    holder.add(surface);

    if (part.ink) holder.add(toLines(part.ink, materials.ink, FINISHED_LAYER));
    if (part.shell) {
      const shell = new Mesh(part.shell, materials.shell);
      shell.layers.set(FINISHED_LAYER);
      holder.add(shell);
    }
    group.add(holder);
  }
  return group;
}

function boxPart(width: number, height: number, depth: number, tone: number): Part {
  const geometry = new BoxGeometry(width, height, depth);
  const lines = edges(geometry);
  const o = OUTLINE * 2;
  return {
    geometry,
    wire: lines,
    ink: lines,
    shell: new BoxGeometry(width + o, height + o, depth + o),
    tone,
  };
}

/** Move It: a taped cardboard box. */
function createBox(materials: ModelMaterials) {
  const width = 1.9;
  const height = 1.35;
  const depth = 1.5;
  const front = depth / 2 + 0.004;

  // "This way up" arrows on the front face
  const arrow = (x: number): Segments => [
    ...polyline([[x, -0.42, front], [x, -0.08, front]]),
    ...polyline([[x - 0.1, -0.2, front], [x, -0.08, front], [x + 0.1, -0.2, front]]),
  ];
  const marks = [
    ...arrow(0.5),
    ...arrow(0.75),
    ...polyline([[0.38, -0.5, front], [0.87, -0.5, front]]),
  ];

  const body = boxPart(width, height, depth, 0.95);
  body.wire = [...body.wire, ...marks];
  body.ink = [...(body.ink ?? []), ...marks];

  const tape = boxPart(width + 0.012, 0.42, 0.3, 0.12);
  tape.shell = undefined;
  tape.matrix = new Matrix4().makeTranslation(0, height / 2 - 0.42 / 2 + 0.006, 0);

  return assemble([body, tape], materials);
}

/** Chess Academy: a turned pawn. */
function createPawn(materials: ModelMaterials) {
  const headRadius = 0.42;
  const headY = 0.98;
  const neck = 0.2;

  const profile = [
    [0, -1.3], [0.78, -1.3], [0.82, -1.26], [0.82, -1.1], [0.76, -1.03], [0.7, -0.98],
    [0.7, -0.9], [0.6, -0.8], [0.45, -0.64], [0.34, -0.42], [0.27, -0.14], [0.23, 0.14],
    [0.21, 0.36], [0.3, 0.4], [0.46, 0.46], [0.48, 0.5], [0.45, 0.55], [0.3, 0.59],
  ].map(([x, y]) => new Vector2(x, y));

  const start = Math.asin(neck / headRadius);
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const angle = start + (Math.PI - start) * (i / steps);
    profile.push(
      new Vector2(
        Math.max(Math.sin(angle) * headRadius, 0),
        headY - Math.cos(angle) * headRadius,
      ),
    );
  }

  const rings = profile
    .filter((point, index) => point.x > 0.05 && (index < 18 || index % 2 === 0))
    .flatMap((point) => ring(point.x, point.y));

  // Push the profile outwards for the outline
  const shellProfile = profile.map((point, index) => {
    const before = profile[Math.max(index - 1, 0)];
    const after = profile[Math.min(index + 1, profile.length - 1)];
    const normal = new Vector2(after.y - before.y, before.x - after.x).normalize();
    return new Vector2(Math.max(point.x + normal.x * OUTLINE, 0), point.y + normal.y * OUTLINE);
  });

  return assemble(
    [
      {
        geometry: new LatheGeometry(profile, SIDES),
        wire: [...rings, ...meridians(profile, 16)],
        shell: new LatheGeometry(shellProfile, SIDES),
        tone: 0.34,
        gloss: 0.9,
      },
    ],
    materials,
  );
}

function cylinderPart(
  radius: number,
  height: number,
  y: number,
  tone: number,
  verticals: number,
): Part {
  const profile = [new Vector2(radius, -height / 2), new Vector2(radius, height / 2)];
  const rims = [...ring(radius, -height / 2), ...ring(radius, height / 2)];
  return {
    geometry: new CylinderGeometry(radius, radius, height, SIDES),
    wire: [...rims, ...meridians(profile, verticals)],
    ink: rims,
    shell: new CylinderGeometry(radius + OUTLINE, radius + OUTLINE, height + OUTLINE * 2, SIDES),
    tone,
    matrix: new Matrix4().makeTranslation(0, y, 0),
  };
}

/** Drum Bass: a snare with two sticks resting on it. */
function createDrum(materials: ModelMaterials) {
  const parts: Part[] = [
    cylinderPart(1.0, 0.95, 0, 0.3, 24),
    cylinderPart(1.08, 0.13, 0.46, 1, 0),
    cylinderPart(1.08, 0.13, -0.46, 1, 0),
  ];

  // Drum head, marked off from the hoop by a ring
  const head = cylinderPart(0.96, 0.02, 0.53, 1.1, 0);
  head.shell = undefined;
  head.wire = [...head.wire, ...ring(0.55, 0.011)];
  parts.push(head);

  const lugs = 8;
  for (let i = 0; i < lugs; i++) {
    const angle = (i / lugs) * Math.PI * 2 + Math.PI / lugs;
    const lug = boxPart(0.1, 0.62, 0.08, 1);
    lug.matrix = new Matrix4()
      .makeRotationY(angle)
      .multiply(new Matrix4().makeTranslation(0, 0, 1.04));
    parts.push(lug);
  }

  for (const direction of [-1, 1]) {
    const place = new Matrix4()
      .makeTranslation(0.12 * direction, 0.63, 0.08)
      .multiply(new Matrix4().makeRotationY(direction * 0.55))
      .multiply(new Matrix4().makeRotationZ(Math.PI / 2 - 0.02));
    const profile = [new Vector2(0.055, -1.15), new Vector2(0.03, 0.95)];
    parts.push(
      {
        geometry: new CylinderGeometry(0.03, 0.055, 2.1, 16).translate(0, -0.1, 0),
        wire: [...ring(0.055, -1.15), ...meridians(profile, 4)],
        shell: new CylinderGeometry(0.03 + OUTLINE, 0.055 + OUTLINE, 2.14, 16).translate(0, -0.1, 0),
        tone: 0.9,
        matrix: place,
      },
      {
        geometry: new SphereGeometry(0.065, 16, 12),
        wire: ring(0.065, 0),
        shell: new SphereGeometry(0.065 + OUTLINE, 16, 12),
        tone: 0.9,
        matrix: place.clone().multiply(new Matrix4().makeTranslation(0, 1.0, 0)),
      },
    );
  }

  return assemble(parts, materials);
}

const builders: Record<ModelName, (materials: ModelMaterials) => Group> = {
  box: createBox,
  pawn: createPawn,
  drum: createDrum,
};

/** Resting angle of each object, chosen to show its most recognisable side. */
const poses: Record<ModelName, Vector3> = {
  box: new Vector3(0.42, -0.6, 0.06),
  pawn: new Vector3(0.3, 0, -0.14),
  drum: new Vector3(0.55, 0.2, 0.12),
};

export function createModel(name: ModelName, materials: ModelMaterials) {
  const spinner = builders[name](materials);
  const root = new Group();
  root.add(spinner);
  const pose = poses[name];
  root.rotation.set(pose.x, 0, pose.z);
  spinner.rotation.y = pose.y;
  return { root, spinner, restAngle: pose.y };
}
