import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Film Grain Shader
const GrainShader = {
  uniforms: {
    u_time: { value: 0 },
    u_resolution: { value: new THREE.Vector2(1920, 1080) },
    u_intensity: { value: 0.075 },
    u_color: { value: new THREE.Color("#0A0A0A") }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float u_time;
    uniform vec2 u_resolution;
    uniform float u_intensity;
    uniform vec3 u_color;
    varying vec2 vUv;

    // High quality pseudo-random noise generator
    float random(vec2 p) {
      vec2 k1 = vec2(
        23.14069263277926, // e^pi (Gelfond's constant)
        2.665144142690225 // 2^sqrt(2) (Gelfond-Schneider constant)
      );
      return fract(cos(dot(p, k1)) * 12345.6789);
    }

    void main() {
      vec2 st = gl_FragCoord.xy / u_resolution.xy;
      
      // Dynamic noise with slow drift
      float grain = random(st * 4.0 + vec2(sin(u_time * 0.8), cos(u_time * 0.6)) * 0.1);
      float fineGrain = random(st * 12.0 + fract(u_time * 1.5));
      
      float finalNoise = mix(grain, fineGrain, 0.45);
      
      // Base dark color tinted with fine film grain
      vec3 col = u_color + vec3(finalNoise * u_intensity);
      
      gl_FragColor = vec4(col, 1.0);
    }
  `
};

// Fullscreen Quad with Grain Shader
function GrainPlane({ reducedMotion }) {
  const meshRef = useRef();
  const materialRef = useRef();

  useFrame((state, delta) => {
    if (!materialRef.current) return;
    if (!reducedMotion) {
      materialRef.current.uniforms.u_time.value += delta;
    }
    const { width, height } = state.size;
    materialRef.current.uniforms.u_resolution.value.set(width, height);
  });

  const shaderData = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(GrainShader.uniforms),
      vertexShader: GrainShader.vertexShader,
      fragmentShader: GrainShader.fragmentShader,
      depthWrite: false,
      depthTest: false,
    });
  }, []);

  return (
    <mesh ref={meshRef} position={[0, 0, -2]}>
      <planeGeometry args={[2, 2]} />
      <primitive object={shaderData} ref={materialRef} attach="material" />
    </mesh>
  );
}

// Floating Soft Gradient Blobs
function FloatingBlobs({ scrollY, mousePos, reducedMotion }) {
  const blob1Ref = useRef();
  const blob2Ref = useRef();
  const blob3Ref = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    // Scroll parallax effect
    const scrollFactor = (scrollY.current || 0) * 0.0008;
    const mx = mousePos.current.x * 0.3;
    const my = mousePos.current.y * 0.3;

    // Blob 1: Yellow/Amber Glow in bottom-left
    if (blob1Ref.current) {
      blob1Ref.current.position.x = -2.8 + Math.sin(t * 0.25) * 0.4 + mx;
      blob1Ref.current.position.y = -1.8 + Math.cos(t * 0.2) * 0.3 - scrollFactor * 0.8 + my;
      const s1 = 3.6 + Math.sin(t * 0.4) * 0.25;
      blob1Ref.current.scale.set(s1, s1, 1);
    }

    // Blob 2: Hot Pink/Magenta Glow in top/mid-right
    if (blob2Ref.current) {
      blob2Ref.current.position.x = 2.6 + Math.cos(t * 0.3) * 0.35 - mx * 0.5;
      blob2Ref.current.position.y = 1.2 + Math.sin(t * 0.22) * 0.4 - scrollFactor * 0.5 - my * 0.5;
      const s2 = 2.8 + Math.cos(t * 0.35) * 0.2;
      blob2Ref.current.scale.set(s2, s2, 1);
    }

    // Blob 3: Warm Orange Glow in center
    if (blob3Ref.current) {
      blob3Ref.current.position.x = 0.2 + Math.sin(t * 0.18) * 0.5;
      blob3Ref.current.position.y = -0.5 + Math.cos(t * 0.25) * 0.4 - scrollFactor * 1.2;
      const s3 = 3.0 + Math.sin(t * 0.3) * 0.3;
      blob3Ref.current.scale.set(s3, s3, 1);
    }
  });

  return (
    <group position={[0, 0, -1]}>
      {/* Blob 1: Yellow glow */}
      <mesh ref={blob1Ref} position={[-2.8, -1.8, 0]}>
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial
          color="#F2E206"
          transparent
          opacity={0.045}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Blob 2: Hot Pink glow */}
      <mesh ref={blob2Ref} position={[2.6, 1.2, 0]}>
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial
          color="#E82688"
          transparent
          opacity={0.035}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Blob 3: Orange glow */}
      <mesh ref={blob3Ref} position={[0.2, -0.5, 0]}>
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial
          color="#F0AF23"
          transparent
          opacity={0.03}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export const BackgroundCanvas = () => {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState(false);
  const scrollY = useRef(0);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);

    const checkSize = () => {
      setIsMobileOrReduced(window.innerWidth < 768);
    };
    checkSize();
    window.addEventListener('resize', checkSize, { passive: true });

    // Track scroll
    const onScroll = () => {
      scrollY.current = window.scrollY || window.pageYOffset;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Track mouse on desktop only
    const onMouseMove = (e) => {
      mousePos.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePos.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      mediaQuery.removeEventListener('change', handler);
      window.removeEventListener('resize', checkSize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Pure dark base */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      {/* Mobile / Low-power lightweight GPU-composited ambient glows (zero WebGL shader lag) */}
      {isMobileOrReduced ? (
        <>
          <div
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full opacity-[0.06] blur-3xl will-change-transform"
            style={{ background: 'radial-gradient(circle, #F2E206 0%, transparent 70%)' }}
          />
          <div
            className="absolute top-1/4 -right-24 w-64 h-64 rounded-full opacity-[0.05] blur-3xl will-change-transform"
            style={{ background: 'radial-gradient(circle, #E82688 0%, transparent 70%)' }}
          />
        </>
      ) : (
        hasWebGL && (
          <Canvas
            dpr={[1, 1.25]}
            gl={{
              antialias: false,
              powerPreference: "high-performance",
              alpha: false,
            }}
            camera={{ position: [0, 0, 1] }}
            onCreated={({ gl }) => {
              gl.setClearColor("#0A0A0A");
            }}
            onError={() => setHasWebGL(false)}
            className="w-full h-full"
          >
            <GrainPlane reducedMotion={reducedMotion} />
            <FloatingBlobs
              scrollY={scrollY}
              mousePos={mousePos}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        )
      )}

      {/* Subtle organic radial vignette overlay matching PDF presentation */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, transparent 65%, rgba(0,0,0,0.45) 100%)",
        }}
      />
    </div>
  );
};

export default BackgroundCanvas;
