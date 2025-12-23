import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CONFIG, TreeShader } from '../constants';

interface TreeProps {
  isExploding: boolean;
}

const Tree: React.FC<TreeProps> = ({ isExploding }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Generate Geometry Data
  const { positions, targetPositions, sizes } = useMemo(() => {
    const pos = new Float32Array(CONFIG.treeParticleCount * 3);
    const targetPos = new Float32Array(CONFIG.treeParticleCount * 3);
    const s = new Float32Array(CONFIG.treeParticleCount);

    for (let i = 0; i < CONFIG.treeParticleCount; i++) {
      // Tree shape: Cone distribution
      const h = Math.random() * 25;
      const r = (25 - h) * 0.35 * Math.pow(Math.random(), 0.5);
      const a = Math.random() * Math.PI * 2;

      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = h - 10;
      pos[i * 3 + 2] = Math.sin(a) * r;

      // Scattered state (Background for answer)
      targetPos[i * 3] = (Math.random() - 0.5) * 60;
      targetPos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      targetPos[i * 3 + 2] = (Math.random() - 0.5) * 60;

      s[i] = Math.random() * 0.5 + 0.1;
    }

    return { positions: pos, targetPositions: targetPos, sizes: s };
  }, []);

  // Animation Loop
  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      
      // Smoothly interpolate morph progress based on state
      const targetMorph = isExploding ? 1.0 : 0.0;
      materialRef.current.uniforms.uMorphProgress.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uMorphProgress.value,
        targetMorph,
        0.05
      );
    }
  });

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMorphProgress: { value: 0 },
    uCoreColor: { value: CONFIG.colors.core },
    uGlowColor: { value: CONFIG.colors.glow },
    uEdgeColor: { value: CONFIG.colors.edge }
  }), []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aTargetPos"
          count={targetPositions.length / 3}
          array={targetPositions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={TreeShader.vertex}
        fragmentShader={TreeShader.fragment}
        uniforms={uniforms}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export default Tree;