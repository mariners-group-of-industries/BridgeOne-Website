"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";

interface EcosystemGradientCanvasProps {
  accentHex: string;
}

const SCULPT_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float pulse = sin(p.x * 2.2 + uTime * 1.2) * cos(p.y * 2.2 - uTime * 1.0) * 0.05;
    p += normal * pulse;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const SCULPT_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uAccent;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.1);
    vec3 baseA = vec3(0.42, 0.25, 0.92);
    vec3 baseB = uAccent;
    vec3 rim = vec3(0.94, 0.94, 1.0);
    float band = sin(vUv.x * 6.0 + uTime * 0.8) * 0.5 + 0.5;
    vec3 col = mix(baseA, baseB, band * 0.7 + vUv.y * 0.3);
    col = mix(col, rim, fresnel * 0.72);
    gl_FragColor = vec4(col, 0.94);
  }
`;

function EcosystemSculpture({ accentHex }: { accentHex: string }) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAccent: { value: new THREE.Color(accentHex) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const targetColor = useRef(new THREE.Color(accentHex));
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    targetColor.current.set(accentHex);
  }, [accentHex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += dt;
      matRef.current.uniforms.uAccent.value.lerp(targetColor.current, dt * 4);
    }

    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.32;
      groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.16 + state.pointer.y * 0.14;
      groupRef.current.rotation.z = state.pointer.x * -0.12;
    }
    if (ringARef.current) ringARef.current.rotation.z += dt * 0.25;
    if (ringBRef.current) ringBRef.current.rotation.z -= dt * 0.2;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <torusKnotGeometry args={[1.05, 0.34, 160, 28, 2, 3]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={SCULPT_VERT}
          fragmentShader={SCULPT_FRAG}
          uniforms={uniforms}
          transparent
        />
      </mesh>

      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.022, 16, 100]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive={accentHex}
          emissiveIntensity={0.65}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.4, 0]}>
        <torusGeometry args={[2.28, 0.014, 12, 100]} />
        <meshStandardMaterial
          color="#A78BFA"
          emissive="#7C3AED"
          emissiveIntensity={0.35}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

export function EcosystemGradientCanvas({ accentHex }: EcosystemGradientCanvasProps) {
  return (
    <SceneCanvas
      cameraPosition={[0, 0, 6.2]}
      fov={40}
      className="h-full min-h-[340px] w-full"
      ariaLabel="Interactive 3D gradient sculpture synced to the selected BridgeOne platform"
      fallback={
        <div
          className="flex h-full min-h-[340px] w-full items-center justify-center p-8"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${accentHex}44, #141225 70%, #0A0A0F 100%)`,
          }}
        >
          <div
            className="h-40 w-40 rounded-full blur-2xl"
            style={{ background: `linear-gradient(135deg, #7C3AED, ${accentHex})` }}
          />
        </div>
      }
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[5, 6, 5]} intensity={1.6} color="#FFFFFF" />
      <EcosystemSculpture accentHex={accentHex} />
    </SceneCanvas>
  );
}
