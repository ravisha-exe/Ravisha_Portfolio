"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { useCharacterAnimation } from "@/components/three/hooks/useCharacterAnimation";
import type { CharacterAnimationName } from "@/components/three/types";

/**
 * Refined sculptural stylized representation of Ravisha Rathod based on her
 * uploaded reference sheet and approved natural proportions:
 *   Bust: 37 in | Waist: 32 in | Lower waist: 38 in | Hips: 44 in | Thighs: 27 in
 *
 * Uses smooth LatheGeometry & TubeGeometry forms for natural human proportions,
 * avoiding blocky or cartoonish shapes. Automatically swapped when
 * `public/models/character/ravisha-avatar.glb` is present.
 */

const MAT = {
  skin: "#D9A484",
  skinWarm: "#C98F6E",
  lip: "#B36C5E",
  hair: "#211A16",
  hairMid: "#302620",
  blazer: "#CEBCA6",
  blazerTrim: "#C2AE96",
  shirt: "#91ABC6",
  trousers: "#242220",
  belt: "#1B1816",
  silver: "#D8D4CE",
  watch: "#1B1917",
  sneaker: "#F5EFE6",
  sole: "#E0D7CC",
} as const;

export function ProceduralCharacter({
  reducedMotion,
  state = "idle",
}: {
  reducedMotion: boolean;
  state?: CharacterAnimationName;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);

  useCharacterAnimation({ group: rootRef, reducedMotion, initialState: state });

  // Natural continuous leg profile (thigh 27" tapering gently into tailored straight trousers)
  const legGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, -0.95),
      new THREE.Vector2(0.095, -0.95), // ankle hem
      new THREE.Vector2(0.104, -0.68), // lower calf
      new THREE.Vector2(0.118, -0.45), // calf/knee
      new THREE.Vector2(0.132, -0.24), // mid thigh
      new THREE.Vector2(0.152, -0.02), // upper thigh (27" fullness)
      new THREE.Vector2(0.01, 0.02),
    ];
    const g = new THREE.LatheGeometry(pts, 28);
    g.scale(0.96, 1, 1.04);
    g.computeVertexNormals();
    return g;
  }, []);

  // Natural high-waisted pelvis/hip silhouette (hips 44" : lower waist 38" : waist 32")
  const hipGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, -0.18),
      new THREE.Vector2(0.248, -0.16),
      new THREE.Vector2(0.285, -0.03), // hip apex (44")
      new THREE.Vector2(0.262, 0.11),  // lower waist (38")
      new THREE.Vector2(0.212, 0.25),  // tailored waist (32")
      new THREE.Vector2(0.01, 0.25),
    ];
    const g = new THREE.LatheGeometry(pts, 36);
    g.scale(1.16, 1, 0.77);
    g.computeVertexNormals();
    return g;
  }, []);

  // Sculpted upper torso for light blue collared shirt (bust 37" : waist 32")
  const torsoGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.205, 0.0),
      new THREE.Vector2(0.224, 0.17),
      new THREE.Vector2(0.262, 0.35), // bust line (37")
      new THREE.Vector2(0.25, 0.49),
      new THREE.Vector2(0.185, 0.56),
      new THREE.Vector2(0.09, 0.6),
      new THREE.Vector2(0.01, 0.6),
    ];
    const g = new THREE.LatheGeometry(pts, 36);
    g.scale(1.12, 1, 0.76);
    g.computeVertexNormals();
    return g;
  }, []);

  // Smooth open-front tailored blazer body shell (replaces boxy cubes)
  const blazerShellGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.278, -0.14), // hip-length tailored flare
      new THREE.Vector2(0.248, 0.04),  // gently cinched waist
      new THREE.Vector2(0.278, 0.25),  // chest contour
      new THREE.Vector2(0.292, 0.45),  // structured upper jacket
      new THREE.Vector2(0.235, 0.56),  // shoulder collar curve
    ];
    // Open across the front (~0.22π gap) so the light blue shirt & belt buckle read crisply
    const g = new THREE.LatheGeometry(pts, 36, Math.PI * 0.23, Math.PI * 1.54);
    g.scale(1.18, 1, 0.8);
    g.computeVertexNormals();
    return g;
  }, []);

  // Smooth tapered sculptural oval head (slightly softer jawline & cheek contour)
  const headGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.005, -0.19),
      new THREE.Vector2(0.068, -0.165), // chin taper
      new THREE.Vector2(0.128, -0.10),  // jaw curve
      new THREE.Vector2(0.158, -0.01),  // cheekbones
      new THREE.Vector2(0.162, 0.08),   // forehead
      new THREE.Vector2(0.132, 0.165),  // crown
      new THREE.Vector2(0.005, 0.205),
    ];
    const g = new THREE.LatheGeometry(pts, 36);
    g.scale(0.95, 1, 0.99);
    g.computeVertexNormals();
    return g;
  }, []);

  // Flowing dark wavy hair locks built from organic CatmullRomCurve3 tubes
  const hairLockGeos = useMemo(() => {
    const paths = [
      // Left shoulder waves
      [
        new THREE.Vector3(-0.08, 0.17, -0.02),
        new THREE.Vector3(-0.16, 0.05, 0.01),
        new THREE.Vector3(-0.19, -0.11, -0.01),
        new THREE.Vector3(-0.17, -0.27, 0.03),
      ],
      [
        new THREE.Vector3(-0.12, 0.11, -0.05),
        new THREE.Vector3(-0.2, -0.05, -0.04),
        new THREE.Vector3(-0.21, -0.22, -0.01),
        new THREE.Vector3(-0.19, -0.37, 0.05),
      ],
      // Right shoulder waves (cascading forward softly like reference photo)
      [
        new THREE.Vector3(0.08, 0.17, -0.01),
        new THREE.Vector3(0.165, 0.04, 0.04),
        new THREE.Vector3(0.2, -0.13, 0.06),
        new THREE.Vector3(0.18, -0.31, 0.12),
      ],
      [
        new THREE.Vector3(0.12, 0.1, -0.04),
        new THREE.Vector3(0.21, -0.06, -0.02),
        new THREE.Vector3(0.22, -0.24, 0.04),
        new THREE.Vector3(0.2, -0.4, 0.1),
      ],
      // Back center volume waves
      [
        new THREE.Vector3(0.0, 0.15, -0.11),
        new THREE.Vector3(-0.04, -0.06, -0.16),
        new THREE.Vector3(0.03, -0.28, -0.14),
        new THREE.Vector3(-0.02, -0.48, -0.12),
      ],
      [
        new THREE.Vector3(-0.09, 0.12, -0.12),
        new THREE.Vector3(-0.12, -0.1, -0.15),
        new THREE.Vector3(-0.09, -0.3, -0.13),
        new THREE.Vector3(-0.12, -0.45, -0.1),
      ],
      [
        new THREE.Vector3(0.09, 0.12, -0.12),
        new THREE.Vector3(0.13, -0.08, -0.15),
        new THREE.Vector3(0.1, -0.29, -0.13),
        new THREE.Vector3(0.13, -0.44, -0.1),
      ],
    ];
    return paths.map((pts, i) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      return new THREE.TubeGeometry(curve, 20, i >= 4 ? 0.072 : 0.056, 12, false);
    });
  }, []);

  // Natural tailored sleeve curves
  const leftSleeveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.305, 0.505, -0.01),
      new THREE.Vector3(-0.365, 0.34, 0.0),
      new THREE.Vector3(-0.39, 0.19, 0.03),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.068, 16, false);
  }, []);

  const rightSleeveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.305, 0.505, -0.01),
      new THREE.Vector3(0.365, 0.34, 0.0),
      new THREE.Vector3(0.39, 0.19, 0.03),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.068, 16, false);
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = reducedMotion
        ? -0.12
        : -0.12 + pointer.x * 0.2 + Math.sin(t * 0.38) * 0.035;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.04);
    }

    if (torsoRef.current && !reducedMotion) {
      const breath = Math.sin(t * 1.35) * 0.008;
      torsoRef.current.scale.set(1 + breath * 0.4, 1 + breath * 0.45, 1 + breath * 0.55);
    }

    if (headRef.current) {
      const lookX = reducedMotion ? 0 : -pointer.y * 0.075;
      const lookY = reducedMotion ? 0 : pointer.x * 0.17;
      const tiltZ = reducedMotion ? 0 : Math.sin(t * 0.55) * 0.018;
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, lookX, 0.05);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, lookY, 0.05);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, tiltZ, 0.05);
    }
  });

  // Grounded cleanly on travertine plinth top (y = -1.40)
  return (
    <group ref={rootRef} position={[0, -0.02, 0]}>
      {/* ==================================================
          LOWER BODY — TAILORED TROUSERS & WHITE SNEAKERS
          ================================================== */}
      <group position={[0, -0.1, 0]}>
        <mesh geometry={hipGeo} castShadow receiveShadow>
          <meshStandardMaterial color={MAT.trousers} roughness={0.93} metalness={0.02} />
        </mesh>

        {/* Left leg + sneaker */}
        <group position={[-0.145, -0.16, 0]}>
          <mesh geometry={legGeo} castShadow receiveShadow>
            <meshStandardMaterial color={MAT.trousers} roughness={0.93} />
          </mesh>
          <group position={[0, -0.99, 0.068]}>
            <mesh position={[0, -0.048, 0]} castShadow receiveShadow>
              <capsuleGeometry args={[0.074, 0.18, 8, 16]} />
              <meshStandardMaterial color={MAT.sole} roughness={0.85} />
            </mesh>
            <mesh position={[0, -0.01, -0.008]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <capsuleGeometry args={[0.068, 0.17, 10, 18]} />
              <meshStandardMaterial color={MAT.sneaker} roughness={0.74} />
            </mesh>
          </group>
        </group>

        {/* Right leg + sneaker */}
        <group position={[0.145, -0.16, 0]}>
          <mesh geometry={legGeo} castShadow receiveShadow>
            <meshStandardMaterial color={MAT.trousers} roughness={0.93} />
          </mesh>
          <group position={[0, -0.99, 0.068]}>
            <mesh position={[0, -0.048, 0]} castShadow receiveShadow>
              <capsuleGeometry args={[0.074, 0.18, 8, 16]} />
              <meshStandardMaterial color={MAT.sole} roughness={0.85} />
            </mesh>
            <mesh position={[0, -0.01, -0.008]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <capsuleGeometry args={[0.068, 0.17, 10, 18]} />
              <meshStandardMaterial color={MAT.sneaker} roughness={0.74} />
            </mesh>
          </group>
        </group>

        {/* Black leather belt with brushed silver buckle */}
        <mesh position={[0, 0.24, 0]} scale={[1.15, 1, 0.77]} castShadow>
          <cylinderGeometry args={[0.218, 0.222, 0.056, 36]} />
          <meshStandardMaterial color={MAT.belt} roughness={0.46} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.24, 0.172]}>
          <boxGeometry args={[0.072, 0.058, 0.016]} />
          <meshStandardMaterial color={MAT.silver} roughness={0.26} metalness={0.88} />
        </mesh>
        <mesh position={[0, 0.24, 0.178]}>
          <boxGeometry args={[0.046, 0.036, 0.012]} />
          <meshStandardMaterial color={MAT.belt} roughness={0.5} />
        </mesh>
      </group>

      {/* ==================================================
          UPPER BODY — LIGHT BLUE SHIRT & TAILORED BEIGE BLAZER
          ================================================== */}
      <group ref={torsoRef} position={[0, 0.16, 0]}>
        <mesh geometry={torsoGeo} castShadow receiveShadow>
          <meshStandardMaterial color={MAT.shirt} roughness={0.84} metalness={0.01} />
        </mesh>

        {/* Crisp shirt buttons */}
        {[0.12, 0.23, 0.34, 0.44].map((by) => (
          <mesh key={by} position={[0, by, 0.205]}>
            <sphereGeometry args={[0.009, 10, 10]} />
            <meshStandardMaterial color="#E6EEF5" roughness={0.42} />
          </mesh>
        ))}

        {/* Tailored shirt collar */}
        <mesh position={[-0.062, 0.568, 0.062]} rotation={[0.42, 0.32, -0.34]}>
          <boxGeometry args={[0.095, 0.056, 0.016]} />
          <meshStandardMaterial color={MAT.shirt} roughness={0.82} />
        </mesh>
        <mesh position={[0.062, 0.568, 0.062]} rotation={[0.42, -0.32, 0.34]}>
          <boxGeometry args={[0.095, 0.056, 0.016]} />
          <meshStandardMaterial color={MAT.shirt} roughness={0.82} />
        </mesh>

        {/* Continuous curved tailored beige blazer shell */}
        <mesh geometry={blazerShellGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color={MAT.blazer}
            roughness={0.89}
            metalness={0.01}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Soft rounded tailored shoulders uniting sleeves seamlessly */}
        <mesh position={[-0.275, 0.505, -0.01]} scale={[1.05, 0.85, 0.98]} castShadow>
          <sphereGeometry args={[0.082, 20, 16]} />
          <meshStandardMaterial color={MAT.blazer} roughness={0.89} />
        </mesh>
        <mesh position={[0.275, 0.505, -0.01]} scale={[1.05, 0.85, 0.98]} castShadow>
          <sphereGeometry args={[0.082, 20, 16]} />
          <meshStandardMaterial color={MAT.blazer} roughness={0.89} />
        </mesh>

        {/* Refined tapered blazer lapels */}
        <mesh position={[-0.142, 0.37, 0.168]} rotation={[0.14, 0.42, -0.26]} castShadow>
          <boxGeometry args={[0.072, 0.31, 0.018]} />
          <meshStandardMaterial color={MAT.blazerTrim} roughness={0.87} />
        </mesh>
        <mesh position={[0.142, 0.37, 0.168]} rotation={[0.14, -0.42, 0.26]} castShadow>
          <boxGeometry args={[0.072, 0.31, 0.018]} />
          <meshStandardMaterial color={MAT.blazerTrim} roughness={0.87} />
        </mesh>

        {/* Rolled sleeves & slender forearms */}
        <mesh geometry={leftSleeveGeo} castShadow>
          <meshStandardMaterial color={MAT.blazer} roughness={0.89} />
        </mesh>
        <mesh position={[-0.39, 0.19, 0.03]} rotation={[1.38, 0.15, 0]}>
          <torusGeometry args={[0.068, 0.016, 10, 24]} />
          <meshStandardMaterial color={MAT.blazerTrim} roughness={0.86} />
        </mesh>
        {/* Left forearm, matte black smartwatch & hand */}
        <group position={[-0.39, 0.19, 0.03]} rotation={[0.26, 0, -0.14]}>
          <mesh position={[0, -0.175, 0]} castShadow>
            <cylinderGeometry args={[0.052, 0.04, 0.34, 20]} />
            <meshStandardMaterial color={MAT.skin} roughness={0.72} />
          </mesh>
          <mesh position={[0, -0.285, 0]} castShadow>
            <cylinderGeometry args={[0.047, 0.047, 0.025, 20]} />
            <meshStandardMaterial color={MAT.watch} roughness={0.5} />
          </mesh>
          <mesh position={[-0.036, -0.285, 0.02]} rotation={[0, -0.95, 0]}>
            <boxGeometry args={[0.04, 0.046, 0.013]} />
            <meshStandardMaterial color={MAT.watch} roughness={0.34} metalness={0.35} />
          </mesh>
          <mesh position={[0, -0.37, 0.01]} scale={[0.72, 1.15, 0.56]} castShadow>
            <sphereGeometry args={[0.046, 16, 14]} />
            <meshStandardMaterial color={MAT.skin} roughness={0.72} />
          </mesh>
        </group>

        <mesh geometry={rightSleeveGeo} castShadow>
          <meshStandardMaterial color={MAT.blazer} roughness={0.89} />
        </mesh>
        <mesh position={[0.39, 0.19, 0.03]} rotation={[1.38, -0.15, 0]}>
          <torusGeometry args={[0.068, 0.016, 10, 24]} />
          <meshStandardMaterial color={MAT.blazerTrim} roughness={0.86} />
        </mesh>
        {/* Right forearm & hand */}
        <group position={[0.39, 0.19, 0.03]} rotation={[0.24, 0, 0.14]}>
          <mesh position={[0, -0.175, 0]} castShadow>
            <cylinderGeometry args={[0.052, 0.04, 0.34, 20]} />
            <meshStandardMaterial color={MAT.skin} roughness={0.72} />
          </mesh>
          <mesh position={[0, -0.37, 0.01]} scale={[0.72, 1.15, 0.56]} castShadow>
            <sphereGeometry args={[0.046, 16, 14]} />
            <meshStandardMaterial color={MAT.skin} roughness={0.72} />
          </mesh>
        </group>

        {/* ==================================================
            NECK, SCULPTED HEAD, FEATURES & FLOWING WAVY HAIR
            ================================================== */}
        <mesh position={[0, 0.635, -0.005]} castShadow>
          <cylinderGeometry args={[0.062, 0.075, 0.2, 22]} />
          <meshStandardMaterial color={MAT.skinWarm} roughness={0.74} />
        </mesh>

        <group ref={headRef} position={[0, 0.87, 0.015]}>
          {/* Natural oval head silhouette */}
          <mesh geometry={headGeo} castShadow receiveShadow>
            <meshStandardMaterial color={MAT.skin} roughness={0.72} metalness={0.01} />
          </mesh>

          {/* Subtle ears & silver hoop earrings */}
          <mesh position={[-0.152, -0.012, -0.01]} scale={[0.45, 0.85, 0.68]}>
            <sphereGeometry args={[0.034, 12, 12]} />
            <meshStandardMaterial color={MAT.skinWarm} roughness={0.74} />
          </mesh>
          <mesh position={[0.152, -0.012, -0.01]} scale={[0.45, 0.85, 0.68]}>
            <sphereGeometry args={[0.034, 12, 12]} />
            <meshStandardMaterial color={MAT.skinWarm} roughness={0.74} />
          </mesh>
          <mesh position={[-0.16, -0.052, -0.005]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.028, 0.0036, 10, 28]} />
            <meshStandardMaterial color={MAT.silver} roughness={0.2} metalness={0.92} />
          </mesh>
          <mesh position={[0.16, -0.052, -0.005]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.028, 0.0036, 10, 28]} />
            <meshStandardMaterial color={MAT.silver} roughness={0.2} metalness={0.92} />
          </mesh>

          {/* Soft sculpted eyebrows */}
          <mesh position={[-0.056, 0.058, 0.145]} rotation={[0, 0.24, 0.09]}>
            <capsuleGeometry args={[0.0055, 0.044, 6, 12]} />
            <meshStandardMaterial color={MAT.hair} roughness={0.82} />
          </mesh>
          <mesh position={[0.056, 0.058, 0.145]} rotation={[0, -0.24, -0.09]}>
            <capsuleGeometry args={[0.0055, 0.044, 6, 12]} />
            <meshStandardMaterial color={MAT.hair} roughness={0.82} />
          </mesh>

          {/* Almond eyes with restrained natural contrast */}
          <mesh position={[-0.054, 0.02, 0.148]} scale={[1.25, 0.72, 0.55]}>
            <sphereGeometry args={[0.015, 16, 14]} />
            <meshStandardMaterial color="#1E1714" roughness={0.3} />
          </mesh>
          <mesh position={[0.054, 0.02, 0.148]} scale={[1.25, 0.72, 0.55]}>
            <sphereGeometry args={[0.015, 16, 14]} />
            <meshStandardMaterial color="#1E1714" roughness={0.3} />
          </mesh>

          {/* Soft nose bridge */}
          <mesh position={[0, -0.018, 0.162]} rotation={[0.22, 0, 0]}>
            <capsuleGeometry args={[0.011, 0.032, 6, 12]} />
            <meshStandardMaterial color={MAT.skinWarm} roughness={0.74} />
          </mesh>

          {/* Gentle warm smile */}
          <mesh position={[0, -0.078, 0.146]} rotation={[Math.PI, 0, Math.PI * 0.15]}>
            <torusGeometry args={[0.03, 0.006, 8, 22, Math.PI * 0.7]} />
            <meshStandardMaterial color={MAT.lip} roughness={0.62} />
          </mesh>

          {/* Hair crown & layered organic waves */}
          <mesh position={[0, 0.085, -0.025]} scale={[1.05, 0.96, 1.04]} castShadow>
            <sphereGeometry args={[0.172, 32, 22]} />
            <meshStandardMaterial color={MAT.hair} roughness={0.64} metalness={0.07} />
          </mesh>
          {/* Off-center parted front volume */}
          <mesh position={[-0.068, 0.155, 0.068]} rotation={[0.22, 0.25, 0.34]} scale={[1.15, 0.5, 0.78]}>
            <sphereGeometry args={[0.098, 20, 14]} />
            <meshStandardMaterial color={MAT.hairMid} roughness={0.6} metalness={0.07} />
          </mesh>
          <mesh position={[0.08, 0.145, 0.064]} rotation={[0.25, -0.25, -0.4]} scale={[1.28, 0.54, 0.78]}>
            <sphereGeometry args={[0.1, 20, 14]} />
            <meshStandardMaterial color={MAT.hair} roughness={0.62} metalness={0.07} />
          </mesh>

          {hairLockGeos.map((geo, idx) => (
            <mesh key={idx} geometry={geo} castShadow>
              <meshStandardMaterial
                color={idx % 2 === 0 ? MAT.hair : MAT.hairMid}
                roughness={0.64}
                metalness={0.07}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
