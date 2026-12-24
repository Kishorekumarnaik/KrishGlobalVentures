import { Float, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

type SceneProps = { progress: MotionValue<number>; calm: boolean };

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);

/** Gold rings and the uncut stone at their centre, with ten smaller stones in orbit. */
function Rings({ progress, calm }: SceneProps) {
  const group = useRef<Group>(null!);
  const outer = useRef<Mesh>(null!);
  const inner = useRef<Mesh>(null!);
  const core = useRef<Mesh>(null!);
  const stones = useRef<Group>(null!);
  const orbit = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return {
          position: [Math.cos(a) * 3.1, Math.sin(a * 2) * 0.5, Math.sin(a) * 3.1] as [number, number, number],
          rotation: [a, a * 2, 0] as [number, number, number],
        };
      }),
    [],
  );

  useFrame(({ clock }) => {
    const t = calm ? 0 : clock.elapsedTime;
    const p = calm ? 0 : progress.get();
    const arrive = calm ? 1 : easeOut(t / 2.4);
    const spin = (1 - arrive) * 2.4;

    group.current.rotation.y = Math.sin(t * 0.12) * 0.35 + p * 0.5;
    group.current.rotation.x = Math.cos(t * 0.1) * 0.12 + p * 0.25;
    group.current.scale.setScalar(0.55 + 0.45 * arrive);

    outer.current.rotation.z = t * 0.15;
    outer.current.rotation.x = spin + p * 0.55;
    outer.current.scale.setScalar(1 + p * 0.55);
    inner.current.rotation.z = -t * 0.1;
    inner.current.rotation.x = Math.sin(t * 0.2) * 0.4 - spin - p * 1.1;
    inner.current.rotation.y = p * 0.9;
    inner.current.scale.setScalar(1 + p * 0.3);

    core.current.rotation.y = t * 0.2 + p * 2.2;
    core.current.position.y = Math.sin(t * 0.6) * 0.15;
    core.current.scale.setScalar(Math.max(0.001, 1 - p * 0.75));
    stones.current.rotation.y = t * 0.05 + p * 1.4 + spin * 0.5;
    stones.current.scale.setScalar(1 + p * 0.5);
  });

  return (
    <group ref={group} position={[0, 0.1, 0]}>
      <mesh ref={outer}>
        <torusGeometry args={[2.6, 0.035, 24, 160]} />
        <meshStandardMaterial color="#b69a72" metalness={0.95} roughness={0.28} />
      </mesh>
      <mesh ref={inner}>
        <torusGeometry args={[2.15, 0.025, 24, 160]} />
        <meshStandardMaterial color="#cbb99f" metalness={0.9} roughness={0.35} />
      </mesh>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshStandardMaterial color="#302a23" metalness={0.85} roughness={0.32} flatShading />
      </mesh>
      <group ref={stones}>
        {orbit.map((stone, i) => (
          <mesh key={i} position={stone.position} rotation={stone.rotation}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial color="#e5d1b6" metalness={0.9} roughness={0.25} />
          </mesh>
        ))}
      </group>
      {[-4.2, 4.2].map((x) => (
        <mesh key={x} position={[x, -0.4, -1.2]}>
          <boxGeometry args={[0.28, 3.4, 0.28]} />
          <meshStandardMaterial color="#25211d" metalness={0.7} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

/** Scrolling flies the camera through the rings; the pointer shifts the view slightly. */
function CameraRig({ progress, calm }: SceneProps) {
  const camera = useThree((state) => state.camera);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (calm) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.current.x = event.clientX / window.innerWidth - 0.5;
      pointer.current.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [calm]);

  useFrame((_, delta) => {
    const p = calm ? 0 : progress.get();
    const k = 1 - Math.exp(-delta * 3.5);
    camera.position.x += (pointer.current.x * 0.95 - camera.position.x) * k;
    camera.position.y += (0.4 - pointer.current.y * 0.6 - camera.position.y) * k;
    camera.position.z += (7.2 - p * 4.6 - camera.position.z) * (1 - Math.exp(-delta * 7));
    camera.lookAt(0, 0.1, 0);
  });
  return null;
}

export default function HeroScene({ active, progress, calm }: SceneProps & { active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 7.2], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={0.55} color="#ede2d1" />
      <directionalLight position={[6, 8, 4]} intensity={1.6} color="#f5efe4" />
      <directionalLight position={[-6, 3, -4]} intensity={0.7} color="#b69a72" />
      <pointLight position={[0, 2.5, 2]} intensity={18} color="#e5d1b6" distance={14} />
      <Float speed={calm ? 0 : 1.2} rotationIntensity={0.25} floatIntensity={0.5}>
        <Rings progress={progress} calm={calm} />
      </Float>
      <Sparkles count={110} scale={[12, 7, 6]} size={2.2} speed={calm ? 0 : 0.35} color="#cbb99f" opacity={0.7} />
      <Sparkles count={40} scale={[9, 5, 4]} size={4} speed={calm ? 0 : 0.2} color="#f5efe4" opacity={0.5} />
      <CameraRig progress={progress} calm={calm} />
    </Canvas>
  );
}
