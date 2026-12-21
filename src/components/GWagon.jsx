import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Bounds,
  Environment,
  OrbitControls,
  useGLTF
} from "@react-three/drei";

function Vehicle() {
  const { scene } = useGLTF("/models/gwagon/scene.gltf");

  const vehicle = useMemo(() => {
    const model = scene.clone(true);

    model.traverse((object) => {
      if (!object.isMesh) return;

      object.castShadow = true;
      object.receiveShadow = true;

      if (
        object.material?.name?.includes("Paint_Material")
      ) {
        object.material = object.material.clone();
        object.material.color.set("#aeb4bd");
        object.material.metalness = 0.8;
        object.material.roughness = 0.24;
      }
    });

    return model;
  }, [scene]);

  return <primitive object={vehicle} />;
}

export default function GWagon() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [-6, 3, -6],
        fov: 38,
        near: 0.01,
        far: 1000
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#000000", 0);
      }}
    >
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={3}
        castShadow
      />

      <directionalLight
        position={[-5, 4, -5]}
        intensity={2}
        color="#dce8ff"
      />

      <Suspense fallback={null}>
        <Environment preset="studio" />

        <Bounds fit clip observe margin={0.85}>
          <Vehicle />
        </Bounds>
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.1}
      />
    </Canvas>
  );
}

useGLTF.preload("/models/gwagon/scene.gltf");
