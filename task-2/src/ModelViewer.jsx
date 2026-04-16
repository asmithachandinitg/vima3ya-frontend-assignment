import { useEffect, useRef, useState } from "react";

export default function ModelViewer() {
  const mountRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let scene, camera, renderer, loader;

    const loadThree = async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader");
      const { DRACOLoader } = await import("three/examples/jsm/loaders/DRACOLoader");

      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x111111);

      camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 3;

      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);

      mountRef.current.appendChild(renderer.domElement);

      const light = new THREE.DirectionalLight(0xffffff, 1);
      light.position.set(2, 2, 5);
      scene.add(light);

      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath(
        "https://www.gstatic.com/draco/versioned/decoders/1.5.6/"
      );

      loader = new GLTFLoader();
      loader.setDRACOLoader(dracoLoader);

      const start = performance.now();

      loader.load(
        "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
        (gltf) => {
          scene.add(gltf.scene);
          setLoading(false);

          console.log(
            "Loaded in",
            (performance.now() - start).toFixed(2),
            "ms"
          );
        },
        undefined,
        (err) => console.error(err)
      );

      function animate() {
        requestAnimationFrame(animate);
        scene.rotation.y += 0.01;
        renderer.render(scene, camera);
      }

      animate();
    };

    loadThree();

    return () => {
      if (mountRef.current && renderer) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      {loading && (
        <div style={{
          position: "absolute",
          top: 20,
          left: 20,
          color: "white"
        }}>
          Loading 3D model...
        </div>
      )}
      <div ref={mountRef}></div>
    </>
  );
}