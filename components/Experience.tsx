import React, { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll, Float, Stars, Text, MeshDistortMaterial, Sparkles, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = ({ count = 200 }) => {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { viewport, mouse } = useThree();
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 200;
      const xFactor = -50 + Math.random() * 100;
      const yFactor = -50 + Math.random() * 100;
      const zFactor = -50 + Math.random() * 100;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    
    // Parallax effect based on mouse
    const targetX = (mouse.x * viewport.width) / 50;
    const targetY = (mouse.y * viewport.height) / 50;

    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
      
      t = particle.t += speed / 2;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t);

      // Add gentle movement + mouse parallax
      particle.mx += (targetX - particle.mx) * 0.02;
      particle.my += (targetY - particle.my) * 0.02;

      dummy.position.set(
        (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      dummy.scale.set(s, s, s);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[0.2, 0]} />
      <meshStandardMaterial color="#6366f1" roughness={0.4} metalness={0.8} />
    </instancedMesh>
  );
};

const MainObject = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const scroll = useScroll();
  const { viewport } = useThree();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Rotate constantly
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;

    // Scroll interaction
    const offset = scroll.offset;
    
    // Position interpolation based on scroll
    // 0: Center (Hero)
    // 0.25: Left (About)
    // 0.5: Right (Experience)
    // 0.75: Center (Skills)
    // 1: Center (Contact)
    
    // Smooth visual transitions
    const finalScale = 1 + Math.sin(offset * Math.PI * 4) * 0.2; // Pulse effect on scroll
    meshRef.current.scale.setScalar(finalScale);

    // Calculate position
    // Move slightly left/right based on scroll section to balance the HTML content
    const xPos = Math.sin(offset * Math.PI * 2) * (viewport.width / 4);
    const yPos = -offset * viewport.height * 0.2; // Move down slightly
    const zPos = Math.cos(offset * Math.PI * 2) * 2; // Zoom in/out

    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, xPos, 0.1);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, yPos, 0.1);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, zPos, 0.1);
    
    // Color shift based on scroll
    // We can't easily animate hex colors in vanilla three without libs, but MeshDistortMaterial handles simple colors
    // A more advanced way is using state to switch colors
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[2, 0, 0]} scale={1.8}>
        <icosahedronGeometry args={[1, 6]} />
        <MeshDistortMaterial 
          color="#4f46e5" 
          speed={3} 
          distort={0.4} 
          radius={1}
          roughness={0.2} 
          metalness={0.8} 
        />
      </mesh>
    </Float>
  );
};

const FloatingShapes = () => {
    const groupRef = useRef<THREE.Group>(null);
    const scroll = useScroll();

    useFrame(() => {
        if(groupRef.current) {
            // Move shapes up as we scroll down to give a sensation of descending
            groupRef.current.position.y = scroll.offset * 20;
            groupRef.current.rotation.y = scroll.offset * Math.PI;
        }
    });

    return (
        <group ref={groupRef} position={[0, -10, 0]}>
            {/* Shapes for About Section */}
            <mesh position={[-3, -8, -2]}>
                <torusGeometry args={[1, 0.4, 16, 100]} />
                <meshStandardMaterial color="#ec4899" wireframe />
            </mesh>
            
            <mesh position={[3, -16, 2]} rotation={[0.5, 1, 0]}>
                <octahedronGeometry args={[1.5]} />
                <meshStandardMaterial color="#06b6d4" roughness={0.2} metalness={1} />
            </mesh>

             <mesh position={[-2, -24, 0]} rotation={[1, 0.5, 0]}>
                <boxGeometry args={[1.5, 1.5, 1.5]} />
                <meshStandardMaterial color="#8b5cf6" transparent opacity={0.6} />
            </mesh>
        </group>
    )
}

const Background = () => {
    return (
        <>
             <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1.5} />
             <Sparkles count={500} scale={10} size={2} speed={0.4} opacity={0.5} color="#fff" />
        </>
    )
}

const Lighting = () => {
    const lightRef = useRef<THREE.PointLight>(null);
    const { mouse, viewport } = useThree();

    useFrame(() => {
        if (lightRef.current) {
            // Light follows mouse for interactive feel
            const x = (mouse.x * viewport.width) / 2;
            const y = (mouse.y * viewport.height) / 2;
            lightRef.current.position.set(x, y, 5);
        }
    });

    return (
        <>
            <ambientLight intensity={0.2} />
            <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
            <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ec4899" />
            
            {/* Mouse follower light */}
            <pointLight ref={lightRef} distance={10} intensity={2} color="#06b6d4" decay={2} />
        </>
    )
}

export const Experience: React.FC = () => {
  return (
    <>
      <Lighting />
      <Background />
      <MainObject />
      <ParticleField count={300} />
      <FloatingShapes />
      
      {/* Fog to blend distant objects */}
      <fog attach="fog" args={['#050505', 5, 30]} />
    </>
  );
};
