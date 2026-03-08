import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Animated Grid
function Grid() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(200, 200, 50, 50);
    return geo;
  }, []);
  
  const material = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: 0x333333,
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
  }, []);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.0005;
    }
  });

  return (
    <mesh 
      ref={meshRef} 
      geometry={geometry} 
      material={material}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -10, 0]}
    />
  );
}

// Floating Particles
function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(300 * 3);
    const vel = new Float32Array(300 * 3);
    
    for (let i = 0; i < 300; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
      
      vel[i * 3] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    
    return [pos, vel];
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.3,
      color: 0xffffff,
      transparent: true,
      opacity: 0.4
    });
  }, []);

  useFrame(() => {
    if (pointsRef.current) {
      const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < 300; i++) {
        pos[i * 3] += velocities[i * 3];
        pos[i * 3 + 1] += velocities[i * 3 + 1];
        pos[i * 3 + 2] += velocities[i * 3 + 2];
        
        // Wrap around
        if (pos[i * 3] > 50) pos[i * 3] = -50;
        if (pos[i * 3] < -50) pos[i * 3] = 50;
        if (pos[i * 3 + 1] > 50) pos[i * 3 + 1] = -50;
        if (pos[i * 3 + 1] < -50) pos[i * 3 + 1] = 50;
        if (pos[i * 3 + 2] > 50) pos[i * 3 + 2] = -50;
        if (pos[i * 3 + 2] < -50) pos[i * 3 + 2] = 50;
      }
      
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.rotation.y += 0.0002;
    }
  });

  return (
    <points 
      ref={pointsRef} 
      geometry={geometry} 
      material={material}
    />
  );
}

// Glowing Orbs
function GlowingOrbs() {
  const orb1Ref = useRef<THREE.Mesh>(null);
  const orb2Ref = useRef<THREE.Mesh>(null);
  
  const orbGeometry = useMemo(() => new THREE.SphereGeometry(8, 32, 32), []);
  
  const orb1Material = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: 0xff3333,
      transparent: true,
      opacity: 0.05
    });
  }, []);
  
  const orb2Material = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: 0xff0000,
      transparent: true,
      opacity: 0.03
    });
  }, []);

  useFrame(({ clock }) => {
    if (orb1Ref.current) {
      orb1Ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 2;
    }
    if (orb2Ref.current) {
      orb2Ref.current.position.y = Math.cos(clock.getElapsedTime() * 0.3) * 3;
    }
  });

  return (
    <>
      <mesh 
        ref={orb1Ref}
        geometry={orbGeometry}
        material={orb1Material}
        position={[-30, 0, -40]}
      />
      <mesh 
        ref={orb2Ref}
        geometry={orbGeometry}
        material={orb2Material}
        position={[30, 5, -50]}
      />
    </>
  );
}

// Main Background Scene
function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <Grid />
      <Particles />
      <GlowingOrbs />
    </>
  );
}

// Camera Controller
function CameraController() {
  const mouseRef = useRef({ x: 0, y: 0 });
  
  useFrame(({ camera }) => {
    const targetX = mouseRef.current.x * 2;
    const targetY = mouseRef.current.y * 2 + 10;
    
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  
  // Track mouse movement
  if (typeof window !== 'undefined') {
    window.addEventListener('mousemove', (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });
  }
  
  return null;
}

// Main Background Component
export default function Background() {
  return (
    <div id="canvas-container">
      <Canvas
        camera={{ position: [0, 10, 30], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
        <CameraController />
      </Canvas>
    </div>
  );
}
