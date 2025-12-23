import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import Tree from './Tree';
import { Snow, Rings, HeartTop } from './Decorations';
import WishAnimation from './WishAnimation';

interface SceneProps {
  isFlying: boolean;
  isExploding: boolean;
  onExplosionTrigger: () => void;
}

const Scene: React.FC<SceneProps> = ({ isFlying, isExploding, onExplosionTrigger }) => {
  return (
    <Canvas
      camera={{ position: [0, 12, 35], fov: 60 }}
      gl={{ 
        antialias: false, 
        powerPreference: "high-performance",
        alpha: false 
      }}
      dpr={[1, 2]}
    >
      <color attach="background" args={['#050a05']} />
      
      <Suspense fallback={null}>
        <Tree isExploding={isExploding} />
        <Snow />
        <Rings />
        <HeartTop />
        
        {isFlying && (
          <WishAnimation onComplete={onExplosionTrigger} />
        )}
        
        <EffectComposer disableNormalPass>
          <Bloom 
            luminanceThreshold={0.1} 
            mipmapBlur 
            intensity={1.8} 
            radius={0.4} 
          />
        </EffectComposer>

        <OrbitControls 
          enableDamping 
          autoRotate 
          autoRotateSpeed={0.5} 
          enablePan={false}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Suspense>
    </Canvas>
  );
};

export default Scene;