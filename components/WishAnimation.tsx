import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface WishAnimationProps {
  onComplete: () => void;
}

const WishAnimation: React.FC<WishAnimationProps> = ({ onComplete }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [startTime] = useState(Date.now());
  const DURATION = 2500; // ms

  useFrame(() => {
    if (!meshRef.current) return;

    const elapsed = Date.now() - startTime;
    const t = Math.min(elapsed / DURATION, 1);
    
    // Cubic ease out/in
    const easeT = t * t * (3 - 2 * t);

    const startPos = new THREE.Vector3(0, 0, 20);
    const endPos = new THREE.Vector3(0, 15, 0);
    
    // Lerp position
    meshRef.current.position.lerpVectors(startPos, endPos, easeT);
    
    // Add spiral/wave motion
    meshRef.current.position.x += Math.sin(t * Math.PI) * 5;
    
    // Pulsate
    const scale = 1 + Math.sin(t * Math.PI) * 2;
    meshRef.current.scale.setScalar(scale);

    if (t >= 1) {
      onComplete();
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 20]}>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshBasicMaterial color={0xffffff} />
    </mesh>
  );
};

export default WishAnimation;