import * as THREE from 'three';

export const CONFIG = {
  treeParticleCount: 45000,
  snowCount: 2000,
  colors: {
    core: new THREE.Color("#22ff88"),
    glow: new THREE.Color("#ff66aa"),
    edge: new THREE.Color("#ffd700")
  },
  bloom: { strength: 1.8, radius: 0.4, threshold: 0.1 }
};

export const ANSWERS = [
  "YES, ABSOLUTELY", 
  "TRUST THE PROCESS", 
  "IT IS CERTAIN", 
  "SIGNS POINT TO YES",
  "THE STARS ALIGN", 
  "CHOOSE YOUR PATH", 
  "MIRACLES ARE NEAR"
];

export const TreeShader = {
  vertex: `
    uniform float uTime;
    uniform float uMorphProgress;
    attribute float aSize;
    attribute vec3 aTargetPos;
    varying vec3 vColor;
    varying float vDistance;

    void main() {
        vec3 pos = mix(position, aTargetPos, uMorphProgress);
        
        // Breathing wave effect
        float noise = sin(uTime * 2.0 + position.y * 0.5) * 0.1;
        pos.x += noise;
        pos.z += noise;
        pos.y += sin(uTime * 1.0 + position.x) * 0.2;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = aSize * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;

        vDistance = length(position.xz);
        vColor = position; 
    }
  `,
  fragment: `
    uniform vec3 uCoreColor;
    uniform vec3 uGlowColor;
    uniform vec3 uEdgeColor;
    varying vec3 vColor;
    varying float vDistance;

    void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;

        // Soft radial falloff
        float strength = pow(1.0 - d * 2.0, 2.0);

        // Radius based color mixing: Core Green -> Coral Pink -> Gold Edge
        float r = vDistance / 6.0;
        vec3 color = mix(uCoreColor, uGlowColor, smoothstep(0.0, 0.4, r));
        color = mix(color, uEdgeColor, smoothstep(0.4, 1.0, r));

        gl_FragColor = vec4(color, strength);
    }
  `
};