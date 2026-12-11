import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { IMAGES } from '../config/siteContent';
import { dampValue } from '../utils/gymLogic';
import { SafeImage } from './SafeImage';

type EquipmentModel = 'plate' | 'dumbbell';
type LightingMode = 'crimson' | 'steel';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createKnurlingBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    const step = 12;
    for (let i = -size; i < size * 2; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(i, size);
      ctx.lineTo(i + size, 0);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 2);
  return texture;
}

function createCastIronTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#787878';
    ctx.fillRect(0, 0, size, size);
    let seed = 365;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 4200; i++) {
      const shade = Math.floor(90 + rand() * 85);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(rand() * size, rand() * size, 2, 2);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

function createPlateFaceTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    ctx.fillStyle = '#151515';
    ctx.fillRect(0, 0, size, size);

    // Subtle concentric brushed finish
    for (let r = 40; r < 245; r += 3) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = r % 6 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Precision metallic hairline ring (leaves outer 3D red torus unobstructed)
    ctx.beginPath();
    ctx.arc(cx, cy, 184, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Counter-rotate canvas text 90 deg CCW to align upright with CylinderGeometry cap UVs
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 2);
    ctx.translate(-cx, -cy);

    // Crisp embossed upright typography
    ctx.fillStyle = '#F2F2F2';
    ctx.font = '700 40px Oswald, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('365 WELLNESS', cx, cy - 118);

    ctx.fillStyle = '#E50914';
    ctx.font = '700 44px Oswald, sans-serif';
    ctx.fillText('25 KG', cx, cy + 114);

    ctx.fillStyle = '#A0A0A0';
    ctx.font = '600 16px Montserrat, sans-serif';
    ctx.fillText('DAMAK · CALIBRATED IRON', cx, cy + 152);
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      10,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a 9-part composite Olympic calibrated iron weight plate with varied PBR roughness/metalness.
 */
function buildOlympicPlate(
  ironBump: THREE.CanvasTexture,
  faceMap: THREE.CanvasTexture,
): THREE.Group {
  const group = new THREE.Group();

  const matteIronMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1c,
    metalness: 0.72,
    roughness: 0.48,
    bumpMap: ironBump,
    bumpScale: 0.015,
  });

  const machinedFaceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: faceMap,
    metalness: 0.65,
    roughness: 0.34,
    bumpMap: ironBump,
    bumpScale: 0.008,
  });

  const crimsonRingMat = new THREE.MeshPhysicalMaterial({
    color: 0xe50914,
    metalness: 0.35,
    roughness: 0.22,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
  });

  const chromeSleeveMat = new THREE.MeshStandardMaterial({
    color: 0xd8dce2,
    metalness: 0.96,
    roughness: 0.14,
  });

  // 1. Primary outer perimeter rim
  const outerRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.17, 24, 56),
    matteIronMat,
  );
  outerRim.castShadow = true;
  outerRim.receiveShadow = true;
  group.add(outerRim);

  // 2. Inner solid disc core (recessed, flush inside outer perimeter rim)
  const coreDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.36, 1.36, 0.2, 48),
    [matteIronMat, machinedFaceMat, machinedFaceMat],
  );
  coreDisc.rotation.set(Math.PI / 2, 0, 0);
  coreDisc.castShadow = true;
  coreDisc.receiveShadow = true;
  group.add(coreDisc);

  // 3 & 4. Raised front & rear Power Red calibration accent bezels
  const redRingGeo = new THREE.TorusGeometry(1.18, 0.042, 16, 56);
  const frontRedRing = new THREE.Mesh(redRingGeo, crimsonRingMat);
  frontRedRing.position.z = 0.115;
  group.add(frontRedRing);

  const backRedRing = new THREE.Mesh(redRingGeo, crimsonRingMat);
  backRedRing.position.z = -0.115;
  group.add(backRedRing);

  // 5. Central machined steel Olympic hub collar
  const hubCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.34, 36),
    chromeSleeveMat,
  );
  hubCollar.rotation.x = Math.PI / 2;
  group.add(hubCollar);

  // 6. Dark inner bore cavity
  const boreHole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.36, 32),
    new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.2, roughness: 0.85 }),
  );
  boreHole.rotation.x = Math.PI / 2;
  group.add(boreHole);

  // 7 & 8. Left and right machined grip ribs (keeps top & bottom typography 100% unobstructed)
  const ribGeo = new THREE.BoxGeometry(0.46, 0.12, 0.23);
  const leftRib = new THREE.Mesh(ribGeo, matteIronMat);
  leftRib.position.set(-0.74, 0, 0);
  leftRib.castShadow = true;
  group.add(leftRib);

  const rightRib = new THREE.Mesh(ribGeo, matteIronMat);
  rightRib.position.set(0.74, 0, 0);
  rightRib.castShadow = true;
  group.add(rightRib);

  // 9. Precision silver mounting bolts on the horizontal ribs
  const boltGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.25, 16);
  for (const xPos of [-0.74, 0.74]) {
    const bolt = new THREE.Mesh(boltGeo, chromeSleeveMat);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(xPos, 0, 0);
    group.add(bolt);
  }

  return group;
}

/**
 * Builds a 9-part composite Pro Hex Dumbbell with knurled chrome shaft and rubberized hex heads.
 */
function buildHexDumbbell(
  knurlBump: THREE.CanvasTexture,
  ironBump: THREE.CanvasTexture,
): THREE.Group {
  const group = new THREE.Group();

  const knurledChromeMat = new THREE.MeshStandardMaterial({
    color: 0xdce0e6,
    metalness: 0.94,
    roughness: 0.22,
    bumpMap: knurlBump,
    bumpScale: 0.025,
  });

  const polishedSteelMat = new THREE.MeshStandardMaterial({
    color: 0xc5cad2,
    metalness: 0.96,
    roughness: 0.14,
  });

  const vulcanizedRubberMat = new THREE.MeshStandardMaterial({
    color: 0x161618,
    metalness: 0.08,
    roughness: 0.76,
    bumpMap: ironBump,
    bumpScale: 0.012,
  });

  const crimsonCapMat = new THREE.MeshPhysicalMaterial({
    color: 0xe50914,
    metalness: 0.4,
    roughness: 0.24,
    clearcoat: 0.8,
  });

  // 1. Contoured knurled center grip shaft
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.155, 0.155, 1.55, 28),
    knurledChromeMat,
  );
  shaft.rotation.z = Math.PI / 2;
  shaft.castShadow = true;
  group.add(shaft);

  // 2 & 3. Machined chrome inner lock collars
  const collarGeo = new THREE.CylinderGeometry(0.24, 0.22, 0.16, 28);
  const leftCollar = new THREE.Mesh(collarGeo, polishedSteelMat);
  leftCollar.rotation.z = Math.PI / 2;
  leftCollar.position.x = -0.82;
  group.add(leftCollar);

  const rightCollar = new THREE.Mesh(collarGeo, polishedSteelMat);
  rightCollar.rotation.z = Math.PI / 2;
  rightCollar.position.x = 0.82;
  group.add(rightCollar);

  // 4 & 5. Primary Hexagonal rubber weight heads
  const hexHeadGeo = new THREE.CylinderGeometry(0.78, 0.78, 0.72, 6);
  const leftHead = new THREE.Mesh(hexHeadGeo, vulcanizedRubberMat);
  leftHead.rotation.z = Math.PI / 2;
  leftHead.position.x = -1.24;
  leftHead.castShadow = true;
  leftHead.receiveShadow = true;
  group.add(leftHead);

  const rightHead = new THREE.Mesh(hexHeadGeo, vulcanizedRubberMat);
  rightHead.rotation.z = Math.PI / 2;
  rightHead.position.x = 1.24;
  rightHead.castShadow = true;
  rightHead.receiveShadow = true;
  group.add(rightHead);

  // 6 & 7. Beveled outer hex end tapers
  const bevelGeo = new THREE.CylinderGeometry(0.6, 0.78, 0.14, 6);
  const leftBevel = new THREE.Mesh(bevelGeo, vulcanizedRubberMat);
  leftBevel.rotation.z = Math.PI / 2;
  leftBevel.position.x = -1.67;
  group.add(leftBevel);

  const rightBevel = new THREE.Mesh(bevelGeo, vulcanizedRubberMat);
  rightBevel.rotation.z = -Math.PI / 2;
  rightBevel.position.x = 1.67;
  group.add(rightBevel);

  // 8 & 9. Power Red anodized weight emblem end-caps
  const capGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.05, 24);
  const leftCap = new THREE.Mesh(capGeo, crimsonCapMat);
  leftCap.rotation.z = Math.PI / 2;
  leftCap.position.x = -1.75;
  group.add(leftCap);

  const rightCap = new THREE.Mesh(capGeo, crimsonCapMat);
  rightCap.rotation.z = Math.PI / 2;
  rightCap.position.x = 1.75;
  group.add(rightCap);

  return group;
}

export function Equipment3DShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeModel, setActiveModel] = useState<EquipmentModel>('plate');
  const [lightingMode, setLightingMode] = useState<LightingMode>('crimson');
  const [dockOpen, setDockOpen] = useState(true);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const stateRef = useRef({
    activeModel: 'plate' as EquipmentModel,
    lightingMode: 'crimson' as LightingMode,
    resetRequested: false,
  });

  const requestRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    stateRef.current.activeModel = activeModel;
    stateRef.current.lightingMode = lightingMode;
    requestRenderRef.current?.();
  }, [activeModel, lightingMode]);

  useEffect(() => {
    if (prefersReducedMotion || webglUnavailable) return;
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0b0c);
    scene.fog = new THREE.FogExp2(0x0b0b0c, 0.085);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    camera.position.set(0.35, 0.45, 5.75);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 0.12, 0);
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.72;

    // 3-Point Studio Lighting Rig (Warm key, Cool hemisphere fill, Crimson rim)
    const hemiLight = new THREE.HemisphereLight(0xb8c8e8, 0x1a1414, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.3);
    keyLight.position.set(4, 6, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -3.5;
      keyLight.shadow.camera.right = 3.5;
      keyLight.shadow.camera.top = 3.5;
      keyLight.shadow.camera.bottom = -3.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe50914, 3.4);
    rimLight.position.set(-4.5, 2.2, -3.5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0xe50914, 3.2, 12, 2);
    accentPoint.position.set(2.4, -0.8, 2.2);
    scene.add(accentPoint);

    // Subtle dark studio floor + radial contact shadow disc
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0d0d0f,
      metalness: 0.25,
      roughness: 0.8,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 48), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.65;
    floor.receiveShadow = true;
    scene.add(floor);

    const shadowTex = createContactShadowTexture();
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.75, 36),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.75,
      }),
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -1.63;
    scene.add(shadowDisc);

    // Procedural Textures & Composite Models
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const knurlTex = createKnurlingBumpTexture();
    const ironTex = createCastIronTexture();
    const plateFaceTex = createPlateFaceTexture(maxAniso);

    const heroRoot = new THREE.Group();
    heroRoot.position.y = 0.38;
    const plateGroup = buildOlympicPlate(ironTex, plateFaceTex);
    const dumbbellGroup = buildHexDumbbell(knurlTex, ironTex);
    dumbbellGroup.visible = false;
    dumbbellGroup.rotation.set(0.28, -0.45, 0.22);

    heroRoot.add(plateGroup);
    heroRoot.add(dumbbellGroup);
    scene.add(heroRoot);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // WebGL context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    // On-demand render queue with software-WebGL afterDraw pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let targetYRot = 0.32;
    let currentYRot = 0.32;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function applySceneState(dt: number): boolean {
      const isPlate = stateRef.current.activeModel === 'plate';
      plateGroup.visible = isPlate;
      dumbbellGroup.visible = !isPlate;

      const crimson = stateRef.current.lightingMode === 'crimson';
      rimLight.color.setHex(crimson ? 0xe50914 : 0x9ec5ff);
      rimLight.intensity = crimson ? 3.5 : 2.4;
      accentPoint.color.setHex(crimson ? 0xe50914 : 0xffffff);
      accentPoint.intensity = crimson ? 3.2 : 1.6;

      if (stateRef.current.resetRequested) {
        camera.position.set(0.35, 0.45, 5.75);
        controls.target.set(0, 0.12, 0);
        targetYRot = 0.32;
        stateRef.current.resetRequested = false;
      }

      currentYRot = dampValue(currentYRot, targetYRot, 7, dt);
      heroRoot.rotation.y = currentYRot;
      return Math.abs(targetYRot - currentYRot) > 0.002;
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        const stillAnimating = applySceneState(dt);
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          if (disposed) return;
          renderBusy = false;
          if (renderDirty || stillAnimating) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    requestRenderRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    // Subtle scroll-linked rotation on GPU devices (on-demand updates)
    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      targetYRot = -0.45 + progress * 1.4;
      requestRender();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(200, Math.floor(entry.contentRect.width));
      const h = Math.max(240, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      requestRenderRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      envRT.dispose();
      knurlTex.dispose();
      ironTex.dispose();
      plateFaceTex.dispose();
      shadowTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [prefersReducedMotion, webglUnavailable]);

  const handleResetView = () => {
    stateRef.current.resetRequested = true;
    requestRenderRef.current?.();
  };

  return (
    <section
      aria-labelledby="showcase-3d-heading"
      className="relative bg-[#111111] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>INTERACTIVE 3D STUDIO</span>
            </div>
            <h2
              id="showcase-3d-heading"
              className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[0.02em] text-white"
            >
              IRON, STEEL &amp; <span className="text-[#E50914]">PRECISION.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#858585]">
            Drag to inspect our interactive 3D calibrated Olympic plate and knurled hex dumbbell.
            Built with real-time PBR metal reflections and crimson studio rim lighting.
          </p>
        </div>

        {/* Unobstructed 3D Viewport with Collapsible Bottom Dock */}
        <div
          data-testid="equipment-3d-stage"
          data-model={activeModel}
          data-lighting={lightingMode}
          className="relative h-[440px] sm:h-[520px] w-full overflow-hidden border border-white/10 bg-[#0B0B0C]"
        >
          {/* Minimal Top-Left Spec Label (Unboxed, No Pills) */}
          <div className="pointer-events-none absolute top-5 left-5 z-10 flex items-center gap-3 text-xs font-medium text-white/75">
            <span className="font-display uppercase tracking-[0.18em] text-white">
              {activeModel === 'plate' ? '25 KG CALIBRATED PLATE' : 'PRO KNURLED HEX DUMBBELL'}
            </span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span className="text-[#858585]">Drag to rotate</span>
          </div>

          {prefersReducedMotion || webglUnavailable ? (
            <div className="relative h-full w-full">
              <SafeImage
                src={IMAGES.strengthBarbell}
                alt="Static fallback preview of calibrated iron barbell and weight plates"
                className="h-full w-full object-cover"
                fallbackLabel="365 Iron & Steel Studio"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-transparent flex items-end p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-white/80">
                  Static high-contrast view active (reduced motion or WebGL fallback).
                </p>
              </div>
            </div>
          ) : (
            <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
          )}

          {/* Collapsible Bottom Control Dock (Solid dark surface — zero backdrop-blur over WebGL) */}
          {!(prefersReducedMotion || webglUnavailable) && (
            <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[680px] flex flex-col items-center">
              <button
                type="button"
                onClick={() => setDockOpen((prev) => !prev)}
                aria-expanded={dockOpen}
                className="inline-flex items-center gap-1.5 bg-[#141416] border border-b-0 border-white/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75 hover:text-white transition-colors cursor-pointer"
              >
                {dockOpen ? (
                  <>
                    <ChevronDown className="h-3.5 w-3.5 text-[#E50914]" aria-hidden="true" />
                    <span>Hide Controls</span>
                  </>
                ) : (
                  <>
                    <ChevronUp className="h-3.5 w-3.5 text-[#E50914]" aria-hidden="true" />
                    <span>Show Controls</span>
                  </>
                )}
              </button>

              {dockOpen && (
                <div className="w-full flex flex-wrap items-center justify-between gap-3 bg-[#111113] border border-white/15 px-4 py-2.5">
                  {/* Equipment Switcher */}
                  <div className="flex items-center gap-1.5" role="group" aria-label="3D Equipment Selection">
                    <button
                      type="button"
                      onClick={() => setActiveModel('plate')}
                      aria-pressed={activeModel === 'plate'}
                      className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
                        activeModel === 'plate'
                          ? 'bg-[#E50914] text-white'
                          : 'bg-[#1A1A1D] text-white/70 hover:text-white'
                      }`}
                    >
                      Olympic Plate
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModel('dumbbell')}
                      aria-pressed={activeModel === 'dumbbell'}
                      className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
                        activeModel === 'dumbbell'
                          ? 'bg-[#E50914] text-white'
                          : 'bg-[#1A1A1D] text-white/70 hover:text-white'
                      }`}
                    >
                      Hex Dumbbell
                    </button>
                  </div>

                  {/* Lighting Mode Switcher */}
                  <div className="flex items-center gap-1.5" role="group" aria-label="Studio Lighting Preset">
                    <button
                      type="button"
                      onClick={() => setLightingMode('crimson')}
                      aria-pressed={lightingMode === 'crimson'}
                      className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
                        lightingMode === 'crimson'
                          ? 'bg-white text-[#080808]'
                          : 'bg-[#1A1A1D] text-white/70 hover:text-white'
                      }`}
                    >
                      Crimson Rim
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightingMode('steel')}
                      aria-pressed={lightingMode === 'steel'}
                      className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
                        lightingMode === 'steel'
                          ? 'bg-white text-[#080808]'
                          : 'bg-[#1A1A1D] text-white/70 hover:text-white'
                      }`}
                    >
                      Cool Steel
                    </button>

                    <button
                      type="button"
                      onClick={handleResetView}
                      aria-label="Reset 3D camera view"
                      className="inline-flex items-center justify-center h-8 w-8 bg-[#1A1A1D] text-white/75 hover:text-white hover:bg-[#262629] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
