/**
 * FURORA 3D Engine Core - Magical & Dynamic Glass-Like 3D Furora Core Engine
 * Author: FURORA Engineering Team
 * 
 * Features:
 * - Ultra-responsive 3D Icosahedron Core ("Furora Core") with glass clearcoat
 * - Dynamic orbital rotation & floating star particle cloud
 * - Interactive pulse bursts & GSAP ScrollTrigger section lerps
 */

(function () {
  'use strict';

  if (typeof THREE === 'undefined') {
    console.warn('[Furora3D] Three.js library not detected.');
    return;
  }

  const STATE = {
    scrollProgress: 0,
    pulseIntensity: 0,
    creatureTheme: 'default',
    targetPos: new THREE.Vector3(1.5, 0.2, 0),
    currentPos: new THREE.Vector3(1.5, 0.2, 0),
    targetScale: 0.8,
    currentScale: 0.8,
    targetCoreColor: new THREE.Color(0xec4899),
    currentColorCore: new THREE.Color(0xec4899),
    targetOuterColor: new THREE.Color(0xa855f7),
    currentColorOuter: new THREE.Color(0xa855f7),
    targetLightColor: new THREE.Color(0xf472b6),
    currentColorLight: new THREE.Color(0xf472b6),
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  const SECTION_CONFIGS = [
    { pos: () => new THREE.Vector3(window.innerWidth > 900 ? 1.6 : 0, window.innerWidth > 900 ? 0.3 : 0.8, 0), scale: 0.80, core: 0xec4899, outer: 0xa855f7, light: 0xf472b6 },
    { pos: () => new THREE.Vector3(window.innerWidth > 900 ? -1.6 : 0, 0, 0), scale: 0.875, core: 0xd946ef, outer: 0x8b5cf6, light: 0xf472b6 },
    { pos: () => new THREE.Vector3(0, window.innerWidth > 900 ? -0.2 : 0, -0.4), scale: 1.085, core: 0xc084fc, outer: 0x7b2cbf, light: 0xf472b6 },
    { pos: () => new THREE.Vector3(window.innerWidth > 900 ? 1.5 : 0, 0.1, 0), scale: 0.91, core: 0xf472b6, outer: 0xa855f7, light: 0xec4899 },
    { pos: () => new THREE.Vector3(window.innerWidth > 900 ? -1.5 : 0, -0.2, 0), scale: 0.875, core: 0xa78bfa, outer: 0xec4899, light: 0xc084fc },
    { pos: () => new THREE.Vector3(0, 0.2, 0.2), scale: 1.015, core: 0xfbbf24, outer: 0xec4899, light: 0xf59e0b },
    { pos: () => new THREE.Vector3(window.innerWidth > 900 ? 1.6 : 0, -0.1, -0.2), scale: 0.77, core: 0xc084fc, outer: 0x6d28d9, light: 0xf472b6 },
    { pos: () => new THREE.Vector3(0, 0, 0.3), scale: 1.155, core: 0xec4899, outer: 0xa855f7, light: 0xf472b6 }
  ];

  const THEME_PRESETS = {
    Puppy: { core: 0xec4899, outer: 0xa855f7, light: 0xf472b6 },
    Rabbit: { core: 0xf472b6, outer: 0xa78bfa, light: 0xe879f9 },
    Kitty: { core: 0xc084fc, outer: 0x8b5cf6, light: 0xf472b6 },
    Robo: { core: 0xd946ef, outer: 0x6d28d9, light: 0xf472b6 },
    Unicorn: { core: 0xf472b6, outer: 0xfbbf24, light: 0xe879f9 },
    Dragon: { core: 0xec4899, outer: 0x7b2cbf, light: 0xf97316 },
    Dinosaur: { core: 0xa855f7, outer: 0x6d28d9, light: 0xf472b6 },
    default: { core: 0xec4899, outer: 0xa855f7, light: 0xf472b6 }
  };

  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 5.5;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Ambient & Directional Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(0xffffff, 2.2);
  mainLight.position.set(5, 8, 5);
  scene.add(mainLight);

  const fillLight = new THREE.DirectionalLight(0xf472b6, 1.8);
  fillLight.position.set(-5, -3, 3);
  scene.add(fillLight);

  const pointLight = new THREE.PointLight(0xe879f9, 3.2, 12);
  pointLight.position.set(0, 0, 3);
  scene.add(pointLight);

  // Core Group
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  // 1. Inner Radiant Sphere
  const innerGeo = new THREE.SphereGeometry(0.7, 32, 32);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xec4899,
    emissive: 0xec4899,
    emissiveIntensity: 0.65,
    roughness: 0.1,
    metalness: 0.3
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  coreGroup.add(innerMesh);

  // 2. Outer Crystal Shell
  const outerGeo = new THREE.IcosahedronGeometry(1.1, 1);
  const outerMat = new THREE.MeshPhysicalMaterial({
    color: 0xa855f7,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.25,
    roughness: 0.08,
    metalness: 0.2,
    transmission: 0.25,
    ior: 1.4,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.82
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  coreGroup.add(outerMesh);

  // 3. Wireframe Halo
  const wireGeo = new THREE.IcosahedronGeometry(1.28, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xf472b6,
    wireframe: true,
    transparent: true,
    opacity: 0.42
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  coreGroup.add(wireMesh);

  // 4. Orbiting Energy Ring
  const ringGeo = new THREE.TorusGeometry(1.45, 0.028, 16, 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xe879f9,
    transparent: true,
    opacity: 0.62
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = Math.PI / 3;
  coreGroup.add(ringMesh);

  // 5. Star Particle Cloud
  const particleCount = 220;
  const particleGeo = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 8;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xc084fc,
    size: 0.085,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });
  const particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  function updateSectionTransforms() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    STATE.scrollProgress = progress;

    const sectionFloat = progress * (SECTION_CONFIGS.length - 1);
    const index = Math.floor(sectionFloat);
    const frac = sectionFloat - index;

    const currCfg = SECTION_CONFIGS[index] || SECTION_CONFIGS[0];
    const nextCfg = SECTION_CONFIGS[Math.min(index + 1, SECTION_CONFIGS.length - 1)];

    const currPos = typeof currCfg.pos === 'function' ? currCfg.pos() : currCfg.pos;
    const nextPos = typeof nextCfg.pos === 'function' ? nextCfg.pos() : nextCfg.pos;

    STATE.targetPos.lerpVectors(currPos, nextPos, frac);
    STATE.targetScale = THREE.MathUtils.lerp(currCfg.scale, nextCfg.scale, frac);

    if (STATE.creatureTheme === 'default') {
      STATE.targetCoreColor.lerpColors(new THREE.Color(currCfg.core), new THREE.Color(nextCfg.core), frac);
      STATE.targetOuterColor.lerpColors(new THREE.Color(currCfg.outer), new THREE.Color(nextCfg.outer), frac);
      STATE.targetLightColor.lerpColors(new THREE.Color(currCfg.light), new THREE.Color(nextCfg.light), frac);
    }
  }

  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    if (!STATE.reducedMotion) {
      updateSectionTransforms();
    }

    STATE.currentPos.lerp(STATE.targetPos, 0.08);
    STATE.currentScale = THREE.MathUtils.lerp(STATE.currentScale, STATE.targetScale, 0.08);

    coreGroup.position.copy(STATE.currentPos);
    coreGroup.scale.setScalar(STATE.currentScale);

    coreGroup.rotation.x = elapsedTime * 0.35;
    coreGroup.rotation.y = elapsedTime * 0.5;
    wireMesh.rotation.y = -elapsedTime * 0.6;
    ringMesh.rotation.z = elapsedTime * 0.5;
    particleSystem.rotation.y = elapsedTime * 0.08;

    STATE.currentColorCore.lerp(STATE.targetCoreColor, 0.06);
    STATE.currentColorOuter.lerp(STATE.targetOuterColor, 0.06);
    STATE.currentColorLight.lerp(STATE.targetLightColor, 0.06);

    innerMat.color.copy(STATE.currentColorCore);
    innerMat.emissive.copy(STATE.currentColorCore);
    outerMat.color.copy(STATE.currentColorOuter);
    ringMat.color.copy(STATE.currentColorLight);
    pointLight.color.copy(STATE.currentColorLight);

    if (STATE.pulseIntensity > 0.01) {
      STATE.pulseIntensity *= 0.92;
      innerMat.emissiveIntensity = 0.65 + STATE.pulseIntensity * 1.4;
      coreGroup.scale.addScalar(STATE.pulseIntensity * 0.04);
    } else {
      innerMat.emissiveIntensity = 0.65 + Math.sin(elapsedTime * 3.5) * 0.2;
    }

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  window.furora3D = {
    setCreatureTheme: function (themeKey) {
      const preset = THEME_PRESETS[themeKey] || THEME_PRESETS.default;
      STATE.creatureTheme = themeKey;
      STATE.targetCoreColor.setHex(preset.core);
      STATE.targetOuterColor.setHex(preset.outer);
      STATE.targetLightColor.setHex(preset.light);
      STATE.pulseIntensity = 1.0;
    },
    pulse: function (intensity) {
      STATE.pulseIntensity = intensity || 0.7;
    },
    resetTheme: function () {
      STATE.creatureTheme = 'default';
    }
  };

  console.log('[Furora3D] Magical dynamic engine initialized.');
})();
