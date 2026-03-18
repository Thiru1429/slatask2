import { useRef } from "react";
import { useCarStore } from "../store/useCarStore";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  PAINT_COLORS, PAINT_FINISHES, WHEEL_DESIGNS, WHEEL_COLORS,
  GLASS_TYPES, SPOILER_STYLES, EXHAUST_STYLES, MIRROR_COLORS,
  ROOF_TYPES, LIGHT_TYPES, DOOR_HANDLES,
} from "../data/config";

const find = (arr, id) => arr.find((x) => x.id === id) || arr[0];

/* ── Wheel spoke component ── */
const WheelSpokes = ({ design, rimMat }) => {
  const d  = find(WHEEL_DESIGNS, design);
  const n  = d.spokes;
  const spokeLen = 0.18;
  const spokeW   = design === "classic" ? 0.055 : 0.028;
  const spokes = [];
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2;
    spokes.push(
      <mesh
        key={i}
        material={rimMat}
        position={[Math.sin(angle) * spokeLen, Math.cos(angle) * spokeLen, 0]}
        rotation={[0, 0, -angle]}
      >
        <boxGeometry args={[spokeW, spokeLen * 1.9, 0.025]} />
      </mesh>
    );
  }
  return <>{spokes}</>;
};

/* ── Single wheel ── */
const Wheel = ({ position, design, wColor }) => {
  const wc = find(WHEEL_COLORS, wColor);
  const tireMat = new THREE.MeshPhysicalMaterial({ color: "#151515", roughness: 0.85, metalness: 0 });
  const rimMat  = new THREE.MeshPhysicalMaterial({ color: wc.hex, roughness: 0.25, metalness: 0.9, clearcoat: 1 });
  const hubMat  = new THREE.MeshPhysicalMaterial({ color: "#111", roughness: 0.5, metalness: 0.8 });

  return (
    <group position={position}>
      <mesh material={tireMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.22, 32]} />
      </mesh>
      <mesh material={rimMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.235, 32]} />
      </mesh>
      <group rotation={[Math.PI / 2, 0, 0]}>
        <WheelSpokes design={design} rimMat={rimMat} />
      </group>
      <mesh material={hubMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.25, 12]} />
      </mesh>
    </group>
  );
};

const CarModel = () => {
  const groupRef = useRef();
  const s = useCarStore();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(clock.elapsedTime * 0.9) * 0.025;
    }
  });

  // ── Resolve materials from store ──
  const pc = find(PAINT_COLORS,   s.paintColor);
  const pf = find(PAINT_FINISHES, s.paintFinish);
  const gt = find(GLASS_TYPES,    s.glassType);
  const lt = find(LIGHT_TYPES,    s.lightType);
  const mc = find(MIRROR_COLORS,  s.mirrorColor);
  const dh = find(DOOR_HANDLES,   s.doorHandle);

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color:            pc.hex,
    roughness:        pf.roughness,
    metalness:        pf.metalness,
    clearcoat:        pf.clearcoat ?? 0,
    clearcoatRoughness: 0.05,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color:       s.glassTint === "blue" ? "#1a3a7a" : s.glassTint === "bronze" ? "#6b4c2a" : s.glassTint === "green" ? "#1a4a2a" : "#2a2a2a",
    transmission: s.glassVisible ? 1 : 0,
    transparent:  true,
    opacity:      gt.opacity,
    roughness:    0.05,
    metalness:    0,
    envMapIntensity: 1,
  });

  const darkMat = new THREE.MeshPhysicalMaterial({ color: "#0a0a0a", roughness: 0.6, metalness: 0.5 });

  const mirrorMat = new THREE.MeshPhysicalMaterial({
    color:    mc.hex ?? pc.hex,
    roughness: mc.id === "carbon" ? 0.7 : 0.1,
    metalness: mc.id === "carbon" ? 0.2 : 0.9,
    clearcoat: mc.id === "chrome" ? 1 : 0.3,
  });

  const handleMat = new THREE.MeshPhysicalMaterial({
    color:     dh.hex ?? pc.hex,
    roughness: 0.1,
    metalness: 0.9,
    clearcoat: 1,
  });

  const headlightMat = new THREE.MeshPhysicalMaterial({
    color:            "#ffffee",
    emissive:         "#ffee88",
    emissiveIntensity: s.lightsVisible ? lt.intensity : 0,
    roughness: 0.05,
    metalness: 0.1,
  });

  const taillightMat = new THREE.MeshPhysicalMaterial({
    color:            "#ff1100",
    emissive:         "#cc0000",
    emissiveIntensity: s.lightsVisible ? lt.intensity * 0.7 : 0,
    roughness: 0.05,
  });

  // ── Roof ──
  const showRoofGlass = s.roofType === "panoramic" || s.roofType === "sunroof";
  const showRoof      = s.roofType !== "open";

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={0.9}>
      {/* ── Main body ── */}
      <mesh material={bodyMat} position={[0, 0.1, 0]}>
        <boxGeometry args={[2.85, 0.52, 1.36]} />
      </mesh>

      {/* ── Cabin ── */}
      {showRoof && (
        <mesh material={bodyMat} position={[0, 0.5, 0]}>
          <boxGeometry args={[1.55, 0.42, 1.22]} />
        </mesh>
      )}

      {/* ── Panoramic / Sunroof glass ── */}
      {showRoofGlass && s.glassVisible && (
        <mesh material={glassMat} position={[0.05, 0.735, 0]}>
          <boxGeometry args={[s.roofType === "panoramic" ? 1.3 : 0.7, 0.02, 1.05]} />
        </mesh>
      )}

      {/* ── Hood ── */}
      <mesh material={bodyMat} position={[1.0, 0.4, 0]}>
        <boxGeometry args={[0.82, 0.07, 1.36]} />
      </mesh>

      {/* ── Windshield ── */}
      {s.glassVisible && (
        <mesh material={glassMat} position={[0.77, 0.57, 0]} rotation={[0, 0, -Math.PI / 5]}>
          <boxGeometry args={[0.58, 0.46, 1.16]} />
        </mesh>
      )}

      {/* ── Rear window ── */}
      {s.glassVisible && (
        <mesh material={glassMat} position={[-0.77, 0.57, 0]} rotation={[0, 0, Math.PI / 5]}>
          <boxGeometry args={[0.58, 0.46, 1.16]} />
        </mesh>
      )}

      {/* ── Side windows ── */}
      {s.glassVisible && (
        <>
          <mesh material={glassMat} position={[0.1, 0.59, 0.62]}>
            <boxGeometry args={[1.0, 0.33, 0.02]} />
          </mesh>
          <mesh material={glassMat} position={[0.1, 0.59, -0.62]}>
            <boxGeometry args={[1.0, 0.33, 0.02]} />
          </mesh>
        </>
      )}

      {/* ── Door panel lines ── */}
      {s.doorsVisible && (
        <>
          <mesh material={darkMat} position={[0.25, 0.08, 0.685]}>
            <boxGeometry args={[1.6, 0.01, 0.005]} />
          </mesh>
          <mesh material={darkMat} position={[0.25, 0.08, -0.685]}>
            <boxGeometry args={[1.6, 0.01, 0.005]} />
          </mesh>
          {/* ── Door handles ── */}
          <mesh material={handleMat} position={[0.22, 0.17, 0.695]}>
            <boxGeometry args={[0.22, 0.04, 0.015]} />
          </mesh>
          <mesh material={handleMat} position={[0.22, 0.17, -0.695]}>
            <boxGeometry args={[0.22, 0.04, 0.015]} />
          </mesh>
        </>
      )}

      {/* ── Side mirrors ── */}
      {s.mirrorsVisible && (
        <>
          <mesh material={mirrorMat} position={[0.85, 0.44, 0.72]}>
            <boxGeometry args={[0.18, 0.1, 0.06]} />
          </mesh>
          <mesh material={mirrorMat} position={[0.85, 0.44, -0.72]}>
            <boxGeometry args={[0.18, 0.1, 0.06]} />
          </mesh>
        </>
      )}

      {/* ── Headlights ── */}
      {s.lightsVisible && (
        <>
          <mesh material={headlightMat} position={[1.44, 0.02,  0.42]}>
            <boxGeometry args={[0.04, 0.1, 0.24]} />
          </mesh>
          <mesh material={headlightMat} position={[1.44, 0.02, -0.42]}>
            <boxGeometry args={[0.04, 0.1, 0.24]} />
          </mesh>
        </>
      )}

      {/* ── Taillights ── */}
      {s.lightsVisible && (
        <>
          <mesh material={taillightMat} position={[-1.44, 0.02,  0.42]}>
            <boxGeometry args={[0.04, 0.1, 0.24]} />
          </mesh>
          <mesh material={taillightMat} position={[-1.44, 0.02, -0.42]}>
            <boxGeometry args={[0.04, 0.1, 0.24]} />
          </mesh>
        </>
      )}

      {/* ── Front bumper ── */}
      <mesh material={bodyMat} position={[1.44, -0.04, 0]}>
        <boxGeometry args={[0.07, 0.32, 1.28]} />
      </mesh>

      {/* ── Rear bumper / diffuser ── */}
      <mesh material={darkMat} position={[-1.44, -0.1, 0]}>
        <boxGeometry args={[0.07, 0.22, 1.28]} />
      </mesh>

      {/* ── Spoiler ── */}
      {s.spoilerVisible && s.spoilerStyle !== "none" && (
        <>
          <mesh material={darkMat} position={[-1.38, 0.38, 0]}>
            <boxGeometry args={[
              0.08,
              s.spoilerStyle === "wing" ? 0.22 : s.spoilerStyle === "ducktail" ? 0.16 : 0.08,
              s.spoilerStyle === "wing" ? 1.5 : 1.38,
            ]} />
          </mesh>
          {s.spoilerStyle === "wing" && (
            <>
              <mesh material={darkMat} position={[-1.38, 0.22, 0.62]}>
                <boxGeometry args={[0.05, 0.22, 0.04]} />
              </mesh>
              <mesh material={darkMat} position={[-1.38, 0.22, -0.62]}>
                <boxGeometry args={[0.05, 0.22, 0.04]} />
              </mesh>
            </>
          )}
        </>
      )}

      {/* ── Side Skirts ── */}
      {s.skirtsVisible && (
        <>
          <mesh
            material={s.skirtStyle === "carbon" ? new THREE.MeshPhysicalMaterial({ color: "#111", roughness: 0.8 }) : darkMat}
            position={[0, -0.18, 0.695]}
          >
            <boxGeometry args={[2.5, s.skirtStyle === "sport" || s.skirtStyle === "aero" ? 0.12 : 0.07, 0.035]} />
          </mesh>
          <mesh
            material={s.skirtStyle === "carbon" ? new THREE.MeshPhysicalMaterial({ color: "#111", roughness: 0.8 }) : darkMat}
            position={[0, -0.18, -0.695]}
          >
            <boxGeometry args={[2.5, s.skirtStyle === "sport" || s.skirtStyle === "aero" ? 0.12 : 0.07, 0.035]} />
          </mesh>
        </>
      )}

      {/* ── Exhaust ── */}
      {s.exhaustVisible && (
        <>
          {(s.exhaustStyle === "single" || s.exhaustStyle === "dual" || s.exhaustStyle === "quad" || s.exhaustStyle === "oval") && (
            <mesh material={new THREE.MeshPhysicalMaterial({ color: "#555", roughness: 0.4, metalness: 1 })} position={[-1.46, -0.2, s.exhaustStyle === "single" ? 0 : -0.28]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.07, 0.07, 0.08, 16]} />
            </mesh>
          )}
          {(s.exhaustStyle === "dual" || s.exhaustStyle === "quad") && (
            <mesh material={new THREE.MeshPhysicalMaterial({ color: "#555", roughness: 0.4, metalness: 1 })} position={[-1.46, -0.2, 0.28]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.07, 0.07, 0.08, 16]} />
            </mesh>
          )}
          {s.exhaustStyle === "quad" && (
            <>
              <mesh material={new THREE.MeshPhysicalMaterial({ color: "#555", roughness: 0.4, metalness: 1 })} position={[-1.46, -0.28, -0.28]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.065, 0.065, 0.08, 16]} />
              </mesh>
              <mesh material={new THREE.MeshPhysicalMaterial({ color: "#555", roughness: 0.4, metalness: 1 })} position={[-1.46, -0.28, 0.28]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.065, 0.065, 0.08, 16]} />
              </mesh>
            </>
          )}
          {s.exhaustStyle === "oval" && (
            <mesh material={new THREE.MeshPhysicalMaterial({ color: "#555", roughness: 0.4, metalness: 1 })} position={[-1.46, -0.2, 0.28]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.09, 0.065, 0.08, 16]} />
            </mesh>
          )}
        </>
      )}

      {/* ── Wheels ── */}
      {s.wheelsVisible && (
        <>
          <Wheel position={[ 0.9, -0.3,  0.73]} design={s.wheelDesign} wColor={s.wheelColor} />
          <Wheel position={[ 0.9, -0.3, -0.73]} design={s.wheelDesign} wColor={s.wheelColor} />
          <Wheel position={[-0.9, -0.3,  0.73]} design={s.wheelDesign} wColor={s.wheelColor} />
          <Wheel position={[-0.9, -0.3, -0.73]} design={s.wheelDesign} wColor={s.wheelColor} />
        </>
      )}
    </group>
  );
};

export default CarModel;