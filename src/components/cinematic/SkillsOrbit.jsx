import { useMemo, useRef, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { STONES, STONE_MODEL_OBJECTS } from '../../data';

const MODEL_PATH = '/models/infinity-stones.glb';
const MINI_STONE_SCALE = 0.003;
const STONE_ORBIT_RADIUS = 0.58;

const normalizeName = (name) => String(name).toLowerCase().replace(/[^a-z0-9]/g, '');

function findNamedObject(root, candidates = []) {
  const wanted = candidates.map(normalizeName);
  let result = null;
  root.traverse((child) => {
    if (result || !child.name) return;
    if (wanted.includes(normalizeName(child.name))) result = child;
  });
  return result;
}

function cloneMesh(source, accent) {
  const clone = source.clone(true);
  clone.traverse((child) => {
    if (!child.isMesh) return;
    if (Array.isArray(child.material)) {
      child.material = child.material.map((m) => {
        const nm = m.clone();
        nm.emissive = new THREE.Color(accent);
        nm.emissiveIntensity = 1.8;
        nm.toneMapped = false;
        return nm;
      });
    } else if (child.material) {
      child.material = child.material.clone();
      child.material.emissive = new THREE.Color(accent);
      child.material.emissiveIntensity = 1.8;
      child.material.toneMapped = false;
    }
    child.castShadow = false;
    child.receiveShadow = false;
  });
  clone.position.set(0, 0, 0);
  clone.rotation.set(0, 0, 0);
  clone.scale.set(1, 1, 1);
  return clone;
}

function MiniStone({ stone, index, gltf, still = false }) {
  const group = useRef();
  const source = useMemo(
    () => findNamedObject(gltf.scene, stone.modelObjectNames || []),
    [gltf.scene, stone.modelObjectNames]
  );
  const visual = useMemo(() => {
    let mesh = source;
    if (!mesh) {
      const meshes = [];
      gltf.scene.traverse((child) => {
        if (child.isMesh) meshes.push(child);
      });
      mesh = meshes[index] ?? null;
    }
    return mesh ? cloneMesh(mesh, stone.accent) : null;
  }, [source, stone.accent, gltf.scene, index]);
  const baseAngle = useMemo(() => (index / STONES.length) * Math.PI * 2, [index]);

  useFrame((state) => {
    if (!group.current || !visual) return;
    const t = state.clock.elapsedTime;
    const angle = baseAngle + (still ? 0 : t * (Math.PI * 2 / 12));
    const x = Math.cos(angle) * STONE_ORBIT_RADIUS;
    const y = Math.sin(angle) * STONE_ORBIT_RADIUS * 0.45;
    const z = Math.sin(angle) * 0.15;

    group.current.position.set(x, y, z);
    if (!still) {
      group.current.rotation.y += 0.018;
      group.current.rotation.x = Math.sin(t * 0.8 + index) * 0.15;
    }

    const pulse = still ? 0.5 : (Math.sin(t * 3 + index) + 1) / 2;
    visual.traverse((child) => {
      if (!child.isMesh) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        if (m && 'emissiveIntensity' in m) m.emissiveIntensity = 1.5 + pulse * 2.0;
      });
    });
  });

  if (!visual) return null;

  return (
    <group ref={group}>
      <primitive object={visual} scale={MINI_STONE_SCALE} />
      <pointLight color={stone.accent} intensity={1.2} distance={0.8} decay={2} />
    </group>
  );
}

function OrbitScene({ still = false }) {
  const gltf = useGLTF(MODEL_PATH);
  const rig = useRef();

  useFrame((state) => {
    if (!rig.current || still) return;
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, state.pointer.x * 0.08, 0.03);
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -state.pointer.y * 0.04, 0.03);
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[2, 3, 4]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-2, 1, 2]} intensity={1.0} color="#7c3aed" />
      <group ref={rig}>
        {STONES.map((stone, index) => (
          <MiniStone key={stone.id} stone={stone} index={index} gltf={gltf} still={still} />
        ))}
      </group>
    </>
  );
}

/**
 * Animates the skill text labels in a JS-driven orbit so they rotate
 * continuously around the center hub. Runs with requestAnimationFrame
 * independently of Three.js.
 */
function useOrbitAnimation(containerRef, itemsSelector, speed, radii, still = false) {
  const speedRef = useRef(speed);
  const radiiRef = useRef(radii);
  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { radiiRef.current = radii; }, [radii]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (still) {
      // Less motion: lay the labels on their base positions and stop.
      const items = container.querySelectorAll(itemsSelector);
      items.forEach((el, i) => {
        const baseAngle = (i / items.length) * Math.PI * 2;
        const radius = (radii?.[i]) ?? (160 + (i % 3) * 22);
        const cx = container.offsetWidth / 2;
        const cy = container.offsetHeight / 2;
        const x = cx + Math.cos(baseAngle) * radius;
        const y = cy + Math.sin(baseAngle) * radius * 0.55;
        el.style.transform = `translate(${x - cx}px, ${y - cy}px) translate(-50%, -50%)`;
      });
      return undefined;
    }
    let raf;
    const start = performance.now();

    const loop = (now) => {
      const elapsed = (now - start) / 1000;
      const items = container.querySelectorAll(itemsSelector);
      const cx = container.offsetWidth / 2;
      const cy = container.offsetHeight / 2;

      items.forEach((el, i) => {
        const baseAngle = (i / items.length) * Math.PI * 2;
        const sp = speedRef.current ?? (Math.PI * 2 / 20);
        const radius = (radiiRef.current?.[i]) ?? (160 + (i % 3) * 22);
        const angle = baseAngle + elapsed * sp;

        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius * 0.55;

        el.style.transform = `translate(${x - cx}px, ${y - cy}px) translate(-50%, -50%)`;
      });

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // Only run once — speed and radii live in refs, so no re-run is needed.
  }, [containerRef, itemsSelector, radii, still]);
}

export default function SkillsOrbit({ skills = [], still = false }) {
  const containerRef = useRef(null);

  // Stable radii array so useOrbitAnimation doesn't re-run unnecessarily.
  // Small screens show a 260px orbit, so the labels need a shorter radius.
  const skillRadii = useMemo(() => {
    const narrow = window.innerWidth < 900;
    return skills.map((_, i) => (narrow ? 96 + (i % 3) * 12 : 168 + (i % 3) * 20));
  }, [skills]);

  const skillSpeed = Math.PI * 2 / 22; // one orbit per 22s

  useOrbitAnimation(containerRef, '.skills-orbit-label', skillSpeed, skillRadii, still);

  return (
    <div className="skills-orbit-v2" ref={containerRef} aria-label="Skills orbit">
      {/* 3D canvas: stones orbit inside here */}
      <div className="skills-orbit-canvas-wrap" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          camera={{ position: [0, 0, 3.2], fov: 45 }}
        >
          <Suspense fallback={null}>
            <OrbitScene still={still} />
          </Suspense>
        </Canvas>
      </div>

      {/* JS-driven text label orbit — positioned absolutely from center */}
      <div className="skills-orbit-labels" aria-label="Skill list">
        {skills.map((skill) => (
          <span key={skill} className="skills-orbit-label">
            {skill}
          </span>
        ))}
      </div>

    </div>
  );
}

useGLTF.preload(MODEL_PATH);
