import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export type ShaderTheme = 'cyber' | 'quantum' | 'emerald' | 'solar';

interface Scene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  theme: ShaderTheme;
  wireframe: boolean;
  calmMode: boolean;
}

const THEME_PALETTES: Record<
  ShaderTheme,
  { colorA: string; colorB: string; rim: string; ring: string; light: string }
> = {
  cyber: {
    colorA: '#d8f36a',
    colorB: '#fa7658',
    rim: '#f3e8c9',
    ring: '#d8f36a',
    light: '#fa7658',
  },
  quantum: {
    colorA: '#b9a9ff',
    colorB: '#fa7658',
    rim: '#f3e8c9',
    ring: '#d8f36a',
    light: '#b9a9ff',
  },
  emerald: {
    colorA: '#90bd86',
    colorB: '#d8f36a',
    rim: '#f3e8c9',
    ring: '#fa7658',
    light: '#90bd86',
  },
  solar: {
    colorA: '#f1ad70',
    colorB: '#fa7658',
    rim: '#e7f1b1',
    ring: '#d8f36a',
    light: '#f1ad70',
  },
};

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 pos = position;
    float wave = sin(pos.x * 2.4 + uTime * 1.4) * cos(pos.y * 2.2 - uTime * 1.1) * 0.14;
    float n = noise(pos * 1.65 + vec3(uTime * 0.35 + uScroll * 2.0));
    float pointerPull = (uMouse.x * pos.x + uMouse.y * pos.y) * 0.08;
    float disp = (wave + (n - 0.5) * 0.28 + pointerPull) * uIntensity;

    vec3 displaced = pos + normal * disp;
    vDisplacement = disp;
    vNormal = normalize(normalMatrix * normal);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPosition.xyz;
    vPosition = displaced;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uRimColor;

  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    vec3 normal = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.4);
    float band = sin(vPosition.y * 3.8 - uTime * 1.6 + uScroll * 6.0) * 0.5 + 0.5;
    float energyMix = clamp(band * 0.65 + vDisplacement * 2.1 + 0.2, 0.0, 1.0);

    vec3 baseColor = mix(uColorA, uColorB, energyMix);
    vec3 specular = uRimColor * fresnel * 1.65;
    vec3 coreGlow = mix(baseColor * 0.45, baseColor * 1.15, fresnel) + specular;

    // Subtle scanline micro-shimmer
    float scan = sin(vPosition.x * 18.0 + uTime * 3.0) * 0.04;
    gl_FragColor = vec4(coreGlow + scan, 0.94);
  }
`;

function KineticCore({
  scrollProgressRef,
  pointerRef,
  theme,
  wireframe,
  calmMode,
}: Scene3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const palette = THEME_PALETTES[theme];

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uIntensity: { value: 1.0 },
      uColorA: { value: new THREE.Color(palette.colorA) },
      uColorB: { value: new THREE.Color(palette.colorB) },
      uRimColor: { value: new THREE.Color(palette.rim) },
    }),
    []
  );

  const satellitePositions = useMemo(() => {
    const items: Array<{ pos: [number, number, number]; scale: number }> = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 2.65 + (i % 2) * 0.45;
      items.push({
        pos: [
          Math.cos(angle) * radius,
          Math.sin(angle * 2) * 0.85,
          Math.sin(angle) * radius,
        ],
        scale: 0.08 + (i % 3) * 0.035,
      });
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const speedFactor = calmMode ? 0.35 : 1.0;

    uniforms.uTime.value = t * speedFactor;
    uniforms.uScroll.value = THREE.MathUtils.lerp(uniforms.uScroll.value, scroll, 0.08);
    uniforms.uMouse.value.lerp(new THREE.Vector2(px, py), 0.08);
    uniforms.uIntensity.value = THREE.MathUtils.lerp(
      uniforms.uIntensity.value,
      calmMode ? 0.35 : 1.0,
      0.06
    );
    uniforms.uColorA.value.lerp(new THREE.Color(palette.colorA), 0.08);
    uniforms.uColorB.value.lerp(new THREE.Color(palette.colorB), 0.08);
    uniforms.uRimColor.value.lerp(new THREE.Color(palette.rim), 0.08);

    if (groupRef.current) {
      // Scroll choreography: hero right -> mid left -> panoramic center -> contact serene right
      const targetX =
        scroll < 0.25
          ? THREE.MathUtils.lerp(1.65, -1.85, scroll / 0.25)
          : scroll < 0.65
            ? THREE.MathUtils.lerp(-1.85, 0.1, (scroll - 0.25) / 0.4)
            : THREE.MathUtils.lerp(0.1, 1.4, (scroll - 0.65) / 0.35);

      const targetY = Math.sin(scroll * Math.PI * 2) * 0.45 - py * 0.25;
      const targetScale =
        scroll < 0.35
          ? THREE.MathUtils.lerp(1.05, 0.86, scroll / 0.35)
          : scroll < 0.75
            ? THREE.MathUtils.lerp(0.86, 0.74, (scroll - 0.35) / 0.4)
            : THREE.MathUtils.lerp(0.74, 0.96, (scroll - 0.75) / 0.25);

      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX + px * 0.35,
        0.05
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        0.05
      );
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05)
      );
    }

    // Smooth scroll-driven camera orbit
    const camTargetZ = 6.2 + Math.sin(scroll * Math.PI) * 1.4;
    const camTargetX = px * 0.45 + Math.sin(scroll * Math.PI * 2) * 0.5;
    const camTargetY = -py * 0.35 + (scroll - 0.5) * 0.6;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camTargetY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camTargetZ, 0.04);
    camera.lookAt(0, 0, 0);

    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.26 * speedFactor;
      knotRef.current.rotation.y += delta * 0.38 * speedFactor + px * 0.004;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.18 * speedFactor;
      shellRef.current.rotation.z += delta * 0.14 * speedFactor;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.32 * speedFactor;
      ring1Ref.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.24 * speedFactor;
      ring2Ref.current.rotation.y = 0.8 + Math.cos(t * 0.35) * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.18 * speedFactor;
      ring3Ref.current.rotation.y += delta * 0.28 * speedFactor;
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += delta * 0.22 * speedFactor;
      satellitesRef.current.rotation.x = Math.sin(t * 0.25) * 0.22;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 5, 5]} intensity={2.2} color={palette.light} />
      <pointLight position={[-5, -4, 3]} intensity={1.5} color={palette.colorB} />

      <group ref={groupRef} position={[1.65, 0, 0]}>
        <Float
          speed={calmMode ? 0.8 : 1.8}
          rotationIntensity={calmMode ? 0.15 : 0.4}
          floatIntensity={calmMode ? 0.2 : 0.45}
        >
          {/* Inner iridescent shader torus-knot */}
          <mesh ref={knotRef}>
            <torusKnotGeometry args={[1.05, 0.32, 180, 28, 2, 3]} />
            <shaderMaterial
              vertexShader={VERTEX_SHADER}
              fragmentShader={FRAGMENT_SHADER}
              uniforms={uniforms}
              wireframe={wireframe}
              transparent
            />
          </mesh>

          {/* Outer crystalline wireframe geodesic cage */}
          <mesh ref={shellRef} scale={1.72}>
            <icosahedronGeometry args={[1, 2]} />
            <meshBasicMaterial
              color={palette.rim}
              wireframe
              transparent
              opacity={wireframe ? 0.34 : 0.14}
            />
          </mesh>

          {/* Telemetry orbital rings */}
          <mesh ref={ring1Ref}>
            <torusGeometry args={[2.25, 0.012, 12, 120]} />
            <meshBasicMaterial color={palette.ring} transparent opacity={0.48} />
          </mesh>

          <mesh ref={ring2Ref}>
            <torusGeometry args={[2.55, 0.009, 12, 120]} />
            <meshBasicMaterial color={palette.colorB} transparent opacity={0.35} />
          </mesh>

          <mesh ref={ring3Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
            <torusGeometry args={[2.88, 0.008, 12, 120]} />
            <meshBasicMaterial color="#e2e8f0" transparent opacity={0.18} />
          </mesh>

          {/* Orbiting engineering-domain polyhedral nodes */}
          <group ref={satellitesRef}>
            {satellitePositions.map((sat, idx) => (
              <mesh key={idx} position={sat.pos} scale={sat.scale}>
                <octahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? palette.rim : palette.colorB}
                  emissive={idx % 2 === 0 ? palette.colorA : palette.colorB}
                  emissiveIntensity={1.6}
                  wireframe={wireframe}
                />
              </mesh>
            ))}
          </group>
        </Float>
      </group>

      {/* Deep GPU starfield */}
      <Sparkles
        count={calmMode ? 90 : 220}
        scale={[18, 12, 12]}
        size={2.1}
        speed={calmMode ? 0.15 : 0.5}
        opacity={0.55}
        color={palette.rim}
      />
      <Sparkles
        count={calmMode ? 50 : 120}
        scale={[14, 10, 10]}
        size={1.6}
        speed={calmMode ? 0.1 : 0.35}
        opacity={0.4}
        color={palette.colorB}
      />
    </>
  );
}

export default function Scene3D(props: Scene3DProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 46, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <KineticCore {...props} />
      </Canvas>
      {/* Vignette & contrast guard so HTML typography stays razor-sharp */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_40%,transparent_0%,rgba(20,33,27,0.3)_52%,rgba(20,33,27,0.92)_100%)]" />
    </div>
  );
}
