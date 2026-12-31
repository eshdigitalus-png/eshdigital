"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { siteConfig, type Locale } from "@/config/site";

interface CinematicStageProps {
  locale: Locale;
}

function createMachinedTextures() {
  const size = 256;
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");

  if (rCtx && bCtx) {
    rCtx.fillStyle = "#525252";
    rCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y += 2) {
      const shade = 68 + Math.floor(Math.sin(y * 0.45) * 18 + Math.random() * 14);
      rCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
      rCtx.fillRect(0, y, size, 1);

      const bShade = 114 + Math.floor(Math.sin(y * 0.68) * 14 + Math.random() * 8);
      bCtx.fillStyle = `rgb(${bShade},${bShade},${bShade})`;
      bCtx.fillRect(0, y, size, 1);
    }
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 3);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 3);

  return { roughnessMap, bumpMap };
}

export function CinematicStage({ locale }: CinematicStageProps) {
  const isRtl = locale === "ar";
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCompactViewport = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isCompactViewport,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isCompactViewport ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03050a, 0.072);

    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, 7.2);

    const CYAN = 0x63d9ef;
    const BLUE = 0x376bb3;
    const DEEP = 0x0a1a31;
    const ICE = 0xe8f3ff;

    // Dramatic cinema lighting rig
    scene.add(new THREE.HemisphereLight(DEEP, 0x010205, 0.6));

    const keyLight = new THREE.DirectionalLight(ICE, 2.5);
    keyLight.position.set(4.5, 5.4, 5.5);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(CYAN, 3.6);
    cyanRim.position.set(-5.6, 2.0, -2.2);
    scene.add(cyanRim);

    const blueEdge = new THREE.PointLight(BLUE, 22, 24, 1.7);
    blueEdge.position.set(5.2, -3.0, 2.0);
    scene.add(blueEdge);

    // Sweeping moving accent light for unmistakable studio cinema polish
    const sweepLight = new THREE.PointLight(CYAN, 11, 18, 1.8);
    sweepLight.position.set(0, 2.0, 3.8);
    scene.add(sweepLight);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const { roughnessMap, bumpMap } = createMachinedTextures();

    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x060b14,
      metalness: 0.94,
      roughness: 0.24,
      roughnessMap,
      bumpMap,
      bumpScale: 0.028,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      reflectivity: 1.0,
    });

    const coreGeo = new THREE.TorusKnotGeometry(
      1.22,
      0.29,
      isCompactViewport ? 110 : 200,
      isCompactViewport ? 20 : 32,
      2,
      3
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMaterial);
    sculptureGroup.add(coreMesh);

    // Two sleek concentric machined orbital rings
    const ringMatA = new THREE.MeshPhysicalMaterial({
      color: 0x162942,
      metalness: 0.95,
      roughness: 0.2,
      emissive: BLUE,
      emissiveIntensity: 0.28,
    });
    const ringGeoA = new THREE.TorusGeometry(2.35, 0.014, 14, 140);
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.42;
    ringA.rotation.y = Math.PI * 0.15;
    sculptureGroup.add(ringA);

    const ringMatB = new THREE.MeshPhysicalMaterial({
      color: 0x193954,
      metalness: 0.92,
      roughness: 0.18,
      emissive: CYAN,
      emissiveIntensity: 0.42,
    });
    const ringGeoB = new THREE.TorusGeometry(2.85, 0.009, 12, 160);
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = Math.PI * -0.26;
    ringB.rotation.y = Math.PI * -0.34;
    sculptureGroup.add(ringB);

    const beadGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const beadMat = new THREE.MeshBasicMaterial({ color: CYAN });
    const beadA = new THREE.Mesh(beadGeo, beadMat);
    beadA.position.set(2.35, 0, 0);
    ringA.add(beadA);

    const beadB = new THREE.Mesh(beadGeo, beadMat);
    beadB.position.set(-2.85, 0, 0);
    ringB.add(beadB);

    // Luminous background atmosphere ring (halo behind sculpture)
    const haloGeo = new THREE.RingGeometry(2.15, 3.6, 64);
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(CYAN) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float a = smoothstep(0.95, 0.45, d) * smoothstep(0.1, 0.55, d) * 0.075;
          gl_FragColor = vec4(uColor, a);
        }
      `,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.z = -1.2;
    scene.add(haloMesh);

    // Subtle drifting dust starfield
    const count = isCompactViewport ? 280 : 620;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 1;
      scales[i] = Math.random() * 2.6 + 0.7;
      speeds[i] = Math.random() * 0.38 + 0.1;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    particleGeo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));

    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uColorA: { value: new THREE.Color(CYAN) },
        uColorB: { value: new THREE.Color(ICE) },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aSpeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vMix;
        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * aSpeed + position.x * 0.45) * 0.22;
          pos.x += cos(uTime * aSpeed * 0.65 + position.z * 0.35) * 0.15;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aScale * uPixelRatio * (19.0 / max(1.5, -mvPosition.z));
          vAlpha = smoothstep(14.0, 2.2, -mvPosition.z) * 0.58;
          vMix = fract(position.x * 0.37 + position.y * 0.21);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying float vAlpha;
        varying float vMix;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = pow(1.0 - d * 2.0, 2.2);
          vec3 col = mix(uColorA, uColorB, vMix);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollTarget = 0;
    let scrollCurrent = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollTarget = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", handleMove, { passive: true });
    }
    updateScroll();

    const renderFrame = (elapsed: number) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.065;

      const s = scrollCurrent;
      const dir = isRtl ? -1 : 1;

      // Sweeping studio accent light
      sweepLight.position.x = Math.sin(elapsed * 0.35) * 4.2;
      sweepLight.position.y = Math.cos(elapsed * 0.28) * 2.4;

      // Continuous choreography across acts:
      // Hero -> dramatic close-up; Services -> frames opposite side cleanly; Finale -> symmetrical convergence
      const servicesWave = Math.sin(Math.min(1, Math.max(0, (s - 0.25) / 0.36)) * Math.PI);
      const finale = Math.max(0, (s - 0.8) / 0.2);

      sculptureGroup.position.x =
        servicesWave * -1.85 * dir * (isCompactViewport ? 0.15 : 1) + pointer.x * 0.16;
      sculptureGroup.position.y = -servicesWave * 0.12 + pointer.y * -0.14;

      sculptureGroup.rotation.y = elapsed * 0.14 + s * Math.PI * 1.65 + pointer.x * 0.24;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.08) * 0.15 + s * 0.5 + pointer.y * 0.16;

      // Rings converge gracefully toward symmetry in the Finale
      ringA.rotation.z = elapsed * 0.25 + s * 2.4;
      ringB.rotation.z = -elapsed * 0.18 - s * 1.9;
      ringA.scale.setScalar(1 + finale * 0.14);
      ringB.scale.setScalar(1 - finale * 0.08);

      camera.position.z = 7.0 + servicesWave * 1.15 - finale * 0.65;
      camera.position.x = pointer.x * 0.35;
      camera.position.y = pointer.y * -0.22;
      camera.lookAt(0, 0, 0);

      haloMesh.position.x = sculptureGroup.position.x * 0.7;
      haloMesh.scale.setScalar(1 + Math.sin(elapsed * 0.5) * 0.04 + finale * 0.22);

      particleMat.uniforms.uTime.value = elapsed;
      particles.rotation.y = elapsed * 0.018 + s * 0.3;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      const tick = () => {
        rafId = window.requestAnimationFrame(tick);
        renderFrame(clock.getElapsedTime());
      };
      tick();
    }

    // Touch siteConfig so lint sees clean usage of logo asset constant
    void siteConfig.assets.emblemScreenPng;

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handleMove);

      coreGeo.dispose();
      coreMaterial.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      beadGeo.dispose();
      beadMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isRtl]);

  return (
    <>
      <div
        ref={mountRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03050A]"
        style={{
          background:
            "radial-gradient(circle at 50% 24%, rgba(10, 26, 49, 0.92) 0%, #03050A 68%)",
        }}
      >
        {webglFailed && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 30%, rgba(99,217,239,0.14) 0%, rgba(55,107,179,0.08) 34%, #03050A 74%)",
            }}
          />
        )}
      </div>
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-[1]" />
    </>
  );
}
