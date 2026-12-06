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
      ctx.fillStyle = y % 2 === 0 ? '#bf5e47' : '#e7e2d3';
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
      <mesh position={[0, 0.14, -0.02]}>
        <boxGeometry args={[1.52, 0.08, 2.78]} />
        <meshStandardMaterial color="#20251f" roughness={0.82} metalness={0.14} />
      </mesh>

      {/* Low, tapered body with a narrow nose and wider rear shoulders. */}
      <mesh position={[0, 0.29, -0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.19, 0.42, 1.62, 8, 1]} />
        <meshStandardMaterial color="#364238" roughness={0.3} metalness={0.48} />
      </mesh>
      <mesh position={[0, 0.27, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.2, 1.18, 8]} />
        <meshStandardMaterial color="#465640" roughness={0.28} metalness={0.46} />
      </mesh>

      {/* Sidepods and dark cockpit. */}
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.3, -0.23]} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.19, 0.7, 4, 10]} />
          <meshStandardMaterial color="#283129" roughness={0.38} metalness={0.42} />
        </mesh>
      ))}
      <mesh position={[0, 0.46, -0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.16, 0.48, 4, 12]} />
        <meshStandardMaterial color="#171c18" roughness={0.22} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.53, 0.08]}>
        <sphereGeometry args={[0.105, 18, 14]} />
        <meshStandardMaterial color={accentHex} roughness={0.25} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.51, 0.08]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.17, 0.022, 8, 18, Math.PI]} />
        <meshStandardMaterial color="#aeb4a3" roughness={0.25} metalness={0.85} />
      </mesh>

      {/* Front wing, end plates, and nose stripe. */}
      <mesh position={[0, 0.16, 1.48]}>
        <boxGeometry args={[1.88, 0.045, 0.34]} />
        <meshStandardMaterial color="#1a201b" roughness={0.36} metalness={0.45} />
      </mesh>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[x, 0.25, 1.48]}>
          <boxGeometry args={[0.045, 0.18, 0.34]} />
          <meshStandardMaterial color={accentHex} roughness={0.32} metalness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 0.39, 0.82]}>
        <boxGeometry args={[0.045, 0.018, 0.7]} />
        <meshStandardMaterial color={accentHex} roughness={0.4} metalness={0.18} />
      </mesh>

      {/* Rear wing and support plane. */}
      <mesh position={[0, 0.67, -1.3]}>
        <boxGeometry args={[1.34, 0.055, 0.26]} />
        <meshStandardMaterial color="#1b211c" roughness={0.34} metalness={0.52} />
      </mesh>
      <mesh position={[0, 0.52, -1.28]}>
        <boxGeometry args={[0.07, 0.28, 0.14]} />
        <meshStandardMaterial color="#707967" roughness={0.45} metalness={0.56} />
      </mesh>
      <mesh position={[0, 0.23, -1.43]}>
        <boxGeometry args={[0.12, 0.08, 0.035]} />
        <meshBasicMaterial color="#d16d52" />
      </mesh>

      {/* Exposed slick tires and restrained metal hubs. */}
      {[
        [-0.7, 0.23, 0.95],
        [0.7, 0.23, 0.95],
        [-0.72, 0.24, -0.96],
        [0.72, 0.24, -0.96],
      ].map(([wx, wy, wz], idx) => (
        <group key={idx} position={[wx, wy, wz]}>
          <mesh
            ref={(el) => { wheelRefs.current[idx] = el; }}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[idx >= 2 ? 0.3 : 0.25, idx >= 2 ? 0.3 : 0.25, 0.25, 28]} />
            <meshStandardMaterial color="#171a17" roughness={0.82} metalness={0.12} />
          </mesh>
          <mesh position={[idx % 2 === 0 ? -0.132 : 0.132, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[idx >= 2 ? 0.2 : 0.165, 0.016, 6, 20]} />
            <meshStandardMaterial color="#838c7b" roughness={0.42} metalness={0.72} />
          </mesh>
        </group>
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

  const { curve, roadGeo, leftKerbGeo, rightKerbGeo, leftLineGeo, rightLineGeo, leftRunoffGeo, rightRunoffGeo, leftBarrierGeo, rightBarrierGeo, kerbTex, checkerTex } =
    useMemo(() => {
      const c = new THREE.CatmullRomCurve3(CIRCUIT_CONTROL_POINTS, false, 'catmullrom', 0.45);
      return {
        curve: c,
        roadGeo: buildRibbonGeometry(c, 7.2, 480, 0, 0),
        leftKerbGeo: buildRibbonGeometry(c, 0.48, 480, 0.02, -3.86),
        rightKerbGeo: buildRibbonGeometry(c, 0.48, 480, 0.02, 3.86),
        leftLineGeo: buildRibbonGeometry(c, 0.045, 480, 0.018, -3.44),
        rightLineGeo: buildRibbonGeometry(c, 0.045, 480, 0.018, 3.44),
        leftRunoffGeo: buildRibbonGeometry(c, 2.3, 480, -0.012, -5.25),
        rightRunoffGeo: buildRibbonGeometry(c, 2.3, 480, -0.012, 5.25),
        leftBarrierGeo: buildRibbonGeometry(c, 0.13, 480, 0.28, -6.75),
        rightBarrierGeo: buildRibbonGeometry(c, 0.13, 480, 0.28, 6.75),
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
      const markerPos = pos.clone().addScaledVector(right, 4.65);
      markerPos.y += 0.48;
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
      <fog attach="fog" args={[isLightTheme ? '#e6e3d7' : '#202a23', 32, 98]} />
      <ambientLight intensity={isLightTheme ? 1.35 : 0.86} />
      <directionalLight position={[18, 28, 12]} intensity={2.25} color="#f4f1df" />
      <directionalLight position={[-14, 9, -20]} intensity={0.52} color="#d0d6bb" />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial
          color={isLightTheme ? '#7b866f' : '#252d25'}
          roughness={0.95}
        />
      </mesh>

      {/* Wide runoff shoulders keep the road grounded in a circuit environment. */}
      <mesh geometry={leftRunoffGeo}>
        <meshStandardMaterial color={isLightTheme ? '#849075' : '#303a31'} roughness={0.96} />
      </mesh>
      <mesh geometry={rightRunoffGeo}>
        <meshStandardMaterial color={isLightTheme ? '#849075' : '#303a31'} roughness={0.96} />
      </mesh>

      {/* Asphalt Circuit Ribbon */}
      <mesh geometry={roadGeo}>
        <meshStandardMaterial color={isLightTheme ? '#343a34' : '#353c34'} roughness={0.9} metalness={0.06} />
      </mesh>

      {/* Red-and-white Racing Kerbs */}
      <mesh geometry={leftKerbGeo}>
        <meshStandardMaterial map={kerbTex} roughness={0.6} />
      </mesh>
      <mesh geometry={rightKerbGeo}>
        <meshStandardMaterial map={kerbTex} roughness={0.6} />
      </mesh>

      {/* Painted track boundaries and low safety rails. */}
      <mesh geometry={leftLineGeo}>
        <meshBasicMaterial color="#e7e2d3" transparent opacity={0.72} />
      </mesh>
      <mesh geometry={rightLineGeo}>
        <meshBasicMaterial color="#e7e2d3" transparent opacity={0.72} />
      </mesh>
      <mesh geometry={leftBarrierGeo}>
        <meshStandardMaterial color="#555f50" roughness={0.7} metalness={0.22} />
      </mesh>
      <mesh geometry={rightBarrierGeo}>
        <meshStandardMaterial color="#555f50" roughness={0.7} metalness={0.22} />
      </mesh>

      {/* Start Grid Arch */}
      <group position={[startPos.x, 0, startPos.z]}>
        <mesh position={[-3.75, 1.5, 0]}>
          <boxGeometry args={[0.18, 3, 0.18]} />
          <meshStandardMaterial color="#4b5648" />
        </mesh>
        <mesh position={[3.75, 1.5, 0]}>
          <boxGeometry args={[0.18, 3, 0.18]} />
          <meshStandardMaterial color="#4b5648" />
        </mesh>
        <mesh position={[0, 2.9, 0]}>
          <boxGeometry args={[7.8, 0.42, 0.25]} />
          <meshStandardMaterial color="#242c25" />
        </mesh>
        {/* 5 F1 start gantry lights */}
        {[-1.2, -0.6, 0, 0.6, 1.2].map((lx, i) => (
          <mesh key={i} position={[lx, 2.9, 0.15]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color="#c3d94b" />
          </mesh>
        ))}
      </group>

      {/* Finish Line Checkered Strip */}
      <mesh position={[finishPos.x, 0.025, finishPos.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.5, 1.1]} />
        <meshBasicMaterial map={checkerTex} />
      </mesh>

      {/* Small trackside turn boards replace glowing game-style pylons. */}
      {checkpointMarkers.map((mk) => (
        <group key={mk.id} position={[mk.pos.x, mk.pos.y, mk.pos.z]}>
          <mesh position={[0, -0.12, 0]}>
            <boxGeometry args={[0.12, 0.82, 0.12]} />
            <meshStandardMaterial color="#515a4b" roughness={0.74} />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[0.62, 0.38, 0.12]} />
            <meshStandardMaterial color="#263026" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.42, 0.068]}>
            <boxGeometry args={[0.44, 0.045, 0.018]} />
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
