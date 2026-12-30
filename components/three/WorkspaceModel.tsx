
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

// ==========================================
// BRAND COLORS
// ==========================================

const COLORS = {
  primary: "#0069c8",
  accent: "#29236c",
  white: "#f5f8ff",
  silver: "#b7c8df",
  dark: "#142440",
  screen: "#081b36",
  energy: "#42cfff",
  glass: "#85c9ff",
};

type Position = [number, number, number];

type WorkspaceProps = {
  reducedMotion?: boolean;
};

// ==========================================
// MATERIALS
// ==========================================

function WhiteMaterial() {
  return (
    <meshPhysicalMaterial
      color={COLORS.white}
      metalness={0.25}
      roughness={0.25}
      clearcoat={1}
    />
  );
}

function MetalMaterial() {
  return (
    <meshPhysicalMaterial
      color={COLORS.silver}
      metalness={0.8}
      roughness={0.22}
      clearcoat={1}
    />
  );
}

function DarkMaterial() {
  return (
    <meshStandardMaterial
      color={COLORS.dark}
      metalness={0.55}
      roughness={0.3}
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
// ARCHITECTURAL FOUNDATION
// ==========================================

function Foundation() {
  return (
    <group>
      {/* Main architectural platform */}
      <RoundedBox
        args={[5.5, 0.24, 4.5]}
        radius={0.12}
        smoothness={4}
        position={[0, -0.15, 0]}
      >
        <MetalMaterial />
      </RoundedBox>

      {/* Illuminated middle layer */}
      <RoundedBox
        args={[5.4, 0.045, 4.4]}
        radius={0.1}
        smoothness={3}
        position={[0, -0.015, 0]}
      >
        <EnergyMaterial intensity={1.2} />
      </RoundedBox>

      {/* White floor */}
      <RoundedBox
        args={[5.35, 0.12, 4.35]}
        radius={0.1}
        smoothness={4}
        position={[0, 0.065, 0]}
      >
        <WhiteMaterial />
      </RoundedBox>

      {/* Architectural floor grid */}
      {Array.from({ length: 11 }, (_, i) => (
        <mesh
          key={`grid-x-${i}`}
          position={[
            -2.5 + i * 0.5,
            0.127,
            0,
          ]}
        >
          <boxGeometry args={[0.008, 0.002, 4.1]} />

          <meshStandardMaterial
            color="#b8cce4"
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}

      {Array.from({ length: 9 }, (_, i) => (
        <mesh
          key={`grid-z-${i}`}
          position={[
            0,
            0.128,
            -2 + i * 0.5,
          ]}
        >
          <boxGeometry args={[5.1, 0.002, 0.008]} />

          <meshStandardMaterial
            color="#b8cce4"
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}

      {/* Front illuminated strip */}
      <RoundedBox
        args={[4.9, 0.025, 0.025]}
        radius={0.01}
        smoothness={2}
        position={[0, 0.025, 2.21]}
      >
        <EnergyMaterial />
      </RoundedBox>
    </group>
  );
}

// ==========================================
// ENGINEERING DESK
// ==========================================

function EngineeringDesk() {
  return (
    <group position={[0, 0.13, -0.15]}>
      {/* Desktop */}
      <RoundedBox
        args={[3.35, 0.12, 1.45]}
        radius={0.065}
        smoothness={4}
        position={[0, 0.98, 0]}
      >
        <WhiteMaterial />
      </RoundedBox>

      {/* Metallic underside */}
      <RoundedBox
        args={[3.25, 0.045, 1.35]}
        radius={0.035}
        smoothness={3}
        position={[0, 0.9, 0]}
      >
        <MetalMaterial />
      </RoundedBox>

      {/* Desk legs */}
      {[-1.35, 1.35].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <RoundedBox
            args={[0.13, 0.88, 0.12]}
            radius={0.025}
            smoothness={3}
            position={[0, 0.45, 0]}
          >
            <MetalMaterial />
          </RoundedBox>

          <RoundedBox
            args={[0.2, 0.07, 1.15]}
            radius={0.03}
            smoothness={3}
            position={[0, 0.045, 0]}
          >
            <DarkMaterial />
          </RoundedBox>
        </group>
      ))}

      {/* Front blue lighting */}
      <RoundedBox
        args={[3.05, 0.018, 0.025]}
        radius={0.008}
        smoothness={2}
        position={[0, 0.96, 0.73]}
      >
        <EnergyMaterial />
      </RoundedBox>
    </group>
  );
}

// ==========================================
// MONITOR SCREEN CONTENT
// ==========================================

function CodeScreen() {
  return (
    <group>
      {Array.from({ length: 10 }, (_, i) => {
        const width =
          0.18 + ((i * 7) % 10) * 0.045;

        return (
          <group
            key={i}
            position={[
              -0.38,
              0.19 - i * 0.039,
              0,
            ]}
          >
            {/* Line number */}
            <mesh position={[0, 0, 0]}>
              <planeGeometry args={[0.025, 0.009]} />

              <meshBasicMaterial color="#52749b" />
            </mesh>

            {/* Code line */}
            <mesh
              position={[
                0.07 + width / 2,
                0,
                0,
              ]}
            >
              <planeGeometry args={[width, 0.012]} />

              <meshBasicMaterial
                color={
                  i % 3 === 0
                    ? "#bbaaff"
                    : i % 3 === 1
                      ? "#42cfff"
                      : "#78e6c2"
                }
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function AnalyticsScreen() {
  return (
    <group>
      {/* Dashboard header */}
      <mesh position={[0, 0.18, 0]}>
        <planeGeometry args={[0.72, 0.045]} />
        <meshBasicMaterial color="#204d82" />
      </mesh>

      {/* Analytics bars */}
      {[0.1, 0.18, 0.14, 0.25, 0.21, 0.31, 0.28].map(
        (height, index) => (
          <mesh
            key={index}
            position={[
              -0.3 + index * 0.1,
              -0.2 + height / 2,
              0,
            ]}
          >
            <planeGeometry args={[0.06, height]} />

            <meshBasicMaterial
              color={
                index % 2 === 0
                  ? COLORS.primary
                  : COLORS.energy
              }
            />
          </mesh>
        )
      )}
    </group>
  );
}

function ArchitectureScreen() {
  const nodes: Position[] = [
    [0, 0.12, 0],
    [-0.28, -0.1, 0],
    [0, -0.1, 0],
    [0.28, -0.1, 0],
  ];

  return (
    <group>
      {/* Network connections */}
      {[-0.28, 0, 0.28].map((x) => (
        <group key={x}>
          <mesh position={[x / 2, 0.02, 0]}>
            <planeGeometry
              args={[Math.abs(x) + 0.01, 0.009]}
            />

            <meshBasicMaterial color="#397cb9" />
          </mesh>

          <mesh position={[x, -0.04, 0]}>
            <planeGeometry args={[0.009, 0.12]} />
            <meshBasicMaterial color="#397cb9" />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 0.07, 0]}>
        <planeGeometry args={[0.009, 0.1]} />
        <meshBasicMaterial color="#397cb9" />
      </mesh>

      {/* System nodes */}
      {nodes.map((position, index) => (
        <RoundedBox
          key={index}
          args={[0.15, 0.09, 0.008]}
          radius={0.01}
          smoothness={2}
          position={position}
        >
          <meshBasicMaterial
            color={
              index === 0
                ? COLORS.energy
                : COLORS.primary
            }
          />
        </RoundedBox>
      ))}
    </group>
  );
}

// ==========================================
// DEVELOPER MONITOR
// ==========================================

function Monitor({
  position,
  rotation = 0,
  type,
}: {
  position: Position;
  rotation?: number;
  type: "code" | "analytics" | "architecture";
}) {
  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
    >
      {/* Monitor base */}
      <RoundedBox
        args={[0.36, 0.035, 0.24]}
        radius={0.025}
        smoothness={3}
        position={[0, 0.025, 0]}
      >
        <MetalMaterial />
      </RoundedBox>

      {/* Monitor stand */}
      <RoundedBox
        args={[0.065, 0.24, 0.065]}
        radius={0.015}
        smoothness={3}
        position={[0, 0.15, 0]}
      >
        <MetalMaterial />
      </RoundedBox>

      {/* Monitor display */}
      <group position={[0, 0.49, 0]}>
        {/* Outer housing */}
        <RoundedBox
          args={[1.03, 0.64, 0.065]}
          radius={0.035}
          smoothness={4}
        >
          <DarkMaterial />
        </RoundedBox>

        {/* Screen background */}
        <RoundedBox
          args={[0.96, 0.56, 0.012]}
          radius={0.02}
          smoothness={3}
          position={[0, 0.015, 0.039]}
        >
          <meshBasicMaterial
            color={COLORS.screen}
          />
        </RoundedBox>

        {/* Digital content */}
        <group position={[0, 0.01, 0.049]}>
          {type === "code" && <CodeScreen />}

          {type === "analytics" && (
            <AnalyticsScreen />
          )}

          {type === "architecture" && (
            <ArchitectureScreen />
          )}
        </group>

        {/* Monitor status light */}
        <mesh position={[0.43, -0.295, 0.04]}>
          <sphereGeometry args={[0.009, 8, 8]} />
          <EnergyMaterial />
        </mesh>
      </group>
    </group>
  );
}

// ==========================================
// KEYBOARD AND MOUSE
// ==========================================

function DeskAccessories() {
  return (
    <group position={[0, 1.18, 0.27]}>
      {/* Keyboard base */}
      <RoundedBox
        args={[0.85, 0.045, 0.31]}
        radius={0.025}
        smoothness={3}
      >
        <DarkMaterial />
      </RoundedBox>

      {/* Keyboard keys */}
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 12 }, (_, col) => (
          <RoundedBox
            key={`${row}-${col}`}
            args={[0.052, 0.018, 0.052]}
            radius={0.007}
            smoothness={1}
            position={[
              -0.36 + col * 0.065,
              0.03,
              -0.105 + row * 0.07,
            ]}
          >
            <meshStandardMaterial
              color={
                (row + col) % 7 === 0
                  ? COLORS.primary
                  : "#344b6c"
              }
              roughness={0.4}
            />
          </RoundedBox>
        ))
      )}

      {/* Mouse pad */}
      <RoundedBox
        args={[0.4, 0.012, 0.35]}
        radius={0.035}
        smoothness={3}
        position={[0.78, -0.02, 0]}
      >
        <DarkMaterial />
      </RoundedBox>

      {/* Mouse */}
      <RoundedBox
        args={[0.16, 0.075, 0.25]}
        radius={0.035}
        smoothness={4}
        position={[0.78, 0.025, 0]}
      >
        <WhiteMaterial />
      </RoundedBox>

      {/* Mouse scroll wheel */}
      <RoundedBox
        args={[0.022, 0.012, 0.055]}
        radius={0.008}
        smoothness={2}
        position={[0.78, 0.066, -0.04]}
      >
        <DarkMaterial />
      </RoundedBox>
    </group>
  );
}

// ==========================================
// SERVER INFRASTRUCTURE
// ==========================================

function ServerRack({
  position,
  reducedMotion = false,
}: {
  position: Position;
  reducedMotion?: boolean;
}) {
  const lightsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!lightsRef.current || reducedMotion) return;

    const time = clock.elapsedTime;

    lightsRef.current.children.forEach(
      (child, index) => {
        child.scale.setScalar(
          0.85 +
            Math.sin(time * 3 + index * 0.7) * 0.15
        );
      }
    );
  });

  return (
    <group position={position}>
      {/* Server enclosure */}
      <RoundedBox
        args={[0.66, 1.72, 0.62]}
        radius={0.055}
        smoothness={4}
        position={[0, 0.86, 0]}
      >
        <DarkMaterial />
      </RoundedBox>

      {/* Side panels */}
      {[-0.34, 0.34].map((x) => (
        <RoundedBox
          key={x}
          args={[0.035, 1.64, 0.59]}
          radius={0.015}
          smoothness={2}
          position={[x, 0.86, 0]}
        >
          <MetalMaterial />
        </RoundedBox>
      ))}

      {/* Individual server units */}
      {Array.from({ length: 9 }, (_, i) => (
        <group
          key={i}
          position={[
            0,
            0.16 + i * 0.165,
            0.32,
          ]}
        >
          <RoundedBox
            args={[0.54, 0.125, 0.045]}
            radius={0.012}
            smoothness={2}
          >
            <meshStandardMaterial
              color="#263c5b"
              metalness={0.6}
              roughness={0.35}
            />
          </RoundedBox>

          {/* Ventilation slots */}
          {Array.from({ length: 5 }, (_, j) => (
            <mesh
              key={j}
              position={[
                -0.2 + j * 0.055,
                0,
                0.027,
              ]}
            >
              <boxGeometry
                args={[0.032, 0.025, 0.008]}
              />

              <meshStandardMaterial
                color="#09152a"
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Animated server lights */}
      <group ref={lightsRef}>
        {Array.from({ length: 9 }, (_, i) => (
          <mesh
            key={i}
            position={[
              0.21,
              0.16 + i * 0.165,
              0.35,
            ]}
          >
            <sphereGeometry args={[0.015, 8, 8]} />

            <EnergyMaterial intensity={2} />
          </mesh>
        ))}
      </group>

      {/* Top lighting strip */}
      <RoundedBox
        args={[0.55, 0.02, 0.025]}
        radius={0.008}
        smoothness={2}
        position={[0, 1.67, 0.32]}
      >
        <EnergyMaterial />
      </RoundedBox>
    </group>
  );
}

// ==========================================
// ERGONOMIC ENGINEERING CHAIR
// ==========================================

function EngineeringChair() {
  return (
    <group position={[0, 0.13, 1.18]}>
      {/* Chair seat */}
      <RoundedBox
        args={[0.65, 0.14, 0.6]}
        radius={0.065}
        smoothness={4}
        position={[0, 0.65, 0]}
      >
        <DarkMaterial />
      </RoundedBox>

      {/* Chair backrest */}
      <RoundedBox
        args={[0.63, 0.72, 0.13]}
        radius={0.065}
        smoothness={4}
        position={[0, 1.04, 0.28]}
        rotation={[-0.1, 0, 0]}
      >
        <DarkMaterial />
      </RoundedBox>

      {/* Backrest accent */}
      <RoundedBox
        args={[0.5, 0.57, 0.025]}
        radius={0.035}
        smoothness={3}
        position={[0, 1.04, 0.36]}
        rotation={[-0.1, 0, 0]}
      >
        <meshPhysicalMaterial
          color={COLORS.primary}
          metalness={0.5}
          roughness={0.35}
          clearcoat={1}
        />
      </RoundedBox>

      {/* Armrests */}
      {[-0.38, 0.38].map((x) => (
        <group key={x}>
          <RoundedBox
            args={[0.055, 0.24, 0.055]}
            radius={0.015}
            smoothness={2}
            position={[x, 0.78, 0]}
          >
            <MetalMaterial />
          </RoundedBox>

          <RoundedBox
            args={[0.12, 0.065, 0.4]}
            radius={0.025}
            smoothness={3}
            position={[x, 0.92, 0]}
          >
            <DarkMaterial />
          </RoundedBox>
        </group>
      ))}

      {/* Hydraulic support */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry
          args={[0.045, 0.065, 0.5, 16]}
        />

        <MetalMaterial />
      </mesh>

      {/* Five-point base */}
      {Array.from({ length: 5 }, (_, i) => (
        <group
          key={i}
          rotation={[
            0,
            (i / 5) * Math.PI * 2,
            0,
          ]}
        >
          <RoundedBox
            args={[0.075, 0.06, 0.42]}
            radius={0.02}
            smoothness={2}
            position={[0, 0.1, 0.2]}
          >
            <MetalMaterial />
          </RoundedBox>

          <mesh
            position={[0, 0.055, 0.4]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry
              args={[0.055, 0.055, 0.07, 12]}
            />

            <DarkMaterial />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ==========================================
// FLOATING DIGITAL INTERFACE
// ==========================================

function FloatingInterface({
  position,
  type,
  reducedMotion = false,
}: {
  position: Position;
  type: "analytics" | "architecture";
  reducedMotion?: boolean;
}) {
  const panelRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!panelRef.current || reducedMotion) return;

    const time = clock.elapsedTime;

    panelRef.current.position.y =
      position[1] +
      Math.sin(time * 1.2 + position[0]) * 0.07;

    panelRef.current.rotation.y =
      Math.sin(time * 0.7) * 0.08;
  });

  return (
    <group ref={panelRef} position={position}>
      {/* Transparent glass panel */}
      <RoundedBox
        args={[1.15, 0.75, 0.025]}
        radius={0.055}
        smoothness={4}
      >
        <meshPhysicalMaterial
          color={COLORS.glass}
          transparent
          opacity={0.2}
          metalness={0.1}
          roughness={0.15}
          clearcoat={1}
          depthWrite={false}
        />
      </RoundedBox>

      {/* Illuminated frame */}
      {[-0.55, 0.55].map((x) => (
        <mesh
          key={x}
          position={[x, 0, 0.025]}
        >
          <boxGeometry
            args={[0.012, 0.65, 0.012]}
          />

          <EnergyMaterial intensity={1} />
        </mesh>
      ))}

      {[-0.35, 0.35].map((y) => (
        <mesh
          key={y}
          position={[0, y, 0.025]}
        >
          <boxGeometry
            args={[1.05, 0.012, 0.012]}
          />

          <EnergyMaterial intensity={1} />
        </mesh>
      ))}

      <group
        position={[0, 0, 0.035]}
        scale={1.1}
      >
        {type === "analytics" ? (
          <AnalyticsScreen />
        ) : (
          <ArchitectureScreen />
        )}
      </group>
    </group>
  );
}

// ==========================================
// ANIMATED FLOOR DATA CONNECTION
// ==========================================

function DataPath({
  from,
  to,
  reducedMotion = false,
}: {
  from: Position;
  to: Position;
  reducedMotion?: boolean;
}) {
  const packetRef = useRef<THREE.Mesh>(null);

  const start = new THREE.Vector3(...from);
  const end = new THREE.Vector3(...to);

  const direction = end.clone().sub(start);

  const midpoint = start
    .clone()
    .add(end)
    .multiplyScalar(0.5);

  const quaternion = new THREE.Quaternion()
    .setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    );

  useFrame(({ clock }) => {
    if (!packetRef.current || reducedMotion) return;

    const progress =
      (clock.elapsedTime * 0.45) % 1;

    packetRef.current.position.lerpVectors(
      start,
      end,
      progress
    );
  });

  return (
    <group>
      <mesh
        position={midpoint}
        quaternion={quaternion}
      >
        <cylinderGeometry
          args={[
            0.009,
            0.009,
            direction.length(),
            8,
          ]}
        />

        <meshStandardMaterial
          color={COLORS.primary}
          transparent
          opacity={0.45}
          emissive={COLORS.primary}
          emissiveIntensity={0.5}
        />
      </mesh>

      <mesh ref={packetRef} position={from}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <EnergyMaterial intensity={2.5} />
      </mesh>
    </group>
  );
}

// ==========================================
// MAIN ENGINEERING WORKSPACE
// ==========================================

export default function WorkspaceModel({
  reducedMotion = false,
}: WorkspaceProps) {
  const workspaceRef = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    if (!workspaceRef.current || reducedMotion) return;

    const time = clock.elapsedTime;

    workspaceRef.current.rotation.y =
      THREE.MathUtils.damp(
        workspaceRef.current.rotation.y,
        Math.sin(time * 0.35) * 0.08,
        3,
        delta
      );
  });

  return (
    <group
      ref={workspaceRef}
      position={[0, -0.9, 0]}
      scale={0.9}
    >
      <Foundation />

      <EngineeringDesk />

      {/* Three-monitor engineering setup */}
      <Monitor
        position={[-1.02, 1.18, -0.48]}
        rotation={0.3}
        type="code"
      />

      <Monitor
        position={[0, 1.18, -0.65]}
        type="analytics"
      />

      <Monitor
        position={[1.02, 1.18, -0.48]}
        rotation={-0.3}
        type="architecture"
      />

      <DeskAccessories />

      <EngineeringChair />

      {/* Infrastructure servers */}
      <ServerRack
        position={[-2.18, 0.13, -1.3]}
        reducedMotion={reducedMotion}
      />

      <ServerRack
        position={[2.18, 0.13, -1.3]}
        reducedMotion={reducedMotion}
      />

      {/* Floating holographic interfaces */}
      <FloatingInterface
        position={[-1.3, 2.55, -1.05]}
        type="architecture"
        reducedMotion={reducedMotion}
      />

      <FloatingInterface
        position={[1.3, 2.7, -1.05]}
        type="analytics"
        reducedMotion={reducedMotion}
      />

      {/* Animated floor connectivity */}
      <DataPath
        from={[-2.18, 0.14, -0.9]}
        to={[-2.18, 0.14, 1.5]}
        reducedMotion={reducedMotion}
      />

      <DataPath
        from={[-2.18, 0.14, 1.5]}
        to={[2.18, 0.14, 1.5]}
        reducedMotion={reducedMotion}
      />

      <DataPath
        from={[2.18, 0.14, 1.5]}
        to={[2.18, 0.14, -0.9]}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
