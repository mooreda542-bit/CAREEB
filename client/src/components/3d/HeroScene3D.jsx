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

    // Dimensions
    let width = container.clientWidth || 500;
    let height = container.clientHeight || 500;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 1.2, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    container.appendChild(renderer.domElement);

    // Master Group for mouse parallax & subtle floating
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // --- MATERIALS (QAREEB Palette) ---
    const navyMat = new THREE.MeshPhysicalMaterial({
      color: 0x102A43,
      roughness: 0.25,
      metalness: 0.1,
      clearcoat: 0.3,
    });

    const blueMat = new THREE.MeshPhysicalMaterial({
      color: 0x2676E8,
      roughness: 0.2,
      metalness: 0.15,
      clearcoat: 0.5,
    });

    const greenMat = new THREE.MeshPhysicalMaterial({
      color: 0x19A68C,
      roughness: 0.2,
      metalness: 0.2,
      clearcoat: 0.4,
    });

    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xFFFFFF,
      roughness: 0.15,
      metalness: 0.05,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xE2E8F0,
      transparent: true,
      opacity: 0.55,
      roughness: 0.1,
      transmission: 0.6,
      thickness: 0.5,
    });

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x2676E8,
      transparent: true,
      opacity: 0.35,
    });

    // --- 1. CENTRAL MODERN HOUSE ---
    const houseGroup = new THREE.Group();

    // Base body (white with subtle chamfer)
    const baseGeo = new THREE.BoxGeometry(2.0, 1.6, 2.0);
    const baseMesh = new THREE.Mesh(baseGeo, whiteMat);
    baseMesh.position.y = 0;
    houseGroup.add(baseMesh);

    // Roof (Navy pyramid)
    const roofGeo = new THREE.ConeGeometry(1.85, 1.1, 4);
    const roofMesh = new THREE.Mesh(roofGeo, navyMat);
    roofMesh.position.y = 1.35;
    roofMesh.rotation.y = Math.PI / 4;
    houseGroup.add(roofMesh);

    // Front Door (Blue Accent)
    const doorGeo = new THREE.BoxGeometry(0.5, 0.9, 0.08);
    const doorMesh = new THREE.Mesh(doorGeo, blueMat);
    doorMesh.position.set(0, -0.35, 1.02);
    houseGroup.add(doorMesh);

    // Modern Windows (Glass effect)
    const winGeo = new THREE.BoxGeometry(0.55, 0.55, 0.06);
    const win1 = new THREE.Mesh(winGeo, glassMat);
    win1.position.set(-0.55, 0.35, 1.02);
    houseGroup.add(win1);

    const win2 = new THREE.Mesh(winGeo, glassMat);
    win2.position.set(0.55, 0.35, 1.02);
    houseGroup.add(win2);

    // Foundation Platform (Subtle floating pedestal)
    const platformGeo = new THREE.CylinderGeometry(1.9, 2.1, 0.15, 32);
    const platformMesh = new THREE.Mesh(platformGeo, glassMat);
    platformMesh.position.y = -0.88;
    houseGroup.add(platformMesh);

    masterGroup.add(houseGroup);

    // --- 2. FLOATING SERVICE OBJECTS (Wrench/Tools & Gears) ---
    // Floating Gear / Ring (Accent Green)
    const ringGeo = new THREE.TorusGeometry(0.45, 0.1, 16, 32);
    const ringMesh = new THREE.Mesh(ringGeo, greenMat);
    ringMesh.position.set(2.2, 0.9, 0.4);
    ringMesh.rotation.set(0.5, 0.2, 0);
    masterGroup.add(ringMesh);

    // Floating Tool / Wrench shape (Navy & Blue)
    const toolGroup = new THREE.Group();
    const handleGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.7, 16);
    const handleMesh = new THREE.Mesh(handleGeo, navyMat);
    toolGroup.add(handleMesh);
    const headGeo = new THREE.TorusGeometry(0.18, 0.06, 16, 24, Math.PI * 1.5);
    const headMesh = new THREE.Mesh(headGeo, blueMat);
    headMesh.position.y = 0.35;
    headMesh.rotation.z = Math.PI / 4;
    toolGroup.add(headMesh);
    toolGroup.position.set(2.0, -0.6, 0.8);
    toolGroup.rotation.set(-0.4, 0.6, 0.3);
    masterGroup.add(toolGroup);

    // --- 3. FLOATING MARKETPLACE OBJECTS (Product Package & Spheres) ---
    // Marketplace Box / Parcel (Blue with Green Band)
    const boxGroup = new THREE.Group();
    const boxGeo = new THREE.BoxGeometry(0.7, 0.7, 0.7);
    const boxMesh = new THREE.Mesh(boxGeo, blueMat);
    boxGroup.add(boxMesh);
    const bandGeo = new THREE.BoxGeometry(0.72, 0.72, 0.16);
    const bandMesh = new THREE.Mesh(bandGeo, greenMat);
    boxGroup.add(bandMesh);
    boxGroup.position.set(-2.1, 0.8, 0.5);
    boxGroup.rotation.set(0.4, -0.5, 0.3);
    masterGroup.add(boxGroup);

    // Tech Sphere / Furniture Node (Accent White & Green)
    const sphereGeo = new THREE.SphereGeometry(0.35, 32, 32);
    const sphereMesh = new THREE.Mesh(sphereGeo, greenMat);
    sphereMesh.position.set(-2.0, -0.7, 0.6);
    masterGroup.add(sphereMesh);

    // --- 4. ORBITAL CONNECTION LINES (QAREEB "Closer" Concept) ---
    const orbitCurve = new THREE.EllipseCurve(0, 0, 2.7, 1.4, 0, 2 * Math.PI, false, 0);
    const orbitPoints = orbitCurve.getPoints(64);
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(
      orbitPoints.map((p) => new THREE.Vector3(p.x, -0.2, p.y))
    );
    const orbitLine = new THREE.Line(orbitGeo, lineMat);
    masterGroup.add(orbitLine);

    // Ambient floating small nodes
    const nodeGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const node1 = new THREE.Mesh(nodeGeo, blueMat);
    node1.position.set(1.4, 1.8, -0.5);
    masterGroup.add(node1);

    const node2 = new THREE.Mesh(nodeGeo, greenMat);
    node2.position.set(-1.2, 1.7, -0.3);
    masterGroup.add(node2);

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xFFFFFF, 1.2);
    dirLight1.position.set(5, 8, 6);
    scene.add(dirLight1);

    const rimLight = new THREE.DirectionalLight(0x2676E8, 0.9);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    const softFill = new THREE.PointLight(0x19A68C, 0.6, 10);
    softFill.position.set(0, -2, 3);
    scene.add(softFill);

    // --- INTERACTIVE MOUSE PARALLAX ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 0.45;
      targetY = y * 0.3;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // --- ANIMATION LOOP ---
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      // Gentle floating oscillations
      houseGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.08;
      houseGroup.rotation.y = Math.sin(elapsedTime * 0.4) * 0.06;

      ringMesh.rotation.x += 0.008;
      ringMesh.rotation.y += 0.012;
      ringMesh.position.y = 0.9 + Math.sin(elapsedTime * 1.2 + 1) * 0.12;

      boxGroup.rotation.x += 0.006;
      boxGroup.rotation.y += 0.009;
      boxGroup.position.y = 0.8 + Math.cos(elapsedTime * 1.1) * 0.1;

      toolGroup.rotation.z += 0.008;
      toolGroup.position.y = -0.6 + Math.sin(elapsedTime * 0.9 + 2) * 0.08;

      sphereMesh.position.y = -0.7 + Math.cos(elapsedTime * 1.3 + 1.5) * 0.09;

      orbitLine.rotation.y = elapsedTime * 0.05;

      // Master parallax tilt
      masterGroup.rotation.y = mouseX;
      masterGroup.rotation.x = -mouseY;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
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
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Static Fallback for reduced motion or non-WebGL environments
  if (isReducedMotion || !webglSupported) {
    return (
      <div className="w-full h-full min-h-[380px] sm:min-h-[440px] flex items-center justify-center p-6">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand-blue/30 animate-spin-slow" />
          <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-brand-navy to-brand-navy-light shadow-qareeb-card flex flex-col items-center justify-center text-white p-6 relative">
            <div className="w-16 h-16 rounded-2xl bg-brand-blue flex items-center justify-center mb-3">
              <svg className="w-9 h-9 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <circle cx="12" cy="13" r="3" fill="#19A68C" stroke="none" />
              </svg>
            </div>
            <span className="font-bold text-lg text-white">قريب | QAREEB</span>
            <span className="text-xs text-brand-blue-light mt-1 text-center">خدمات منزلية وسوق المستعمل</span>
          </div>
          {/* Floating static decorative pills */}
          <div className="absolute top-2 end-2 bg-brand-blue text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
            🛠️ خدمات
          </div>
          <div className="absolute bottom-2 start-2 bg-brand-green text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
            🛍️ مستعمل
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[500px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Visual of QAREEB Modern House, Tools and Marketplace"
    />
  );
}
