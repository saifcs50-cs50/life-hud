import { Suspense, type ReactNode } from "react";
import { View } from "@react-three/drei";

/** The drei View, kept in its own chunk so three.js loads after the page is readable. */
export default function SceneView({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <View className={className}>
      <Suspense fallback={null}>{children}</Suspense>
    </View>
  );
}
