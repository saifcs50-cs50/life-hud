import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { DoubleSide, type Group, type Mesh } from "three";
import { POSTER_3D } from "./theme3d";

interface WaterCylinder3DProps {
  /** 0-1 */
  fillRatio: number;
}

const HEIGHT = 2.4;
const RADIUS = 0.7;

export function WaterCylinder3D({ fillRatio }: WaterCylinder3DProps) {
  const waterRef = useRef<Mesh>(null);
  const groupRef = useRef<Group>(null);
  const target = Math.max(0.03, Math.min(1, fillRatio));

  useFrame((_, delta) => {
    if (waterRef.current) {
      const scale = waterRef.current.scale;
      scale.y += (target - scale.y) * Math.min(1, delta * 4);
      waterRef.current.position.y = -HEIGHT / 2 + (scale.y * HEIGHT) / 2;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.3, 4]} fov={35} />
      <group ref={groupRef}>
        <mesh>
          <cylinderGeometry args={[RADIUS, RADIUS * 0.92, HEIGHT, 32, 1, true]} />
          <meshBasicMaterial color={POSTER_3D.cream} transparent opacity={0.16} side={DoubleSide} />
        </mesh>

        <mesh ref={waterRef} scale={[1, 0.03, 1]} position={[0, -HEIGHT / 2, 0]}>
          <cylinderGeometry args={[RADIUS * 0.88, RADIUS * 0.82, HEIGHT, 32]} />
          <meshBasicMaterial color={POSTER_3D.orange} />
        </mesh>
      </group>
    </>
  );
}
