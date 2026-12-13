import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ServiceCategory } from '../data/companyData';

interface Background3DCanvasProps {
  activeDomain?: ServiceCategory;
}

function createGearGeometry(teeth = 12, innerR = 0.55, outerR = 1.25, depth = 0.3): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.35;
    const a3 = a0 + step * 0.65;
    const a4 = a0 + step * 0.78;
    if (i === 0) shape.moveTo(Math.cos(a0) * outerR * 0.8, Math.sin(a0) * outerR * 0.8);
    shape.lineTo(Math.cos(a1) * outerR * 0.8, Math.sin(a1) * outerR * 0.8);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * outerR * 0.8, Math.sin(a4) * outerR * 0.8);
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
}

export const Background3DCanvas: React.FC<Background3DCanvasProps> = ({
  activeDomain = 'apps-cloud',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeDomainRef = useRef<ServiceCategory>(activeDomain);

  useEffect(() => {
    activeDomainRef.current = activeDomain;
  }, [activeDomain]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.z = 15;

    scene.add(new THREE.AmbientLight(0x93c5fd, 0.75));
    const key = new THREE.DirectionalLight(0x38bdf8, 1.1);
    key.position.set(8, 10, 10);
    scene.add(key);

    const makeWireMat = (color: number) =>
      new THREE.MeshBasicMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });

    const domainItems: Array<{
      domain: ServiceCategory;
      mesh: THREE.Object3D;
      mat: THREE.MeshBasicMaterial;
      baseY: number;
      rx: number;
      ry: number;
      rz: number;
      phase: number;
    }> = [];

    // 1. Engineering-3D: Floating 3D Spur Gear Wireframe (top-left)
    const gearMat = makeWireMat(0x22d3ee);
    const gear = new THREE.Mesh(createGearGeometry(12, 0.55, 1.5, 0.28), gearMat);
    gear.position.set(-8.2, 3.6, -4);
    scene.add(gear);
    domainItems.push({ domain: 'engineering-3d', mesh: gear, mat: gearMat, baseY: 3.6, rx: 0.002, ry: 0.003, rz: 0.004, phase: 0 });

    // 2. Apps & Cloud: Floating 3D Cloud Server Stack (right-middle)
    const serverMat = makeWireMat(0x3b82f6);
    const serverGroup = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.36, 1.6), serverMat);
      blade.position.y = (i - 1) * 0.55;
      serverGroup.add(blade);
    }
    serverGroup.position.set(8.4, -1.6, -5);
    scene.add(serverGroup);
    domainItems.push({ domain: 'apps-cloud', mesh: serverGroup, mat: serverMat, baseY: -1.6, rx: 0.0015, ry: 0.0035, rz: 0, phase: 1.5 });

    // 3. Data & Security: Floating 3D Security Torus Node Ring (bottom-left)
    const secMat = makeWireMat(0x22d3ee);
    const netRing = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.06, 12, 48), secMat);
    netRing.position.set(-7.2, -4.0, -4.5);
    scene.add(netRing);
    domainItems.push({ domain: 'data-security', mesh: netRing, mat: secMat, baseY: -4.0, rx: 0.003, ry: -0.002, rz: 0.001, phase: 2.8 });

    // 4. Design & Marketing: Floating 3D Creative Prism Polyhedron (top-right)
    const designMat = makeWireMat(0x3b82f6);
    const lattice = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 1), designMat);
    lattice.position.set(8.2, 4.2, -5.5);
    scene.add(lattice);
    domainItems.push({ domain: 'brand-growth', mesh: lattice, mat: designMat, baseY: 4.2, rx: 0.002, ry: 0.0025, rz: 0.0015, phase: 4.1 });

    let scrollOffset = 0;
    const onScroll = () => {
      scrollOffset = window.scrollY * 0.0014;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!renderer) return;
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const current = activeDomainRef.current;

      domainItems.forEach((o) => {
        const isSelected = o.domain === current;
        const speedMult = isSelected ? 1.85 : 1.0;
        const targetOpacity = isSelected ? 0.34 : 0.14;
        const targetScale = isSelected ? 1.15 : 0.96;

        o.mat.opacity += (targetOpacity - o.mat.opacity) * 0.08;
        o.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);
        o.mesh.rotation.x += o.rx * speedMult;
        o.mesh.rotation.y += o.ry * speedMult;
        o.mesh.rotation.z += o.rz * speedMult;
        o.mesh.position.y = o.baseY + Math.sin(t * 0.55 + o.phase) * 0.4 + scrollOffset;
      });
      renderer?.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
};
