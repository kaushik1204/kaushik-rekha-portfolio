import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/hooks/useTheme';
import { NeuralFallback } from './NeuralFallback';

interface NodeSeed {
  baseX: number;
  baseY: number;
  baseZ: number;
  phaseX: number;
  phaseY: number;
  phaseZ: number;
  speed: number;
}

const NODE_COUNT = 82;
const CONNECT_DIST = 1.62;
const MAX_EDGES = 260;

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function NeuralCloud({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();
  const offsetX = viewport.width >= 7.5 ? 1.45 : viewport.width >= 5.5 ? 0.85 : 0.1;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const { seeds, nodePositions, nodeColors, linePositions, lineColors } = useMemo(() => {
    const rand = seededRandom(20260866);
    const list: NodeSeed[] = [];
    const positions = new Float32Array(NODE_COUNT * 3);
    const colors = new Float32Array(NODE_COUNT * 3);

    const accent = new THREE.Color(isDark ? '#22d3ee' : '#0891b2');
    const accent2 = new THREE.Color(isDark ? '#818cf8' : '#4f46e5');

    for (let i = 0; i < NODE_COUNT; i++) {
      // Distribute organically across a flattened neural shell
      const u = rand();
      const v = rand();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const radius = 1.65 + rand() * 1.95;

      const x = radius * Math.sin(phi) * Math.cos(theta) * 1.15;
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
      const z = radius * Math.cos(phi) * 0.72;

      list.push({
        baseX: x,
        baseY: y,
        baseZ: z,
        phaseX: rand() * Math.PI * 2,
        phaseY: rand() * Math.PI * 2,
        phaseZ: rand() * Math.PI * 2,
        speed: 0.25 + rand() * 0.45,
      });

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = rand() > 0.3 ? accent : accent2;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return {
      seeds: list,
      nodePositions: positions,
      nodeColors: colors,
      linePositions: new Float32Array(MAX_EDGES * 2 * 3),
      lineColors: new Float32Array(MAX_EDGES * 2 * 3),
    };
  }, [isDark]);

  const pointsGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));
    return geo;
  }, [nodePositions, nodeColors]);

  const linesGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    geo.setDrawRange(0, 0);
    return geo;
  }, [linePositions, lineColors]);

  useEffect(() => {
    return () => {
      pointsGeo.dispose();
      linesGeo.dispose();
    };
  }, [pointsGeo, linesGeo]);

  const primaryColor = useMemo(() => new THREE.Color(isDark ? '#22d3ee' : '#0891b2'), [isDark]);
  const secondaryColor = useMemo(() => new THREE.Color(isDark ? '#818cf8' : '#4f46e5'), [isDark]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Gentle cursor-reactive rotation
    if (groupRef.current) {
      groupRef.current.rotation.y += (px * 0.32 + t * 0.06 - groupRef.current.rotation.y) * Math.min(1, clampedDelta * 2.2);
      groupRef.current.rotation.x += (-py * 0.22 - groupRef.current.rotation.x) * Math.min(1, clampedDelta * 2.2);
    }

    const posAttr = pointsGeo.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    // Cursor pull target inside local space
    const cursorX = px * 2.1;
    const cursorY = py * 1.4;

    for (let i = 0; i < NODE_COUNT; i++) {
      const s = seeds[i];
      let nx = s.baseX + Math.sin(t * s.speed + s.phaseX) * 0.16;
      let ny = s.baseY + Math.cos(t * s.speed * 0.9 + s.phaseY) * 0.14;
      const nz = s.baseZ + Math.sin(t * s.speed * 0.7 + s.phaseZ) * 0.12;

      const dx = cursorX - nx;
      const dy = cursorY - ny;
      const d2 = dx * dx + dy * dy;
      if (d2 < 3.6) {
        const pull = (1 - d2 / 3.6) * 0.22;
        nx += dx * pull;
        ny += dy * pull;
      }

      arr[i * 3] = nx;
      arr[i * 3 + 1] = ny;
      arr[i * 3 + 2] = nz;
    }
    posAttr.needsUpdate = true;

    // Dynamic synapse edges
    const lPosAttr = linesGeo.getAttribute('position') as THREE.BufferAttribute;
    const lColAttr = linesGeo.getAttribute('color') as THREE.BufferAttribute;
    const lArr = lPosAttr.array as Float32Array;
    const cArr = lColAttr.array as Float32Array;
    const maxDistSq = CONNECT_DIST * CONNECT_DIST;

    let edgeCount = 0;
    for (let i = 0; i < NODE_COUNT && edgeCount < MAX_EDGES; i++) {
      const x1 = arr[i * 3];
      const y1 = arr[i * 3 + 1];
      const z1 = arr[i * 3 + 2];

      for (let j = i + 1; j < NODE_COUNT && edgeCount < MAX_EDGES; j++) {
        const dx = arr[j * 3] - x1;
        const dy = arr[j * 3 + 1] - y1;
        const dz = arr[j * 3 + 2] - z1;
        const d2 = dx * dx + dy * dy + dz * dz;

        if (d2 < maxDistSq) {
          const strength = 1 - Math.sqrt(d2) / CONNECT_DIST;
          const intensity = strength * (isDark ? 0.65 : 0.45);
          const mix = (i + j) % 4 === 0 ? secondaryColor : primaryColor;
          const offset = edgeCount * 6;

          lArr[offset] = x1;
          lArr[offset + 1] = y1;
          lArr[offset + 2] = z1;
          lArr[offset + 3] = arr[j * 3];
          lArr[offset + 4] = arr[j * 3 + 1];
          lArr[offset + 5] = arr[j * 3 + 2];

          cArr[offset] = mix.r * intensity;
          cArr[offset + 1] = mix.g * intensity;
          cArr[offset + 2] = mix.b * intensity;
          cArr[offset + 3] = mix.r * intensity;
          cArr[offset + 4] = mix.g * intensity;
          cArr[offset + 5] = mix.b * intensity;

          edgeCount++;
        }
      }
    }

    linesGeo.setDrawRange(0, edgeCount * 2);
    lPosAttr.needsUpdate = true;
    lColAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[offsetX, 0.05, 0]}>
      <lineSegments ref={linesRef} geometry={linesGeo}>
        <lineBasicMaterial
          key={isDark ? 'dark-line' : 'light-line'}
          vertexColors
          transparent
          opacity={isDark ? 0.58 : 0.42}
          depthWrite={false}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </lineSegments>
      <points ref={pointsRef} geometry={pointsGeo}>
        <pointsMaterial
          key={isDark ? 'dark-pts' : 'light-pts'}
          size={isDark ? 0.085 : 0.075}
          vertexColors
          transparent
          opacity={isDark ? 0.92 : 0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/**
 * Lazy-loaded React Three Fiber neural network background for the Hero section.
 * Pauses rendering when scrolled out of view and falls back cleanly if WebGL context is lost.
 */
export default function NeuralNetworkHero() {
  const { theme } = useTheme();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (contextLost) return <NeuralFallback />;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-60 md:opacity-85"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        frameloop={inView ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <NeuralCloud isDark={theme === 'dark'} />
      </Canvas>
    </div>
  );
}
