import { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import CarModel from "./CarModel";

// ── Main Viewer ──
export default function Viewer() {
  const groupRef = useRef();

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 1.4, 5.5], fov: 42 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true }}
    >
      {/* Deep dark studio background */}
      <color attach="background" args={["#050c18"]} />
      <fog attach="fog" args={["#050c18", 20, 40]} />

      {/* Lighting rig */}
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[6, 12, 6]}
        intensity={4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        color="#ffffff"
      />
      <directionalLight position={[-6, 4, -5]} intensity={1.2} color="#4488ff" />
      <spotLight
        position={[0, 10, 0]}
        intensity={2.5}
        angle={0.45}
        penumbra={1}
        color="#9060ff"
        castShadow
      />
      <pointLight position={[5, 2, 3]}  intensity={1.2} color="#60aaff" />
      <pointLight position={[-5, 2, -3]} intensity={0.9} color="#aa60ff" />
      {/* Rim light from behind */}
      <pointLight position={[0, 3, -5]} intensity={1.5} color="#ffffff" />

      {/* HDR for realistic reflections */}
      <Environment preset="city" background={false} />

      {/* Modular Configurable Car */}
      <Suspense fallback={null}>
        <group ref={groupRef} rotation={[0, Math.PI, 0]} position={[0, -0.4, 0]}>
          <CarModel />
        </group>
      </Suspense>

      {/* Shadow on ground */}
      <ContactShadows
        position={[0, -0.65, 0]}
        opacity={0.8}
        scale={20}
        blur={3.5}
        far={5}
        color="#000c22"
      />

      {/* Bloom glow for photorealistic specular highlights */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.55}
          luminanceSmoothing={0.85}
          intensity={0.5}
          height={300}
        />
      </EffectComposer>

      {/* Orbit controls — drag to rotate 360°, scroll to zoom in/out perfectly */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={9}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={false}
        target={[0, 0.2, 0]}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  );
}