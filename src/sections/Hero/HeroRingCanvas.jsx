import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { HERO_RING_SCREENS } from '../../data/projects';
import { createProjectExhibitCanvas } from '../../utils/canvasExhibits';

export default function HeroRingCanvas({ isVisible }) {
  const mountRef = useRef(null);
  const visibleRef = useRef(isVisible);

  useEffect(() => {
    visibleRef.current = isVisible;
  }, [isVisible]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.className = 'hero-ring-canvas';
    container.appendChild(renderer.domElement);

    const ringGroup = new THREE.Group();
    ringGroup.rotation.z = -0.04;
    ringGroup.position.y = 0.25;
    scene.add(ringGroup);

    const radius = 8.4;
    const screenHeight = 3.25;
    const count = HERO_RING_SCREENS.length;
    const arcSpan = (Math.PI * 2) / count;
    const screenArc = arcSpan * 0.72;

    const disposables = [];

    HERO_RING_SCREENS.forEach((screen, idx) => {
      const canvas = createProjectExhibitCanvas(screen, 960, 600);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;

      // Flip horizontally for inside-cylinder viewing
      texture.wrapS = THREE.RepeatWrapping;
      texture.repeat.x = -1;

      const geometry = new THREE.CylinderGeometry(
        radius,
        radius,
        screenHeight,
        24,
        1,
        true,
        idx * arcSpan - screenArc / 2,
        screenArc
      );

      const material = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.72,
      });

      const mesh = new THREE.Mesh(geometry, material);
      ringGroup.add(mesh);

      disposables.push(geometry, material, texture);
    });

    let rafId = 0;
    let lastTime = performance.now();
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;

    const onPointerMove = (e) => {
      if (prefersReduced) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerOffsetX = nx * 0.06;
      pointerOffsetY = ny * 0.04;
    };

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (visibleRef.current) {
        if (!prefersReduced) {
          ringGroup.rotation.y += dt * 0.095;
          camera.rotation.y += (pointerOffsetX - camera.rotation.y) * 0.05;
          camera.rotation.x += (-pointerOffsetY - camera.rotation.x) * 0.05;
        }
        renderer.render(scene, camera);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderer.render(scene, camera);
    if (!prefersReduced) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="hero-ring-layer" aria-hidden="true" />;
}
