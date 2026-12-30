import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { PcbSkeleton } from '../../atoms/PcbSkeleton';

function checkWebGLSupport() {
  try {
    if (typeof window === 'undefined') return false;
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * 3D Custom PCB Hardware Showcase.
 * Loads the user's exported PCB model, properly centers and scales it,
 * keeps it stationary by default, and allows the user to drag to rotate.
 */
export function PcbViewer3D() {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [inView, setInView] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(() => checkWebGLSupport());
  const isVisibleRef = useRef(false);
  const resumeRef = useRef(null);

  useEffect(() => {
    // Viewport intersection observer: only init and render when near/in view
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        isVisibleRef.current = visible;
        if (visible) {
          setInView(true);
          if (resumeRef.current) {
            resumeRef.current();
          }
        }
      },
      { rootMargin: '160px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || !hasWebGL) return;
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 260;

    // ─── SCENE & CAMERA ───────────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 2.4, 4.2);
    camera.lookAt(0, 0, 0);

    const isTouch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches);

    // ─── RENDERER ─────────────────────────────────────────────────────
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isTouch,
        powerPreference: isTouch ? 'default' : 'high-performance'
      });
    } catch (e) {
      console.warn('WebGLRenderer context creation failed:', e);
      setHasWebGL(false);
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.35 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // ─── ORBIT CONTROLS ───────────────────────────────────────────────
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isTouch;
    controls.dampingFactor = 0.08;
    controls.enableZoom = false; // Disable scroll zoom so page scroll works naturally
    controls.enablePan = false;  // Keep model centered
    controls.rotateSpeed = 0.85;
    controls.minPolarAngle = 0.08;
    controls.maxPolarAngle = Math.PI - 0.08;
    controls.target.set(0, 0, 0);

    if (isTouch) {
      // By default on mobile, single finger scrolls page smoothly without blocking
      renderer.domElement.style.touchAction = 'pan-y';
      controls.touches = {
        ONE: null,
        TWO: THREE.TOUCH.ROTATE
      };
    }

    const storyCard = container.closest('.canvas-story .service-grid > div');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let lastAssembly = 1;
    let manual = false;
    let autoRotate = !isTouch;
    let resumeTimer;
    // Pause auto-rotation when user is interacting via mouse/touch
    controls.addEventListener('start', () => {
      clearTimeout(resumeTimer);
      manual = true;
      autoRotate = false;
    });
    controls.addEventListener('end', () => {
      if (!isTouch) {
        // Resume auto-rotation on desktop after a brief pause
        resumeTimer = setTimeout(() => {
          autoRotate = true;
        }, 1200);
      }
    });

    controls.update();

    // ─── LIGHTING ─────────────────────────────────────────────────────
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffeedd, 1.2);
    fillLight.position.set(-4, 3, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xff9944, 2.2);
    rimLight.position.set(0, -3, -4);
    scene.add(rimLight);

    const bottomLight = new THREE.DirectionalLight(0xffffff, 1.4);
    bottomLight.position.set(0, -6, 0);
    scene.add(bottomLight);

    // ─── ROOT & INNER GROUPS ──────────────────────────────────────────
    const rootGroup = new THREE.Group();
    rootGroup.rotation.x = 0.48;
    rootGroup.rotation.y = 0.85;
    scene.add(rootGroup);

    const innerGroup = new THREE.Group();
    innerGroup.rotation.x = -Math.PI / 2;
    rootGroup.add(innerGroup);

    // ─── LOAD PCB GLB ─────────────────────────────────────────────────
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    let isDisposed = false;

    const disposeModel = model => {
      const resources = new Set();
      model.traverse(node => {
        if (node.geometry) resources.add(node.geometry);
        if (!node.material) return;
        for (const material of [node.material].flat()) {
          resources.add(material);
          for (const value of Object.values(material)) {
            if (value?.isTexture) resources.add(value);
          }
        }
      });
      resources.forEach(resource => resource.dispose());
    };

    loader.load(
      '/models/pcb.glb',
      (gltf) => {
        if (isDisposed) return disposeModel(gltf.scene);
        const model = gltf.scene;

        let boardMesh = null;
        let maxArea = 0;
        model.traverse((child) => {
          if (child.isMesh) {
            const b = new THREE.Box3().setFromObject(child);
            const s = b.getSize(new THREE.Vector3());
            const area = s.x * s.y;
            if (area > maxArea) {
              maxArea = area;
              boardMesh = child;
            }
          }
        });

        const boardBox = new THREE.Box3().setFromObject(boardMesh || model);
        const center = boardBox.getCenter(new THREE.Vector3());
        const size = boardBox.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y);

        const targetSize = 3.2;
        const scale = maxDim > 0 ? targetSize / maxDim : 1;

        model.scale.set(scale, scale, scale);
        model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        model.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.roughness = Math.min(child.material.roughness ?? 0.5, 0.4);
            child.material.metalness = Math.max(child.material.metalness ?? 0.2, 0.3);
            child.material.side = THREE.DoubleSide;
          }
        });

        innerGroup.add(model);
        setLoading(false);
        renderer.render(scene, camera);
        if (!isTouch && isVisibleRef.current) {
          resumeRef.current?.();
        }
      },
      undefined,
      (error) => {
        if (isDisposed) return;
        console.error('Error loading custom PCB model:', error);
        setLoading(false);
      }
    );

    // ─── RENDER LOOP (CONTINUOUS ON DESKTOP, ON-DEMAND 0-FPS IDLE ON MOBILE) ──
    let animId = null;
    let isRunning = false;
    let lastTime = 0;

    const renderOnce = () => {
      if (!isDisposed) renderer.render(scene, camera);
    };

    if (isTouch) {
      controls.addEventListener('change', renderOnce);
    }

    const animate = now => {
      if (isTouch || !isVisibleRef.current || isDisposed) {
        isRunning = false;
        return;
      }
      animId = requestAnimationFrame(animate);

      const elapsed = Math.min(50, now - lastTime);
      lastTime = now;
      if (autoRotate && motion.matches) {
        if (storyCard && !manual) {
          const assembly = Number(storyCard.style.getPropertyValue('--assemble') || 1);
          rootGroup.rotation.y += (assembly - lastAssembly) * 1.8;
          lastAssembly = assembly;
        }
        rootGroup.rotation.y += elapsed * 0.00021;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    resumeRef.current = () => {
      if (isTouch) {
        renderOnce();
        return;
      }
      if (!isRunning && isVisibleRef.current && !isDisposed && innerGroup.children.length > 0) {
        isRunning = true;
        lastTime = performance.now();
        animId = requestAnimationFrame(animate);
      }
    };

    // ─── RESIZE LISTENER ──────────────────────────────────────────────
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 320;
      const newHeight = container.clientHeight || 260;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      if (isTouch && innerGroup.children.length > 0) renderOnce();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      clearTimeout(resumeTimer);
      resumeRef.current = null;
      resizeObserver.disconnect();
      disposeModel(innerGroup);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [inView, hasWebGL]);

  if (hasWebGL === false) {
    return (
      <div className="relative w-full h-[220px] sm:h-[250px] xl:h-[270px] mt-2 sm:mt-3 -translate-y-2 sm:-translate-y-3 flex items-center justify-center select-none">
        <PcbSkeleton />
      </div>
    );
  }

  return (
    <div className="relative w-full h-[220px] sm:h-[250px] xl:h-[270px] mt-2 sm:mt-3 -translate-y-2 sm:-translate-y-3 flex items-center justify-center select-none">
      {/* 3D Canvas */}
      <div
        ref={containerRef}
        className={`w-full h-full transition-all duration-700 ease-out group-hover:-translate-y-2 cursor-grab active:cursor-grabbing ${
          loading ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
        }`}
        style={{ touchAction: 'pan-y' }}
      />

      {/* PCB Hardware Skeleton Loader (No spinner) */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500">
          <PcbSkeleton />
        </div>
      )}
    </div>
  );
}

export default PcbViewer3D;
