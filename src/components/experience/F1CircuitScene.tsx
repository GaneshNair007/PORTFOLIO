import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CIRCUIT_CHECKPOINTS } from '../../data/projects';

interface F1CircuitSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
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
      ctx.fillStyle = y % 2 === 0 ? '#e11d48' : '#f4f2ed';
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
        ctx.fillStyle = (x + y) % 2 === 0 ? '#ffffff' : '#111113';
        ctx.fillRect(x * size, y * size, size, size);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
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
        <meshStandardMaterial color="#18181b" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Main sculpted chassis */}
      <mesh position={[0, 0.28, -0.05]}>
        <boxGeometry args={[0.46, 0.24, 2.35]} />
        <meshStandardMaterial color="#e11d1d" roughness={0.25} metalness={0.65} />
      </mesh>

      {/* Tapered nosecone */}
      <mesh position={[0, 0.24, 1.32]} rotation={[0.12, 0, 0]}>
        <boxGeometry args={[0.3, 0.16, 0.85]} />
        <meshStandardMaterial color="#e11d1d" roughness={0.25} metalness={0.7} />
      </mesh>

      {/* Front wing */}
      <mesh position={[0, 0.14, 1.66]}>
        <boxGeometry args={[1.38, 0.04, 0.36]} />
        <meshStandardMaterial color="#141418" roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[-0.68, 0.2, 1.66]}>
        <boxGeometry args={[0.04, 0.14, 0.36]} />
        <meshStandardMaterial color={accentHex} emissive={accentHex} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.68, 0.2, 1.66]}>
        <boxGeometry args={[0.04, 0.14, 0.36]} />
        <meshStandardMaterial color={accentHex} emissive={accentHex} emissiveIntensity={0.4} />
      </mesh>

      {/* Sidepods */}
      <mesh position={[-0.36, 0.26, -0.15]}>
        <boxGeometry args={[0.28, 0.2, 1.15]} />
        <meshStandardMaterial color="#1f1f26" roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[0.36, 0.26, -0.15]}>
        <boxGeometry args={[0.28, 0.2, 1.15]} />
        <meshStandardMaterial color="#1f1f26" roughness={0.35} metalness={0.55} />
      </mesh>

      {/* Halo & Airbox */}
      <mesh position={[0, 0.48, -0.25]}>
        <boxGeometry args={[0.22, 0.22, 0.65]} />
        <meshStandardMaterial color="#e11d1d" roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.44, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.18, 0.025, 8, 20, Math.PI]} />
        <meshStandardMaterial color="#27272a" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Driver helmet inside cockpit */}
      <mesh position={[0, 0.44, 0.08]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#f4f2ed" roughness={0.15} metalness={0.8} />
      </mesh>

      {/* Rear DRS Wing */}
      <mesh position={[0, 0.64, -1.26]}>
        <boxGeometry args={[0.98, 0.05, 0.28]} />
        <meshStandardMaterial color="#111115" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[-0.46, 0.45, -1.26]}>
        <boxGeometry args={[0.04, 0.42, 0.3]} />
        <meshStandardMaterial color="#e11d1d" roughness={0.3} />
      </mesh>
      <mesh position={[0.46, 0.45, -1.26]}>
        <boxGeometry args={[0.04, 0.42, 0.3]} />
        <meshStandardMaterial color="#e11d1d" roughness={0.3} />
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
  pointerRef,
  isLightTheme,
  calmMode,
  activeAccentHex,
}: F1CircuitSceneProps) {
  const carRef = useRef<THREE.Group | null>(null);
  const wheelRefs = useRef<Array<THREE.Mesh | null>>([null, null, null, null]);
  const smoothProgressRef = useRef(0);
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

  useFrame((_, delta) => {
    const rawScroll = scrollProgressRef.current;
    // Act 01 spans 0.00 -> 0.56 of total page scroll; Act 02 lifts camera into editorial fade
    const targetTrack = THREE.MathUtils.clamp(rawScroll / 0.56, 0, 1);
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

    // Spin wheels proportionally to forward/reverse scroll speed
    const velocity = (smoothProgressRef.current - prevProgress) * 140;
    for (const w of wheelRefs.current) {
      if (w) w.rotation.x += velocity + delta * 0.25;
    }

    // Follow camera during Act 01 -> smoothly pull high & back in Act 02
    const editorialLift = THREE.MathUtils.smoothstep(rawScroll, 0.54, 0.72);
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3().crossVectors(tangent, up).normalize();

    const chaseCam = pos
      .clone()
      .addScaledVector(tangent, -6.4)
      .addScaledVector(side, 1.8 + pointerRef.current.x * 1.1)
      .add(new THREE.Vector3(0, 3.1 - pointerRef.current.y * 0.45, 0));

    const highAerialCam = pos
      .clone()
      .addScaledVector(tangent, -12.0)
      .add(new THREE.Vector3(0, 16.0, 0));

    const desiredCamPos = chaseCam.lerp(highAerialCam, editorialLift);
    camera.position.lerp(desiredCamPos, 0.07);

    const desiredLook = pos
      .clone()
      .addScaledVector(tangent, 3.6)
      .add(new THREE.Vector3(0, 0.45 + editorialLift * 2.5, 0));
    camera.lookAt(desiredLook);
  });

  return (
    <>
      <fog
        attach="fog"
        args={[isLightTheme ? '#f4f2ed' : '#0b0b0d', 18, 62]}
      />
      <ambientLight intensity={isLightTheme ? 1.15 : 0.75} />
      <directionalLight position={[18, 28, 12]} intensity={1.8} color="#fff7ed" />
      <pointLight position={[0, 10, 0]} intensity={1.2} color={activeAccentHex} />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial
          color={isLightTheme ? '#e4dfd5' : '#09090b'}
          roughness={0.95}
        />
      </mesh>

      {/* Subtle motorsport grid */}
      <gridHelper
        args={[140, 48, isLightTheme ? '#cfc9bc' : '#1f1f27', isLightTheme ? '#d9d4c9' : '#141419']}
        position={[0, -0.03, 0]}
      />

      {/* Asphalt Circuit Ribbon */}
      <mesh geometry={roadGeo}>
        <meshStandardMaterial color="#1f2026" roughness={0.85} metalness={0.12} />
      </mesh>

      {/* Red-and-white Racing Kerbs */}
      <mesh geometry={leftKerbGeo}>
        <meshStandardMaterial map={kerbTex} roughness={0.6} />
      </mesh>
      <mesh geometry={rightKerbGeo}>
        <meshStandardMaterial map={kerbTex} roughness={0.6} />
      </mesh>

      {/* Center racing guide line */}
      <mesh geometry={centerLineGeo}>
        <meshBasicMaterial color="#e4e4e7" transparent opacity={0.22} />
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
        {/* 5 F1 start gantry lights */}
        {[-1.2, -0.6, 0, 0.6, 1.2].map((lx, i) => (
          <mesh key={i} position={[lx, 2.9, 0.15]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color="#ff2e17" />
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

      {/* Single-Seater F1 Car */}
      <F1Car carRef={carRef} wheelRefs={wheelRefs} accentHex={activeAccentHex} />
    </>
  );
}

export default function F1CircuitScene(props: F1CircuitSceneProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 3.2, 24], fov: 48, near: 0.2, far: 140 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <CircuitRig {...props} />
      </Canvas>
      {/* Contrast scrim so HTML typography remains Google-clear over the track */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, color-mix(in srgb, var(--bg) 72%, transparent) 0%, color-mix(in srgb, var(--bg) 42%, transparent) 45%, color-mix(in srgb, var(--bg) 82%, transparent) 100%)',
        }}
      />
    </div>
  );
}
