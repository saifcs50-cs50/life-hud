import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { Color, DoubleSide, type Group } from "three";
import { POSTER_3D } from "./theme3d";

interface TireWear3DProps {
  /** 0-100 */
  gripPct: number;
}

const FULL_GRIP = new Color(POSTER_3D.cream);
const WORN = new Color(POSTER_3D.orange);

const TREAD_OUTER = 1.0;
const TREAD_INNER = 0.64;
const TREAD_RADIUS = (TREAD_OUTER + TREAD_INNER) / 2;
const TREAD_TUBE = (TREAD_OUTER - TREAD_INNER) / 2;
const RIM_OUTER = 0.6;
const HUB_OUTER = 0.18;
const SPOKE_COUNT = 5;

export function TireWear3D({ gripPct }: TireWear3DProps) {
  const wheelRef = useRef<Group>(null);
  const t = Math.max(0, Math.min(1, gripPct / 100));
  const color = FULL_GRIP.clone().lerp(WORN, 1 - t);

  useFrame((_, delta) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.z += delta * (0.3 + (1 - t) * 0.6);
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4.4]} fov={35} />
      <group ref={wheelRef}>
        {/* Black rubber tread band. A flat-ish faceted tube reads as tire, not a bagel */}
        <mesh>
          <torusGeometry args={[TREAD_RADIUS, TREAD_TUBE, 8, 48]} />
          <meshBasicMaterial color={POSTER_3D.line} />
        </mesh>

        {/* Compound-indicator sidewall stripe, tinted by remaining grip */}
        <mesh position={[0, 0, TREAD_TUBE * 0.7]}>
          <torusGeometry args={[TREAD_RADIUS, 0.055, 8, 48]} />
          <meshBasicMaterial color={color} />
        </mesh>

        {/* Thin rim lip, where the alloy meets the tyre's inner edge */}
        <mesh>
          <ringGeometry args={[RIM_OUTER - 0.045, RIM_OUTER, 32]} />
          <meshBasicMaterial color={POSTER_3D.cream} side={DoubleSide} />
        </mesh>

        {/* Spokes: solid bars with open gaps between them, like an alloy wheel */}
        {Array.from({ length: SPOKE_COUNT }).map((_, i) => (
          <group key={i} rotation={[0, 0, (i / SPOKE_COUNT) * Math.PI * 2]}>
            <mesh position={[0, (HUB_OUTER + RIM_OUTER) / 2, 0]}>
              <planeGeometry args={[0.12, RIM_OUTER - HUB_OUTER + 0.02]} />
              <meshBasicMaterial color={POSTER_3D.cream} side={DoubleSide} />
            </mesh>
          </group>
        ))}

        {/* Center hub cap */}
        <mesh position={[0, 0, 0.02]}>
          <circleGeometry args={[HUB_OUTER * 0.85, 24]} />
          <meshBasicMaterial color={POSTER_3D.ink} side={DoubleSide} />
        </mesh>
      </group>
    </>
  );
}
