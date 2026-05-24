// src/three/SectionCanvases.jsx
// Unique Three.js 3D background per section
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

/* ── Shared: random sphere distribution ── */
function randSphere(n, r1 = 2, r2 = 5) {
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const r = r1 + Math.random() * (r2 - r1);
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    a[i*3]   = r * Math.sin(p) * Math.cos(t);
    a[i*3+1] = r * Math.sin(p) * Math.sin(t);
    a[i*3+2] = r * Math.cos(p);
  }
  return a;
}

/* ══════════════════════════════════════
   HERO — Nebula field + DNA helix
══════════════════════════════════════ */
function NebulaDust({ n = 3000, color = '#63c7ff' }) {
  const ref = useRef();
  const pos = useMemo(() => randSphere(n, 3, 8), [n]);
  useFrame(s => {
    if (ref.current) {
      ref.current.rotation.y = s.clock.elapsedTime * 0.025;
      ref.current.rotation.z = s.clock.elapsedTime * 0.01;
    }
  });
  return (
    <Points ref={ref} positions={pos} stride={3} frustumCulled={false}>
      <PointMaterial transparent color={color} size={0.018} sizeAttenuation depthWrite={false} opacity={0.55} />
    </Points>
  );
}

function DNAHelix() {
  const g1 = useRef(), g2 = useRef();
  useFrame(s => {
    const t = s.clock.elapsedTime;
    if (g1.current) { g1.current.rotation.y = t * 0.18; }
    if (g2.current) { g2.current.rotation.y = -t * 0.12; }
  });
  const helixPts = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 6;
      pts.push(new THREE.Vector3(Math.cos(a) * 1.8, (i - 30) * 0.15, Math.sin(a) * 1.8));
    }
    return pts;
  }, []);
  const helixPts2 = useMemo(() => helixPts.map(p => new THREE.Vector3(-p.x, p.y, -p.z)), [helixPts]);
  const curve1 = useMemo(() => new THREE.CatmullRomCurve3(helixPts), [helixPts]);
  const curve2 = useMemo(() => new THREE.CatmullRomCurve3(helixPts2), [helixPts2]);
  return (
    <group>
      <mesh ref={g1} position={[4, 0, -1]}>
        <tubeGeometry args={[curve1, 80, 0.015, 6, false]} />
        <meshBasicMaterial color="#63c7ff" transparent opacity={0.25} />
      </mesh>
      <mesh ref={g2} position={[4, 0, -1]}>
        <tubeGeometry args={[curve2, 80, 0.015, 6, false]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

export function HeroCanvas3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ alpha: true, antialias: true }} style={{ position: 'absolute', inset: 0 }}>
      <NebulaDust n={3000} color="#63c7ff" />
      <NebulaDust n={800} color="#a78bfa" />
      <DNAHelix />
    </Canvas>
  );
}

/* ══════════════════════════════════════
   ABOUT — Floating morphing orb + grid
══════════════════════════════════════ */
function MorphOrb() {
  const ref = useRef();
  useFrame(s => {
    const t = s.clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.x = t * 0.15;
      ref.current.rotation.z = t * 0.1;
      ref.current.position.y = Math.sin(t * 0.5) * 0.4;
      ref.current.position.x = Math.cos(t * 0.3) * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={[3, 0, -1]}>
      <sphereGeometry args={[1.2, 64, 64]} />
      <MeshDistortMaterial color="#63c7ff" distort={0.45} speed={2.5} transparent opacity={0.07} wireframe={false} />
    </mesh>
  );
}

function GridLines() {
  const ref = useRef();
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pts = [];
    for (let i = -10; i <= 10; i++) {
      pts.push(-10, 0, i,  10, 0, i);
      pts.push(i, 0, -10,  i, 0, 10);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  useFrame(s => {
    if (ref.current) ref.current.position.y = -2 + Math.sin(s.clock.elapsedTime * 0.2) * 0.2;
  });
  return (
    <lineSegments ref={ref} geometry={geo}>
      <lineBasicMaterial color="#63c7ff" transparent opacity={0.05} />
    </lineSegments>
  );
}

export function AboutCanvas3D() {
  return (
    <Canvas camera={{ position: [0, 2, 6], fov: 55 }} gl={{ alpha: true, antialias: true }} style={{ position: 'absolute', inset: 0 }}>
      <MorphOrb />
      <GridLines />
      <NebulaDust n={800} color="#a78bfa" />
    </Canvas>
  );
}

/* ══════════════════════════════════════
   EDUCATION — Constellation network
══════════════════════════════════════ */
function ConstellationNet({ n = 120 }) {
  const ref = useRef();
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pts = [];
    const nodes = [];
    for (let i = 0; i < n; i++) {
      const x = (Math.random() - 0.5) * 14;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 6;
      nodes.push([x, y, z]);
      pts.push(x, y, z);
    }
    // connect close pairs
    const lines = [];
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i][0] - nodes[j][0];
        const dy = nodes[i][1] - nodes[j][1];
        const dz = nodes[i][2] - nodes[j][2];
        if (Math.sqrt(dx*dx+dy*dy+dz*dz) < 2.8) lines.push(...nodes[i], ...nodes[j]);
      }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return { points: g, lines: lg };
  }, [n]);

  const lref = useRef();
  useFrame(s => {
    const t = s.clock.elapsedTime * 0.04;
    if (ref.current)  ref.current.rotation.y  = t;
    if (lref.current) lref.current.rotation.y = t;
  });

  return (
    <group>
      <Points ref={ref} positions={geo.points.attributes.position.array} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#63c7ff" size={0.08} sizeAttenuation depthWrite={false} opacity={0.7} />
      </Points>
      <lineSegments ref={lref} geometry={geo.lines}>
        <lineBasicMaterial color="#63c7ff" transparent opacity={0.1} />
      </lineSegments>
    </group>
  );
}

export function EducationCanvas3D() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ alpha: true, antialias: true }} style={{ position: 'absolute', inset: 0 }}>
      <ConstellationNet n={100} />
    </Canvas>
  );
}

/* ══════════════════════════════════════
   PROJECTS — Floating geometric solids
══════════════════════════════════════ */
function FloatingSolid({ geo, pos, speed = 1, color = '#63c7ff' }) {
  const ref = useRef();
  useFrame(s => {
    const t = s.clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.x = t * 0.2 * speed;
      ref.current.rotation.y = t * 0.3 * speed;
      ref.current.position.y = pos[1] + Math.sin(t * 0.6 * speed) * 0.4;
    }
  });
  return (
    <mesh ref={ref} position={pos}>
      {geo}
      <meshBasicMaterial color={color} wireframe transparent opacity={0.18} />
    </mesh>
  );
}

export function ProjectsCanvas3D() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 55 }} gl={{ alpha: true, antialias: true }} style={{ position: 'absolute', inset: 0 }}>
      <FloatingSolid geo={<icosahedronGeometry args={[1.2, 1]} />} pos={[-5, 0, -2]}  speed={0.8} color="#63c7ff" />
      <FloatingSolid geo={<octahedronGeometry  args={[0.9]} />}    pos={[5, 1, -1]}   speed={1.1} color="#a78bfa" />
      <FloatingSolid geo={<tetrahedronGeometry  args={[1.0]} />}   pos={[0, -2, -3]}  speed={0.6} color="#63c7ff" />
      <FloatingSolid geo={<dodecahedronGeometry args={[0.7]} />}   pos={[3, 2.5, -2]} speed={1.4} color="#a78bfa" />
      <NebulaDust n={500} color="#63c7ff" />
    </Canvas>
  );
}

/* ══════════════════════════════════════
   CONTACT — Wave terrain
══════════════════════════════════════ */
function WaveTerrain() {
  const ref = useRef();
  const { positions, geo } = useMemo(() => {
    const W = 30, H = 30, SEG = 40;
    const geo = new THREE.PlaneGeometry(W, H, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    const positions = geo.attributes.position.array.slice();
    return { positions, geo };
  }, []);

  useFrame(s => {
    const t = s.clock.elapsedTime;
    const pos = ref.current?.geometry?.attributes?.position;
    if (!pos) return;
    for (let i = 0; i < pos.count; i++) {
      const x = positions[i * 3];
      const z = positions[i * 3 + 2];
      pos.array[i * 3 + 1] = Math.sin(x * 0.5 + t) * 0.4 + Math.sin(z * 0.5 + t * 0.8) * 0.3;
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh ref={ref} geometry={geo} position={[0, -2, -3]}>
      <meshBasicMaterial color="#63c7ff" wireframe transparent opacity={0.07} />
    </mesh>
  );
}

export function ContactCanvas3D() {
  return (
    <Canvas camera={{ position: [0, 3, 8], fov: 55 }} gl={{ alpha: true, antialias: true }} style={{ position: 'absolute', inset: 0 }}>
      <WaveTerrain />
      <NebulaDust n={600} color="#a78bfa" />
    </Canvas>
  );
}
