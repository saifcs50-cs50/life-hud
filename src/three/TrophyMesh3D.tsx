import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import type { Group } from "three";
import { POSTER_3D } from "./theme3d";

export function TrophyMesh3D() {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.1, 3]} fov={35} />
      <group ref={groupRef}>
        <mesh position={[0, 0.65, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry
            args={[0.45, 24, 16, 0, Math.PI * 2, 0, Math.PI / 1.6]}
          />
          <meshBasicMaterial color={POSTER_3D.orange} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.06, 0.1, 0.6, 12]} />
          <meshBasicMaterial color={POSTER_3D.orange} />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.32, 0.38, 0.14, 24]} />
          <meshBasicMaterial color={POSTER_3D.cream} />
        </mesh>
      </group>
    </>
  );
}
