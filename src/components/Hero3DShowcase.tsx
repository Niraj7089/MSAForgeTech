import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function buildPrecisionGear(
  teeth = 16,
  innerR = 0.72,
  outerR = 1.28,
  depth = 0.24
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.8;
    if (i === 0) shape.moveTo(Math.cos(a0) * outerR * 0.82, Math.sin(a0) * outerR * 0.82);
    shape.lineTo(Math.cos(a1) * outerR * 0.82, Math.sin(a1) * outerR * 0.82);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * outerR * 0.82, Math.sin(a4) * outerR * 0.82);
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export const Hero3DShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const w = container.clientWidth || 560;
    const h = container.clientHeight || 420;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(0, 0.35, 4.6);
    camera.lookAt(0, 0, 0);

    // Subtle studio floor shadow
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.55, 48),
      new THREE.MeshBasicMaterial({
        color: 0x020617,
        transparent: true,
        opacity: 0.35,
      })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -1.45;
    scene.add(shadowDisc);

    // Studio 3-point lighting
    scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.3));
    const key = new THREE.DirectionalLight(0xfffbeb, 2.1);
    key.position.set(4, 6, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x22d3ee, 1.6);
    rim.position.set(-4, 3, -4);
    scene.add(rim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Materials
    const brushedAluminum = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.86,
      roughness: 0.2,
    });
    const darkTitanium = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.78,
      roughness: 0.28,
    });
    const machinedBrass = new THREE.MeshStandardMaterial({
      color: 0xd99b26,
      metalness: 0.88,
      roughness: 0.22,
    });
    const sapphireCore = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: 0x0369a1,
      emissiveIntensity: 0.55,
      metalness: 0.15,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const cyanAccent = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      emissiveIntensity: 0.8,
      roughness: 0.2,
    });

    // 1. Precision Machined Engineering Gear Ring
    const gear = new THREE.Mesh(buildPrecisionGear(16, 0.72, 1.24, 0.22), brushedAluminum);
    gear.rotation.x = 0.35;
    rootGroup.add(gear);

    // 2. Inner Sapphire-Glass Tech Core (Software & Innovation)
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.56, 0), sapphireCore);
    rootGroup.add(core);

    const innerWireCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.66, 0),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    rootGroup.add(innerWireCore);

    // 3. Dual Gyroscopic Orbital Rings + Data Nodes
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.035, 16, 64),
      darkTitanium
    );
    outerRing.rotation.set(1.15, 0.35, 0);
    rootGroup.add(outerRing);

    const brassRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.36, 0.025, 16, 64),
      machinedBrass
    );
    brassRing.rotation.set(-0.95, 0.45, 0.2);
    rootGroup.add(brassRing);

    const nodeGeo = new THREE.SphereGeometry(0.075, 16, 16);
    const nodeA = new THREE.Mesh(nodeGeo, cyanAccent);
    nodeA.position.set(1.48, 0, 0);
    outerRing.add(nodeA);

    const nodeB = new THREE.Mesh(nodeGeo, cyanAccent);
    nodeB.position.set(-1.36, 0, 0);
    brassRing.add(nodeB);

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = 0.2;
    let rotX = 0.1;

    const down = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - prevX) * 0.01;
      rotX = Math.max(-0.55, Math.min(0.55, rotX + (e.clientY - prevY) * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const up = () => {
      dragging = false;
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);

    const ro = new ResizeObserver(() => {
      if (!container || !renderer) return;
      const nw = container.clientWidth || 560;
      const nh = container.clientHeight || 420;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!dragging) rotY += 0.004;
      rootGroup.rotation.y += (rotY - rootGroup.rotation.y) * 0.1;
      rootGroup.rotation.x += (rotX - rootGroup.rotation.x) * 0.1;

      gear.rotation.z += 0.0045;
      core.rotation.y -= 0.009;
      core.rotation.x = Math.sin(t * 0.8) * 0.18;
      innerWireCore.rotation.y += 0.006;
      outerRing.rotation.z += 0.008;
      brassRing.rotation.z -= 0.011;
      rootGroup.position.y = Math.sin(t * 1.1) * 0.06;

      renderer?.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      renderer?.dispose();
    };
  }, []);

  return (
    <div className="relative h-[360px] sm:h-[420px] w-full">
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing select-none"
        aria-label="MSA ForgeTech 3D Core"
      />
    </div>
  );
};
