"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PALETTE = [0x7cff6b, 0x4dd2ff, 0xff5cc8, 0xffd23f, 0xff7847, 0xb48bff];

export default function PixelScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch (err) {
      return undefined; // No WebGL: page still works, scene is simply absent.
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a1a);
    scene.fog = new THREE.Fog(0x0a0a1a, 20, 45);

    const camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 4.5, 15);
    camera.lookAt(0, 1.5, 0);

    scene.add(new THREE.AmbientLight(0x8888ff, 0.6));
    const dir = new THREE.DirectionalLight(0xffffff, 1.1);
    dir.position.set(5, 10, 7);
    scene.add(dir);

    // ---- Floating voxel island: stacked square layers, one instanced mesh ----
    const islandData = [];
    const layerSizes = [10, 8, 6, 4, 3];
    for (let layer = 0; layer < layerSizes.length; layer++) {
      const size = layerSizes[layer];
      const y = -layer;
      const color = layer === 0 ? 0x59d97a : layer === 1 ? 0x8a5a33 : 0x6b4a2f;
      for (let x = 0; x < size; x++) {
        for (let z = 0; z < size; z++) {
          if (layer > 0 && Math.random() < 0.15) continue; // jagged rock edges
          islandData.push({
            x: x - (size - 1) / 2,
            y,
            z: z - (size - 1) / 2,
            color
          });
        }
      }
    }
    const islandMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshLambertMaterial(),
      islandData.length
    );
    const dummy = new THREE.Object3D();
    islandData.forEach((d, i) => {
      dummy.position.set(d.x, d.y, d.z);
      dummy.updateMatrix();
      islandMesh.setMatrixAt(i, dummy.matrix);
      islandMesh.setColorAt(i, new THREE.Color(d.color));
    });
    islandMesh.instanceMatrix.needsUpdate = true;
    const islandGroup = new THREE.Group();
    islandGroup.add(islandMesh);
    scene.add(islandGroup);

    // ---- Floating voxel cubes orbiting the island ----
    const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
    const floatCubes = [];
    const floatCount = 14;
    for (let i = 0; i < floatCount; i++) {
      const material = new THREE.MeshLambertMaterial({ color: PALETTE[i % PALETTE.length] });
      const mesh = new THREE.Mesh(cubeGeo, material);
      const angle = (i / floatCount) * Math.PI * 2 + Math.random() * 0.5;
      const radius = 5.5 + Math.random() * 4.5;
      const y = 0.5 + Math.random() * 6;
      mesh.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      mesh.scale.setScalar(0.45 + Math.random() * 0.75);
      scene.add(mesh);
      floatCubes.push({
        mesh,
        baseY: y,
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 0.6,
        rotSpeed: 0.3 + Math.random() * 0.6
      });
    }

    // ---- Starfield ----
    const starCount = 350;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 70;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 40 + 6;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 70;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x9aa0ff, size: 0.14 })));

    // ---- Interaction state ----
    const target = { x: 0, y: 4.5 };
    let scrollFactor = 0;

    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth) * 2.5;
      target.y = 4.5 + (e.clientY / window.innerHeight) * 1.5;
    };
    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY * 0.004, 3);
    };
    const onResize = () => {
      camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    if (!reduceMotion) {
      window.addEventListener('mousemove', onMove);
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      islandGroup.rotation.y = t * 0.12 + scrollFactor;
      islandGroup.position.y = Math.sin(t * 0.4) * 0.3;
      floatCubes.forEach((c) => {
        c.mesh.position.y = c.baseY + Math.sin(t * c.speed + c.phase) * 0.5;
        c.mesh.rotation.x += c.rotSpeed * 0.016;
        c.mesh.rotation.y += c.rotSpeed * 0.016;
      });
      camera.position.x += (target.x - camera.position.x) * 0.05;
      camera.position.y += (target.y - camera.position.y) * 0.05;
      camera.lookAt(0, 1.5, 0);
      renderer.render(scene, camera);
    };

    if (reduceMotion) {
      renderer.render(scene, camera); // single static frame, no loop
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      islandMesh.geometry.dispose();
      islandMesh.material.dispose();
      cubeGeo.dispose();
      starGeo.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="scene" ref={containerRef} aria-hidden="true" />;
}
