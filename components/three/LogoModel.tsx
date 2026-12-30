
"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function LogoModel() {
  const groupRef = useRef<THREE.Group>(null);

  // Premium metallic royal-blue to deep-indigo material
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0e5ca8",
        metalness: 0.72,
        roughness: 0.26,
        envMapIntensity: 1.55,
      }),
    []
  );

  // Shared extrusion configuration
  const extrusionSettings = useMemo(
    () => ({
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 6,
      curveSegments: 128,
      steps: 1,
    }),
    []
  );

  // Main angular circuit element
  const mainGeometry = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(-1.12, 1.65);
    shape.lineTo(-0.92, 1.98);
    shape.lineTo(-0.12, 1.98);

    // Smooth outer corner
    shape.quadraticCurveTo(
      0.08, 1.98,
      0.19, 1.79
    );

    shape.lineTo(0.82, 0.70);

    // Rounded lower end
    shape.quadraticCurveTo(
      0.55, 0.55,
      0.37, 0.84
    );

    shape.lineTo(-0.12, 1.65);
    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(
      shape,
      extrusionSettings
    );

    geometry.translate(0, 0, -0.08);

    return geometry;
  }, [extrusionSettings]);

  // Circular connector with a genuine through-hole
  const connectorGeometry = useMemo(() => {
    const shape = new THREE.Shape();

    const outerRadius = 0.245;
    const innerRadius = 0.125;
    const armHalfWidth = 0.12;

    // Point where the circular head meets the arm
    const angle = Math.acos(
      armHalfWidth / outerRadius
    );

    const startAngle = -angle;
    const endAngle = Math.PI + angle;

    // Smooth circular outer boundary
    shape.absarc(
      0,
      0,
      outerRadius,
      startAngle,
      endAngle,
      false
    );

    // Straight connector arm
    shape.lineTo(-armHalfWidth, -0.85);

    // Rounded connector end
    shape.quadraticCurveTo(
      -armHalfWidth, -1.00,
      armHalfWidth, -1.00
    );

    shape.lineTo(
      armHalfWidth,
      -Math.sqrt(
        outerRadius ** 2 - armHalfWidth ** 2
      )
    );

    shape.closePath();

    // Actual circular hole through the geometry
    const hole = new THREE.Path();

    hole.absarc(
      0,
      0,
      innerRadius,
      0,
      Math.PI * 2,
      true
    );

    shape.holes.push(hole);

    const geometry = new THREE.ExtrudeGeometry(
      shape,
      extrusionSettings
    );

    geometry.translate(0, 0, -0.08);

    return geometry;
  }, [extrusionSettings]);

  // Dispose manually created GPU resources when leaving the page
  useEffect(() => {
    return () => {
      mainGeometry.dispose();
      connectorGeometry.dispose();
      material.dispose();
    };
  }, [mainGeometry, connectorGeometry, material]);

  // Smooth floating and mouse interaction
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    groupRef.current.position.y =
      Math.sin(time * 1.2) * 0.12;

    groupRef.current.rotation.y =
      THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        -0.28 +
          state.pointer.x * 0.45 +
          Math.sin(time * 0.5) * 0.16,
        3,
        delta
      );

    groupRef.current.rotation.x =
      THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        0.08 - state.pointer.y * 0.3,
        3,
        delta
      );

    // Slow continuous rotation
    groupRef.current.rotation.z += delta * 0.08;
  });

  return (
    <group ref={groupRef} scale={0.82} rotation={[0.08, -0.28, 0]}>
      {Array.from({ length: 6 }, (_, index) => (
        <group
          key={index}
          rotation={[
            0,
            0,
            (index * Math.PI) / 3,
          ]}
        >
          {/* Main angular circuit */}
          <mesh
            geometry={mainGeometry}
            material={material}
            castShadow
            receiveShadow
          />

          {/* Separate circular connector */}
          <mesh
            geometry={connectorGeometry}
            material={material}
            position={[0.38, 2.12, 0]}
            rotation={[0, 0, Math.PI / 6]}
            castShadow
            receiveShadow
          />
        </group>
      ))}
    </group>
  );
}
