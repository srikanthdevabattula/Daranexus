
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface EngineeringModelProps {
  progress?: number;
  reducedMotion?: boolean;
}

type Vector3 = [number, number, number];

const COLORS = {
  primary: "#0069c8",
  accent: "#29236c",
  glass: "#76b9ec",
  lightGlass: "#c7e7ff",
  energy: "#38caff",
  white: "#f4f8ff",
  silver: "#b5c9df",
  dark: "#142d52",
};

// ==========================================
// ANIMATION HELPERS
// ==========================================

function smoothStep(
  start: number,
  end: number,
  value: number
) {
  const t = THREE.MathUtils.clamp(
    (value - start) / (end - start),
    0,
    1
  );

  return t * t * (3 - 2 * t);
}

// ==========================================
// SHARED ARCHITECTURAL MATERIALS
// ==========================================

function MetalMaterial({
  color = COLORS.silver,
}: {
  color?: string;
}) {
  return (
    <meshPhysicalMaterial
      color={color}
      metalness={0.65}
      roughness={0.25}
      clearcoat={1}
      envMapIntensity={1.4}
    />
  );
}

function GlassMaterial({
  color = COLORS.glass,
}: {
  color?: string;
}) {
  return (
    <meshPhysicalMaterial
      color={color}
      metalness={0.25}
      roughness={0.12}
      clearcoat={1}
      clearcoatRoughness={0.08}
      transparent
      opacity={0.8}
      envMapIntensity={1.8}
    />
  );
}

function EnergyMaterial({
  intensity = 1.5,
}: {
  intensity?: number;
}) {
  return (
    <meshStandardMaterial
      color={COLORS.energy}
      emissive={COLORS.primary}
      emissiveIntensity={intensity}
      metalness={0.2}
      roughness={0.3}
    />
  );
}

// ==========================================
// CAMPUS FOUNDATION
// ==========================================

function CampusFoundation() {
  return (
    <group>
      {/* Main architectural foundation */}
      <RoundedBox
        args={[5.4, 0.24, 5.4]}
        radius={0.12}
        smoothness={4}
        position={[0, -0.18, 0]}
      >
        <MetalMaterial color={COLORS.accent} />
      </RoundedBox>

      {/* Upper white platform */}
      <RoundedBox
        args={[5.25, 0.12, 5.25]}
        radius={0.08}
        smoothness={4}
        position={[0, 0, 0]}
      >
        <MetalMaterial color={COLORS.white} />
      </RoundedBox>

      {/* Illuminated perimeter */}
      <RoundedBox
        args={[5.28, 0.025, 5.28]}
        radius={0.06}
        smoothness={3}
        position={[0, -0.07, 0]}
      >
        <EnergyMaterial intensity={1.8} />
      </RoundedBox>

      {/* Central roads */}
      <mesh position={[0, 0.065, 0]}>
        <boxGeometry args={[5, 0.012, 0.48]} />
        <meshStandardMaterial
          color="#d3e1f0"
          roughness={0.65}
        />
      </mesh>

      <mesh position={[0, 0.066, 0]}>
        <boxGeometry args={[0.48, 0.012, 5]} />
        <meshStandardMaterial
          color="#d3e1f0"
          roughness={0.65}
        />
      </mesh>

      {/* Fine architectural ground grid */}
      {Array.from({ length: 13 }, (_, i) => {
        const offset = -2.4 + i * 0.4;

        return (
          <group key={i}>
            <mesh position={[offset, 0.073, 0]}>
              <boxGeometry
                args={[0.009, 0.003, 5]}
              />
              <meshBasicMaterial color="#b8cde3" />
            </mesh>

            <mesh position={[0, 0.073, offset]}>
              <boxGeometry
                args={[5, 0.003, 0.009]}
              />
              <meshBasicMaterial color="#b8cde3" />
            </mesh>
          </group>
        );
      })}

      {/* Corner infrastructure lights */}
      {[
        [-2.4, -2.4],
        [-2.4, 2.4],
        [2.4, -2.4],
        [2.4, 2.4],
      ].map(([x, z], index) => (
        <group
          key={index}
          position={[x, 0.1, z]}
        >
          <RoundedBox
            args={[0.2, 0.07, 0.2]}
            radius={0.025}
            smoothness={2}
          >
            <MetalMaterial color={COLORS.dark} />
          </RoundedBox>

          <mesh position={[0, 0.045, 0]}>
            <boxGeometry args={[0.12, 0.02, 0.12]} />
            <EnergyMaterial />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ==========================================
// INDIVIDUAL BUILDING PLATFORM
// ==========================================

function BuildingPlatform({
  width,
  depth,
}: {
  width: number;
  depth: number;
}) {
  return (
    <group>
      <RoundedBox
        args={[width + 0.24, 0.12, depth + 0.24]}
        radius={0.045}
        smoothness={3}
        position={[0, 0.06, 0]}
      >
        <MetalMaterial color={COLORS.accent} />
      </RoundedBox>

      <RoundedBox
        args={[width + 0.18, 0.035, depth + 0.18]}
        radius={0.025}
        smoothness={3}
        position={[0, 0.135, 0]}
      >
        <EnergyMaterial intensity={1.2} />
      </RoundedBox>

      <RoundedBox
        args={[width + 0.1, 0.055, depth + 0.1]}
        radius={0.025}
        smoothness={3}
        position={[0, 0.17, 0]}
      >
        <MetalMaterial color={COLORS.white} />
      </RoundedBox>
    </group>
  );
}

// ==========================================
// GLASS BUILDING ARCHITECTURE
// ==========================================

function GlassBuilding({
  width,
  depth,
  height,
  floors,
  color = COLORS.glass,
}: {
  width: number;
  depth: number;
  height: number;
  floors: number;
  color?: string;
}) {
  const floorHeight = height / floors;

  return (
    <group>
      {/* Main glass facade */}
      <RoundedBox
        args={[width, height, depth]}
        radius={0.025}
        smoothness={3}
        position={[0, height / 2, 0]}
      >
        <GlassMaterial color={color} />
      </RoundedBox>

      {/* Internal architectural structure */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry
          args={[
            width * 0.83,
            height * 0.98,
            depth * 0.83,
          ]}
        />

        <meshStandardMaterial
          color={COLORS.dark}
          metalness={0.3}
          roughness={0.5}
        />
      </mesh>

      {/* Horizontal floor divisions */}
      {Array.from({ length: floors + 1 }, (_, i) => (
        <mesh
          key={i}
          position={[0, i * floorHeight, 0]}
        >
          <boxGeometry
            args={[
              width + 0.025,
              0.022,
              depth + 0.025,
            ]}
          />
          <MetalMaterial color={COLORS.silver} />
        </mesh>
      ))}

      {/* Front and rear vertical window frames */}
      {Array.from({ length: 5 }, (_, i) => {
        const x = -width / 2 + (i / 4) * width;

        return (
          <group key={i}>
            <mesh
              position={[x, height / 2, depth / 2 + 0.008]}
            >
              <boxGeometry args={[0.018, height, 0.018]} />
              <MetalMaterial color={COLORS.silver} />
            </mesh>

            <mesh
              position={[x, height / 2, -depth / 2 - 0.008]}
            >
              <boxGeometry args={[0.018, height, 0.018]} />
              <MetalMaterial color={COLORS.silver} />
            </mesh>
          </group>
        );
      })}

      {/* Side window frames */}
      {Array.from({ length: 5 }, (_, i) => {
        const z = -depth / 2 + (i / 4) * depth;

        return (
          <group key={i}>
            <mesh
              position={[width / 2 + 0.008, height / 2, z]}
            >
              <boxGeometry args={[0.018, height, 0.018]} />
              <MetalMaterial color={COLORS.silver} />
            </mesh>

            <mesh
              position={[-width / 2 - 0.008, height / 2, z]}
            >
              <boxGeometry args={[0.018, height, 0.018]} />
              <MetalMaterial color={COLORS.silver} />
            </mesh>
          </group>
        );
      })}

      {/* Illuminated office windows */}
      {Array.from({ length: floors }, (_, i) => (
        <group key={i}>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[
                side * width * 0.23,
                i * floorHeight + floorHeight / 2,
                depth / 2 + 0.012,
              ]}
            >
              <boxGeometry
                args={[
                  width * 0.17,
                  floorHeight * 0.48,
                  0.008,
                ]}
              />

              <meshStandardMaterial
                color="#d5edff"
                emissive={COLORS.primary}
                emissiveIntensity={
                  (i + side) % 3 === 0 ? 0.9 : 0.2
                }
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Premium rooftop */}
      <RoundedBox
        args={[width + 0.05, 0.075, depth + 0.05]}
        radius={0.025}
        smoothness={3}
        position={[0, height + 0.03, 0]}
      >
        <MetalMaterial color={COLORS.white} />
      </RoundedBox>
    </group>
  );
}

// ==========================================
// DARA NEXUS HEADQUARTERS
// ==========================================

function Headquarters() {
  return (
    <group>
      <BuildingPlatform width={1.25} depth={1.25} />

      <group position={[0, 0.2, 0]}>
        {/* Main headquarters tower */}
        <GlassBuilding
          width={0.95}
          depth={0.95}
          height={2.1}
          floors={12}
          color="#438fda"
        />

        {/* Upper architectural tower */}
        <group position={[0, 2.17, 0]}>
          <GlassBuilding
            width={0.67}
            depth={0.67}
            height={0.58}
            floors={3}
            color="#76b9ec"
          />
        </group>

        {/* Illuminated vertical facade accents */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[
              side * 0.45,
              1.05,
              0.49,
            ]}
          >
            <boxGeometry args={[0.025, 2.05, 0.025]} />
            <EnergyMaterial intensity={2} />
          </mesh>
        ))}

        {/* Rooftop antenna */}
        <mesh position={[0, 2.98, 0]}>
          <cylinderGeometry
            args={[0.015, 0.035, 0.35, 12]}
          />
          <MetalMaterial />
        </mesh>

        <mesh position={[0, 3.17, 0]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <EnergyMaterial intensity={3} />
        </mesh>

        {/* Main entrance canopy */}
        <RoundedBox
          args={[0.68, 0.06, 0.35]}
          radius={0.02}
          smoothness={3}
          position={[0, 0.35, 0.58]}
        >
          <MetalMaterial color={COLORS.white} />
        </RoundedBox>

        {/* Entrance glass */}
        <mesh position={[0, 0.15, 0.485]}>
          <boxGeometry args={[0.36, 0.3, 0.025]} />
          <GlassMaterial color={COLORS.lightGlass} />
        </mesh>
      </group>
    </group>
  );
}

// ==========================================
// CLOUD DATA CENTER
// ==========================================

function CloudCenter() {
  return (
    <group>
      <BuildingPlatform width={1.3} depth={1.15} />

      <group position={[0, 0.2, 0]}>
        {/* Data center floor */}
        <RoundedBox
          args={[1.3, 0.08, 1.15]}
          radius={0.025}
          smoothness={3}
        >
          <MetalMaterial color={COLORS.white} />
        </RoundedBox>

        {/* Four detailed server racks */}
        {Array.from({ length: 4 }, (_, i) => (
          <group
            key={i}
            position={[
              -0.42 + (i % 2) * 0.84,
              0,
              -0.3 + Math.floor(i / 2) * 0.6,
            ]}
          >
            <RoundedBox
              args={[0.32, 0.72, 0.32]}
              radius={0.025}
              smoothness={3}
              position={[0, 0.4, 0]}
            >
              <MetalMaterial color={COLORS.dark} />
            </RoundedBox>

            {/* Individual server units */}
            {Array.from({ length: 8 }, (_, j) => (
              <group
                key={j}
                position={[0, 0.12 + j * 0.075, 0.17]}
              >
                <mesh>
                  <boxGeometry args={[0.26, 0.045, 0.018]} />
                  <MetalMaterial color="#526b8b" />
                </mesh>

                <mesh position={[-0.09, 0, 0.012]}>
                  <boxGeometry args={[0.025, 0.012, 0.01]} />
                  <EnergyMaterial intensity={2} />
                </mesh>

                <mesh position={[0.04, 0, 0.012]}>
                  <boxGeometry args={[0.1, 0.008, 0.01]} />
                  <meshBasicMaterial color="#152d4c" />
                </mesh>
              </group>
            ))}
          </group>
        ))}

        {/* Glass side walls */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.65, 0.43, 0]}
          >
            <boxGeometry args={[0.035, 0.85, 1.15]} />

            <meshPhysicalMaterial
              color={COLORS.lightGlass}
              transparent
              opacity={0.25}
              roughness={0.1}
              depthWrite={false}
            />
          </mesh>
        ))}

        {/* Transparent roof */}
        <mesh position={[0, 0.88, 0]}>
          <boxGeometry args={[1.35, 0.045, 1.2]} />

          <meshPhysicalMaterial
            color={COLORS.glass}
            transparent
            opacity={0.25}
            metalness={0.1}
            roughness={0.1}
            depthWrite={false}
          />
        </mesh>

        {/* Roof structural beams */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.65, 0.88, 0]}
          >
            <boxGeometry args={[0.05, 0.06, 1.2]} />
            <MetalMaterial />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ==========================================
// AI INNOVATION CENTER
// ==========================================

function InnovationCenter({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const processorRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!processorRef.current || reducedMotion) return;

    const time = clock.getElapsedTime();

    processorRef.current.rotation.y = time * 0.25;

    processorRef.current.position.y =
      1.25 + Math.sin(time * 1.5) * 0.045;
  });

  return (
    <group>
      <BuildingPlatform width={1.15} depth={1.15} />

      <group position={[0, 0.2, 0]}>
        <GlassBuilding
          width={1.1}
          depth={1.1}
          height={0.85}
          floors={4}
        />

        {/* Rooftop processor platform */}
        <RoundedBox
          args={[0.8, 0.09, 0.8]}
          radius={0.04}
          smoothness={3}
          position={[0, 0.98, 0]}
        >
          <MetalMaterial color={COLORS.dark} />
        </RoundedBox>

        {/* Floating AI processor */}
        <group
          ref={processorRef}
          position={[0, 1.25, 0]}
        >
          <RoundedBox
            args={[0.48, 0.16, 0.48]}
            radius={0.035}
            smoothness={3}
          >
            <MetalMaterial color={COLORS.accent} />
          </RoundedBox>

          <RoundedBox
            args={[0.29, 0.035, 0.29]}
            radius={0.02}
            smoothness={3}
            position={[0, 0.09, 0]}
          >
            <EnergyMaterial intensity={2.5} />
          </RoundedBox>

          {/* Processor pins */}
          {Array.from({ length: 5 }, (_, i) => {
            const offset = -0.16 + i * 0.08;

            return (
              <group key={i}>
                {[-1, 1].map((side) => (
                  <group key={side}>
                    <mesh
                      position={[side * 0.28, 0, offset]}
                    >
                      <boxGeometry args={[0.12, 0.025, 0.035]} />
                      <MetalMaterial />
                    </mesh>

                    <mesh
                      position={[offset, 0, side * 0.28]}
                    >
                      <boxGeometry args={[0.035, 0.025, 0.12]} />
                      <MetalMaterial />
                    </mesh>
                  </group>
                ))}
              </group>
            );
          })}
        </group>

        {/* Illuminated processor ring */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 1.04, 0]}
        >
          <torusGeometry args={[0.39, 0.015, 8, 64]} />
          <EnergyMaterial intensity={2} />
        </mesh>
      </group>
    </group>
  );
}

// ==========================================
// SOFTWARE ENGINEERING CENTER
// ==========================================

function SoftwareCenter() {
  return (
    <group>
      <BuildingPlatform width={1.35} depth={1.15} />

      <group position={[0, 0.2, 0]}>
        {/* Main software engineering building */}
        <GlassBuilding
          width={1.3}
          depth={1.05}
          height={0.85}
          floors={4}
          color="#8ac6f1"
        />

        {/* Upper stepped floor */}
        <group position={[-0.2, 0.93, 0]}>
          <GlassBuilding
            width={0.8}
            depth={0.75}
            height={0.42}
            floors={2}
            color="#559fe0"
          />
        </group>

        {/* Rooftop digital display */}
        <group position={[0.34, 1.08, 0.05]}>
          <RoundedBox
            args={[0.48, 0.32, 0.055]}
            radius={0.02}
            smoothness={3}
          >
            <MetalMaterial color={COLORS.dark} />
          </RoundedBox>

          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[0.41, 0.25]} />
            <meshBasicMaterial color="#153e6b" />
          </mesh>

          {/* Stylized code lines */}
          {Array.from({ length: 5 }, (_, i) => (
            <mesh
              key={i}
              position={[
                -0.045,
                0.085 - i * 0.04,
                0.038,
              ]}
            >
              <planeGeometry
                args={[0.2 + (i % 3) * 0.04, 0.012]}
              />

              <meshBasicMaterial
                color={i % 2 ? "#7bd6ff" : "#ffffff"}
              />
            </mesh>
          ))}

          {/* Screen stand */}
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[0.06, 0.1, 0.06]} />
            <MetalMaterial />
          </mesh>
        </group>
      </group>
    </group>
  );
}

// ==========================================
// CYBERSECURITY CENTER
// ==========================================

function SecurityCenter({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const shieldRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!shieldRef.current || reducedMotion) return;

    const time = clock.getElapsedTime();

    shieldRef.current.rotation.y =
      Math.sin(time * 0.8) * 0.3;

    shieldRef.current.position.y =
      1.42 + Math.sin(time * 1.5) * 0.04;
  });

  return (
    <group>
      <BuildingPlatform width={1.15} depth={1.15} />

      <group position={[0, 0.2, 0]}>
        <GlassBuilding
          width={1.05}
          depth={1.05}
          height={1.05}
          floors={5}
          color="#397dc3"
        />

        {/* Reinforced architectural corners */}
        {[-1, 1].map((x) =>
          [-1, 1].map((z) => (
            <mesh
              key={`${x}-${z}`}
              position={[x * 0.5, 0.52, z * 0.5]}
            >
              <boxGeometry args={[0.07, 1.08, 0.07]} />
              <MetalMaterial color={COLORS.accent} />
            </mesh>
          ))
        )}

        {/* Rooftop security beacon */}
        <group
          ref={shieldRef}
          position={[0, 1.42, 0]}
        >
          <mesh rotation={[Math.PI / 2, 0, Math.PI / 6]}>
            <cylinderGeometry args={[0.3, 0.3, 0.07, 6]} />
            <MetalMaterial color={COLORS.primary} />
          </mesh>

          <mesh position={[0, 0, 0.045]}>
            <circleGeometry args={[0.23, 6]} />
            <EnergyMaterial intensity={1.2} />
          </mesh>

          {/* Security check mark */}
          <mesh
            position={[-0.065, -0.015, 0.06]}
            rotation={[0, 0, -Math.PI / 4]}
          >
            <boxGeometry args={[0.13, 0.035, 0.025]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>

          <mesh
            position={[0.045, 0.035, 0.06]}
            rotation={[0, 0, Math.PI / 4]}
          >
            <boxGeometry args={[0.22, 0.035, 0.025]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

// ==========================================
// ANIMATED DATA CONNECTIONS
// ==========================================

function DataConnection({
  start,
  end,
  progress,
  reducedMotion,
  offset = 0,
}: {
  start: Vector3;
  end: Vector3;
  progress: number;
  reducedMotion: boolean;
  offset?: number;
}) {
  const packetRef = useRef<THREE.Mesh>(null);
  const materialRef =
    useRef<THREE.MeshStandardMaterial>(null);

  const from = new THREE.Vector3(...start);
  const to = new THREE.Vector3(...end);

  const direction = to.clone().sub(from);
  const length = direction.length();

  const midpoint = from
    .clone()
    .add(to)
    .multiplyScalar(0.5);

  const quaternion = new THREE.Quaternion()
    .setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    );

  useFrame(({ clock }) => {
    const activation = reducedMotion
      ? 1
      : smoothStep(0.3, 0.7, progress);

    if (materialRef.current) {
      materialRef.current.emissiveIntensity =
        0.2 + activation * 2;
    }

    if (!packetRef.current) return;

    packetRef.current.visible = activation > 0.1;

    const time = clock.getElapsedTime();

    const t = reducedMotion
      ? 0.5
      : (time * 0.45 + offset) % 1;

    packetRef.current.position.lerpVectors(
      from,
      to,
      t
    );
  });

  return (
    <group>
      {/* Recessed circuit pathway */}
      <mesh
        position={midpoint}
        quaternion={quaternion}
      >
        <cylinderGeometry
          args={[0.055, 0.055, length, 8]}
        />
        <MetalMaterial color="#a8c4df" />
      </mesh>

      {/* Illuminated circuit line */}
      <mesh
        position={[
          midpoint.x,
          midpoint.y + 0.018,
          midpoint.z,
        ]}
        quaternion={quaternion}
      >
        <cylinderGeometry
          args={[0.018, 0.018, length, 8]}
        />

        <meshStandardMaterial
          ref={materialRef}
          color={COLORS.energy}
          emissive={COLORS.primary}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Moving data packet */}
      <mesh ref={packetRef} position={start}>
        <sphereGeometry args={[0.045, 12, 12]} />

        <meshBasicMaterial color="#d7f7ff" />
      </mesh>
    </group>
  );
}

// ==========================================
// SCROLL-CONTROLLED BUILDING CONSTRUCTION
// ==========================================

function AnimatedBuilding({
  position,
  start,
  end,
  progress,
  reducedMotion,
  children,
}: {
  position: Vector3;
  start: number;
  end: number;
  progress: number;
  reducedMotion: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const group = groupRef.current;

    const amount = reducedMotion
      ? 1
      : smoothStep(start, end, progress);

    const targetScale = 0.001 + amount * 0.999;

    group.scale.y = reducedMotion
      ? 1
      : THREE.MathUtils.damp(
          group.scale.y,
          targetScale,
          6,
          delta
        );

    group.visible = reducedMotion || amount > 0.005;
  });

  return (
    <group
      ref={groupRef}
      position={position}
      scale={[1, reducedMotion ? 1 : 0.001, 1]}
    >
      {children}
    </group>
  );
}

// ==========================================
// SMALL ARCHITECTURAL DETAILS
// ==========================================

function CampusDetails() {
  return (
    <group>
      {/* Small perimeter bollards */}
      {Array.from({ length: 8 }, (_, i) => {
        const x = -2.1 + i * 0.6;

        return (
          <group key={i}>
            {[-1, 1].map((side) => (
              <group
                key={side}
                position={[x, 0.12, side * 2.45]}
              >
                <mesh position={[0, 0.08, 0]}>
                  <cylinderGeometry
                    args={[0.025, 0.035, 0.16, 8]}
                  />
                  <MetalMaterial color={COLORS.silver} />
                </mesh>

                <mesh position={[0, 0.17, 0]}>
                  <sphereGeometry args={[0.027, 8, 8]} />
                  <EnergyMaterial intensity={1} />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}

      {/* Minimal landscaped planters */}
      {[
        [-2.1, 0],
        [2.1, 0],
        [0, -2.1],
        [0, 2.1],
      ].map(([x, z], i) => (
        <group
          key={i}
          position={[x, 0.1, z]}
        >
          <RoundedBox
            args={[0.28, 0.08, 0.28]}
            radius={0.04}
            smoothness={3}
          >
            <MetalMaterial color={COLORS.white} />
          </RoundedBox>

          <mesh position={[0, 0.12, 0]}>
            <icosahedronGeometry args={[0.12, 1]} />

            <meshStandardMaterial
              color="#75a9c9"
              roughness={0.8}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ==========================================
// MAIN DIGITAL INFRASTRUCTURE MODEL
// ==========================================

export default function EngineeringModel({
  progress = 0,
  reducedMotion = false,
}: EngineeringModelProps) {
  const campusRef = useRef<THREE.Group>(null);

  const p = THREE.MathUtils.clamp(
    progress,
    0,
    1
  );

  useFrame(({ clock }, delta) => {
    if (!campusRef.current) return;

    const campus = campusRef.current;

    const targetRotation = reducedMotion
      ? 0
      : p * Math.PI * 0.65;

    campus.rotation.y = reducedMotion
      ? targetRotation
      : THREE.MathUtils.damp(
          campus.rotation.y,
          targetRotation,
          3,
          delta
        );

    campus.position.y = reducedMotion
      ? -1
      : -1 + Math.sin(
          clock.getElapsedTime() * 0.7
        ) * 0.025;
  });

  return (
    <group
      ref={campusRef}
      position={[0, -1, 0]}
      scale={0.85}
    >
      {/* Main campus foundation */}
      <CampusFoundation />

      {/* Central Dara Nexus headquarters */}
      <AnimatedBuilding
        position={[0, 0.08, 0]}
        start={-0.2}
        end={0.2}
        progress={p}
        reducedMotion={reducedMotion}
      >
        <Headquarters />
      </AnimatedBuilding>

      {/* Cloud and data center */}
      <AnimatedBuilding
        position={[-1.65, 0.08, -1.65]}
        start={0.15}
        end={0.35}
        progress={p}
        reducedMotion={reducedMotion}
      >
        <CloudCenter />
      </AnimatedBuilding>

      {/* AI innovation center */}
      <AnimatedBuilding
        position={[1.65, 0.08, -1.65]}
        start={0.22}
        end={0.43}
        progress={p}
        reducedMotion={reducedMotion}
      >
        <InnovationCenter
          reducedMotion={reducedMotion}
        />
      </AnimatedBuilding>

      {/* Software engineering center */}
      <AnimatedBuilding
        position={[-1.65, 0.08, 1.65]}
        start={0.4}
        end={0.6}
        progress={p}
        reducedMotion={reducedMotion}
      >
        <SoftwareCenter />
      </AnimatedBuilding>

      {/* Cybersecurity center */}
      <AnimatedBuilding
        position={[1.65, 0.08, 1.65]}
        start={0.48}
        end={0.68}
        progress={p}
        reducedMotion={reducedMotion}
      >
        <SecurityCenter
          reducedMotion={reducedMotion}
        />
      </AnimatedBuilding>

      {/* Connected infrastructure pathways */}
      {[
        [-1.65, 0.09, -1.65],
        [1.65, 0.09, -1.65],
        [-1.65, 0.09, 1.65],
        [1.65, 0.09, 1.65],
      ].map((end, i) => (
        <DataConnection
          key={i}
          start={[0, 0.09, 0]}
          end={end as Vector3}
          progress={p}
          reducedMotion={reducedMotion}
          offset={i * 0.25}
        />
      ))}

      {/* Peripheral architectural details */}
      <CampusDetails />
    </group>
  );
}
