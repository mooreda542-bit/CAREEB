import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function AuthVisualizer3D() {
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
    let height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.8);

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

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // --- REFINED MATERIALS ---
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x102A43,
      roughness: 0.2,
      metalness: 0.6,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
    });

    const blueMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x2676E8,
      roughness: 0.18,
      metalness: 0.7,
      clearcoat: 0.6,
    });

    const greenAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0x19A68C,
      roughness: 0.15,
      metalness: 0.4,
      clearcoat: 0.4,
    });

    const frostedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xE2E8F0,
      transparent: true,
      opacity: 0.55,
      roughness: 0.08,
      transmission: 0.8,
      thickness: 0.5,
      ior: 1.45,
    });

    // --- ARCHITECTURAL DIGITAL VAULT COMPOSITION ---
    const vaultGroup = new THREE.Group();

    // 1. Outer Hexagonal Beveled Monolith Frame
    const frameGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.22, 6);
    const frameMesh = new THREE.Mesh(frameGeo, obsidianMat);
    frameMesh.rotation.x = Math.PI / 2;
    vaultGroup.add(frameMesh);

    // 2. Beveled Inner Chamfer Ring
    const innerRingGeo = new THREE.TorusGeometry(1.15, 0.06, 24, 64);
    const innerRingMesh = new THREE.Mesh(innerRingGeo, blueMetalMat);
    vaultGroup.add(innerRingMesh);

    // 3. Central Prismatic Core (Frosted crystal disk)
    const coreGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.25, 6);
    const coreMesh = new THREE.Mesh(coreGeo, frostedGlassMat);
    coreMesh.rotation.x = Math.PI / 2;
    vaultGroup.add(coreMesh);

    // 4. Floating Concentric Precision Rings
    const ring1Geo = new THREE.TorusGeometry(0.5, 0.035, 16, 64);
    const ring1 = new THREE.Mesh(ring1Geo, greenAccentMat);
    vaultGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(0.3, 0.025, 16, 48);
    const ring2 = new THREE.Mesh(ring2Geo, blueMetalMat);
    vaultGroup.add(ring2);

    // Interior Warm/Cyan Glow
    const vaultGlow = new THREE.PointLight(0x19A68C, 0.9, 4);
    vaultGlow.position.set(0, 0, 0.1);
    vaultGroup.add(vaultGlow);

    rootGroup.add(vaultGroup);

    // --- ORBITAL RESTRAINED RINGS ---
    const orbit1Curve = new THREE.EllipseCurve(0, 0, 1.9, 1.6, 0, Math.PI * 2, false, 0);
    const orbit1Points = orbit1Curve.getPoints(64);
    const orbit1Geo = new THREE.BufferGeometry().setFromPoints(
      orbit1Points.map((p) => new THREE.Vector3(p.x, p.y, 0))
    );
    const orbit1Mat = new THREE.LineBasicMaterial({
      color: 0x2676E8,
      transparent: true,
      opacity: 0.35,
    });
    const orbit1 = new THREE.Line(orbit1Geo, orbit1Mat);
    orbit1.rotation.x = Math.PI / 3;
    rootGroup.add(orbit1);

    const orbit2 = new THREE.Line(orbit1Geo, orbit1Mat);
    orbit2.rotation.x = -Math.PI / 4;
    orbit2.rotation.y = Math.PI / 6;
    rootGroup.add(orbit2);

    // --- RESTRAINED STUDIO LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.75);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xFFFFFF, 1.4);
    dirLight.position.set(4, 5, 5);
    scene.add(dirLight);

    const blueFill = new THREE.DirectionalLight(0x2676E8, 0.8);
    blueFill.position.set(-4, -2, 2);
    scene.add(blueFill);

    const greenRim = new THREE.DirectionalLight(0x19A68C, 0.5);
    greenRim.position.set(0, -4, -3);
    scene.add(greenRim);

    // --- MOUSE PARALLAX & ANIMATION ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 0.3;
      targetY = y * 0.2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      // Stately rotation & gentle hover
      vaultGroup.rotation.y = Math.sin(elapsed * 0.5) * 0.12;
      vaultGroup.rotation.z = Math.cos(elapsed * 0.4) * 0.04;
      vaultGroup.position.y = Math.sin(elapsed * 0.8) * 0.04;

      ring1.rotation.z += 0.008;
      ring2.rotation.z -= 0.006;
      orbit1.rotation.z = elapsed * 0.03;
      orbit2.rotation.z = -elapsed * 0.025;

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
      <div className="w-full h-full min-h-[350px] flex items-center justify-center p-6">
        <div className="w-64 h-64 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 flex flex-col items-center justify-center text-white text-center shadow-lg">
          <div className="w-14 h-14 rounded-2xl bg-brand-blue flex items-center justify-center mb-3">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h4 className="font-bold text-base">منظومة حماية متقدمة</h4>
          <p className="text-xs text-brand-blue-light mt-1">تشفير وأمان موثوق لمعاملاتك</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[350px] md:min-h-[440px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
      aria-label="3D Precision Digital Trust Monolith"
    />
  );
}
