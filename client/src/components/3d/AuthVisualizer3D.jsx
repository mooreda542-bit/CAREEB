import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function AuthVisualizer3D({ mode = 'login' }) {
  const containerRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsReducedMotion(true);
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch (e) {
      setWebglSupported(false);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 450;
    let height = container.clientHeight || 550;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0.5, 6.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    container.appendChild(renderer.domElement);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Materials
    const navyMat = new THREE.MeshPhysicalMaterial({
      color: 0x102A43,
      roughness: 0.25,
      metalness: 0.2,
      clearcoat: 0.3,
    });

    const blueMat = new THREE.MeshPhysicalMaterial({
      color: 0x2676E8,
      roughness: 0.2,
      metalness: 0.3,
      clearcoat: 0.5,
    });

    const greenMat = new THREE.MeshPhysicalMaterial({
      color: 0x19A68C,
      roughness: 0.2,
      metalness: 0.2,
      clearcoat: 0.4,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xE2E8F0,
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
      transmission: 0.7,
      thickness: 0.6,
    });

    // 1. Central Security Shield / Digital Gate
    const gateGroup = new THREE.Group();

    // Outer Shield frame (Navy & Blue)
    const shieldGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.2, 6);
    const shieldMesh = new THREE.Mesh(shieldGeo, navyMat);
    shieldMesh.rotation.x = Math.PI / 2;
    gateGroup.add(shieldMesh);

    // Inner Core (Glass with Blue Accent)
    const innerGeo = new THREE.CylinderGeometry(1.0, 1.0, 0.25, 6);
    const innerMesh = new THREE.Mesh(innerGeo, glassMat);
    innerMesh.rotation.x = Math.PI / 2;
    gateGroup.add(innerMesh);

    // Verified Check / Key symbol (Green)
    const keyGeo = new THREE.TorusGeometry(0.4, 0.08, 16, 32);
    const keyMesh = new THREE.Mesh(keyGeo, greenMat);
    gateGroup.add(keyMesh);

    const pinGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.6, 16);
    const pinMesh = new THREE.Mesh(pinGeo, blueMat);
    pinMesh.position.set(0.3, -0.25, 0);
    pinMesh.rotation.z = -Math.PI / 4;
    gateGroup.add(pinMesh);

    masterGroup.add(gateGroup);

    // 2. Orbiting Trust Rings
    const orbit1Geo = new THREE.TorusGeometry(1.9, 0.03, 16, 64);
    const orbit1 = new THREE.Mesh(orbit1Geo, blueMat);
    orbit1.rotation.x = Math.PI / 3;
    masterGroup.add(orbit1);

    const orbit2Geo = new THREE.TorusGeometry(2.3, 0.025, 16, 64);
    const orbit2 = new THREE.Mesh(orbit2Geo, greenMat);
    orbit2.rotation.x = -Math.PI / 4;
    orbit2.rotation.y = Math.PI / 6;
    masterGroup.add(orbit2);

    // Floating Trust Badges
    const badgeGeo = new THREE.BoxGeometry(0.35, 0.35, 0.08);
    const badge1 = new THREE.Mesh(badgeGeo, blueMat);
    badge1.position.set(1.6, 1.2, 0.5);
    masterGroup.add(badge1);

    const badge2 = new THREE.Mesh(badgeGeo, greenMat);
    badge2.position.set(-1.5, -1.1, 0.4);
    masterGroup.add(badge2);

    // Lighting
    const ambient = new THREE.AmbientLight(0xFFFFFF, 0.85);
    scene.add(ambient);

    const direct = new THREE.DirectionalLight(0xFFFFFF, 1.3);
    direct.position.set(5, 5, 5);
    scene.add(direct);

    const fill = new THREE.PointLight(0x2676E8, 0.8, 8);
    fill.position.set(-4, -2, 3);
    scene.add(fill);

    // Mouse movement
    let targetX = 0;
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 0.4;
      targetY = y * 0.3;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      gateGroup.rotation.y = Math.sin(time * 0.6) * 0.15;
      gateGroup.position.y = Math.sin(time * 0.9) * 0.06;

      orbit1.rotation.z += 0.006;
      orbit2.rotation.z -= 0.005;

      badge1.rotation.y += 0.015;
      badge1.position.y = 1.2 + Math.sin(time * 1.2) * 0.08;

      badge2.rotation.x += 0.012;
      badge2.position.y = -1.1 + Math.cos(time * 1.1) * 0.08;

      masterGroup.rotation.y = mouseX;
      masterGroup.rotation.x = -mouseY;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [mode]);

  if (isReducedMotion || !webglSupported) {
    return (
      <div className="w-full h-full min-h-[350px] flex items-center justify-center p-8">
        <div className="w-64 h-64 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 flex flex-col items-center justify-center text-white text-center shadow-qareeb-dropdown">
          <div className="w-16 h-16 rounded-2xl bg-brand-blue flex items-center justify-center mb-4 text-white">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h3 className="font-bold text-lg">منصة موثوقة وآمنة</h3>
          <p className="text-xs text-brand-blue-light mt-1">حماية تامة لحسابك ومعاملاتك على مدار الساعة</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[350px] md:min-h-[480px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
      aria-label="3D Security and Brand Visualizer"
    />
  );
}
