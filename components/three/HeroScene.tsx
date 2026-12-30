
"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  ContactShadows,
  OrbitControls,
} from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";

import LogoModel from "./LogoModel";

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.05 });
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop={isInView && !reducedMotion ? "always" : "demand"}
        resize={{ scroll: false, offsetSize: true }}
        camera={{
          position: [0, 0, 10.5],
          fov: 40,
        }}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <Suspense fallback={null}>
          {/* Ambient & hemisphere fill so front faces are never crushed dark */}
          <ambientLight intensity={0.85} />
          <hemisphereLight args={["#eef4ff", "#d4d8f2", 0.9]} />

          {/* Main studio key lighting from front-top-right */}
          <directionalLight
            position={[4, 5, 8]}
            intensity={2.8}
            castShadow
          />

          {/* Royal blue accent lighting */}
          <pointLight
            position={[-4, 2, 4]}
            intensity={24}
            color="#0069c8"
          />

          {/* Deep indigo accent lighting */}
          <pointLight
            position={[4, -2, 3]}
            intensity={20}
            color="#4a42b8"
          />

          {/* Full 360-degree studio reflections baked once for fast remounts */}
          <Environment resolution={128} frames={1}>
            {/* Soft front key reflection so straight-on faces read metallic royal blue */}
            <Lightformer
              intensity={2.6}
              position={[0, 2, 6]}
              scale={[12, 8, 1]}
              target={[0, 0, 0]}
              color="#f0f5ff"
            />

            {/* Front-left royal blue fill */}
            <Lightformer
              intensity={2.2}
              position={[-5, 2, 4]}
              scale={[6, 8, 1]}
              target={[0, 0, 0]}
              color="#cfe4ff"
            />

            {/* Front-right indigo rim */}
            <Lightformer
              intensity={2.2}
              position={[5, 0, 4]}
              scale={[5, 8, 1]}
              target={[0, 0, 0]}
              color="#dcdaf7"
            />

            {/* Lower soft bounce */}
            <Lightformer
              intensity={1.4}
              position={[0, -5, 4]}
              scale={[10, 4, 1]}
              target={[0, 0, 0]}
              color="#c4d4f5"
            />

            {/* Top & rear rim light */}
            <Lightformer
              intensity={3}
              position={[0, 5, -3]}
              scale={[10, 5, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          {/* Custom 3D logo */}
          <LogoModel />

          {/* Soft ground shadow */}
          <ContactShadows
            position={[0, -2.55, 0]}
            opacity={0.28}
            scale={9}
            blur={2.8}
            far={5}
            resolution={128}
            frames={reducedMotion ? 1 : Infinity}
          />

          {/* Drag to rotate the model */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
