import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CIRCUIT_CHECKPOINTS } from '../../data/projects';

interface F1CircuitSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  lapProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isLightTheme: boolean;
  calmMode: boolean;
  activeAccentHex: string;
}

const CIRCUIT_CONTROL_POINTS = [
  new THREE.Vector3(0, 0, 18),      // Starting Grid
  new THREE.Vector3(0, 0, 4),       // Main Straight
  new THREE.Vector3(8, 0, -10),     // Turn 1 (Ship Court HQ)
  new THREE.Vector3(20, 0.4, -14),  // Turn 2 Sweeper (Signal Atlas)
  new THREE.Vector3(24, 0.7, -2),   // Chicane Entry
  new THREE.Vector3(14, 0.5, 6),    // Turn 3 (CORTEX)
  new THREE.Vector3(22, 0.2, 18),   // Turn 4 Hairpin Entry (CarbonTerra)
  new THREE.Vector3(11, 0, 26),     // Hairpin Apex
  new THREE.Vector3(-4, 0.3, 18),   // Back Straight
  new THREE.Vector3(-16, 0.6, 8),   // Turn 5 (VOSTOK)
  new THREE.Vector3(-24, 0.4, -6),  // Turn 6 Hairpin (AI SRE & AURA)
  new THREE.Vector3(-15, 0.2, -18), // Turn 7 (NAYAN & Edge)
  new THREE.Vector3(-4, 0, -10),    // Final Corner
  new THREE.Vector3(0, 0, 22),      // Finish Line approach
];

function buildRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  width: number,
  segments: number,
  yOffset = 0,
  xShift = 0
) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

    const center = p.clone().addScaledVector(right, xShift);
    center.y += yOffset;

    const leftVert = center.clone().addScaledVector(right, -width / 2);
    const rightVert = center.clone().addScaledVector(right, width / 2);

    positions.push(leftVert.x, leftVert.y, leftVert.z);
    positions.push(rightVert.x, rightVert.y, rightVert.z);
    uvs.push(0, t * 40, 1, t * 40);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createKerbTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    for (let y = 0; y < 8; y++) {
      ctx.fillStyle = y % 2 === 0 ? '#d1ff00' : '#151519';
      ctx.fillRect(0, y * 32, 64, 32);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  return tex;
}

function createCheckeredTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const size = 16;
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#ffffff' : '#0e0e10';
        ctx.fillRect(x * size, y * size, size, size);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Lando Norris signature Carbon + Electric Volt-Lime (#D1FF00) 3D Racing Helmet
 * Sculpted dome, contoured crown stripe, symmetric iridescent visor, chin aero, and rear spoiler.
 */
function HeroHelmet({ helmetRef }: { helmetRef: React.RefObject<THREE.Group | null> }) {
  return (
    <group ref={helmetRef} position={[0.55, 2.05, 19.0]} scale={0.86}>
      {/* Main sculpted carbon dome */}
      <mesh position={[0, 0.12, -0.02]} scale={[0.96, 1.0, 1.06]}>
        <sphereGeometry args={[0.68, 40, 40]} />
        <meshStandardMaterial color="#18181e" roughness={0.22} metalness={0.78} />
      </mesh>

      {/* Lower jaw & contoured chin bar */}
      <mesh position={[0, -0.2, 0.14]} rotation={[0.14, 0, 0]} scale={[0.95, 1.0, 1.08]}>
        <cylinderGeometry args={[0.63, 0.54, 0.44, 36]} />
        <meshStandardMaterial color="#1f1f26" roughness={0.28} metalness={0.74} />
      </mesh>

      {/* Chin aero splitter */}
      <mesh position={[0, -0.37, 0.52]} rotation={[0.12, 0, 0]}>
        <boxGeometry args={[0.56, 0.06, 0.3]} />
        <meshStandardMaterial color="#d1ff00" emissive="#d1ff00" emissiveIntensity={0.35} roughness={0.25} />
      </mesh>

      {/* Contoured Volt-Lime crown racing stripe hugging the dome */}
      <mesh position={[0, 0.12, -0.02]} rotation={[0, Math.PI / 2, Math.PI * 0.15]}>
        <torusGeometry args={[0.688, 0.042, 12, 36, Math.PI * 0.72]} />
        <meshStandardMaterial
          color="#d1ff00"
          emissive="#d1ff00"
          emissiveIntensity={0.45}
          roughness={0.22}
        />
      </mesh>

      {/* Side Volt-Lime aero cheek chevrons */}
      <mesh position={[-0.64, 0.08, -0.02]} rotation={[0.12, 0, 0.18]}>
        <boxGeometry args={[0.045, 0.16, 0.62]} />
        <meshStandardMaterial color="#d1ff00" emissive="#d1ff00" emissiveIntensity={0.38} />
      </mesh>
      <mesh position={[0.64, 0.08, -0.02]} rotation={[0.12, 0, -0.18]}>
        <boxGeometry args={[0.045, 0.16, 0.62]} />
        <meshStandardMaterial color="#d1ff00" emissive="#d1ff00" emissiveIntensity={0.38} />
      </mesh>

      {/* Symmetric Iridescent Volt-Tinted Visor Shield */}
      <mesh position={[0, 0.04, 0.18]} rotation={[0.05, 0, 0]}>
        <cylinderGeometry args={[0.695, 0.675, 0.31, 40, 1, true, -Math.PI * 0.37, Math.PI * 0.74]} />
        <meshStandardMaterial
          color="#2b3806"
          emissive="#789900"
          emissiveIntensity={0.48}
          roughness={0.07}
          metalness={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Symmetric Volt-Lime visor brow & bottom trim */}
      <mesh position={[0, 0.2, 0.18]} rotation={[Math.PI / 2, 0, Math.PI / 2 - Math.PI * 0.37]}>
        <torusGeometry args={[0.698, 0.018, 10, 32, Math.PI * 0.74]} />
        <meshStandardMaterial color="#d1ff00" emissive="#d1ff00" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, -0.11, 0.17]} rotation={[Math.PI / 2, 0, Math.PI / 2 - Math.PI * 0.35]}>
        <torusGeometry args={[0.68, 0.014, 10, 32, Math.PI * 0.7]} />
        <meshStandardMaterial color="#d1ff00" emissive="#d1ff00" emissiveIntensity={0.45} />
      </mesh>

      {/* Visor pivot bolts */}
      <mesh position={[-0.63, 0.05, 0.38]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 0.04, 16]} />
        <meshStandardMaterial color="#d1ff00" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[0.63, 0.05, 0.38]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 0.04, 16]} />
        <meshStandardMaterial color="#d1ff00" metalness={0.6} roughness={0.25} />
      </mesh>

      {/* Rear aerodynamic helmet wing */}
      <mesh position={[0, 0.38, -0.66]} rotation={[-0.36, 0, 0]}>
        <boxGeometry args={[0.78, 0.06, 0.32]} />
        <meshStandardMaterial color="#141418" roughness={0.22} metalness={0.82} />
      </mesh>
      <mesh position={[0, 0.42, -0.78]} rotation={[-0.36, 0, 0]}>
        <boxGeometry args={[0.76, 0.022, 0.05]} />
        <meshStandardMaterial color="#d1ff00" emissive="#d1ff00" emissiveIntensity={0.55} />
      </mesh>
    </group>
  );
}

function F1Car({
  carRef,
  wheelRefs,
  accentHex,
}: {
  carRef: React.RefObject<THREE.Group | null>;
  wheelRefs: React.MutableRefObject<Array<THREE.Mesh | null>>;
  accentHex: string;
}) {
  return (
    <group ref={carRef}>
      {/* Floor plank */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[0.92, 0.05, 2.75]} />
        <meshStandardMaterial color="#141418" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Main carbon chassis */}
      <mesh position={[0, 0.28, -0.05]}>
        <boxGeometry args={[0.46, 0.24, 2.35]} />
        <meshStandardMaterial color="#18181d" roughness={0.25} metalness={0.75} />
      </mesh>

      {/* Signature Volt-Lime top spine */}
      <mesh position={[0, 0.41, 0.15]}>
        <boxGeometry args={[0.16, 0.03, 1.55]} />
        <meshStandardMaterial color="#d1ff00" emissive="#d1ff00" emissiveIntensity={0.35} />
      </mesh>

      {/* Tapered nosecone */}
      <mesh position={[0, 0.24, 1.32]} rotation={[0.12, 0, 0]}>
        <boxGeometry args={[0.3, 0.16, 0.85]} />
        <meshStandardMaterial color="#18181d" roughness={0.25} metalness={0.75} />
      </mesh>

      {/* Front wing */}
      <mesh position={[0, 0.14, 1.66]}>
        <boxGeometry args={[1.38, 0.04, 0.36]} />
        <meshStandardMaterial color="#111115" roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[-0.68, 0.2, 1.66]}>
        <boxGeometry args={[0.04, 0.14, 0.36]} />
        <meshStandardMaterial color={accentHex} emissive={accentHex} emissiveIntensity={0.55} />
      </mesh>
      <mesh position={[0.68, 0.2, 1.66]}>
        <boxGeometry args={[0.04, 0.14, 0.36]} />
        <meshStandardMaterial color={accentHex} emissive={accentHex} emissiveIntensity={0.55} />
      </mesh>

      {/* Sidepods with volt accent */}
      <mesh position={[-0.36, 0.26, -0.15]}>
        <boxGeometry args={[0.28, 0.2, 1.15]} />
        <meshStandardMaterial color="#23232b" roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[0.36, 0.26, -0.15]}>
        <boxGeometry args={[0.28, 0.2, 1.15]} />
        <meshStandardMaterial color="#23232b" roughness={0.35} metalness={0.55} />
      </mesh>

      {/* Halo & Airbox */}
      <mesh position={[0, 0.48, -0.25]}>
        <boxGeometry args={[0.22, 0.22, 0.65]} />
        <meshStandardMaterial color="#d1ff00" roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.44, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.18, 0.025, 8, 20, Math.PI]} />
        <meshStandardMaterial color="#27272a" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Driver Volt Helmet inside cockpit */}
      <mesh position={[0, 0.44, 0.08]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#d1ff00" emissive="#d1ff00" emissiveIntensity={0.25} roughness={0.18} />
      </mesh>

      {/* Rear DRS Wing */}
      <mesh position={[0, 0.64, -1.26]}>
        <boxGeometry args={[0.98, 0.05, 0.28]} />
        <meshStandardMaterial color="#111115" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[-0.46, 0.45, -1.26]}>
        <boxGeometry args={[0.04, 0.42, 0.3]} />
        <meshStandardMaterial color="#d1ff00" roughness={0.3} />
      </mesh>
      <mesh position={[0.46, 0.45, -1.26]}>
        <boxGeometry args={[0.04, 0.42, 0.3]} />
        <meshStandardMaterial color="#d1ff00" roughness={0.3} />
      </mesh>

      {/* Rear rain / energy LED */}
      <mesh position={[0, 0.22, -1.38]}>
        <boxGeometry args={[0.08, 0.08, 0.04]} />
        <meshBasicMaterial color="#ff2e17" />
      </mesh>

      {/* 4 Wheels */}
      {[
        [-0.62, 0.21, 1.02],
        [0.62, 0.21, 1.02],
        [-0.64, 0.23, -0.95],
        [0.64, 0.23, -0.95],
      ].map(([wx, wy, wz], idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            wheelRefs.current[idx] = el;
          }}
          position={[wx, wy, wz]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[idx >= 2 ? 0.23 : 0.21, idx >= 2 ? 0.23 : 0.21, 0.22, 20]} />
          <meshStandardMaterial color="#18181b" roughness={0.75} metalness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function CircuitRig({
  scrollProgressRef,
  lapProgressRef,
  pointerRef,
  isLightTheme,
  calmMode,
  activeAccentHex,
}: F1CircuitSceneProps) {
  const carRef = useRef<THREE.Group | null>(null);
  const helmetRef = useRef<THREE.Group | null>(null);
  const wheelRefs = useRef<Array<THREE.Mesh | null>>([null, null, null, null]);
  const smoothProgressRef = useRef(0);
  const elapsedRef = useRef(0);
  const { camera } = useThree();

  const { curve, roadGeo, leftKerbGeo, rightKerbGeo, centerLineGeo, kerbTex, checkerTex } =
    useMemo(() => {
      const c = new THREE.CatmullRomCurve3(CIRCUIT_CONTROL_POINTS, false, 'catmullrom', 0.45);
      return {
        curve: c,
        roadGeo: buildRibbonGeometry(c, 3.6, 320, 0, 0),
        leftKerbGeo: buildRibbonGeometry(c, 0.36, 320, 0.015, -1.96),
        rightKerbGeo: buildRibbonGeometry(c, 0.36, 320, 0.015, 1.96),
        centerLineGeo: buildRibbonGeometry(c, 0.07, 320, 0.012, 0),
        kerbTex: createKerbTexture(),
        checkerTex: createCheckeredTexture(),
      };
    }, []);

  const checkpointMarkers = useMemo(() => {
    return CIRCUIT_CHECKPOINTS.map((cp) => {
      const t = cp.checkpointProgress ?? 0.1;
      const pos = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tangent, new THREE.Vector3(0, 1, 0)).normalize();
      const markerPos = pos.clone().addScaledVector(right, 2.55);
      markerPos.y += 0.65;
      return { id: cp.id, pos: markerPos, hex: cp.accentHex };
    });
  }, [curve]);

  const startPos = useMemo(() => curve.getPointAt(0.01), [curve]);
  const finishPos = useMemo(() => curve.getPointAt(0.985), [curve]);

  useFrame((_state, delta) => {
    elapsedRef.current += Math.min(delta, 0.05);
    const time = elapsedRef.current;
    const rawScroll = scrollProgressRef.current;
    const lapTarget = lapProgressRef.current;

    // Interactive 3D Hero Helmet floats cleanly at top of page and lifts smoothly as user enters Act 01
    const helmetLift = THREE.MathUtils.smoothstep(rawScroll, 0.015, 0.09);
    if (helmetRef.current) {
      helmetRef.current.visible = helmetLift < 0.99;
      helmetRef.current.position.y =
        2.05 + Math.sin(time * 1.35) * 0.07 + helmetLift * 6.0;
      helmetRef.current.rotation.y =
        -0.32 + pointerRef.current.x * 0.48 + Math.sin(time * 0.55) * 0.07;
      helmetRef.current.rotation.x = 0.06 - pointerRef.current.y * 0.22;
      const s = Math.max(0.01, 0.86 * (1 - helmetLift * 0.55));
      helmetRef.current.scale.setScalar(s);
    }

    // Track car along the full circuit across Act 01 (#work Turns 01..07 -> Finish)
    const targetTrack = THREE.MathUtils.clamp(lapTarget, 0, 1);
    const prevProgress = smoothProgressRef.current;
    smoothProgressRef.current = THREE.MathUtils.lerp(
      prevProgress,
      targetTrack,
      calmMode ? 0.05 : 0.1
    );

    const t = THREE.MathUtils.clamp(smoothProgressRef.current, 0.001, 0.996);
    const pos = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const lookTarget = pos.clone().add(tangent);

    if (carRef.current) {
      carRef.current.position.copy(pos);
      carRef.current.lookAt(lookTarget);
    }

    const velocity = (smoothProgressRef.current - prevProgress) * 140;
    for (const w of wheelRefs.current) {
      if (w) w.rotation.x += velocity + delta * 0.25;
    }

    // Hero camera frames the floating 3D Helmet -> smoothly swoops into F1 Chase Cam
    const heroBlend = THREE.MathUtils.smoothstep(rawScroll, 0.012, 0.085);
    const editorialLift = THREE.MathUtils.smoothstep(lapTarget, 0.95, 1.0) * THREE.MathUtils.smoothstep(rawScroll, 0.38, 0.52);
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3().crossVectors(tangent, up).normalize();

    const heroCamPos = new THREE.Vector3(
      -0.1 + pointerRef.current.x * 0.35,
      2.22 - pointerRef.current.y * 0.18,
      25.4
    );
    const heroLookTarget = new THREE.Vector3(0.42, 2.02, 19.0);

    const chaseCam = pos
      .clone()
      .addScaledVector(tangent, -6.4)
      .addScaledVector(side, 1.8 + pointerRef.current.x * 1.1)
      .add(new THREE.Vector3(0, 3.1 - pointerRef.current.y * 0.45, 0));

    const highAerialCam = pos
      .clone()
      .addScaledVector(tangent, -12.0)
      .add(new THREE.Vector3(0, 16.0, 0));

    const trackCamPos = chaseCam.lerp(highAerialCam, editorialLift);
    const desiredCamPos = heroCamPos.lerp(trackCamPos, heroBlend);
    camera.position.lerp(desiredCamPos, 0.09);

    const trackLook = pos
      .clone()
      .addScaledVector(tangent, 3.6)
      .add(new THREE.Vector3(0, 0.45 + editorialLift * 2.5, 0));
    const desiredLook = heroLookTarget.lerp(trackLook, heroBlend);
    camera.lookAt(desiredLook);
  });

  return (
    <>
      <fog
        attach="fog"
        args={[isLightTheme ? '#f4f2ed' : '#0e0e10', 18, 64]}
      />
      <ambientLight intensity={isLightTheme ? 1.1 : 0.72} />
      <directionalLight position={[18, 28, 16]} intensity={2.1} color="#fffbe8" />
      <pointLight position={[2.2, 4.2, 22.5]} intensity={2.2} color="#d1ff00" />
      <pointLight position={[-2.5, 2.5, 21.0]} intensity={1.1} color="#ffffff" />
      <pointLight position={[0, 10, 0]} intensity={1.1} color={activeAccentHex} />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial
          color={isLightTheme ? '#e4dfd5' : '#0a0a0c'}
          roughness={0.95}
        />
      </mesh>

      {/* Motorsport grid */}
      <gridHelper
        args={[140, 48, isLightTheme ? '#cfc9bc' : '#24242c', isLightTheme ? '#d9d4c9' : '#15151a']}
        position={[0, -0.03, 0]}
      />

      {/* Asphalt Circuit Ribbon */}
      <mesh geometry={roadGeo}>
        <meshStandardMaterial color="#1d1e24" roughness={0.85} metalness={0.12} />
      </mesh>

      {/* Volt-Lime & Obsidian Racing Kerbs */}
      <mesh geometry={leftKerbGeo}>
        <meshStandardMaterial map={kerbTex} roughness={0.55} />
      </mesh>
      <mesh geometry={rightKerbGeo}>
        <meshStandardMaterial map={kerbTex} roughness={0.55} />
      </mesh>

      {/* Center racing guide line */}
      <mesh geometry={centerLineGeo}>
        <meshBasicMaterial color="#d1ff00" transparent opacity={0.28} />
      </mesh>

      {/* Start Grid Arch */}
      <group position={[startPos.x, 0, startPos.z]}>
        <mesh position={[-2.1, 1.5, 0]}>
          <boxGeometry args={[0.18, 3, 0.18]} />
          <meshStandardMaterial color="#27272a" />
        </mesh>
        <mesh position={[2.1, 1.5, 0]}>
          <boxGeometry args={[0.18, 3, 0.18]} />
          <meshStandardMaterial color="#27272a" />
        </mesh>
        <mesh position={[0, 2.9, 0]}>
          <boxGeometry args={[4.4, 0.42, 0.25]} />
          <meshStandardMaterial color="#111115" />
        </mesh>
        {[-1.2, -0.6, 0, 0.6, 1.2].map((lx, i) => (
          <mesh key={i} position={[lx, 2.9, 0.15]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color="#d1ff00" />
          </mesh>
        ))}
      </group>

      {/* Finish Line Checkered Strip */}
      <mesh position={[finishPos.x, 0.025, finishPos.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.5, 1.1]} />
        <meshBasicMaterial map={checkerTex} />
      </mesh>

      {/* Checkpoint Turn Pylons */}
      {checkpointMarkers.map((mk) => (
        <group key={mk.id} position={[mk.pos.x, mk.pos.y, mk.pos.z]}>
          <mesh>
            <boxGeometry args={[0.16, 1.3, 0.16]} />
            <meshStandardMaterial color="#27272a" />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshBasicMaterial color={mk.hex} />
          </mesh>
        </group>
      ))}

      {/* Interactive Hero 3D Helmet */}
      <HeroHelmet helmetRef={helmetRef} />

      {/* Single-Seater Carbon-Volt F1 Car */}
      <F1Car carRef={carRef} wheelRefs={wheelRefs} accentHex={activeAccentHex} />
    </>
  );
}

export default function F1CircuitScene(props: F1CircuitSceneProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [-0.1, 2.22, 25.4], fov: 46, near: 0.2, far: 140 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <CircuitRig {...props} />
      </Canvas>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: props.isLightTheme
            ? 'linear-gradient(180deg, rgba(244, 242, 237, 0.72) 0%, rgba(244, 242, 237, 0.45) 48%, rgba(244, 242, 237, 0.85) 100%)'
            : 'linear-gradient(180deg, rgba(14, 14, 16, 0.48) 0%, rgba(14, 14, 16, 0.28) 48%, rgba(14, 14, 16, 0.76) 100%)',
        }}
      />
    </div>
  );
}
