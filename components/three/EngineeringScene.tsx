
"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

import {
  Environment,
  Lightformer,
  OrthographicCamera,
  ContactShadows,
} from "@react-three/drei";

import {
  useInView,
  useReducedMotion,
} from "framer-motion";

import * as THREE from "three";

import EngineeringModel from "./EngineeringModel";

interface EngineeringSceneProps {
  progress?: number;
}

// ==========================================
// ARCHITECTURAL STUDIO LIGHTING
// ==========================================

function ArchitecturalLighting() {
  return (
    <>
      {/* Natural ambient lighting */}
      <ambientLight intensity={0.7} />

      {/* Sky and ground illumination */}
      <hemisphereLight
        args={["#e5f2ff", "#c0c9da", 1.1]}
      />

      {/* Main architectural sunlight */}
      <directionalLight
        position={[6, 10, 7]}
        intensity={2.8}
        color="#ffffff"
      />

      {/* Soft blue fill lighting */}
      <directionalLight
        position={[-6, 4, 3]}
        intensity={1.2}
        color="#c1ddff"
      />

      {/* Rear architectural highlights */}
      <directionalLight
        position={[2, 6, -7]}
        intensity={1.8}
        color="#e2edff"
      />

      {/* Studio reflection environment */}
      <Environment resolution={128} frames={1}>
        {/* Large overhead softbox */}
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#ffffff"
          position={[0, 7, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[12, 12, 1]}
        />

        {/* Front glass reflections */}
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#ffffff"
          position={[0, 3, 7]}
          scale={[8, 8, 1]}
        />

        {/* Left architectural reflection */}
        <Lightformer
          form="rect"
          intensity={2}
          color="#b5d8ff"
          position={[-7, 3, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 10, 1]}
        />

        {/* Right architectural reflection */}
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#ffffff"
          position={[7, 3, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[5, 10, 1]}
        />

        {/* Rear reflection panel */}
        <Lightformer
          form="rect"
          intensity={2}
          color="#d5e7ff"
          position={[0, 4, -7]}
          rotation={[0, Math.PI, 0]}
          scale={[10, 5, 1]}
        />
      </Environment>
    </>
  );
}

// ==========================================
// ISOMETRIC ARCHITECTURAL CAMERA
// ==========================================

function ArchitecturalCamera({
  progress,
  reducedMotion,
  pointerRef,
}: {
  progress: number;
  reducedMotion: boolean;
  pointerRef: React.RefObject<THREE.Vector2>;
}) {
  const cameraRef =
    useRef<THREE.OrthographicCamera>(null);

  useFrame(({ size }, delta) => {
    if (!cameraRef.current) return;

    const camera = cameraRef.current;

    const pointer = pointerRef.current;

    const p = THREE.MathUtils.clamp(
      progress,
      0,
      1
    );

    // Responsive framing
    const aspect =
      size.width / Math.max(size.height, 1);

    const viewSize = 7.8;

    const targetZoom =
      Math.min(
        size.width / viewSize,
        size.height / viewSize
      ) * (1 - p * 0.06);

    // Isometric-style viewing angle
    const baseAngle = Math.PI / 4;

    const angle = reducedMotion
      ? baseAngle
      : baseAngle +
        p * 0.2 +
        pointer.x * 0.045;

    const distance = 10;

    const targetX =
      Math.sin(angle) * distance;

    const targetZ =
      Math.cos(angle) * distance;

    const targetY = reducedMotion
      ? 8
      : 8 + p * 0.6 + pointer.y * 0.3;

    if (reducedMotion) {
      camera.position.set(
        targetX,
        targetY,
        targetZ
      );

      camera.zoom = targetZoom;
    } else {
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        targetX,
        4,
        delta
      );

      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        targetY,
        4,
        delta
      );

      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        targetZ,
        4,
        delta
      );

      camera.zoom = THREE.MathUtils.damp(
        camera.zoom,
        targetZoom,
        5,
        delta
      );
    }

    // Keep the entire campus centered
    camera.lookAt(0, 0.1, 0);

    // Update responsive camera boundaries
    camera.left = -(size.height * aspect) / 2;
    camera.right = (size.height * aspect) / 2;
    camera.top = size.height / 2;
    camera.bottom = -size.height / 2;

    camera.updateProjectionMatrix();
  });

  return (
    <OrthographicCamera
      ref={cameraRef}
      makeDefault
      manual
      position={[7, 8, 7]}
      zoom={65}
      near={0.1}
      far={100}
    />
  );
}

// ==========================================
// MAIN DIGITAL INFRASTRUCTURE SCENE
// ==========================================

export default function EngineeringScene({
  progress = 0,
}: EngineeringSceneProps) {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const pointerRef = useRef(
    new THREE.Vector2(0, 0)
  );

  const isInView = useInView(containerRef, {
    amount: 0.05,
  });

  const reducedMotion = Boolean(
    useReducedMotion()
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerMove={(event) => {
        if (reducedMotion) return;

        const bounds =
          event.currentTarget.getBoundingClientRect();

        if (!bounds.width || !bounds.height) {
          return;
        }

        pointerRef.current.set(
          ((event.clientX - bounds.left) /
            bounds.width) *
            2 -
            1,

          -(
            ((event.clientY - bounds.top) /
              bounds.height) *
              2 -
            1
          )
        );
      }}
      onPointerLeave={() => {
        pointerRef.current.set(0, 0);
      }}
      className="
        relative isolate
        h-[320px] w-full
        sm:h-[400px]
        md:h-[460px]
        lg:h-[min(500px,60vh)]
        xl:h-[min(640px,66vh)]
      "
    >
      {/* Soft architectural background */}
      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[80%] w-[90%]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-primary/[0.05]
          blur-[100px]
        "
      />

      {/* Three.js canvas */}
      <Canvas
        orthographic
        dpr={[1, 1.5]}
        resize={{ scroll: false, offsetSize: true }}
        frameloop={
          isInView && !reducedMotion
            ? "always"
            : "demand"
        }
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        className="relative z-10"
        fallback={
          <div
            className="
              flex h-full w-full
              items-center justify-center
            "
          >
            <div
              className="
                rounded-2xl border border-border
                bg-background-secondary
                px-8 py-6 text-center
              "
            >
              <p className="font-heading font-bold text-foreground">
                Connected Digital Infrastructure
              </p>

              <p className="mt-2 text-sm text-text-secondary">
                Engineering the future.
              </p>
            </div>
          </div>
        }
      >
        {/* Responsive architectural camera */}
        <ArchitecturalCamera
          progress={progress}
          reducedMotion={reducedMotion}
          pointerRef={pointerRef}
        />

        <Suspense fallback={null}>
          {/* Premium studio lighting */}
          <ArchitecturalLighting />

          {/* Complete technology campus */}
          <EngineeringModel
            progress={reducedMotion ? 1 : progress}
            reducedMotion={reducedMotion}
          />

          {/* Ground contact shadow */}
          <ContactShadows
            position={[0, -1.45, 0]}
            opacity={0.22}
            scale={10}
            blur={3}
            far={6}
            resolution={128}
            color="#29236c"
            frames={reducedMotion ? 1 : Infinity}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
