import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges, PerspectiveCamera } from "@react-three/drei";
import type { Group } from "three";
import { MASCOT_STAGE_COLOR, POSTER_3D } from "./theme3d";

interface Mascot3DProps {
  stage: 1 | 2 | 3;
  /** 0-1, driven by combo streak */
  glowIntensity: number;
}

export function Mascot3D({ stage, glowIntensity }: Mascot3DProps) {
  const groupRef = useRef<Group>(null);
  const ringRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
      groupRef.current.position.y = Math.sin(performance.now() / 700) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.6;
      ringRef.current.rotation.z += delta * 0.3;
    }
  });

  const color = MASCOT_STAGE_COLOR[stage];
  const detail = stage === 1 ? 0 : stage === 2 ? 1 : 2;
  // A longer streak scales the companion up slightly.
  const scale = 0.9 + glowIntensity * 0.15;

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.2, 3.4]} fov={35} />
      <group ref={groupRef}>
        <mesh scale={scale}>
          <icosahedronGeometry args={[0.75, detail]} />
          <meshBasicMaterial color={color} />
          <Edges color={POSTER_3D.ink} lineWidth={3} threshold={1} />
        </mesh>

        {stage >= 2 && (
          <group ref={ringRef}>
            <mesh rotation={[Math.PI / 2.3, 0, 0]}>
              <torusGeometry args={[1.05, 0.02, 8, 48]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        )}

        {stage >= 3 &&
          [0, 1, 2].map((i) => {
            const angle = (i / 3) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 1.3, Math.sin(angle) * 0.4, Math.sin(angle) * 1.3]}
              >
                <sphereGeometry args={[0.09, 12, 12]} />
                <meshBasicMaterial color={POSTER_3D.orange} />
              </mesh>
            );
          })}
      </group>
    </>
  );
}
