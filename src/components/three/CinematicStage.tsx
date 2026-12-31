"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { Locale } from "@/config/site";

interface CinematicStageProps {
  locale: Locale;
}

/**
 * Generates an offscreen studio softbox environment map via PMREMGenerator
 * (per threejs-lighting skill) so dark obsidian chrome & glass edges catch
 * photorealistic cyan, indigo, warm-gold, and ice-white specular reflections.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x02040a);

  const panelGeo = new THREE.PlaneGeometry(1, 1);

  const addSoftbox = (
    color: number,
    intensity: number,
    pos: [number, number, number],
    scale: [number, number, number]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...pos);
    mesh.scale.set(...scale);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
    return mat;
  };

  // Studio softboxes tuned directly to ESH DIGITAL logo palette
  const mats = [
    addSoftbox(0xeef6ff, 3.2, [0, 6, 4], [10, 2.5, 1]),      // overhead ice strip
    addSoftbox(0x63d9ef, 4.0, [-7, 2, 1], [3.5, 9, 1]),     // Electric Cyan key rim
    addSoftbox(0x6366f1, 2.8, [7, -1, 0], [4, 8, 1]),       // Cosmic Indigo edge fill
    addSoftbox(0xf5b971, 2.0, [4, 5, -5], [2.5, 2.5, 1]),   // subtle warm gold spark from S ribbon
    addSoftbox(0x1f4f8e, 2.2, [0, -6, 2], [12, 4, 1]),      // deep cobalt bounce
  ];

  const envRT = pmrem.fromScene(envScene, 0.04);

  panelGeo.dispose();
  mats.forEach((m) => m.dispose());
  pmrem.dispose();

  return envRT;
}

/**
 * Custom GLSL fiber-optic pulse shader inspired directly by the flowing
 * Electric Cyan / Cosmic Indigo / warm Gold ribbons inside the ESH "S" emblem.
 * Includes tonemapping_fragment + colorspace_fragment per threejs-shaders skill.
 */
function createRibbonShaderMaterial(
  colorA: number,
  colorB: number,
  sparkColor: number,
  speed: number,
  phase: number,
  opacity: number
) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uPhase: { value: phase },
      uOpacity: { value: opacity },
      uColorA: { value: new THREE.Color(colorA) },
      uColorB: { value: new THREE.Color(colorB) },
      uSpark: { value: new THREE.Color(sparkColor) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uSpeed;
      uniform float uPhase;
      uniform float uOpacity;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uSpark;

      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        float flow = fract(vUv.x * 2.0 - uTime * uSpeed + uPhase);
        float pulse = smoothstep(0.0, 0.12, flow) * smoothstep(0.45, 0.14, flow);
        float sparkFlow = fract(vUv.x * 3.0 - uTime * (uSpeed * 1.45) + uPhase * 2.1);
        float spark = smoothstep(0.0, 0.03, sparkFlow) * smoothstep(0.11, 0.03, sparkFlow);

        float endFade = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);
        float fresnel = pow(1.0 - abs(dot(vNormal, vViewDir)), 1.6);

        vec3 baseCol = mix(uColorA, uColorB, sin(vUv.x * 6.28318 + uTime * 0.4) * 0.5 + 0.5);
        vec3 finalCol = baseCol * (0.42 + pulse * 1.65 + fresnel * 0.55) + uSpark * spark * 1.45;
        float alpha = endFade * uOpacity * (0.28 + pulse * 0.68 + spark * 0.55 + fresnel * 0.25);

        gl_FragColor = vec4(finalCol, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

export function CinematicStage({ locale }: CinematicStageProps) {
  const isRtl = locale === "ar";
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCompact = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isCompact,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03050a, 0.055);

    const envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0.1, 8.2);

    // Physical lighting accents
    const keyLight = new THREE.DirectionalLight(0xeef6ff, 1.8);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x63d9ef, 2.8);
    cyanRim.position.set(-6, 2, -2);
    scene.add(cyanRim);

    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // 1) Three sweeping liquid fiber-optic S-ribbons (direct homage to ESH logo "S")
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.6, -2.1, -1.6),
        new THREE.Vector3(-2.1, -0.5, 0.9),
        new THREE.Vector3(0.0, 0.25, 1.35),
        new THREE.Vector3(2.2, 0.95, 0.4),
        new THREE.Vector3(4.8, 2.35, -1.8),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.9, 1.65, -2.2),
        new THREE.Vector3(-1.9, 0.75, 0.4),
        new THREE.Vector3(0.2, -0.35, 1.05),
        new THREE.Vector3(2.4, -1.1, 0.2),
        new THREE.Vector3(4.9, -2.2, -1.6),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.8, -2.8, -0.9),
        new THREE.Vector3(-1.2, -1.2, 0.8),
        new THREE.Vector3(0.6, 0.1, 0.9),
        new THREE.Vector3(2.0, 1.65, 0.2),
        new THREE.Vector3(4.4, 2.9, -1.4),
      ]),
    ];

    const ribbonGeos = curves.map(
      (curve, i) => new THREE.TubeGeometry(curve, isCompact ? 64 : 110, i === 0 ? 0.048 : 0.028, 12, false)
    );
    const ribbonMats = [
      createRibbonShaderMaterial(0x63d9ef, 0x3b82f6, 0xf5b971, 0.22, 0.0, 0.9),
      createRibbonShaderMaterial(0x6366f1, 0x63d9ef, 0xeef6ff, 0.16, 0.35, 0.72),
      createRibbonShaderMaterial(0x38bdf8, 0x818cf8, 0xf5b971, 0.28, 0.68, 0.62),
    ];
    ribbonGeos.forEach((geo, idx) => {
      heroGroup.add(new THREE.Mesh(geo, ribbonMats[idx]));
    });

    // 2) Machined chrome/obsidian orbital ring framing the living ribbons
    const ringGeoA = new THREE.TorusGeometry(3.15, 0.016, 16, 160);
    const ringMatA = new THREE.MeshPhysicalMaterial({
      color: 0x0b1526,
      metalness: 0.96,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: 0x1a3f78,
      emissiveIntensity: 0.18,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.44;
    ringA.rotation.y = Math.PI * 0.14;
    heroGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(3.65, 0.008, 12, 160);
    const ringMatB = new THREE.MeshStandardMaterial({
      color: 0x63d9ef,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x63d9ef,
      emissiveIntensity: 0.4,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = Math.PI * -0.3;
    ringB.rotation.y = Math.PI * -0.26;
    heroGroup.add(ringB);

    // 3) Instanced floating illuminated pixel DATA CUBES (direct homage to ESH logo "H")
    const cubeCount = isCompact ? 22 : 46;
    const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
    const cubeMat = new THREE.MeshPhysicalMaterial({
      color: 0xdff6ff,
      metalness: 0.85,
      roughness: 0.14,
      clearcoat: 1.0,
      emissive: 0x1e6091,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.9,
    });

    const cubeMesh = new THREE.InstancedMesh(cubeGeo, cubeMat, cubeCount);
    const cubeData: {
      basePos: THREE.Vector3;
      scale: number;
      speed: number;
      phase: number;
      driftRadius: number;
    }[] = [];

    const paletteColors = [
      new THREE.Color(0x63d9ef),
      new THREE.Color(0x3b82f6),
      new THREE.Color(0x818cf8),
      new THREE.Color(0xeef6ff),
      new THREE.Color(0xf5b971), // rare warm spark cube echoing S curve!
    ];

    const dummy = new THREE.Object3D();
    for (let i = 0; i < cubeCount; i++) {
      // Bias cubes subtly upward diagonally like the cubes ascending off the "H" in ESH-Digital.png
      const t = i / cubeCount;
      const spreadX = (Math.random() - 0.5) * 8.5 + (t - 0.35) * (isRtl ? -2.2 : 2.2);
      const spreadY = (Math.random() - 0.5) * 5.2 + (t - 0.35) * 1.4;
      const spreadZ = (Math.random() - 0.5) * 5.0 - 0.6;
      const scale = i % 7 === 0 ? 0.22 + Math.random() * 0.14 : 0.08 + Math.random() * 0.11;

      cubeData.push({
        basePos: new THREE.Vector3(spreadX, spreadY, spreadZ),
        scale,
        speed: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        driftRadius: 0.18 + Math.random() * 0.32,
      });

      dummy.position.set(spreadX, spreadY, spreadZ);
      dummy.scale.setScalar(scale);
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      dummy.updateMatrix();
      cubeMesh.setMatrixAt(i, dummy.matrix);

      // Color distribution: mostly cyan & blue, occasional indigo, rare warm spark
      const colorChoice =
        i % 13 === 0
          ? paletteColors[4]
          : paletteColors[i % 4];
      cubeMesh.setColorAt(i, colorChoice);
    }
    cubeMesh.instanceMatrix.needsUpdate = true;
    if (cubeMesh.instanceColor) cubeMesh.instanceColor.needsUpdate = true;
    heroGroup.add(cubeMesh);

    // 4) Soft drifting luminous atmospheric dust field (proper tonemapping + colorspace)
    const dustCount = isCompact ? 240 : 520;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustScales = new Float32Array(dustCount);
    const dustSpeeds = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 20;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 1;
      dustScales[i] = Math.random() * 2.3 + 0.6;
      dustSpeeds[i] = Math.random() * 0.35 + 0.1;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute("aScale", new THREE.BufferAttribute(dustScales, 1));
    dustGeo.setAttribute("aSpeed", new THREE.BufferAttribute(dustSpeeds, 1));

    const dustMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uColorA: { value: new THREE.Color(0x63d9ef) },
        uColorB: { value: new THREE.Color(0x94a3ff) },
      },
      vertexShader: /* glsl */ `
        attribute float aScale;
        attribute float aSpeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vMix;
        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * aSpeed + position.x * 0.4) * 0.25;
          pos.x += cos(uTime * aSpeed * 0.6 + position.z * 0.35) * 0.16;
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPos;
          gl_PointSize = aScale * uPixelRatio * (18.0 / max(1.6, -mvPos.z));
          vAlpha = smoothstep(14.0, 2.2, -mvPos.z) * 0.5;
          vMix = fract(position.x * 0.31 + position.y * 0.19);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying float vAlpha;
        varying float vMix;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = pow(1.0 - d * 2.0, 2.4);
          gl_FragColor = vec4(mix(uColorA, uColorB, vMix), soft * vAlpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollTarget = 0;
    let scrollCurrent = 0;
    const timer = new THREE.Clock();

    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = Math.min(1, Math.max(0, window.scrollY / max));
    };

    const handleMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", handleMove, { passive: true });
    }
    updateScroll();

    const renderFrame = (t: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.06;

      const s = scrollCurrent;
      const dir = isRtl ? -1 : 1;

      // Update flowing fiber-optic pulse shaders
      ribbonMats.forEach((mat) => {
        mat.uniforms.uTime.value = t;
      });
      dustMat.uniforms.uTime.value = t;

      // Update tumbling floating data pixel cubes
      for (let i = 0; i < cubeCount; i++) {
        const d = cubeData[i];
        const yOff = Math.sin(t * d.speed + d.phase) * d.driftRadius;
        const xOff = Math.cos(t * d.speed * 0.7 + d.phase) * d.driftRadius * 0.8;
        dummy.position.set(d.basePos.x + xOff, d.basePos.y + yOff, d.basePos.z);
        dummy.scale.setScalar(d.scale * (0.9 + Math.sin(t * d.speed + d.phase) * 0.14));
        dummy.rotation.set(
          t * d.speed * 0.5 + d.phase,
          t * d.speed * 0.7 + d.phase,
          d.phase * 0.5
        );
        dummy.updateMatrix();
        cubeMesh.setMatrixAt(i, dummy.matrix);
      }
      cubeMesh.instanceMatrix.needsUpdate = true;

      // Choreographed cinema camera & orbital drift across scroll narrative
      // Hero: shift glowing S-ribbons cleanly toward the visual side (Left in AR, Right in EN)
      // so the headline side stays razor-clean & readable!
      const heroWeight = Math.max(0, 1 - s / 0.16);
      const servicesWave = Math.sin(Math.min(1, Math.max(0, (s - 0.34) / 0.32)) * Math.PI);
      const finale = Math.max(0, (s - 0.8) / 0.2);

      const targetX =
        heroWeight * 2.15 * dir * (isCompact ? 0.25 : 1) +
        servicesWave * -1.1 * dir * (isCompact ? 0.1 : 1);

      heroGroup.position.x = targetX;
      heroGroup.position.y = -servicesWave * 0.15 + finale * 0.15;
      heroGroup.rotation.y = Math.sin(t * 0.12) * 0.14 + s * 0.85 * dir + pointer.x * 0.16;
      heroGroup.rotation.x = Math.cos(t * 0.1) * 0.08 + pointer.y * 0.12;

      ringA.rotation.z = t * 0.18 + s * 2.2;
      ringB.rotation.z = -t * 0.13 - s * 1.8;
      ringA.scale.setScalar(1 + finale * 0.18);
      ringB.scale.setScalar(1 - finale * 0.05 + servicesWave * 0.08);

      camera.position.z = 8.4 - servicesWave * 0.65 - finale * 0.75;
      camera.position.x = pointer.x * 0.28;
      camera.position.y = 0.08 + pointer.y * -0.18;
      camera.lookAt(0, 0, 0);

      dust.rotation.y = t * 0.015 + s * 0.22;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame(1.2);
    } else {
      renderer.setAnimationLoop(() => {
        renderFrame(timer.getElapsedTime());
      });
    }

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handleMove);

      ribbonGeos.forEach((g) => g.dispose());
      ribbonMats.forEach((m) => m.dispose());
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      cubeGeo.dispose();
      cubeMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      envRT.dispose();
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
            "radial-gradient(circle at 50% 30%, rgba(12, 34, 68, 0.92) 0%, #03050A 68%)",
        }}
      >
        {webglFailed && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 35%, rgba(99,217,239,0.16) 0%, rgba(99,102,241,0.1) 35%, #03050A 75%)",
            }}
          />
        )}
      </div>
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-[1]" />
    </>
  );
}
