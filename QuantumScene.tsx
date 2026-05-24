/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Cylinder, Stars, Environment, Box } from '@react-three/drei';
import * as THREE from 'three';

// A floating golden sun with orbital paths representing the Aegean Sea and Cyclades alignment
const AegeanSun = ({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.position.y = position[1] + Math.sin(t * 1.5 + position[0]) * 0.15;
      ref.current.rotation.y = t * 0.2;
    }
  });

  return (
    <Sphere ref={ref} args={[1, 32, 32]} position={position} scale={scale}>
      <MeshDistortMaterial
        color={color}
        envMapIntensity={1}
        clearcoat={1}
        clearcoatRoughness={0.1}
        metalness={0.9}
        distort={0.25}
        speed={1}
      />
    </Sphere>
  );
};

const AegeanHorizonOrbiter = () => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
       const t = state.clock.getElapsedTime();
       ref.current.rotation.x = Math.sin(t * 0.1) * 0.1;
       ref.current.rotation.y = t * 0.08;
    }
  });

  return (
    <Torus ref={ref} args={[3, 0.04, 8, 100]} rotation={[Math.PI / 2.3, 0, 0]}>
      <meshStandardMaterial color="#C5A059" emissive="#C5A059" emissiveIntensity={0.3} transparent opacity={0.5} wireframe />
    </Torus>
  );
}

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-70 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 7], fov: 40 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FAF9F5" />
        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
          {/* Main Golden Sun of Santorini */}
          <AegeanSun position={[0, 0, 0]} color="#C5A059" scale={1.4} />
          <AegeanHorizonOrbiter />
        </Float>
        
        {/* Secondary floating blue sky particles / Cyclades references */}
        <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.8}>
           <AegeanSun position={[-3.5, 1.2, -2]} color="#1E3A8A" scale={0.4} />
           <AegeanSun position={[3.5, -1.2, -2.5]} color="#3B82F6" scale={0.5} />
        </Float>

        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
};

// A highly polished, minimalist 3D Greek Cycladic Windmill representing local Santorini architecture
export const QuantumComputerScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0 bg-[#F5F4F0] rounded-xl overflow-hidden">
      <Canvas camera={{ position: [0, 1, 4.5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <spotLight position={[5, 10, 5]} angle={0.4} penumbra={1} intensity={1.5} color="#C5A059" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} />
        <Environment preset="studio" />
        
        <Float rotationIntensity={0.3} floatIntensity={0.1} speed={1}>
          <group rotation={[0, -Math.PI / 4, 0]} position={[0, -0.4, 0]}>
            
            {/* Windmill Cylindrical Body (Traditional Cycladic Stone Tower in White) */}
            <Cylinder args={[0.8, 1, 2.2, 32]} position={[0, 1.1, 0]}>
              <meshStandardMaterial color="#FFFFFF" roughness={0.8} metalness={0.1} />
            </Cylinder>
            
            {/* Conical Roof (Brown/Straw texture simulation) */}
            <Cylinder args={[0, 0.85, 0.6, 32]} position={[0, 2.45, 0]}>
              <meshStandardMaterial color="#8B5A2B" roughness={0.9} metalness={0} />
            </Cylinder>

            {/* Rotating Windmill Sails / Blade Assembly */}
            <WindmillBlades position={[0, 2.15, 0.9]} />

            {/* Small Arched Wooden Door */}
            <Box args={[0.3, 0.5, 0.1]} position={[0, 0.25, 0.95]} rotation={[0, 0, 0]}>
               <meshStandardMaterial color="#4A2511" roughness={0.7} />
            </Box>

            {/* Little windows */}
            <Box args={[0.15, 0.2, 0.1]} position={[0.4, 1.4, 0.7]} rotation={[0, Math.PI / 6, 0]}>
               <meshStandardMaterial color="#1E3A8A" roughness={0.2} />
            </Box>
            <Box args={[0.15, 0.2, 0.1]} position={[-0.4, 1.4, 0.7]} rotation={[0, -Math.PI / 6, 0]}>
               <meshStandardMaterial color="#1E3A8A" roughness={0.2} />
            </Box>

            {/* Stone Ground circle */}
            <Cylinder args={[1.5, 1.6, 0.08, 32]} position={[0, 0, 0]}>
               <meshStandardMaterial color="#9CA3AF" roughness={0.9} />
            </Cylinder>
          </group>
        </Float>
      </Canvas>
    </div>
  );
};

// Component helper for rotating blades
const WindmillBlades = ({ position }: { position: [number, number, number] }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Wind speed rotation
      groupRef.current.rotation.z = state.clock.getElapsedTime() * 0.45;
    }
  });

  return (
    <group ref={groupRef} position={position}>
       {/* Central Hub */}
       <Sphere args={[0.12, 16, 16]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#C5A059" metalness={0.8} roughness={0.2} />
       </Sphere>

       {/* Horizontal Shaft */}
       <Cylinder args={[0.04, 0.04, 0.4, 8]} position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#4A2511" />
       </Cylinder>

       {/* Blades (8 traditional sails) */}
       {[...Array(8)].map((_, i) => {
          const angle = (i * Math.PI) / 4;
          return (
             <group key={i} rotation={[0, 0, angle]}>
                {/* Thin Wooden Spar */}
                <Cylinder args={[0.012, 0.012, 1.5, 8]} position={[0, 0.75, 0]}>
                   <meshStandardMaterial color="#D1D5DB" roughness={0.6} />
                </Cylinder>
                {/* White Sail Cloth */}
                <Box args={[0.15, 0.7, 0.005]} position={[0.08, 0.85, 0.02]} rotation={[0, 0.15, 0]}>
                   <meshStandardMaterial color="#F3F4F6" roughness={0.9} transparent opacity={0.95} />
                </Box>
             </group>
          );
       })}
    </group>
  );
};
