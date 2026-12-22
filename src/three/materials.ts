import {
  BackSide,
  Color,
  MeshBasicMaterial,
  ShaderMaterial,
  Vector3,
  type IUniform,
} from "three";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";

/** Size of one dither dot in device pixels, shared by every dithered surface. */
export type DitherCell = IUniform<number>;

const ditherVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-viewPosition.xyz);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

// Ordinary lighting, then every pixel is rounded to pure black or pure white
// against an 8x8 Bayer matrix. Greys only exist as dot patterns.
const ditherFragment = /* glsl */ `
  uniform float uTone;
  uniform float uGloss;
  uniform float uCell;
  uniform vec3 uLight;
  varying vec3 vNormal;
  varying vec3 vView;

  float bayer2(vec2 a) {
    a = floor(a);
    return fract(a.x / 2.0 + a.y * a.y * 0.75);
  }
  float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
  float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    float diffuse = max(dot(n, uLight), 0.0);
    float sky = 0.5 + 0.5 * n.y;
    float light = (0.1 + 0.85 * diffuse + 0.12 * sky) * uTone;
    light += uGloss * pow(max(dot(reflect(-uLight, n), v), 0.0), 18.0);
    light *= mix(0.35, 1.0, smoothstep(0.0, 0.45, dot(n, v)));
    float ink = step(bayer8(gl_FragCoord.xy / uCell) + 0.008, light);
    gl_FragColor = vec4(vec3(ink), 1.0);
  }
`;

export function createDitherMaterial(cell: DitherCell, tone: number, gloss = 0) {
  return new ShaderMaterial({
    vertexShader: ditherVertex,
    fragmentShader: ditherFragment,
    uniforms: {
      uCell: cell,
      uTone: { value: tone },
      uGloss: { value: gloss },
      uLight: { value: new Vector3(0.55, 0.75, 0.6).normalize() },
    },
  });
}

export function createLineMaterial(color: number, width: number) {
  return new LineMaterial({ color, linewidth: width });
}

/** Black fill for the wireframe side, so lines behind an object stay hidden. */
export function createFillMaterial() {
  return new MeshBasicMaterial({
    color: new Color(0x000000),
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 2,
  });
}

/** Slightly larger black shell that draws the outline of a finished object. */
export function createShellMaterial() {
  return new MeshBasicMaterial({ color: new Color(0x000000), side: BackSide });
}
