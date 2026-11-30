import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function HeroScene3D() {
  const containerRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    // Check reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsReducedMotion(true);
      return;
    }

    // Check WebGL availability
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

    let width = container.clientWidth || 500;
    let height = container.clientHeight || 500;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(4.5, 3.2, 6.2);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Root Group for interactive parallax
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // --- ARCHITECTURAL MATERIALS ---
    // Refined concrete / matte plaster facade
    const facadeMat = new THREE.MeshPhysicalMaterial({
      color: 0xF8FAFC,
      roughness: 0.28,
      metalness: 0.04,
      clearcoat: 0.1,
    });

    // Deep architectural navy paneling
    const navyPanelMat = new THREE.MeshPhysicalMaterial({
      color: 0x102A43,
      roughness: 0.35,
      metalness: 0.15,
      clearcoat: 0.2,
    });

    // Warm timber / architectural slats
    const timberMat = new THREE.MeshStandardMaterial({
      color: 0xD4A373,
      roughness: 0.6,
      metalness: 0.05,
    });

    // Precision brand blue accent
    const blueAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0x2676E8,
      roughness: 0.2,
      metalness: 0.25,
      clearcoat: 0.4,
    });

    // Refined green accent
    const greenAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0x19A68C,
      roughness: 0.25,
      metalness: 0.2,
      clearcoat: 0.3,
    });

    // Frosted glass with subtle warmth
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      transparent: true,
      opacity: 0.65,
      roughness: 0.1,
      transmission: 0.75,
      thickness: 0.4,
      ior: 1.5,
    });

    // Sleek chamfered podium base
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0xE2E8F0,
      roughness: 0.4,
      metalness: 0.05,
    });

    // --- ARCHITECTURAL GEOMETRY: MODERN RESIDENCE MINIATURE ---
    const buildingGroup = new THREE.Group();

    // 1. Base Stepped Plinth
    const plinthGeo = new THREE.CylinderGeometry(2.6, 2.8, 0.18, 48);
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.7;
    plinthMesh.receiveShadow = true;
    buildingGroup.add(plinthMesh);

    // 2. Main Ground Floor Volume (Clean off-white cube with glass facade)
    const mainVolGeo = new THREE.BoxGeometry(2.0, 1.2, 1.8);
    const mainVolMesh = new THREE.Mesh(mainVolGeo, facadeMat);
    mainVolMesh.position.set(0, 0, 0);
    mainVolMesh.castShadow = true;
    mainVolMesh.receiveShadow = true;
    buildingGroup.add(mainVolMesh);

    // Ground Floor Glazing Window Wall
    const glassWallGeo = new THREE.BoxGeometry(1.6, 0.9, 0.08);
    const glassWall = new THREE.Mesh(glassWallGeo, glassMat);
    glassWall.position.set(0, -0.05, 0.92);
    buildingGroup.add(glassWall);

    // Interior Ambient Warm Glow Core (Simulates human habitation & warmth)
    const interiorGlow = new THREE.PointLight(0xFDBA74, 0.7, 3);
    interiorGlow.position.set(0, 0, 0.3);
    buildingGroup.add(interiorGlow);

    // 3. Cantilevered Upper Volume (Deep architectural navy box shifted slightly)
    const upperVolGeo = new THREE.BoxGeometry(1.5, 0.9, 1.5);
    const upperVolMesh = new THREE.Mesh(upperVolGeo, navyPanelMat);
    upperVolMesh.position.set(0.35, 1.0, 0.15);
    upperVolMesh.castShadow = true;
    buildingGroup.add(upperVolMesh);

    // Upper Floor Ribbon Window
    const ribbonWinGeo = new THREE.BoxGeometry(1.52, 0.35, 0.4);
    const ribbonWin = new THREE.Mesh(ribbonWinGeo, glassMat);
    ribbonWin.position.set(0.35, 1.0, 0.72);
    buildingGroup.add(ribbonWin);

    // 4. Cantilevered Thin Canopy / Pergola
    const canopyGeo = new THREE.BoxGeometry(2.3, 0.08, 2.1);
    const canopyMesh = new THREE.Mesh(canopyGeo, navyPanelMat);
    canopyMesh.position.set(0.1, 1.48, 0.1);
    canopyMesh.castShadow = true;
    buildingGroup.add(canopyMesh);

    // Slender Structural Column
    const colGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.4, 16);
    const colMesh = new THREE.Mesh(colGeo, blueAccentMat);
    colMesh.position.set(-0.85, 0.75, 0.9);
    buildingGroup.add(colMesh);

    // 5. Entrance Accent Slat Wall (Warm timber)
    const slatGeo = new THREE.BoxGeometry(0.35, 0.9, 0.08);
    const slatMesh = new THREE.Mesh(slatGeo, timberMat);
    slatMesh.position.set(0.85, -0.05, 0.92);
    buildingGroup.add(slatMesh);

    // Precision Door in Brand Blue
    const doorGeo = new THREE.BoxGeometry(0.4, 0.8, 0.06);
    const doorMesh = new THREE.Mesh(doorGeo, blueAccentMat);
    doorMesh.position.set(-0.6, -0.15, 0.92);
    buildingGroup.add(doorMesh);

    rootGroup.add(buildingGroup);

    // --- REFINED ORBITAL CONNECTION HALO (Represents "QAREEB" Proximity & Network) ---
    const haloCurve = new THREE.EllipseCurve(0, 0, 2.4, 2.1, 0, Math.PI * 2, false, 0);
    const haloPoints = haloCurve.getPoints(96);
    const haloGeo = new THREE.BufferGeometry().setFromPoints(
      haloPoints.map((p) => new THREE.Vector3(p.x, 0, p.y))
    );
    const haloMat = new THREE.LineBasicMaterial({
      color: 0x2676E8,
      transparent: true,
      opacity: 0.45,
    });
    const haloLine = new THREE.Line(haloGeo, haloMat);
    haloLine.rotation.x = Math.PI / 6;
    haloLine.rotation.y = Math.PI / 12;
    haloLine.position.y = 0.2;
    rootGroup.add(haloLine);

    // Subtle Satellite Nodes along the network halo
    const node1Geo = new THREE.SphereGeometry(0.1, 24, 24);
    const node1 = new THREE.Mesh(node1Geo, blueAccentMat);
    node1.position.set(2.2, 0.5, 0.6);
    rootGroup.add(node1);

    const node2Geo = new THREE.SphereGeometry(0.08, 24, 24);
    const node2 = new THREE.Mesh(node2Geo, greenAccentMat);
    node2.position.set(-2.0, -0.2, 0.8);
    rootGroup.add(node2);

    // --- RESTRAINED STUDIO LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.7);
    scene.add(ambientLight);

    // Key Light (Warm, high elevation)
    const keyLight = new THREE.DirectionalLight(0xFFF7ED, 1.3);
    keyLight.position.set(6, 8, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    // Fill Light (Cool brand blue)
    const fillLight = new THREE.DirectionalLight(0x2676E8, 0.5);
    fillLight.position.set(-6, 2, -4);
    scene.add(fillLight);

    // Subtle Accent Rim Light
    const rimLight = new THREE.DirectionalLight(0x19A68C, 0.4);
    rimLight.position.set(0, -4, -4);
    scene.add(rimLight);

    // --- MOUSE PARALLAX & ANIMATION ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 0.35;
      targetY = y * 0.25;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth mouse lerp dampening
      mouseX += (targetX - mouseX) * 0.035;
      mouseY += (targetY - mouseY) * 0.035;

      // Gentle, subtle breathing oscillation
      buildingGroup.position.y = Math.sin(elapsed * 0.6) * 0.04;
      buildingGroup.rotation.y = 0.25 + Math.sin(elapsed * 0.25) * 0.04;

      // Slow orbital drift
      haloLine.rotation.z = elapsed * 0.04;
      node1.position.y = 0.5 + Math.sin(elapsed * 0.8) * 0.06;
      node2.position.y = -0.2 + Math.cos(elapsed * 0.7) * 0.05;

      // Camera tilt parallax
      rootGroup.rotation.y = mouseX;
      rootGroup.rotation.x = -mouseY;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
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
  }, []);

  if (isReducedMotion || !webglSupported) {
    return (
      <div className="w-full h-full min-h-[380px] flex items-center justify-center p-6">
        <div className="relative w-72 h-72 rounded-3xl bg-gradient-to-br from-brand-surface to-brand-bg border border-brand-border shadow-qareeb-card p-6 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-brand-blue-light text-brand-blue flex items-center justify-center mb-3">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <circle cx="12" cy="13" r="3" fill="#19A68C" stroke="none" />
            </svg>
          </div>
          <h3 className="font-bold text-base text-brand-navy">قريب | QAREEB</h3>
          <p className="text-xs text-brand-text-secondary mt-1">
            بيتك ومجتمعك في مكان واحد
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[480px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
      aria-label="Architectural Modern Residence 3D Visualization"
    />
  );
}
