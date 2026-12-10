"use client";

import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  Line,
  Sparkles,
} from "@react-three/drei";

const FLOOR_Y = -1.35;
const HALF_H = 1.55; // half height of the crystal after scaling

/* ---------- textures drawn on a canvas (no image files needed) ---------- */

function radialTexture(stops: [number, string][], w = 512, h = 512) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Horizontal light streak: pink/violet on the left, blue on the right, hot white core */
function streakTexture() {
  const w = 1024,
    h = 128;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const hor = ctx.createLinearGradient(0, 0, w, 0);
  hor.addColorStop(0, "rgba(0,0,0,0)");
  hor.addColorStop(0.18, "rgba(217,120,255,0.55)");
  hor.addColorStop(0.42, "rgba(236,220,255,1)");
  hor.addColorStop(0.5, "rgba(255,255,255,1)");
  hor.addColorStop(0.6, "rgba(170,180,255,0.95)");
  hor.addColorStop(0.82, "rgba(99,102,241,0.45)");
  hor.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = hor;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "destination-in";
  const ver = ctx.createLinearGradient(0, 0, 0, h);
  ver.addColorStop(0, "rgba(0,0,0,0)");
  ver.addColorStop(0.5, "rgba(0,0,0,1)");
  ver.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ver;
  ctx.fillRect(0, 0, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------- crystal ---------- */

function Crystal() {
  const spin = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);

  const geo = useMemo(() => {
    const g = new THREE.OctahedronGeometry(1, 0);
    g.scale(1.1, HALF_H, 1.1);
    return g;
  }, []);

  useFrame((state, dt) => {
    if (spin.current) spin.current.rotation.y += dt * 0.18;
    if (tilt.current) {
      const t = state.clock.elapsedTime;
      tilt.current.rotation.z = THREE.MathUtils.lerp(tilt.current.rotation.z, -0.42 - state.pointer.x * 0.06, 0.04);
      tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, 0.1 + state.pointer.y * 0.05, 0.04);
      tilt.current.position.y = Math.sin(t * 0.8) * 0.025;
    }
  });

  return (
    // pivot on the floor: the crystal balances on its bottom tip
    <group position={[-0.2, FLOOR_Y + 0.02, 0]}>
      <group ref={tilt} rotation={[0.1, 0, -0.42]}>
        <group position={[0, HALF_H, 0]}>
          <group ref={spin} rotation={[0, 0.6, 0]}>
            <mesh geometry={geo}>
              <meshPhysicalMaterial
                flatShading
                color="#b8a9ff"
                metalness={0.15}
                roughness={0.04}
                transmission={0.55}
                thickness={1.5}
                ior={2.2}
                iridescence={0.6}
                iridescenceIOR={1.4}
                clearcoat={1}
                clearcoatRoughness={0}
                envMapIntensity={3.2}
                attenuationColor="#5a48ff"
                attenuationDistance={1.5}
                transparent
                opacity={0.95}
              />
            </mesh>
            <lineSegments>
              <edgesGeometry args={[geo]} />
              <lineBasicMaterial color="#f3efff" transparent opacity={0.55} />
            </lineSegments>
          </group>
        </group>
      </group>
    </group>
  );
}

/* ---------- floor, reflections and light ---------- */

function Reflection() {
  const geo = useMemo(() => {
    const g = new THREE.OctahedronGeometry(1, 0);
    g.scale(1.1, HALF_H, 1.1);
    return g;
  }, []);
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.18;
  });
  return (
    <group position={[-0.2, FLOOR_Y - 0.02, 0]} scale={[1, -1, 1]}>
      <group rotation={[0.1, 0, -0.42]}>
        <group position={[0, HALF_H, 0]}>
          <group ref={ref} rotation={[0, 0.6, 0]}>
            <mesh geometry={geo}>
              <meshBasicMaterial color="#6f5cff" transparent opacity={0.09} depthWrite={false} blending={THREE.AdditiveBlending} />
            </mesh>
            <lineSegments>
              <edgesGeometry args={[geo]} />
              <lineBasicMaterial color="#b9a8ff" transparent opacity={0.1} />
            </lineSegments>
          </group>
        </group>
      </group>
    </group>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, 0]}>
      <planeGeometry args={[60, 60]} />
      <MeshReflectorMaterial
        blur={[300, 60]}
        resolution={1024}
        mixBlur={0.8}
        mixStrength={40}
        mixContrast={1.1}
        roughness={0.6}
        depthScale={1.2}
        minDepthThreshold={0.3}
        maxDepthThreshold={1.6}
        color="#08071a"
        metalness={0.7}
        mirror={0.85}
      />
    </mesh>
  );
}

function FloorLight() {
  const streak = useMemo(() => streakTexture(), []);
  const pool = useMemo(
    () =>
      radialTexture([
        [0, "rgba(210,180,255,0.9)"],
        [0.25, "rgba(150,110,255,0.45)"],
        [0.6, "rgba(90,70,220,0.12)"],
        [1, "rgba(0,0,0,0)"],
      ]),
    []
  );
  const pink = useMemo(
    () => radialTexture([[0, "rgba(232,121,249,0.55)"], [0.5, "rgba(192,80,240,0.15)"], [1, "rgba(0,0,0,0)"]]),
    []
  );
  const blue = useMemo(
    () => radialTexture([[0, "rgba(99,120,255,0.55)"], [0.5, "rgba(79,70,229,0.15)"], [1, "rgba(0,0,0,0)"]]),
    []
  );

  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending } as const;
  const y = FLOOR_Y + 0.005;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.1, y, 0.2]} scale={[9, 3.2, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={pool} {...additive} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.2, y, 0.4]} scale={[6, 2.2, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={pink} {...additive} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.6, y, 0.4]} scale={[6, 2.2, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={blue} {...additive} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.15, y + 0.002, 0.05]} scale={[9, 0.5, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={streak} {...additive} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.15, y + 0.003, 0.05]} scale={[3.5, 0.14, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={streak} {...additive} />
      </mesh>
      <pointLight position={[-0.2, FLOOR_Y + 0.15, 0.2]} intensity={3} distance={2.5} color="#d8c8ff" />
    </group>
  );
}

function OrbitRing() {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * 3.3, 0, Math.sin(a) * 1.25));
    }
    return pts;
  }, []);
  return (
    <group position={[0, 0.05, 0]} rotation={[0.18, 0, 0.04]}>
      <Line points={points} color="#b7b2ff" lineWidth={1.1} transparent opacity={0.5} />
    </group>
  );
}

export default function CrystalScene() {
  return (
    <div
      className="h-full w-full"
      style={{
        maskImage: "radial-gradient(75% 80% at 50% 55%, #000 50%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(75% 80% at 50% 55%, #000 50%, transparent 100%)",
      }}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.8, 12.5], fov: 30 }}
        onCreated={({ camera }) => camera.lookAt(0, -0.1, 0)}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
      >
        <fog attach="fog" args={["#05040b", 11, 22]} />
        <Suspense fallback={null}>
          <ambientLight intensity={0.15} />
          <spotLight position={[-3, 6, 4]} angle={0.35} penumbra={1} intensity={80} color="#e6dcff" />
          <pointLight position={[4, 2, 1]} intensity={25} color="#5b6cff" />
          <pointLight position={[-4, 0, 2]} intensity={15} color="#d17bff" />

          <Crystal />
          <OrbitRing />
          <Reflection />
          <FloorLight />
          <Sparkles count={35} scale={[8, 4, 3]} position={[0, 0.5, 0]} size={1.4} speed={0.2} color="#c4b5fd" opacity={0.5} />

          {/* Dark studio with narrow bright strips: clear glass with sharp highlights */}
          <Environment resolution={512} frames={1}>
            <color attach="background" args={["#1d1650"]} />
            <Lightformer form="rect" intensity={20} color="#ffffff" position={[-3, 4, 4]} scale={[3, 8, 1]} rotation={[0, Math.PI / 5, 0]} />
            <Lightformer form="rect" intensity={10} color="#a78bfa" position={[-6, 1, -1]} scale={[2, 8, 1]} rotation={[0, Math.PI / 2.5, 0]} />
            <Lightformer form="rect" intensity={18} color="#4f5bff" position={[6, 1, -2]} scale={[2, 9, 1]} rotation={[0, -Math.PI / 2.5, 0]} />
            <Lightformer form="rect" intensity={8} color="#e879f9" position={[0, -2, 5]} scale={[12, 0.6, 1]} />
            <Lightformer form="ring" intensity={6} color="#f4f0ff" position={[1, 7, 1]} scale={2.5} />
            <Lightformer form="rect" intensity={4} color="#6d5dfc" position={[0, 2, -8]} scale={[14, 4, 1]} />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
}
