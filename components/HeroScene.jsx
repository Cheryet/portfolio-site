"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";

function Placeholder() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-[40px] border border-border/40 bg-transparent text-xs uppercase tracking-[0.4em] text-text-muted/70 dark:border-border-dark/50 dark:text-text-inverse/50">
      Visual initializing…
    </div>
  );
}

export default function HeroScene({ className = "" }) {
  const prefersReducedMotion = useReducedMotion();
  const { theme, systemTheme } = useTheme();
  const mountRef = useRef(null);
  
  // Determine if we're in dark mode
  const isDarkMode = theme === 'dark' || (theme === 'system' && systemTheme === 'dark');

  useEffect(() => {
    if (prefersReducedMotion || !mountRef.current) return;

    const mount = mountRef.current;
    const { clientWidth: width, clientHeight: height } = mount;

    // === Scene & Camera ===
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 10;

    // === Renderer ===
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // Ensure transparent
    mount.appendChild(renderer.domElement);

    // === Controls ===
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.2;

    // === Lights ===
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const pointLight = new THREE.PointLight(0x7349fb, 1.2);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // === Particle background (optional subtle floating effect) ===
    const particleCount = 100;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) positions[i] = (Math.random() - 0.5) * 20;
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.5,
    });
    const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleSystem);

    // === Cube group ===
    const cubeGroup = new THREE.Group();
    // Dynamic colors based on theme - darker colors for light mode, brighter for dark mode
    const cubeColors = isDarkMode 
      ? [0x7349fb, 0xa387ff, 0x00ffff] // Original bright colors for dark mode
      : [0x4c1d95, 0x6b21a8, 0x0891b2]; // Darker colors for light mode
    const cubes = [];
    
    for (let i = 0; i < 3; i++) {
      const size = 4 + i * 0.5;
      const cubeFrame = new THREE.Group();
      
      // Create thick lines using TubeGeometry for actual thickness
      const tubeRadius = 0.025; // Thickness of the lines
      const radialSegments = 8;
      
      // Define the 12 edges of a cube
      const edges = [
        // Bottom face
        [[-size/2, -size/2, -size/2], [size/2, -size/2, -size/2]],
        [[size/2, -size/2, -size/2], [size/2, size/2, -size/2]],
        [[size/2, size/2, -size/2], [-size/2, size/2, -size/2]],
        [[-size/2, size/2, -size/2], [-size/2, -size/2, -size/2]],
        // Top face
        [[-size/2, -size/2, size/2], [size/2, -size/2, size/2]],
        [[size/2, -size/2, size/2], [size/2, size/2, size/2]],
        [[size/2, size/2, size/2], [-size/2, size/2, size/2]],
        [[-size/2, size/2, size/2], [-size/2, -size/2, size/2]],
        // Vertical edges
        [[-size/2, -size/2, -size/2], [-size/2, -size/2, size/2]],
        [[size/2, -size/2, -size/2], [size/2, -size/2, size/2]],
        [[size/2, size/2, -size/2], [size/2, size/2, size/2]],
        [[-size/2, size/2, -size/2], [-size/2, size/2, size/2]]
      ];
      
      edges.forEach(([start, end]) => {
        const startVec = new THREE.Vector3(...start);
        const endVec = new THREE.Vector3(...end);
        const direction = endVec.clone().sub(startVec);
        const length = direction.length();
        
        // Create tube geometry
        const curve = new THREE.LineCurve3(startVec, endVec);
        const tubeGeometry = new THREE.TubeGeometry(curve, 1, tubeRadius, radialSegments);
        const tubeMaterial = new THREE.MeshBasicMaterial({
          color: cubeColors[i],
          transparent: true,
          opacity: 0.9
        });
        
        const tube = new THREE.Mesh(tubeGeometry, tubeMaterial);
        cubeFrame.add(tube);
      });
      
      cubeFrame.rotation.set(Math.random() * 0.5, Math.random() * 0.5, 0);
      cubes.push(cubeFrame);
      cubeGroup.add(cubeFrame);
    }
    scene.add(cubeGroup);

    // === Nucleus ===
    const nucleusGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const nucleusMaterial = new THREE.MeshStandardMaterial({
      color: 0xa387ff,
      emissive: 0xa387ff,
      emissiveIntensity: 1,
      roughness: 0.2,
      metalness: 0.7,
    });
    const nucleus = new THREE.Mesh(nucleusGeometry, nucleusMaterial);
    scene.add(nucleus);

    // === Electrons ===
    const electrons = [];
    for (let i = 0; i < 5; i++) {
      const electronGeom = new THREE.SphereGeometry(0.1, 16, 16);
      const electronMat = new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        emissive: 0x00ffff,
        emissiveIntensity: 1,
      });
      const electron = new THREE.Mesh(electronGeom, electronMat);
      electrons.push({
        mesh: electron,
        radius: 1.5 + Math.random(),
        speed: 0.03 + Math.random() * 0.04,
        angle: Math.random() * Math.PI * 2,
        tilt: Math.random() * Math.PI,
      });
      scene.add(electron);
    }

    // === Post-processing (disabled for transparency) ===
    // Using direct rendering instead of EffectComposer to maintain transparency
    // const composer = new EffectComposer(renderer);
    // const renderPass = new RenderPass(scene, camera);
    // const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.4, 0.5, 0.1);
    // composer.addPass(renderPass);
    // composer.addPass(bloomPass);

    // === Floating animation ===
    let floatAngle = 0;
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Floating motion
      floatAngle += 0.006;
      cubeGroup.position.y = Math.sin(floatAngle) * 0.3;
      cubeGroup.position.x = Math.sin(floatAngle * 0.5) * 0.2;

      // Rotate cubes
      cubes.forEach((cube, idx) => {
        cube.rotation.x += 0.003 + idx * 0.0015;
        cube.rotation.y += 0.0045 + idx * 0.0015;
      });

      // Electrons orbiting
      electrons.forEach((electron) => {
        electron.angle += electron.speed;
        electron.mesh.position.x = Math.cos(electron.angle) * electron.radius;
        electron.mesh.position.z = Math.sin(electron.angle) * electron.radius;
        electron.mesh.position.y = Math.sin(electron.angle + electron.tilt) * 0.5;
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // === Handle resize ===
    const handleResize = () => {
      const newWidth = mount.clientWidth;
      const newHeight = mount.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      controls.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      cubeGroup.clear();
      electrons.forEach((e) => scene.remove(e.mesh));
      scene.clear();
    };
  }, [prefersReducedMotion, isDarkMode]);

  if (prefersReducedMotion) return <Placeholder />;

  return (
    <div
      ref={mountRef}
      className={`relative h-[280px] sm:h-[320px] md:h-[380px] w-full max-w-sm sm:max-w-md rounded-[32px] sm:rounded-[40px] ${className}`}
      style={{ background: "transparent" }}
    />
  );
}
