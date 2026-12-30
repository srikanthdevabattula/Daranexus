
"use client";

import { Suspense, useRef } from "react";

import {
  Canvas,
  useFrame,
} from "@react-three/fiber";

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

import WorkspaceModel from "./WorkspaceModel";

// ==========================================
// CINEMATIC STUDIO LIGHTING
// ==========================================

function WorkspaceLighting() {
  return (
    <>
      {/* Soft ambient lighting */}
      <ambientLight intensity={0.65} />

      {/* Natural environment lighting */}
      <hemisphereLight
        args={[
          "#e8f3ff",
          "#b7c8df",
          1.2,
        ]}
      />

      {/* Main studio light */}
      <directionalLight
        position={[5, 9, 7]}
        intensity={3}
        color="#ffffff"
      />

      {/* Blue fill lighting */}
      <directionalLight
        position={[-6, 4, 3]}
        intensity={1.2}
        color="#85bfff"
      />

      {/* Rear rim lighting */}
      <directionalLight
        position={[2, 6, -7]}
        intensity={2}
        color="#c7e5ff"
      />

      {/* Studio reflections */}
      <Environment
        resolution={128}
        frames={1}
      >
        <Lightformer
          form="rect"
          intensity={3}
          color="#ffffff"
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 8, 1]}
        />

        <Lightformer
          form="rect"
          intensity={2}
          color="#ffffff"
          position={[5, 3, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[4, 6, 1]}
        />

        <Lightformer
          form="rect"
          intensity={1.5}
          color="#85bfff"
          position={[-5, 3, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 5, 1]}
        />

        <Lightformer
          form="rect"
          intensity={2}
          color="#d9ecff"
          position={[0, 3, -5]}
          scale={[6, 4, 1]}
        />
      </Environment>
    </>
  );
}

// ==========================================
// CINEMATIC INTERACTIVE CAMERA
// ==========================================

function WorkspaceCamera({
  pointerRef,
  reducedMotion,
}: {
  pointerRef: React.RefObject<THREE.Vector2>;
  reducedMotion: boolean;
}) {
  const cameraRef =
    useRef<THREE.OrthographicCamera>(null);

  useFrame(({ size }, delta) => {
    const camera = cameraRef.current;

    if (!camera) return;

    const pointerX = reducedMotion
      ? 0
      : pointerRef.current.x;

    const pointerY = reducedMotion
      ? 0
      : pointerRef.current.y;

    // Keep the monitor screens visible
    const angle =
      Math.PI / 7 + pointerX * 0.16;

    const distance = 10;

    const targetX =
      Math.sin(angle) * distance;

    const targetZ =
      Math.cos(angle) * distance;

    const targetY =
      5.8 + pointerY * 0.65;

    // Smooth horizontal camera movement
    camera.position.x =
      THREE.MathUtils.damp(
        camera.position.x,
        targetX,
        4,
        delta
      );

    // Smooth vertical camera movement
    camera.position.y =
      THREE.MathUtils.damp(
        camera.position.y,
        targetY,
        4,
        delta
      );

    // Smooth depth movement
    camera.position.z =
      THREE.MathUtils.damp(
        camera.position.z,
        targetZ,
        4,
        delta
      );

    // Responsive model framing
    const viewSize = 6.8;

    const targetZoom = Math.min(
      size.width / viewSize,
      size.height / viewSize
    );

    camera.zoom = reducedMotion
      ? targetZoom
      : THREE.MathUtils.damp(
          camera.zoom,
          targetZoom,
          6,
          delta
        );

    if (reducedMotion) {
      camera.position.set(
        targetX,
        targetY,
        targetZ
      );
    }

    camera.left = -size.width / 2;
    camera.right = size.width / 2;

    camera.top = size.height / 2;
    camera.bottom = -size.height / 2;

    // Keep the workspace centered
    camera.lookAt(0, 0.25, 0);

    camera.updateProjectionMatrix();
  });

  return (
    <OrthographicCamera
      ref={cameraRef}
      makeDefault
      manual
      position={[4.34, 5.8, 9.01]}
      zoom={70}
      near={0.1}
      far={100}
    />
  );
}

// ==========================================
// MAIN WORKSPACE SCENE
// ==========================================

export default function WorkspaceScene() {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const pointerRef =
    useRef(new THREE.Vector2(0, 0));

  const reducedMotion =
    Boolean(useReducedMotion());

  const isInView = useInView(
    containerRef,
    {
      amount: 0.05,
    }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="
        relative isolate w-full
        h-[320px]
        sm:h-[400px]
        md:h-[450px]
        lg:h-[min(480px,58vh)]
        xl:h-[min(600px,64vh)]
      "
      onPointerMove={(event) => {
        if (
          reducedMotion ||
          event.pointerType === "touch"
        ) {
          return;
        }

        const bounds =
          event.currentTarget.getBoundingClientRect();

        const x =
          ((event.clientX - bounds.left) /
            bounds.width) *
            2 -
          1;

        const y =
          -(
            ((event.clientY - bounds.top) /
              bounds.height) *
              2 -
            1
          );

        pointerRef.current.set(x, y);
      }}
      onPointerLeave={() => {
        pointerRef.current.set(0, 0);
      }}
    >
      {/* Soft background glow */}
      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[70%] w-[80%]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-primary/[0.07]
          blur-[90px]
        "
      />

      {/* Three.js rendering canvas */}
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
          toneMapping:
            THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        style={{
          background: "transparent",
        }}
        fallback={
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-text-secondary">
              3D visualization is unavailable.
            </p>
          </div>
        }
      >
        {/* Interactive camera */}
        <WorkspaceCamera
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
        />

        <Suspense fallback={null}>
          {/* Studio lighting */}
          <WorkspaceLighting />

          {/* Engineering workspace model */}
          <WorkspaceModel
            reducedMotion={reducedMotion}
          />

          {/* Realistic ground shadows */}
          <ContactShadows
            position={[0, -1.16, 0]}
            opacity={0.25}
            scale={9}
            blur={3}
            far={5}
            resolution={128}
            color="#29236c"
            frames={
              reducedMotion ? 1 : Infinity
            }
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
