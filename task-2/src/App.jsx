import { Suspense, lazy } from "react";

const ModelViewer = lazy(() => import("./ModelViewer"));

export default function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading component...</div>}>
        <ModelViewer />
      </Suspense>
    </div>
  );
}