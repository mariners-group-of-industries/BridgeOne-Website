"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const BACKDROP_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w1 = sin(pos.x * 0.45 + uTime * 0.4) * cos(pos.y * 0.4 - uTime * 0.35);
    float w2 = sin((pos.x - pos.y) * 0.35 + uTime * 0.25 + uMouse.x * 0.6);
    pos.z += w1 * 0.38 + w2 * 0.22;
    vWave = w1 * 0.5 + 0.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const BACKDROP_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    float t = uTime * 0.16;

    vec3 whiteIce = vec3(0.972, 0.968, 1.0);
    vec3 softLavender = vec3(0.875, 0.855, 0.996);
    vec3 periwinkle = vec3(0.66, 0.69, 0.99);
    vec3 vibrantViolet = vec3(0.46, 0.35, 0.96);
    vec3 neonIndigo = vec3(0.28, 0.27, 0.89);

    float diag = smoothstep(0.05, 0.95, vUv.x * 0.72 + (1.0 - vUv.y) * 0.48 + sin(t) * 0.08);
    float beam = smoothstep(0.18, 0.0, abs((vUv.x * 0.75 + vUv.y * 0.45) - (1.05 + sin(t * 0.9) * 0.06)));

    vec3 col = mix(whiteIce, softLavender, smoothstep(0.0, 0.45, diag));
    col = mix(col, periwinkle, smoothstep(0.32, 0.82, diag + vWave * 0.12));
    col = mix(col, vibrantViolet, smoothstep(0.6, 1.0, diag));
    col = mix(col, neonIndigo, smoothstep(0.76, 1.0, diag) * 0.72);

    // Subtle glowing light streak matching AIFusionX hero energy
    col += vec3(0.22, 0.24, 0.42) * beam * 0.55;

    // Brighten left text side cleanly for crisp dark typography
    float textMask = 1.0 - smoothstep(0.08, 0.62, vUv.x);
    col = mix(col, whiteIce, textMask * 0.58);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PRISM_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PRISM_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBase;
  uniform vec3 uHighlight;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.3);

    vec3 L = normalize(vec3(-0.6, 0.8, 0.9));
    float diff = max(dot(N, L), 0.0);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 42.0);

    vec3 topSheen = vec3(0.96, 0.96, 1.0);
    vec3 mid = mix(uBase, uHighlight, diff * 0.68 + vUv.y * 0.32);
    vec3 col = mix(mid, topSheen, fresnel * 0.82);
    col += vec3(0.95, 0.96, 1.0) * spec * 0.65;

    gl_FragColor = vec4(col, 0.92);
  }
`;

export function GradientWaveShader() {
  const backdropUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const prismUniformsA = useMemo(
    () => ({
      uTime: { value: 0 },
      uBase: { value: new THREE.Color("#A5B4FC") },
      uHighlight: { value: new THREE.Color("#F5F3FF") },
    }),
    []
  );

  const prismUniformsB = useMemo(
    () => ({
      uTime: { value: 0 },
      uBase: { value: new THREE.Color("#7C3AED") },
      uHighlight: { value: new THREE.Color("#E0E7FF") },
    }),
    []
  );

  const backdropMatRef = useRef<THREE.ShaderMaterial>(null);
  const prismMatRefs = useRef<(THREE.ShaderMaterial | null)[]>([]);
  const clusterRef = useRef<THREE.Group>(null);
  const heroBlockRef = useRef<THREE.Mesh>(null);
  const secondaryBlockRef = useRef<THREE.Mesh>(null);
  const slabBlockRef = useRef<THREE.Mesh>(null);
  const accentBeamRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (backdropMatRef.current) {
      backdropMatRef.current.uniforms.uTime.value += dt;
      backdropMatRef.current.uniforms.uMouse.value.lerp(state.pointer, dt * 2.5);
    }
    for (const mat of prismMatRefs.current) {
      if (mat) mat.uniforms.uTime.value += dt;
    }

    if (clusterRef.current) {
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(
        clusterRef.current.rotation.y,
        state.pointer.x * 0.09,
        dt * 3
      );
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        -state.pointer.y * 0.06,
        dt * 3
      );
    }

    if (heroBlockRef.current) {
      heroBlockRef.current.position.y = 0.25 + Math.sin(t * 0.65) * 0.14;
      heroBlockRef.current.rotation.z = -0.34 + Math.sin(t * 0.35) * 0.03;
    }
    if (secondaryBlockRef.current) {
      secondaryBlockRef.current.position.y = 1.65 + Math.cos(t * 0.75) * 0.12;
      secondaryBlockRef.current.rotation.z = -0.34 + Math.cos(t * 0.4) * 0.035;
    }
    if (slabBlockRef.current) {
      slabBlockRef.current.position.y = -1.6 + Math.sin(t * 0.6 + 1.2) * 0.12;
    }
    if (accentBeamRef.current) {
      accentBeamRef.current.rotation.z = -0.34;
    }
  });

  return (
    <group>
      {/* Full-bleed smooth iridescent lavender-violet gradient field */}
      <mesh position={[0, 0, -4.2]}>
        <planeGeometry args={[24, 15, 72, 48]} />
        <shaderMaterial
          ref={backdropMatRef}
          vertexShader={BACKDROP_VERTEX}
          fragmentShader={BACKDROP_FRAGMENT}
          uniforms={backdropUniforms}
        />
      </mesh>

      {/* Glossy bevelled isometric prism cubes matching AIFusionX architectural geometry */}
      <group ref={clusterRef} position={[1.4, -0.1, -0.5]}>
        {/* Main glossy hero prism cube */}
        <mesh ref={heroBlockRef} position={[0.45, 0.25, 0.2]} rotation={[0.58, 0.62, -0.34]}>
          <boxGeometry args={[2.9, 2.75, 2.2]} />
          <shaderMaterial
            ref={(el) => {
              prismMatRefs.current[0] = el;
            }}
            vertexShader={PRISM_VERTEX}
            fragmentShader={PRISM_FRAGMENT}
            uniforms={prismUniformsA}
            transparent
          />
        </mesh>

        {/* Upper diagonal architectural slab */}
        <mesh ref={secondaryBlockRef} position={[2.65, 1.65, -0.9]} rotation={[0.58, 0.62, -0.34]}>
          <boxGeometry args={[2.6, 1.9, 1.4]} />
          <shaderMaterial
            ref={(el) => {
              prismMatRefs.current[1] = el;
            }}
            vertexShader={PRISM_VERTEX}
            fragmentShader={PRISM_FRAGMENT}
            uniforms={prismUniformsA}
            transparent
          />
        </mesh>

        {/* Lower translucent indigo block */}
        <mesh ref={slabBlockRef} position={[-0.75, -1.6, -1.1]} rotation={[0.58, 0.62, -0.34]}>
          <boxGeometry args={[3.4, 2.1, 1.2]} />
          <shaderMaterial
            ref={(el) => {
              prismMatRefs.current[2] = el;
            }}
            vertexShader={PRISM_VERTEX}
            fragmentShader={PRISM_FRAGMENT}
            uniforms={prismUniformsA}
            transparent
          />
        </mesh>

        {/* Deep violet accent prism block on far right */}
        <mesh position={[3.35, -1.05, -0.45]} rotation={[0.58, 0.62, -0.34]}>
          <boxGeometry args={[2.1, 2.2, 1.8]} />
          <shaderMaterial
            ref={(el) => {
              prismMatRefs.current[3] = el;
            }}
            vertexShader={PRISM_VERTEX}
            fragmentShader={PRISM_FRAGMENT}
            uniforms={prismUniformsB}
            transparent
          />
        </mesh>

        {/* Luminous diagonal light rib */}
        <mesh ref={accentBeamRef} position={[2.35, -0.35, 0.55]} rotation={[0.58, 0.62, -0.34]}>
          <boxGeometry args={[0.14, 5.2, 0.25]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#A78BFA"
            emissiveIntensity={1.65}
          />
        </mesh>
      </group>
    </group>
  );
}
