import { lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";

const Trackers = lazy(() => import("./pages/Trackers").then((m) => ({ default: m.Trackers })));
const BossFights = lazy(() => import("./pages/BossFights").then((m) => ({ default: m.BossFights })));
const TrophyRoom = lazy(() => import("./pages/TrophyRoom").then((m) => ({ default: m.TrophyRoom })));
const Qualifying = lazy(() => import("./pages/Qualifying").then((m) => ({ default: m.Qualifying })));
const Reports = lazy(() => import("./pages/Reports").then((m) => ({ default: m.Reports })));

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="trackers" element={<Trackers />} />
          <Route path="boss-fights" element={<BossFights />} />
          <Route path="trophy-room" element={<TrophyRoom />} />
          <Route path="qualifying" element={<Qualifying />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}

export default App;
