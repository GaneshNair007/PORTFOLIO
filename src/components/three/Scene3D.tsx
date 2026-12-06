import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type SculptureMode = 'ferrofluid' | 'wireframe' | 'monolith';

interface Scene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  sculptureMode: SculptureMode;
  isLightTheme: boolean;
  calmMode: boolean;
  activeAccentHex: string;
}

const FERRO_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uEnergy;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vRidge;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float fbm(vec3 p) {
    float n1 = snoise(p * 1.35 + vec3(uTime * 0.25, -uTime * 0.18, uScroll * 2.2));
    float n2 = snoise(p * 2.7 - vec3(uTime * 0.35, uMouse.x * 0.8, uMouse.y * 0.8)) * 0.45;
    return n1 + n2;
  }

  void main() {
    float disp = fbm(position) * 0.28 * uEnergy;
    float pointerFocus = dot(normalize(position.xy + vec2(0.0001)), normalize(uMouse + vec2(0.0001)));
    disp += max(pointerFocus, 0.0) * 0.09 * length(uMouse) * uEnergy;

    vec3 displaced = position + normal * disp;

    // Approximate perturbed normal via finite difference for crisp liquid-metal specular
    float eps = 0.02;
    vec3 tangent = normalize(cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 bitangent = normalize(cross(normal, tangent));
    float dT = fbm(position + tangent * eps) * 0.28 * uEnergy;
    float dB = fbm(position + bitangent * eps) * 0.28 * uEnergy;
    vec3 perturbedNormal = normalize(normal - tangent * ((dT - disp) / eps) - bitangent * ((dB - disp) / eps));

    vRidge = clamp(disp * 2.4 + 0.45, 0.0, 1.0);
    vNormal = normalize(normalMatrix * perturbedNormal);

    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    vec4 mvPos = viewMatrix * worldPosition;
    vViewDir = normalize(-mvPos.xyz);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const FERRO_FRAGMENT = /* glsl */ `
  uniform vec3 uBaseColor;
  uniform vec3 uHighlightColor;
  uniform vec3 uAccentColor;
  uniform float uLightMode;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vRidge;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);

    vec3 keyLight = normalize(vec3(2.4, 3.2, 2.8));
    vec3 fillLight = normalize(vec3(-3.0, -1.2, 1.5));

    float diffKey = max(dot(N, keyLight), 0.0);
    float diffFill = max(dot(N, fillLight), 0.0);

    vec3 H = normalize(keyLight + V);
    float spec = pow(max(dot(N, H), 0.0), 42.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

    // Anisotropic chrome reflection bands
    float stripe = smoothstep(0.35, 0.85, sin(N.y * 9.0 + N.x * 4.0) * 0.5 + 0.5);

    vec3 metal = mix(uBaseColor, uHighlightColor, diffKey * 0.65 + stripe * 0.28);
    metal += uHighlightColor * spec * (uLightMode > 0.5 ? 0.55 : 0.85);
    metal += uAccentColor * fresnel * (0.72 + vRidge * 0.45);
    metal += uBaseColor * diffFill * 0.22;

    gl_FragColor = vec4(metal, 1.0);
  }
`;

function FerrofluidRig({
  scrollProgressRef,
  pointerRef,
  sculptureMode,
  isLightTheme,
  calmMode,
  activeAccentHex,
}: Scene3DProps) {
  const rigRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const { camera } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uEnergy: { value: 1.0 },
      uBaseColor: { value: new THREE.Color('#141418') },
      uHighlightColor: { value: new THREE.Color('#e8e4dc') },
      uAccentColor: { value: new THREE.Color('#ff4d29') },
      uLightMode: { value: 0 },
    }),
    []
  );

  const particleGeometry = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const rate = calmMode ? 0.25 : 1.0;

    uniforms.uTime.value = t * rate;
    uniforms.uScroll.value = THREE.MathUtils.lerp(uniforms.uScroll.value, scroll, 0.08);
    uniforms.uMouse.value.lerp(new THREE.Vector2(px, py), 0.08);

    const targetEnergy =
      sculptureMode === 'monolith' ? 0.15 : calmMode ? 0.45 : 1.0;
    uniforms.uEnergy.value = THREE.MathUtils.lerp(uniforms.uEnergy.value, targetEnergy, 0.06);

    uniforms.uLightMode.value = isLightTheme ? 1.0 : 0.0;
    uniforms.uBaseColor.value.lerp(
      new THREE.Color(isLightTheme ? '#dcd7cc' : '#0f0f13'),
      0.08
    );
    uniforms.uHighlightColor.value.lerp(
      new THREE.Color(isLightTheme ? '#faf8f3' : '#cfcac0'),
      0.08
    );
    uniforms.uAccentColor.value.lerp(new THREE.Color(activeAccentHex), 0.09);

    if (rigRef.current) {
      // Keep sculpture clear of left-aligned text in Hero and gently recede during dense reading sections
      const targetX =
        scroll < 0.22
          ? THREE.MathUtils.lerp(2.05, 2.35, scroll / 0.22)
          : scroll < 0.65
            ? THREE.MathUtils.lerp(2.35, -2.35, (scroll - 0.22) / 0.43)
            : THREE.MathUtils.lerp(-2.35, 1.85, (scroll - 0.65) / 0.35);

      const targetY =
        scroll < 0.22
          ? 0.05
          : Math.sin(scroll * Math.PI * 1.5) * 0.35;

      const targetScale =
        scroll < 0.22
          ? THREE.MathUtils.lerp(0.92, 0.82, scroll / 0.22)
          : scroll < 0.72
            ? THREE.MathUtils.lerp(0.82, 0.72, (scroll - 0.22) / 0.5)
            : THREE.MathUtils.lerp(0.72, 0.86, (scroll - 0.72) / 0.28);

      rigRef.current.position.x = THREE.MathUtils.lerp(
        rigRef.current.position.x,
        targetX + px * 0.25,
        0.05
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        targetY - py * 0.18,
        0.05
      );
      rigRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rigRef.current.scale.x, targetScale, 0.05)
      );
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px * 0.3, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -py * 0.22, 0.04);
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      5.8 + Math.sin(scroll * Math.PI) * 1.1,
      0.04
    );
    camera.lookAt(0, 0, 0);

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.18 * rate + px * 0.0025;
      coreRef.current.rotation.x += delta * 0.09 * rate;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.22 * rate;
      ringARef.current.rotation.x = 1.15 + py * 0.15;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.16 * rate;
      ringBRef.current.rotation.y = 0.75 + px * 0.2;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.04 * rate;
    }
  });

  return (
    <group ref={rigRef} position={[1.55, 0.05, 0]}>
      <mesh ref={coreRef}>
        {sculptureMode === 'monolith' ? (
          <dodecahedronGeometry args={[1.45, 2]} />
        ) : (
          <icosahedronGeometry args={[1.42, 48]} />
        )}
        <shaderMaterial
          vertexShader={FERRO_VERTEX}
          fragmentShader={FERRO_FRAGMENT}
          uniforms={uniforms}
          wireframe={sculptureMode === 'wireframe'}
        />
      </mesh>

      {/* Precision architectural meridian rings */}
      <mesh ref={ringARef}>
        <torusGeometry args={[2.18, 0.007, 12, 140]} />
        <meshBasicMaterial
          color={activeAccentHex}
          transparent
          opacity={isLightTheme ? 0.55 : 0.65}
        />
      </mesh>

      <mesh ref={ringBRef}>
        <torusGeometry args={[2.45, 0.005, 12, 140]} />
        <meshBasicMaterial
          color={isLightTheme ? '#3f3e39' : '#71717a'}
          transparent
          opacity={0.35}
        />
      </mesh>

      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.026}
          color={isLightTheme ? '#27272a' : '#d4d4d8'}
          transparent
          opacity={isLightTheme ? 0.32 : 0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function Scene3D(props: Scene3DProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.8], fov: 44, near: 0.1, far: 80 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <FerrofluidRig {...props} />
      </Canvas>
      {/* Directional contrast veil keeps editorial text crisp in both Obsidian and Paper themes */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, color-mix(in srgb, var(--bg) 88%, transparent) 0%, color-mix(in srgb, var(--bg) 54%, transparent) 46%, color-mix(in srgb, var(--bg) 18%, transparent) 100%)',
        }}
      />
    </div>
  );
}
