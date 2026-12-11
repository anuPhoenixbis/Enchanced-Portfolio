import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/**
 * REAL MODEL RENDERER
 * -------------------
 * The uploaded GLB contains six independent meshes. We render exactly one
 * mesh per Stone and clone its material so one Stone can glow without
 * accidentally changing the other five.
 */
const MODEL_PATH = '/models/infinity-stones.glb';

/**
 * three.js sanitizes GLTF node names (spaces and dots become underscores and
 * brackets are dropped), so compare a stripped-down form of the name.
 */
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

function prepareClone(source) {
  const clone = source.clone(true);
  clone.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = true;
    child.receiveShadow = true;
    if (Array.isArray(child.material)) child.material = child.material.map((m) => m.clone());
    else child.material = child.material.clone();

    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((material) => {
      if (!material) return;
      material.userData.baseEmissive = material.emissive?.clone?.() ?? new THREE.Color('#000000');
      material.userData.baseIntensity = material.emissiveIntensity ?? 1;
      material.toneMapped = false;
    });
  });
  // The GLB is a single scene containing six stones laid out side-by-side.
  // We render each mesh as an independent hero object, so remove the source
  // scene's placement transform and let the React group control positioning.
  clone.position.set(0, 0, 0);
  clone.rotation.set(0, 0, 0);
  clone.scale.set(1, 1, 1);
  return clone;
}

function applyGlow(object, accent, active, pulse) {
  object.traverse((child) => {
    if (!child.isMesh) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => {
      if (!material || !('emissive' in material)) return;
      const base = material.userData.baseEmissive ?? new THREE.Color('#000000');
      const baseIntensity = material.userData.baseIntensity ?? 0;
      const target = new THREE.Color(accent);
      if (active) {
        material.emissive.copy(target).lerp(base, 0.45);
        material.emissiveIntensity = 1.15 + pulse * 0.75;
      } else {
        material.emissive.copy(base);
        material.emissiveIntensity = Math.min(baseIntensity, 0.2);
      }
      material.toneMapped = false;
      material.needsUpdate = true;
    });
  });
}

/**
 * The model is very large in its source coordinate system, so every Stone is
 * normalized to a comfortable portfolio size. This scale is intentionally
 * centralized so you can change it in one place later.
 */
const MODEL_SCALE = 0.0072;

export default function Stone({ stone, index, active, progress = 0, motion = true }) {
  const gltf = useGLTF(MODEL_PATH);
  const group = useRef();
  const lastActive = useRef(null);
  const halo = useRef();
  const source = useMemo(
    () => findNamedObject(gltf.scene, stone.modelObjectNames || []),
    [gltf.scene, stone.modelObjectNames]
  );
  // Fallback: if the name lookup misses, use the nth mesh of the model.
  const visual = useMemo(() => {
    let mesh = source;
    if (!mesh) {
      const meshes = [];
      gltf.scene.traverse((child) => {
        if (child.isMesh) meshes.push(child);
      });
      mesh = meshes[index] ?? null;
    }
    return mesh ? prepareClone(mesh) : null;
  }, [source, gltf.scene, index]);

  useFrame((state) => {
    if (!group.current || !visual) return;

    // Less motion: place the Stone once, and only when the active chapter changes.
    if (!motion) {
      if (lastActive.current === active) return;
      lastActive.current = active;
      const wide = window.innerWidth >= 900;
      group.current.position.set(wide ? 2.45 : 0, wide ? 0.15 : 1.5, 0.4);
      group.current.rotation.set(0, 0, 0);
      group.current.scale.setScalar(active ? (wide ? 1.15 : 0.9) : 0.001);
      group.current.visible = active;
      applyGlow(visual, stone.accent, active, 0.5);
      if (halo.current) {
        // On phones the flat halo reads as a grey blob, so drop it there.
        halo.current.visible = wide;
        halo.current.scale.setScalar(active ? 1.22 : 0.65);
        halo.current.material.opacity = active ? 0.15 : 0.018;
      }
      return;
    }

    const t = state.clock.elapsedTime;
    const activeIndex = Math.max(0, progress * 6 - 0.001);
    const chapterDrift = (activeIndex % 1) * 0.18;

    // Only the Stone of the current chapter is visible. Every other Stone is
    // scaled to nothing, so the intro and the ending stay clear.
    const narrow = window.innerWidth < 900;
    const target = new THREE.Vector3(
      (narrow ? 0 : 2.45) + Math.sin(t * 0.32) * 0.08,
      (narrow ? 1.5 : 0.15) + Math.sin(t * 0.75 + index) * 0.1,
      0.4 + chapterDrift
    );
    group.current.position.lerp(target, 0.075);

    const targetScale = active ? (narrow ? 0.9 : 1.15) : 0.001;
    const scale = THREE.MathUtils.lerp(group.current.scale.x, targetScale, active ? 0.09 : 0.14);
    group.current.scale.setScalar(scale);

    // Hidden Stones must not keep a light on the chapter behind them.
    if (group.current.visible !== (scale > 0.01)) group.current.visible = scale > 0.01;

    group.current.rotation.y += active ? 0.009 : 0.004;
    group.current.rotation.x = Math.sin(t * 0.45 + index) * 0.12;
    group.current.rotation.z = Math.cos(t * 0.35 + index) * 0.06;

    const pulse = (Math.sin(t * 3.5) + 1) / 2;
    applyGlow(visual, stone.accent, active, pulse);

    if (halo.current) {
      halo.current.visible = !narrow;
      halo.current.scale.setScalar(active ? 1.15 + pulse * 0.14 : 0.65);
      halo.current.material.opacity = active ? 0.11 + pulse * 0.08 : 0.018;
    }
  });

  if (!visual) return null;

  return (
    <group ref={group} scale={0.001}>
      <primitive object={visual} scale={MODEL_SCALE} />
      {/* Soft additive-looking disc behind the crystal. It is HTML-like in
          spirit but rendered in WebGL so it follows the Stone naturally. */}
      <mesh ref={halo} position={[0, 0, -0.08]} rotation={[0, 0, 0]}>
        <circleGeometry args={[0.95, 64]} />
        <meshBasicMaterial color={stone.accent} transparent opacity={0.02} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <pointLight color={stone.accent} intensity={active ? 4 : 0.05} distance={active ? 5.5 : 1.5} decay={2} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
