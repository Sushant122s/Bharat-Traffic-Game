/* Bharat Traffic Escape v4.2 - Realistic PBR Vehicles, PMREM Reflections, Wet Roughness & Smooth Animations */
/* Features: Extruded beveled realistic vehicle silhouettes, 1024px PBR asphalt + bump maps,
   4 environments (Indian City, Modern Metro, Highway NH-48, Marine Drive Night),
   clean spacious de-congested car spacing, generous hitboxes & swipe-flick assist. */
(function (root) {
  'use strict';

  var CELL = 1.28; // Spacious cell pitch -> ZERO cluttered "hochpoch" look!
  var GRID = 6;
  var HALF = (GRID * CELL) / 2;

  function gridToWorld(gx, gy, len, dir) {
    var spanX = dir === 'H' ? len : 1;
    var spanY = dir === 'V' ? len : 1;
    return {
      x: (gx + spanX / 2) * CELL - HALF,
      z: (gy + spanY / 2) * CELL - HALF
    };
  }

  /* High-Res 1024x1024 Asphalt Albedo + Bump Texture */
  function makeAsphaltTextures(envId) {
    var S = 1024;
    var c = document.createElement('canvas');
    c.width = S; c.height = S;
    var ctx = c.getContext('2d');

    var b = document.createElement('canvas');
    b.width = 512; b.height = 512;
    var bctx = b.getContext('2d');

    var rm = document.createElement('canvas');
    rm.width = 512; rm.height = 512;
    var rctx = rm.getContext('2d');
    var isWet = envId === 'rainy_city' || envId === 'coastal_night';
    rctx.fillStyle = isWet ? '#a8a8a8' : '#d6d6d6';
    rctx.fillRect(0, 0, 512, 512);
    if (isWet) {
      // Glossy rain puddle patches for realistic specular road reflections
      for (var pi = 0; pi < 22; pi++) {
        var px = Math.random() * 512, py = Math.random() * 512, pr = 18 + Math.random() * 44;
        var pg = rctx.createRadialGradient(px, py, 4, px, py, pr);
        pg.addColorStop(0, '#1e1e1e');
        pg.addColorStop(1, 'rgba(168,168,168,0)');
        rctx.fillStyle = pg;
        rctx.beginPath(); rctx.arc(px, py, pr, 0, Math.PI * 2); rctx.fill();
      }
    }

    var isNight = envId === 'coastal_night';
    ctx.fillStyle = isNight ? '#263042' : (envId === 'metro_city' ? '#3d4756' : '#4a5360');
    ctx.fillRect(0, 0, S, S);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 512);

    // Subtle crisp alternating tile tone for effortless puzzle grid readability
    var step = S / GRID;
    for (var r = 0; r < GRID; r++) {
      for (var col = 0; col < GRID; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(10,16,32,0.06)';
        ctx.fillRect(col * step, r * step, step, step);
      }
    }

    // Fine realistic asphalt mineral grain + bump map height speckles
    for (var i = 0; i < 16000; i++) {
      var x = Math.random() * S;
      var y = Math.random() * S;
      var light = Math.random() > 0.5;
      ctx.fillStyle = light ? 'rgba(255,255,255,0.055)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(x, y, 2, 2);
      if (i < 9000) {
        bctx.fillStyle = light ? 'rgba(210,210,210,0.28)' : 'rgba(50,50,50,0.28)';
        bctx.fillRect(x * 0.5, y * 0.5, 2, 2);
      }
    }

    // Highlight EXIT runway row (row 2) subtly
    var exitTop = 2 * step;
    ctx.fillStyle = isNight ? 'rgba(56,189,248,0.16)' : (envId === 'metro_city' ? 'rgba(14,165,233,0.13)' : 'rgba(251,191,36,0.13)');
    ctx.fillRect(0, exitTop, S, step);

    // Crisp painted lane grid borders
    ctx.strokeStyle = isNight ? 'rgba(148,163,184,0.24)' : 'rgba(255,255,255,0.20)';
    ctx.lineWidth = 3;
    for (var k = 0; k <= GRID; k++) {
      ctx.beginPath(); ctx.moveTo(k * step, 0); ctx.lineTo(k * step, S); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, k * step); ctx.lineTo(S, k * step); ctx.stroke();
    }

    // Grid-snapped dashed centerline inside cells 0..4 (stops cleanly before cell-5 zebra crossing!)
    var ey = (2 + 0.5) * step;
    ctx.strokeStyle = isNight ? '#38bdf8' : (envId === 'metro_city' ? '#7dd3fc' : '#fde047');
    ctx.lineWidth = 9;
    for (var dc = 0; dc < GRID - 1; dc++) {
      var cx0 = dc * step + step * 0.16;
      var cx1 = dc * step + step * 0.84;
      ctx.beginPath(); ctx.moveTo(cx0, ey); ctx.lineTo(cx1, ey); ctx.stroke();
    }

    ctx.fillStyle = isNight ? 'rgba(56,189,248,0.34)' : 'rgba(255,255,255,0.28)';
    for (var ac = 0; ac < GRID - 1; ac += 2) {
      var ax = ac * step + step * 0.42;
      ctx.beginPath();
      ctx.moveTo(ax, ey - 28); ctx.lineTo(ax + 28, ey); ctx.lineTo(ax, ey + 28);
      ctx.lineTo(ax + 16, ey + 28); ctx.lineTo(ax + 44, ey); ctx.lineTo(ax + 16, ey - 28);
      ctx.closePath(); ctx.fill();
    }

    // Zebra crossing before EXIT gate with realistic faded tire wear tracks
    ctx.fillStyle = isNight ? 'rgba(226,232,240,0.86)' : 'rgba(248,250,252,0.92)';
    for (var z = 0; z < 4; z++) {
      var zy = exitTop + 16 + z * ((step - 32) / 4) + 5;
      ctx.fillRect(S - 50, zy, 38, 22);
      // Subtle chipped/weathered paint patches
      ctx.fillStyle = isNight ? 'rgba(38,48,66,0.28)' : 'rgba(74,83,96,0.26)';
      ctx.fillRect(S - 48 + (z % 2) * 14, zy + 2, 10, 6);
      ctx.fillRect(S - 32, zy + 13, 12, 5);
      ctx.fillStyle = isNight ? 'rgba(226,232,240,0.86)' : 'rgba(248,250,252,0.92)';
    }
    // Subtle dark rubber tire wear streaks leading into the EXIT zebra crossing
    ctx.fillStyle = 'rgba(10,14,22,0.12)';
    ctx.fillRect(0, exitTop + step * 0.24, S, 18);
    ctx.fillRect(0, exitTop + step * 0.66, S, 18);

    // Glossy painted lane-line contrast in procedural roughness fallback
    rctx.fillStyle = isWet ? '#4a4a4a' : '#808080';
    for (var lx = 12; lx < 465; lx += 32) {
      rctx.fillRect(lx, (ey * 0.5) - 3, 18, 6);
    }

    var map = new THREE.CanvasTexture(c);
    map.anisotropy = 8;
    if (THREE.SRGBColorSpace) map.colorSpace = THREE.SRGBColorSpace;
    var bump = new THREE.CanvasTexture(b);
    var rough = new THREE.CanvasTexture(rm);
    return { map: map, bump: bump, rough: rough };
  }

  function makePlazaTexture(envId) {
    var c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    var ctx = c.getContext('2d');
    var base = envId === 'coastal_night' ? '#334155' : (envId === 'metro_city' ? '#dce3ec' : '#efe1c6');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = envId === 'coastal_night' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
    ctx.lineWidth = 2;
    for (var i = 0; i <= 512; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSkyTexture(topHex, midHex, bottomHex, stars) {
    var c = document.createElement('canvas');
    c.width = 256; c.height = 512;
    var ctx = c.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#' + topHex.toString(16).padStart(6, '0'));
    g.addColorStop(0.55, '#' + midHex.toString(16).padStart(6, '0'));
    g.addColorStop(1, '#' + bottomHex.toString(16).padStart(6, '0'));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 512);
    if (stars) {
      for (var i = 0; i < 90; i++) {
        ctx.fillStyle = 'rgba(255,255,255,' + (0.4 + Math.random() * 0.6) + ')';
        ctx.fillRect(Math.random() * 256, Math.random() * 260, 2, 2);
      }
      // Subtle glowing crescent moon
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath(); ctx.arc(198, 92, 20, 0, Math.PI * 2); ctx.fill();
    }
    var tex = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeBuildingTexture(baseColor, isGlass, isNight) {
    var c = document.createElement('canvas');
    c.width = 256; c.height = 512;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#' + baseColor.toString(16).padStart(6, '0');
    ctx.fillRect(0, 0, 256, 512);

    var gr = ctx.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, 'rgba(255,255,255,0.18)');
    gr.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, 256, 512);

    // Cornice ledge bands
    for (var ly = 64; ly < 512; ly += 128) {
      ctx.fillStyle = isNight ? 'rgba(56,189,248,0.25)' : 'rgba(255,255,255,0.32)';
      ctx.fillRect(0, ly, 256, 8);
    }

    for (var r = 0; r < 8; r++) {
      for (var col = 0; col < 3; col++) {
        var x = 28 + col * 72;
        var y = 26 + r * 60;
        if (isGlass) {
          ctx.fillStyle = isNight ? (Math.random() > 0.35 ? '#fde68a' : '#1e3a8a') : ((r + col) % 3 === 0 ? '#e0f2fe' : '#7dd3fc');
          ctx.fillRect(x, y, 48, 38);
          ctx.fillStyle = 'rgba(255,255,255,0.35)';
          ctx.fillRect(x + 4, y + 4, 12, 30);
        } else {
          ctx.fillStyle = isNight ? '#334155' : '#fffbeb';
          ctx.fillRect(x - 4, y - 4, 52, 42);
          ctx.fillStyle = isNight ? (Math.random() > 0.3 ? '#fef08a' : '#0f172a') : ((r + col) % 4 === 0 ? '#fef08a' : '#334155');
          ctx.fillRect(x, y, 44, 34);
          ctx.fillStyle = 'rgba(255,255,255,0.25)';
          ctx.fillRect(x + 4, y + 4, 10, 26);
        }
      }
    }
    var tex = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSignTexture(text, bg, fg, border) {
    var c = document.createElement('canvas');
    c.width = 512; c.height = 160;
    var ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 160);
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, 498, 146);
    }
    ctx.fillStyle = fg;
    ctx.font = (text.length > 7 ? '900 58px' : '900 84px') + ' system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 82);
    var tex = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makePlateTexture(code) {
    var c = document.createElement('canvas');
    c.width = 128; c.height = 40;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, 0, 128, 40);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 5;
    ctx.strokeRect(2, 2, 124, 36);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 22px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 64, 21);
    return new THREE.CanvasTexture(c);
  }

  function makeContactShadowTexture() {
    var c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    var ctx = c.getContext('2d');
    var g = ctx.createRadialGradient(64, 64, 14, 64, 64, 58);
    g.addColorStop(0, 'rgba(10,16,32,0.52)');
    g.addColorStop(0.65, 'rgba(10,16,32,0.22)');
    g.addColorStop(1, 'rgba(10,16,32,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function paintMat(color, rough, metal) {
    var r = rough !== undefined ? rough : 0.22;
    var m = metal !== undefined ? metal : 0.30;
    // Use real automotive clearcoat paint on glossy vehicles (MeshPhysicalMaterial) when supported!
    if (typeof THREE !== 'undefined' && THREE.MeshPhysicalMaterial && r <= 0.32) {
      return new THREE.MeshPhysicalMaterial({
        color: color,
        roughness: r,
        metalness: m,
        clearcoat: 0.94,
        clearcoatRoughness: 0.11,
        envMapIntensity: 1.35
      });
    }
    return new THREE.MeshStandardMaterial({
      color: color,
      roughness: r,
      metalness: m
    });
  }

  /* Custom WebGL1/2-safe soft volumetric light cone ShaderMaterial (zero harsh edges!) */
  function createVolumetricConeMat(colorHex, opacity) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(colorHex) },
        uOpacity: { value: opacity !== undefined ? opacity : 0.16 }
      },
      vertexShader: [
        'varying vec2 vUv;',
        'varying vec3 vNormal;',
        'varying vec3 vViewDir;',
        'void main() {',
        '  vUv = uv;',
        '  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);',
        '  vNormal = normalize(normalMatrix * normal);',
        '  vViewDir = normalize(-mvPos.xyz);',
        '  gl_Position = projectionMatrix * mvPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uColor;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying vec3 vNormal;',
        'varying vec3 vViewDir;',
        'void main() {',
        '  float vertical = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.72, vUv.y);',
        '  float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));',
        '  float edge = pow(max(ndv, 0.001), 1.45);',
        '  gl_FragColor = vec4(uColor, vertical * edge * uOpacity);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
  }

  var sharedShadowTex = null;
  var PLATES = ['DL 01', 'MH 12', 'KA 05', 'UP 32', 'GJ 01', 'RJ 14', 'TN 09', 'WB 02'];

  var ENV_PALETTES = {
    indian_city: {
      skyTop: 0x1a7fe0, skyMid: 0x6cbcf5, skyBottom: 0xf7e3bc, stars: false,
      fogColor: 0xe8d5b5, fogDensity: 0.0080, exposure: 1.08,
      groundColor: 0x5ea65c, buildingColors: [0xe86814, 0xe8ad1a, 0xe03756, 0x06a4c2, 0xe5812c, 0x7c4ee0]
    },
    metro_city: {
      skyTop: 0x0277b5, skyMid: 0x6fc2eb, skyBottom: 0xcbe4f5, stars: false,
      fogColor: 0xc2d8ea, fogDensity: 0.0076, exposure: 1.08,
      groundColor: 0x53b88c, buildingColors: [0x2ea8e0, 0x5659db, 0x027ab8, 0x506073, 0x0e95d1, 0x2b384a]
    },
    mumbai_city: {
      skyTop: 0x0d8fd1, skyMid: 0xebaa6a, skyBottom: 0xf5dcbe, stars: false,
      fogColor: 0xe8c49a, fogDensity: 0.0090, exposure: 1.07,
      groundColor: 0x526073, buildingColors: [0x027ab8, 0x2c394d, 0xe3900b, 0x0c665f, 0x3f4d5e, 0xd44f0a]
    },
    delhi_city: {
      skyTop: 0x1f59d6, skyMid: 0x7eb4f0, skyBottom: 0xf0e4b0, stars: false,
      fogColor: 0xd4e2f2, fogDensity: 0.0084, exposure: 1.08,
      groundColor: 0x68bf86, buildingColors: [0xc46b06, 0xa14908, 0xe08f0a, 0x3e4c5e, 0x0e95d1, 0xbd8e60]
    },
    highway: {
      skyTop: 0x2d268c, skyMid: 0xe86512, skyBottom: 0xf5cf3b, stars: false,
      fogColor: 0xe3aa7d, fogDensity: 0.0112, exposure: 1.06,
      groundColor: 0xbd9555, buildingColors: [0xe08f0a, 0xd64f0a, 0x0b8075, 0xa14908, 0x3e4c5e, 0xc72020]
    },
    indian_village: {
      skyTop: 0x2da8e3, skyMid: 0x9bd6f0, skyBottom: 0xf0e2b4, stars: false,
      fogColor: 0xcfe0d2, fogDensity: 0.0092, exposure: 1.08,
      groundColor: 0x6fb014, buildingColors: [0xc46b06, 0xe08f0a, 0x872d0e, 0xd69f06, 0x128a3d, 0xbd8e60]
    },
    rainy_city: {
      skyTop: 0x0b1a2b, skyMid: 0x24384f, skyBottom: 0x526e8a, stars: false,
      fogColor: 0x274059, fogDensity: 0.0170, exposure: 1.03,
      groundColor: 0x1a2a3b, buildingColors: [0x2b3a4f, 0x3c4d63, 0x035d8f, 0x1a3278, 0x474750, 0x0c665f]
    },
    coastal_night: {
      skyTop: 0x060b21, skyMid: 0x13204f, skyBottom: 0x226096, stars: true,
      fogColor: 0x0f1e42, fogDensity: 0.0142, exposure: 1.06,
      groundColor: 0x0d1833, buildingColors: [0x1a2538, 0x29276e, 0x0c1324, 0x1842b8, 0x2b3a4f, 0x0c657d]
    },
    festival_city: {
      skyTop: 0x220a30, skyMid: 0x702510, skyBottom: 0xd9961c, stars: true,
      fogColor: 0x4f1c10, fogDensity: 0.0128, exposure: 1.09,
      groundColor: 0x291c36, buildingColors: [0xc46b06, 0xa80f35, 0x6b1db0, 0xd64f0a, 0xe08f0a, 0x8c0f30]
    }
  };

  /* Sculpted Realistic Beveled Side-Profile Extruder */
  function createExtrudedCarBody(pts, depth, bevelSize, mat) {
    var s = new THREE.Shape();
    s.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
    s.closePath();
    var geo = new THREE.ExtrudeGeometry(s, {
      depth: depth,
      bevelEnabled: true,
      bevelThickness: bevelSize,
      bevelSize: bevelSize * 0.8,
      bevelSegments: 2
    });
    geo.translate(0, 0, -depth / 2);
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  var Scene3D = {
    container: null, renderer: null, scene: null, camera: null,
    boardGroup: null, envGroup: null, cloudsGroup: null,
    vehicleGroup: null, guideGroup: null, fxGroup: null, hintGroup: null,
    ambientGroup: null, ambientCars: [], birds: [], swayTrees: [], festLights: [],
    strobeHalos: [], rainRipples: [], heroBeacon: null, roadCoins: [],
    bloomSprites: [], volumetricCones: [], signalGlows: null,
    _fpsSamples: [], _fpsCheckAcc: 0, autoScaledDown: false,
    metroTrain: null, policeCop: null,
    boomArm: null, exitArrowMesh: null, lightbars: [], vehicleMeshes: {},
    particles: [], rings: [], clouds: [], rainDrops: null, signalLights: null, currentEnvId: null, quality: 'medium',
    lockedId: null, lockMovesLeft: 0, heroHalo: null, craneArmed: false,
    hasPhatak: false, phatakOpen: true, liftingVehicles: [],
    reduceMotion: false, batterySaver: false, contextLost: false, _lastFrameAt: 0,
    rafId: null, clock: 0, paused: false, orbitMode: true, exitAnim: null,
    shakeTime: 0, dragState: null, raycaster: null, groundPlane: null,
    callbacks: {}, heroSkin: null, _initialized: false,

    init: function (container, callbacks, quality) {
      this.container = container;
      this.callbacks = callbacks || {};
      var initQ = quality === 'balanced' ? 'medium' : quality;
      this.quality = (GameConfig.GRAPHICS_PRESETS[initQ] ? initQ : 'medium');
      if (this._initialized) return;

      var preset = GameConfig.GRAPHICS_PRESETS[this.quality] || GameConfig.GRAPHICS_PRESETS.medium;
      this.scene = new THREE.Scene();

      var w = Math.max(320, container.clientWidth || window.innerWidth);
      var h = Math.max(400, container.clientHeight || window.innerHeight);

      this.camera = new THREE.PerspectiveCamera(35, w / h, 0.5, 190);

      try {
        this.renderer = new THREE.WebGLRenderer({
          antialias: preset.antialias,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false
        });
      } catch (err) {
        container.innerHTML = '<div style="padding:28px;color:#fef08a;text-align:center;font-weight:800;margin-top:30vh">WebGL is unavailable on this device.<br/>Core puzzle menus remain accessible.</div>';
        return;
      }
      var self = this;
      this.renderer.domElement.addEventListener('webglcontextlost', function (e) {
        e.preventDefault();
        self.contextLost = true;
      }, false);
      this.renderer.domElement.addEventListener('webglcontextrestored', function () {
        self.contextLost = false;
      }, false);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
      this.renderer.setSize(w, h);
      this.renderer.shadowMap.enabled = preset.shadows;
      if (preset.shadows) this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      if (THREE.SRGBColorSpace) this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.15;

      container.innerHTML = '';
      this.renderer.domElement.style.touchAction = 'none';
      this.renderer.domElement.style.display = 'block';
      container.appendChild(this.renderer.domElement);

      sharedShadowTex = makeContactShadowTexture();

      this.envGroup = new THREE.Group();
      this.cloudsGroup = new THREE.Group();
      this.boardGroup = new THREE.Group();
      this.guideGroup = new THREE.Group();
      this.ambientGroup = new THREE.Group();
      this.vehicleGroup = new THREE.Group();
      this.hintGroup = new THREE.Group();
      this.fxGroup = new THREE.Group();
      this.scene.add(
        this.envGroup, this.cloudsGroup, this.boardGroup,
        this.guideGroup, this.ambientGroup, this.vehicleGroup, this.hintGroup, this.fxGroup
      );

      this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 1.0);
      this.scene.add(this.hemiLight);

      this.sunLight = new THREE.DirectionalLight(0xfff8dc, 1.42);
      this.sunLight.position.set(11, 20, 14);
      this.sunLight.castShadow = preset.shadows;
      var smSize = preset.shadowSize || 1024;
      this.sunLight.shadow.mapSize.set(smSize, smSize);
      this.sunLight.shadow.camera.near = 2;
      this.sunLight.shadow.camera.far = 60;
      var sc = 12;
      this.sunLight.shadow.camera.left = -sc; this.sunLight.shadow.camera.right = sc;
      this.sunLight.shadow.camera.top = sc; this.sunLight.shadow.camera.bottom = -sc;
      this.sunLight.shadow.bias = -0.0005;
      this.scene.add(this.sunLight);

      this.rimLight = new THREE.DirectionalLight(0xdbeafe, 0.58);
      this.rimLight.position.set(-12, 11, -10);
      this.scene.add(this.rimLight);

      this.raycaster = new THREE.Raycaster();
      this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

      this._updateCameraForAspect(w / h);
      this._bindPointerEvents();
      window.addEventListener('resize', this._onResize.bind(this));

      this._initialized = true;
      this.setEnvironment('indian_city');
      this._buildClouds();
      this._startLoop();
    },

    setQuality: function (quality) {
      var mapped = quality === 'balanced' ? 'medium' : quality;
      this.quality = GameConfig.GRAPHICS_PRESETS[mapped] ? mapped : 'medium';
      this.autoScaledDown = false;
      this._fpsSamples = [];
      this._fpsCheckAcc = 0;
      if (!this.renderer) return;
      var preset = GameConfig.GRAPHICS_PRESETS[this.quality];
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
      this.renderer.shadowMap.enabled = preset.shadows;
      if (this.sunLight) {
        this.sunLight.castShadow = preset.shadows;
        if (this.sunLight.shadow && this.sunLight.shadow.mapSize) {
          this.sunLight.shadow.mapSize.set(preset.shadowSize || 1024, preset.shadowSize || 1024);
        }
      }
      var showVol = (this.quality !== 'low' && !this.batterySaver);
      for (var vi = 0; vi < this.volumetricCones.length; vi++) {
        this.volumetricCones[vi].visible = showVol;
      }
      this._onResize();
    },

    /* Selective additive glow sprite for high-emissive lights (prevents full-screen bloom blowout) */
    _addGlowSprite: function (parent, x, y, z, colorHex, scale, opacity, trackList) {
      if (!parent || typeof THREE.Sprite === 'undefined') return null;
      var tex = (typeof window !== 'undefined' && window.TextureLib && window.TextureLib.getGlowSpriteTexture)
        ? window.TextureLib.getGlowSpriteTexture()
        : sharedShadowTex;
      if (!tex) return null;
      var mat = new THREE.SpriteMaterial({
        map: tex,
        color: colorHex,
        transparent: true,
        opacity: opacity !== undefined ? opacity : 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      var sp = new THREE.Sprite(mat);
      sp.position.set(x, y, z);
      sp.scale.set(scale, scale, 1);
      sp.userData.baseOpacity = mat.opacity;
      sp.userData.baseScale = scale;
      parent.add(sp);
      if (trackList) trackList.push(sp);
      return sp;
    },

    /* Lightweight wet asphalt reflection smear under warm lamps/neon/strobes */
    _addWetReflectStreak: function (parent, x, z, colorHex, w, len, opacity, y) {
      var tex = (typeof window !== 'undefined' && window.TextureLib && window.TextureLib.getWetStreakTexture)
        ? window.TextureLib.getWetStreakTexture()
        : sharedShadowTex;
      if (!tex) return null;
      var mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, len),
        new THREE.MeshBasicMaterial({
          map: tex,
          color: colorHex,
          transparent: true,
          opacity: opacity !== undefined ? opacity : 0.30,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y !== undefined ? y : 0.028, z);
      parent.add(mesh);
      return mesh;
    },

    _addVolumetricCone: function (parent, x, y, z, rTop, rBot, height, colorHex, opacity, rotX, rotZ) {
      var geo = new THREE.CylinderGeometry(rTop, rBot, height, 14, 1, true);
      var mat = createVolumetricConeMat(colorHex, opacity);
      var cone = new THREE.Mesh(geo, mat);
      cone.position.set(x, y, z);
      if (rotX) cone.rotation.x = rotX;
      if (rotZ) cone.rotation.z = rotZ;
      cone.visible = (this.quality !== 'low' && !this.batterySaver && !this.autoScaledDown);
      parent.add(cone);
      this.volumetricCones.push(cone);
      return cone;
    },

    _updateCameraForAspect: function (aspect) {
      var fovRad = (35 * Math.PI) / 180;
      var tanHalf = Math.tan(fovRad / 2);
      var requiredWidth = 11.4;
      var requiredHeight = 14.0;
      var distForW = (requiredWidth / 2) / (tanHalf * Math.max(0.36, aspect));
      var distForH = (requiredHeight / 2) / tanHalf;
      var dist = Math.max(distForW, distForH);

      this.menuLookAt = new THREE.Vector3(0.55, 0.25, -0.5);
      this.menuCamPos = new THREE.Vector3(-4.0, dist * 0.46, dist * 0.72);
      this.baseLookAt = new THREE.Vector3(0.58, 0.0, 0.05);
      this.baseCamPos = new THREE.Vector3(this.baseLookAt.x - dist * 0.05, dist * 0.78, dist * 0.60);

      if (this.orbitMode) {
        this.camera.position.copy(this.menuCamPos);
        this.camera.lookAt(this.menuLookAt);
      } else {
        this.camera.position.copy(this.baseCamPos);
        this.camera.lookAt(this.baseLookAt);
      }
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();
    },

    _onResize: function () {
      if (!this.container || !this.renderer) return;
      var w = Math.max(320, this.container.clientWidth || window.innerWidth);
      var h = Math.max(400, this.container.clientHeight || window.innerHeight);
      this._updateCameraForAspect(w / h);
      this.renderer.setSize(w, h);
    },

    setPaused: function (paused) { this.paused = !!paused; },

    setOrbitMode: function (orbit) {
      this.orbitMode = !!orbit;
      var w = Math.max(320, (this.container && this.container.clientWidth) || window.innerWidth);
      var h = Math.max(400, (this.container && this.container.clientHeight) || window.innerHeight);
      this._updateCameraForAspect(w / h);
    },

    _clearGroup: function (group) {
      var isCached = function (tex) {
        if (!tex || tex === sharedShadowTex) return true;
        if (typeof window !== 'undefined' && window.TextureLib && typeof window.TextureLib.isCached === 'function') {
          return window.TextureLib.isCached(tex);
        }
        return !!(tex.userData && tex.userData._bteCached);
      };
      while (group.children.length > 0) {
        var child = group.children[0];
        child.traverse(function (node) {
          if (node.geometry && typeof node.geometry.dispose === 'function') node.geometry.dispose();
          if (node.material) {
            var mats = Array.isArray(node.material) ? node.material : [node.material];
            mats.forEach(function (m) {
              if (!m) return;
              if (m.map && !isCached(m.map) && typeof m.map.dispose === 'function') m.map.dispose();
              if (m.bumpMap && !isCached(m.bumpMap) && typeof m.bumpMap.dispose === 'function') m.bumpMap.dispose();
              if (m.roughnessMap && !isCached(m.roughnessMap) && typeof m.roughnessMap.dispose === 'function') m.roughnessMap.dispose();
              if (m.normalMap && !isCached(m.normalMap) && typeof m.normalMap.dispose === 'function') m.normalMap.dispose();
              if (m.emissiveMap && !isCached(m.emissiveMap) && typeof m.emissiveMap.dispose === 'function') m.emissiveMap.dispose();
              if (typeof m.dispose === 'function') m.dispose();
            });
          }
        });
        group.remove(child);
      }
    },

    _buildClouds: function () {
      this._clearGroup(this.cloudsGroup);
      this.clouds = [];
      var cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 });
      for (var i = 0; i < 6; i++) {
        var g = new THREE.Group();
        var s1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), cloudMat);
        var s2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7, 1), cloudMat); s2.position.set(0.88, -0.1, 0);
        var s3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 1), cloudMat); s3.position.set(-0.82, -0.12, 0.1);
        g.add(s1, s2, s3);
        g.position.set(-16 + i * 6.4, 7.6 + (i % 3) * 1.4, -11 - (i % 2) * 3.5);
        g.scale.set(1.25, 0.62, 0.82);
        g.userData = { speed: 0.34 + (i % 3) * 0.14 };
        this.cloudsGroup.add(g);
        this.clouds.push(g);
      }
    },

    setMotionPrefs: function (reduceMotion, batterySaver) {
      this.reduceMotion = !!reduceMotion;
      this.batterySaver = !!batterySaver;
    },

    setSignalState: function (isOpen) {
      if (!this.signalLights) return;
      this.signalLights.red.emissiveIntensity = isOpen ? 0.1 : 2.2;
      this.signalLights.green.emissiveIntensity = isOpen ? 2.2 : 0.1;
      if (this.signalGlows) {
        if (this.signalGlows.red) this.signalGlows.red.visible = !isOpen;
        if (this.signalGlows.green) this.signalGlows.green.visible = !!isOpen;
      }
    },

    _updateEnvReflection: function (pal) {
      if (!this.renderer || this.quality === 'low' || typeof THREE.PMREMGenerator === 'undefined') {
        if (this.scene && this.scene.environment) {
          if (typeof this.scene.environment.dispose === 'function') this.scene.environment.dispose();
          this.scene.environment = null;
        }
        return;
      }
      try {
        var ec = document.createElement('canvas');
        ec.width = 256; ec.height = 128;
        var ctx = ec.getContext('2d');
        var g = ctx.createLinearGradient(0, 0, 0, 128);
        g.addColorStop(0, '#' + pal.skyTop.toString(16).padStart(6, '0'));
        g.addColorStop(0.45, '#' + pal.skyMid.toString(16).padStart(6, '0'));
        g.addColorStop(0.55, '#' + pal.skyBottom.toString(16).padStart(6, '0'));
        g.addColorStop(1, '#334155');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 128);
        // Bright solar specular disc for realistic car clearcoat reflections
        ctx.fillStyle = 'rgba(255,252,225,0.92)';
        ctx.beginPath(); ctx.arc(192, 34, 16, 0, Math.PI * 2); ctx.fill();
        var tex = new THREE.CanvasTexture(ec);
        tex.mapping = THREE.EquirectangularReflectionMapping;
        if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
        var pmrem = new THREE.PMREMGenerator(this.renderer);
        var rt = pmrem.fromEquirectangular(tex);
        if (this.scene.environment && typeof this.scene.environment.dispose === 'function') this.scene.environment.dispose();
        this.scene.environment = rt.texture;
        tex.dispose();
        pmrem.dispose();
      } catch (e) { /* safe fallback on limited GPUs */ }
    },

    setEnvironment: function (envId) {
      var env = GameConfig.ENVIRONMENTS[envId] || GameConfig.ENVIRONMENTS.indian_city;
      var pal = ENV_PALETTES[env.id] || ENV_PALETTES.indian_city;
      this.currentEnvId = env.id;

      var prevBg = this.scene.background;
      var prevBgCached = !!(prevBg && ((typeof window !== 'undefined' && window.TextureLib && typeof window.TextureLib.isCached === 'function' && window.TextureLib.isCached(prevBg)) || (prevBg.userData && prevBg.userData._bteCached)));
      if (prevBg && !prevBgCached && typeof prevBg.dispose === 'function') prevBg.dispose();
      // Instant procedural sky fallback, upgraded smoothly to real 2K equirectangular skybox panorama!
      this.scene.background = makeSkyTexture(pal.skyTop, pal.skyMid, pal.skyBottom, pal.stars);
      this._updateEnvReflection(pal);
      if (typeof window !== 'undefined' && window.TextureLib && this.quality !== 'low') {
        var self = this;
        var skyTex = window.TextureLib.load(window.TextureLib.getSkyboxUrl(env.id), {
          srgb: true,
          equirect: true,
          onLoad: function (loaded) {
            if (self.currentEnvId !== env.id || !self.scene) return;
            self.scene.background = loaded;
            try {
              if (typeof THREE.PMREMGenerator !== 'undefined' && self.renderer) {
                var pmrem = new THREE.PMREMGenerator(self.renderer);
                var rt = pmrem.fromEquirectangular(loaded);
                if (self.scene.environment && typeof self.scene.environment.dispose === 'function') self.scene.environment.dispose();
                self.scene.environment = rt.texture;
                pmrem.dispose();
              }
            } catch (e) { /* keep fallback env */ }
          }
        });
        if (skyTex && skyTex.image) self.scene.background = skyTex;
      }
      this.scene.fog = new THREE.FogExp2(pal.fogColor, pal.fogDensity !== undefined ? pal.fogDensity : 0.0085);
      if (this.renderer) {
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = pal.exposure !== undefined ? pal.exposure : 1.14;
      }

      var isDark = env.id === 'coastal_night' || env.id === 'festival_city';
      var isRain = env.id === 'rainy_city';
      // Reset per-environment dynamic lists so zero stale sprite/cone references survive reloads
      this.bloomSprites = [];
      this.volumetricCones = [];
      // Cinematic color grading: cool cyan-indigo ambient shadows contrasted against warm amber key/streetlamp pools
      this.hemiLight.color.setHex(env.id === 'festival_city' ? 0xfde68a : (isDark ? 0x67a8e5 : (isRain ? 0x9ec5e6 : 0xffffff)));
      this.hemiLight.groundColor.setHex(isDark ? 0x162447 : (isRain ? 0x1f3045 : 0x7c8d6a));
      this.hemiLight.intensity = isDark ? 1.05 : (isRain ? 0.94 : 1.05);
      this.sunLight.color.setHex(env.id === 'festival_city' ? 0xffbf47 : (isDark ? 0xbfe3ff : (isRain ? 0xcfe4f5 : (env.id === 'highway' ? 0xffc070 : 0xfff8dc))));
      this.sunLight.intensity = isDark ? 1.28 : (isRain ? 1.08 : 1.44);
      this.sunLight.position.set(env.sunPos[0], env.sunPos[1], env.sunPos[2]);
      if (this.rimLight) {
        this.rimLight.color.setHex(isDark ? 0x38bdf8 : (isRain ? 0x67e8f9 : 0xdbeafe));
        this.rimLight.intensity = isDark ? 1.05 : (isRain ? 0.86 : 0.62);
      }
      if (this.cloudsGroup) this.cloudsGroup.visible = !isDark;

      this._buildBoard(env, pal);
      this._buildEnvironmentProps(env, pal);
      this._buildLiveAmbientWorld(env, pal);
    },

    _buildBoard: function (env, pal) {
      this._clearGroup(this.boardGroup);
      var boardW = GRID * CELL;
      var isNight = env.id === 'coastal_night';

      // Lush lawn / textured terrain grass base
      var grassTex = (typeof window !== 'undefined' && window.TextureLib && env.id !== 'coastal_night' && env.id !== 'festival_city')
        ? window.TextureLib.load('textures/terrain_grass.png', { srgb: true, repeat: [14, 14] })
        : null;
      var outer = new THREE.Mesh(
        new THREE.PlaneGeometry(140, 140),
        new THREE.MeshStandardMaterial({
          color: grassTex ? 0xffffff : pal.groundColor,
          map: grassTex || null,
          roughness: 0.94,
          metalness: 0.0
        })
      );
      outer.rotation.x = -Math.PI / 2;
      outer.position.y = -0.28;
      outer.receiveShadow = true;
      this.boardGroup.add(outer);

      // Interlocking Indian concrete paver sidewalk apron (1024px PBR + normal map!)
      var apronW = boardW + 1.5;
      var paverPack = (typeof window !== 'undefined' && window.TextureLib && env.id !== 'coastal_night')
        ? {
            map: window.TextureLib.load('textures/plaza_pavers_albedo.png', { srgb: true, repeat: [3, 3] }),
            normal: window.TextureLib.load('textures/plaza_pavers_normal.png', { srgb: false, repeat: [3, 3] })
          }
        : null;
      var apron = new THREE.Mesh(
        new THREE.BoxGeometry(apronW, 0.3, apronW),
        new THREE.MeshStandardMaterial({
          map: paverPack && paverPack.map ? paverPack.map : makePlazaTexture(env.id),
          normalMap: paverPack && paverPack.normal ? paverPack.normal : null,
          roughness: 0.85
        })
      );
      apron.position.y = -0.17;
      apron.receiveShadow = true;
      this.boardGroup.add(apron);

      // Studio 1024px PBR Asphalt with localized rain puddle roughnessMap/metalnessMap & instant procedural fallback!
      var asph = makeAsphaltTextures(env.id);
      var isWetRoad = env.id === 'rainy_city' || isNight || env.id === 'festival_city';
      var puddleMaps = (typeof window !== 'undefined' && window.TextureLib && window.TextureLib.getPuddleMaps)
        ? window.TextureLib.getPuddleMaps(env.id)
        : null;
      var roadMat = new THREE.MeshStandardMaterial({
        map: asph.map,
        bumpMap: asph.bump,
        bumpScale: isWetRoad ? 0.042 : 0.048,
        roughnessMap: (puddleMaps && puddleMaps.rough) ? puddleMaps.rough : asph.rough,
        metalnessMap: (puddleMaps && puddleMaps.metal) ? puddleMaps.metal : null,
        roughness: env.id === 'rainy_city' ? 0.72 : (isWetRoad ? 0.82 : 0.92),
        metalness: env.id === 'rainy_city' ? 0.55 : (isWetRoad ? 0.35 : 0.08),
        envMapIntensity: env.id === 'rainy_city' ? 1.65 : (isWetRoad ? 1.35 : 0.44)
      });
      if (typeof window !== 'undefined' && window.TextureLib) {
        var asphPack = window.TextureLib.getAsphaltPack(env.id);
        if (asphPack && asphPack.map) {
          if (asphPack.map.image && asphPack.map.image.complete && asphPack.map.image.naturalWidth > 0) {
            roadMat.map = asphPack.map;
            if (asphPack.normal && asphPack.normal.image && asphPack.normal.image.naturalWidth > 0) {
              roadMat.normalMap = asphPack.normal; roadMat.normalScale = new THREE.Vector2(isWetRoad ? 0.62 : 0.72, isWetRoad ? 0.62 : 0.72); roadMat.bumpMap = null;
            }
            // Keep localized puddle mask active in Monsoon & Night so puddles reflect sky & lamps sharply!
            if (!isWetRoad && asphPack.rough && asphPack.rough.image && asphPack.rough.image.naturalWidth > 0) {
              roadMat.roughnessMap = asphPack.rough;
            }
          } else {
            var _apKey = env.id;
            var selfRoad = this;
            window.TextureLib.load('textures/asphalt_' + (_apKey === 'highway' ? 'highway' : (_apKey === 'rainy_city' ? 'rain' : ((_apKey === 'coastal_night' || _apKey === 'festival_city') ? 'night' : (_apKey === 'indian_village' ? 'village' : 'city')))) + '_albedo.png', {
              srgb: true, anisotropy: 8,
              onLoad: function (loaded) {
                if (selfRoad.currentEnvId !== _apKey) return;
                roadMat.map = loaded; roadMat.needsUpdate = true;
              }
            });
          }
        }
      }
      var road = new THREE.Mesh(new THREE.BoxGeometry(boardW, 0.08, boardW), roadMat);
      road.position.y = -0.02;
      road.receiveShadow = true;
      this.boardGroup.add(road);

      // Luminous Cat-Eye LED road studs + selective bloom sprites along top/bottom board borders in Night/Rain/Festival!
      if (isNight || env.id === 'rainy_city' || env.id === 'festival_city') {
        var studColor = env.id === 'festival_city' ? 0xfde047 : 0x38bdf8;
        var studGeo = new THREE.BoxGeometry(0.14, 0.04, 0.09);
        var studMat = new THREE.MeshBasicMaterial({ color: studColor });
        for (var si = 0; si < GRID; si++) {
          var sx = -HALF + (si + 0.5) * CELL;
          var sTop = new THREE.Mesh(studGeo, studMat); sTop.position.set(sx, 0.04, -HALF + 0.06);
          var sBot = sTop.clone(); sBot.position.z = HALF - 0.06;
          this.boardGroup.add(sTop, sBot);
          this._addGlowSprite(this.boardGroup, sx, 0.08, -HALF + 0.06, studColor, 0.52, 0.62, this.bloomSprites);
          this._addGlowSprite(this.boardGroup, sx, 0.08, HALF - 0.06, studColor, 0.52, 0.62, this.bloomSprites);
          if (env.id === 'rainy_city' || isNight) {
            this._addWetReflectStreak(this.boardGroup, sx, -HALF + 0.36, studColor, 0.28, 0.65, 0.20, 0.026);
            this._addWetReflectStreak(this.boardGroup, sx, HALF - 0.36, studColor, 0.28, 0.65, 0.20, 0.026);
          }
        }
      }

      // Fine cast-iron roadside drainage grates inset along the plaza curb edge
      var grateFrameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.85 });
      var grateSlotMat = new THREE.MeshStandardMaterial({ color: 0x05080f, roughness: 0.95, metalness: 0.1 });
      var grateXs = [-HALF + CELL * 1.0, HALF - CELL * 1.0];
      for (var gri = 0; gri < grateXs.length; gri++) {
        for (var gs = -1; gs <= 1; gs += 2) {
          var gGrp = new THREE.Group();
          var gFrame = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.30), grateFrameMat);
          gGrp.add(gFrame);
          for (var sl = -2; sl <= 2; sl++) {
            var slot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.22), grateSlotMat);
            slot.position.x = sl * 0.11;
            gGrp.add(slot);
          }
          gGrp.position.set(grateXs[gri], 0.012, gs * (HALF - 0.19));
          this.boardGroup.add(gGrp);
        }
      }

      // Exit lane extension with wet env reflection response
      var exitRowZ = (2 + 0.5) * CELL - HALF;
      var exitLaneMat = new THREE.MeshStandardMaterial({
        color: isNight ? 0x202a3d : (env.id === 'rainy_city' ? 0x283548 : 0x475569),
        roughness: isWetRoad ? 0.34 : 0.78,
        metalness: isWetRoad ? 0.32 : 0.08,
        envMapIntensity: isWetRoad ? 1.35 : 0.45
      });
      var exitLane = new THREE.Mesh(
        new THREE.BoxGeometry(9.0, 0.08, CELL * 0.96),
        exitLaneMat
      );
      exitLane.position.set(HALF + 4.5, -0.025, exitRowZ);
      exitLane.receiveShadow = true;
      this.boardGroup.add(exitLane);

      // Glowing animated EXIT chevron carpet
      var arrowGeo = new THREE.ConeGeometry(0.32, 0.58, 3);
      var arrowMat = new THREE.MeshStandardMaterial({
        color: isNight ? 0x38bdf8 : 0x4ade80,
        emissive: isNight ? 0x0284c7 : 0x16a34a,
        emissiveIntensity: 0.9
      });
      var arrowGroup = new THREE.Group();
      for (var ai = 0; ai < 3; ai++) {
        var ar = new THREE.Mesh(arrowGeo, arrowMat);
        ar.rotation.z = -Math.PI / 2; ar.rotation.y = Math.PI / 2;
        ar.scale.set(0.95, 1, 0.28);
        ar.position.set(HALF + 0.75 + ai * 0.68, 0.06, exitRowZ);
        arrowGroup.add(ar);
      }
      this.exitArrowMesh = arrowGroup;
      this.boardGroup.add(arrowGroup);

      // Alternating painted curb stones with slight mortar seam gaps for crisp 3D depth!
      var matA = paintMat(env.curbA, 0.52, 0.08);
      var matB = paintMat(env.curbB, 0.52, 0.08);
      var segLen = CELL / 2;
      var stoneLen = segLen - 0.022;
      var curbH = 0.21; var curbT = 0.25;

      for (var i = 0; i < GRID * 2; i++) {
        var m = i % 2 === 0 ? matA : matB;
        var pos = -HALF + segLen * (i + 0.5);
        var cTop = new THREE.Mesh(new THREE.BoxGeometry(stoneLen, curbH, curbT), m);
        cTop.position.set(pos, curbH / 2, -HALF - curbT / 2); cTop.castShadow = true; cTop.receiveShadow = true; this.boardGroup.add(cTop);
        var cBot = new THREE.Mesh(new THREE.BoxGeometry(stoneLen, curbH, curbT), m);
        cBot.position.set(pos, curbH / 2, HALF + curbT / 2); cBot.castShadow = true; cBot.receiveShadow = true; this.boardGroup.add(cBot);
        var cLeft = new THREE.Mesh(new THREE.BoxGeometry(curbT, curbH, stoneLen), m);
        cLeft.position.set(-HALF - curbT / 2, curbH / 2, pos); cLeft.castShadow = true; cLeft.receiveShadow = true; this.boardGroup.add(cLeft);
        if (i !== 4 && i !== 5) {
          var cRight = new THREE.Mesh(new THREE.BoxGeometry(curbT, curbH, stoneLen), m);
          cRight.position.set(HALF + curbT / 2, curbH / 2, pos); cRight.castShadow = true; cRight.receiveShadow = true; this.boardGroup.add(cRight);
        }
      }

      // Sleek Front-Facing EXIT Archway + Boom Barrier
      var pillarMat = paintMat(isNight ? 0x38bdf8 : 0xf59e0b, 0.35, 0.35);
      var p1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.25, 0.28), pillarMat);
      p1.position.set(HALF + 0.42, 1.1, exitRowZ - CELL * 0.58); p1.castShadow = true;
      var p2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.25, 0.28), pillarMat);
      p2.position.set(HALF + 0.42, 1.1, exitRowZ + CELL * 0.58); p2.castShadow = true;
      this.boardGroup.add(p1, p2);

      var signTex = makeSignTexture('EXIT →', isNight ? '#0284c7' : '#16a34a', '#ffffff', '#fde047');
      var signMat = new THREE.MeshStandardMaterial({
        map: signTex, emissive: isNight ? 0x0284c7 : 0x16a34a, emissiveIntensity: 0.45, roughness: 0.25
      });
      var signBoard = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.68, 0.18), [
        paintMat(0x0f172a), paintMat(0x0f172a), paintMat(0x0f172a), paintMat(0x0f172a), signMat, signMat
      ]);
      signBoard.position.set(HALF + 0.58, 2.38, exitRowZ);
      signBoard.castShadow = true;
      this.boardGroup.add(signBoard);

      var pivot = new THREE.Group();
      pivot.position.set(HALF + 0.42, 0.72, exitRowZ - CELL * 0.5);
      for (var bi = 0; bi < 4; bi++) {
        var seg = new THREE.Mesh(
          new THREE.BoxGeometry(0.11, 0.12, CELL * 0.26),
          paintMat(bi % 2 === 0 ? 0xef4444 : 0xffffff, 0.3)
        );
        seg.position.set(0, 0, CELL * 0.13 + bi * CELL * 0.26);
        pivot.add(seg);
      }
      pivot.rotation.x = -0.05;
      this.boomArm = pivot;
      this.boardGroup.add(pivot);

      // Interactive 3D Traffic Signal Pole beside EXIT Archway
      var sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 8), paintMat(0x1f2937, 0.4, 0.6));
      sPole.position.set(HALF + 0.55, 1.1, exitRowZ + CELL * 0.85);
      var sBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.66, 0.24), paintMat(0x111827, 0.5));
      sBox.position.set(HALF + 0.55, 2.15, exitRowZ + CELL * 0.85);
      var sRedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.1 });
      var sGreenMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 2.2 });
      var sRed = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), sRedMat);
      sRed.position.set(HALF + 0.55, 2.29, exitRowZ + CELL * 0.85 + 0.12);
      var sGreen = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), sGreenMat);
      sGreen.position.set(HALF + 0.55, 2.02, exitRowZ + CELL * 0.85 + 0.12);
      var sRedGlow = this._addGlowSprite(this.boardGroup, HALF + 0.55, 2.29, exitRowZ + CELL * 0.85 + 0.24, 0xef4444, 0.85, 0.82, this.bloomSprites);
      var sGreenGlow = this._addGlowSprite(this.boardGroup, HALF + 0.55, 2.02, exitRowZ + CELL * 0.85 + 0.24, 0x22c55e, 0.85, 0.82, this.bloomSprites);
      if (sRedGlow) sRedGlow.visible = false;
      this.signalGlows = { red: sRedGlow, green: sGreenGlow };
      this.signalLights = { red: sRedMat, green: sGreenMat };
      this.boardGroup.add(sPole, sBox, sRed, sGreen);

      // Animated Indian Traffic Police Constable standing beside EXIT waving STOP/GO baton!
      var cop = new THREE.Group();
      var legs = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.14), paintMat(0x1e3a8a, 0.7));
      legs.position.y = 0.22;
      var torso = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.20), paintMat(0xf8fafc, 0.6));
      torso.position.y = 0.64;
      var belt = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.06, 0.21), paintMat(0x1f2937, 0.5));
      belt.position.y = 0.48;
      var head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), paintMat(0xd4a373, 0.7));
      head.position.y = 0.98;
      var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.09, 10), paintMat(0x1e3a8a, 0.5));
      cap.position.y = 1.09;
      var armPivot = new THREE.Group();
      armPivot.position.set(0.20, 0.78, 0);
      var arm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.34, 0.10), paintMat(0xf8fafc, 0.6));
      arm.position.y = -0.14;
      var baton = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.34, 8),
        new THREE.MeshBasicMaterial({ color: 0x22c55e })
      );
      baton.position.y = -0.34;
      armPivot.add(arm, baton);
      cop.add(legs, torso, belt, head, cap, armPivot);
      cop.position.set(HALF + 0.58, 0.0, exitRowZ - CELL * 1.02);
      cop.userData = { armPivot: armPivot, batonMat: baton.material };
      this.policeCop = cop;
      this.boardGroup.add(cop);
    },

    _addStreetLamp: function (x, z, isNight) {
      // Streetlamp pole + lamp housing + warm selective bloom + volumetric mist cone + wet asphalt reflection!
      var g = new THREE.Group();
      var poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.36, metalness: 0.78 });
      var poleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.13, 0.24, 8), poleMat);
      poleBase.position.y = 0.12;
      var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.072, 2.28, 8), poleMat);
      pole.position.y = 1.14;
      var armDir = x > 0 ? -1 : 1;
      var arm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.06), poleMat);
      arm.position.set(armDir * 0.18, 2.28, 0);
      var housing = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.18), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.7 }));
      housing.position.set(armDir * 0.34, 2.26, 0);
      var bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 8, 8),
        new THREE.MeshBasicMaterial({ color: isNight ? 0xfef08a : 0xfffbeb })
      );
      bulb.position.set(armDir * 0.34, 2.20, 0);
      g.add(poleBase, pole, arm, housing, bulb);
      if (isNight) {
        this._addGlowSprite(g, armDir * 0.34, 2.18, 0, 0xffcc66, 1.35, 0.85, this.bloomSprites);
        this._addVolumetricCone(g, armDir * 0.34, 1.14, 0, 0.12, 1.18, 2.12, 0xfbbf24, this.currentEnvId === 'rainy_city' ? 0.17 : 0.13);
        var pool = new THREE.Mesh(
          new THREE.PlaneGeometry(3.0, 3.0),
          new THREE.MeshBasicMaterial({ map: sharedShadowTex, color: 0xf59e0b, transparent: true, opacity: 0.30, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        pool.rotation.x = -Math.PI / 2;
        pool.position.set(armDir * 0.34, 0.11, 0);
        g.add(pool);
        this._addWetReflectStreak(g, armDir * 0.34, 0.0, 0xffc861, 0.95, 2.6, 0.24, 0.115);
      }
      g.position.set(x, -0.08, z);
      this.envGroup.add(g);
    },

    _addTree: function (x, z, style, scale) {
      var g = new THREE.Group();
      var trunkH = style === 'palm' ? 1.72 : 0.88;
      var trunkMat = paintMat(0x7c4a1e, 0.90, 0.0);
      var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.17, trunkH, 8), trunkMat);
      trunk.position.y = trunkH / 2; trunk.castShadow = true;
      g.add(trunk);
      if (style === 'palm') {
        var leafMatA = paintMat(0x15803d, 0.64, 0.0);
        var leafMatB = paintMat(0x22c55e, 0.62, 0.0);
        // Cluster of coconuts below palm crown
        var cocoMat = paintMat(0x5c3a1a, 0.85, 0.0);
        for (var ci = 0; ci < 3; ci++) {
          var coco = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 6), cocoMat);
          coco.position.set(Math.cos(ci * 2.1) * 0.09, trunkH - 0.04, Math.sin(ci * 2.1) * 0.09);
          g.add(coco);
        }
        // 9 layered arched fronds (inner high ring + outer drooping ring)
        for (var i = 0; i < 9; i++) {
          var isInner = i % 2 === 0;
          var fGrp = new THREE.Group();
          fGrp.position.y = trunkH + 0.04;
          fGrp.rotation.y = (i / 9) * Math.PI * 2;
          var blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.035, 0.56), isInner ? leafMatB : leafMatA);
          blade1.position.set(0, 0.04, 0.28); blade1.rotation.x = isInner ? -0.18 : 0.08;
          var blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.028, 0.48), isInner ? leafMatA : leafMatB);
          blade2.position.set(0, isInner ? 0.02 : -0.12, 0.72); blade2.rotation.x = isInner ? 0.36 : 0.52;
          blade1.castShadow = true; blade2.castShadow = true;
          fGrp.add(blade1, blade2);
          g.add(fGrp);
        }
      } else if (style === 'eucalyptus') {
        var eMat1 = paintMat(0x4d7c0f, 0.72, 0.0);
        var eMat2 = paintMat(0x65a30d, 0.68, 0.0);
        var eMat3 = paintMat(0x84cc16, 0.66, 0.0);
        var tiers = [[0.52, 0.72, 0, 0], [0.44, 1.18, 0.14, -0.06], [0.38, 1.54, -0.10, 0.10], [0.30, 1.92, 0.04, 0.02]];
        for (var ti = 0; ti < tiers.length; ti++) {
          var tc = tiers[ti];
          var cl = new THREE.Mesh(new THREE.DodecahedronGeometry(tc[0], 0), ti % 3 === 0 ? eMat1 : (ti % 3 === 1 ? eMat2 : eMat3));
          cl.position.set(tc[2], trunkH + tc[1] * 0.72, tc[3]);
          cl.scale.set(1.0, 1.25, 0.92);
          cl.castShadow = true; g.add(cl);
        }
      } else {
        // Layered Indian Banyan / Neem crown with branched fork & 6 multi-tone foliage clusters
        var b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 0.48, 6), trunkMat);
        b1.position.set(0.18, trunkH - 0.06, 0.08); b1.rotation.z = -0.58;
        var b2 = b1.clone(); b2.position.set(-0.18, trunkH - 0.04, -0.08); b2.rotation.z = 0.52;
        g.add(b1, b2);
        var fmDark = paintMat(0x15803d, 0.76, 0.0);
        var fmMid = paintMat(0x16a34a, 0.70, 0.0);
        var fmLight = paintMat(0x4ade80, 0.66, 0.0);
        var puffs = [
          [0.52, 0.0, 0.42, 0.0, fmDark],
          [0.44, 0.42, 0.30, 0.16, fmMid],
          [0.42, -0.40, 0.34, -0.14, fmDark],
          [0.38, -0.10, 0.62, 0.24, fmLight],
          [0.36, 0.22, 0.66, -0.18, fmLight],
          [0.34, 0.02, 0.80, 0.0, fmMid]
        ];
        for (var pi = 0; pi < puffs.length; pi++) {
          var pf = puffs[pi];
          var m = new THREE.Mesh(new THREE.DodecahedronGeometry(pf[0], 0), pf[4]);
          m.position.set(pf[1], trunkH + pf[2], pf[3]);
          m.scale.set(1.12, 0.78, 1.02);
          m.castShadow = true; m.receiveShadow = true;
          g.add(m);
        }
      }
      g.position.set(x, -0.1, z); g.scale.setScalar(scale || 1);
      g.userData = { swayPhase: x * 0.7 + z * 0.5, baseRotZ: 0 };
      this.envGroup.add(g);
      this.swayTrees.push(g);
    },

    _addBuilding: function (x, z, w, h, d, color, isGlass, addAwning, isNight) {
      var g = new THREE.Group();
      var bIdx = Math.abs(Math.round(x * 3 + z * 5));
      // Instant crisp procedural facade (guaranteed glowing windows at Night on frame 1!), upgraded cleanly once studio PNG finishes loading!
      var procFacade = makeBuildingTexture(color, isGlass, isNight);
      var wallMat = new THREE.MeshStandardMaterial({
        map: procFacade,
        emissiveMap: isNight ? procFacade : null,
        emissive: isNight ? 0xffffff : 0x000000,
        emissiveIntensity: isNight ? 0.82 : 0,
        roughness: isGlass ? 0.16 : 0.64,
        metalness: isGlass ? 0.54 : 0.08,
        envMapIntensity: isGlass ? 1.35 : 0.55
      });
      if (typeof window !== 'undefined' && window.TextureLib) {
        var fUrl = window.TextureLib.getFacadeUrl(this.currentEnvId || 'indian_city', bIdx);
        var fEnvId = this.currentEnvId;
        var selfB = this;
        var fTex = window.TextureLib.load(fUrl, {
          srgb: true,
          onLoad: function (loaded) {
            if (selfB.currentEnvId !== fEnvId) return;
            wallMat.map = loaded;
            if (isNight) wallMat.emissiveMap = loaded;
            wallMat.needsUpdate = true;
          }
        });
        if (fTex && fTex.image && fTex.image.complete && fTex.image.naturalWidth > 0) {
          wallMat.map = fTex;
          if (isNight) wallMat.emissiveMap = fTex;
        }
      }
      // Recessed concrete roof slab (replaces flat white tops!)
      var roofMat = paintMat(isNight ? 0x1e293b : 0x64748b, 0.88, 0.08);
      var body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [wallMat, wallMat, roofMat, roofMat, wallMat, wallMat]);
      body.position.y = h / 2; body.castShadow = true; body.receiveShadow = true;
      g.add(body);
      // 4 raised perimeter parapet walls around rooftop edge
      var parMat = paintMat(isNight ? 0x334155 : color, 0.62, 0.16);
      var parH = 0.24; var parT = 0.12;
      var pF = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, parH, parT), parMat); pF.position.set(0, h + parH / 2, d / 2 - parT / 2);
      var pB = pF.clone(); pB.position.z = -d / 2 + parT / 2;
      var pL = new THREE.Mesh(new THREE.BoxGeometry(parT, parH, d), parMat); pL.position.set(-w / 2 + parT / 2, h + parH / 2, 0);
      var pR = pL.clone(); pR.position.x = w / 2 - parT / 2;
      g.add(pF, pB, pL, pR);
      if (isNight) {
        var neonTrim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.10, 0.06, d + 0.10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        neonTrim.position.y = h + parH + 0.02;
        g.add(neonTrim);
      }
      // Rooftop mechanical details: ribbed Sintex water tank + AC condenser unit + dish antenna!
      if (!isGlass) {
        var tankMat = new THREE.MeshStandardMaterial({ color: (bIdx % 2 === 0) ? 0x0f172a : 0x1d4ed8, roughness: 0.48, metalness: 0.18 });
        var tank = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.48, 12), tankMat);
        tank.position.set(w * 0.24, h + 0.24, -d * 0.20);
        var tankLid = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.06, 12), tankMat);
        tankLid.position.set(w * 0.24, h + 0.50, -d * 0.20);
        var tankRib = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.018, 6, 14), tankMat);
        tankRib.rotation.x = Math.PI / 2; tankRib.position.set(w * 0.24, h + 0.26, -d * 0.20);
        // AC outdoor condenser unit
        var acBox = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.24), paintMat(0xd6d3d1, 0.55, 0.35));
        acBox.position.set(-w * 0.24, h + 0.14, -d * 0.18);
        var acFan = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 10), paintMat(0x0f172a, 0.7));
        acFan.rotation.x = Math.PI / 2; acFan.position.set(-w * 0.24, h + 0.14, -d * 0.18 + 0.12);
        // Small DTH dish silhouette
        var dPost = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.30, 6), paintMat(0x475569, 0.4, 0.7));
        dPost.position.set(-w * 0.10, h + 0.15, d * 0.20);
        var dish = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.04, 0.05, 10), paintMat(0xe2e8f0, 0.35, 0.45));
        dish.position.set(-w * 0.10, h + 0.32, d * 0.20); dish.rotation.x = 0.85;
        g.add(tank, tankLid, tankRib, acBox, acFan, dPost, dish);
      } else {
        // Commercial glass-tower rooftop HVAC chiller block + beacon mast
        var hvac = new THREE.Mesh(new THREE.BoxGeometry(w * 0.48, 0.34, d * 0.38), paintMat(0x475569, 0.55, 0.45));
        hvac.position.set(0, h + 0.17, 0);
        var mast = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.95, 6), paintMat(0x94a3b8, 0.3, 0.8));
        mast.position.set(w * 0.28, h + 0.47, -d * 0.22);
        g.add(hvac, mast);
        if (isNight) {
          this._addGlowSprite(g, w * 0.28, h + 0.96, -d * 0.22, 0xef4444, 0.45, 0.85, this.bloomSprites);
        }
      }
      if (addAwning) {
        var ac = [0xfef08a, 0x0ea5e9, 0xf97316, 0x10b981][Math.abs(Math.round(x * 2 + z * 3)) % 4];
        var awning = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.12, 0.64), paintMat(ac, 0.48));
        awning.position.set(0, 0.94, d / 2 + 0.28); awning.rotation.x = 0.24; g.add(awning);
        // 12 DISTINCT Indian Bazaar shopfront names — ZERO duplicates on any screen!
        var shopNames = [
          'BHARAT BAKERY', 'UTSAV BAZAAR', 'SHARMA MEDICAL', 'GUPTA GENERAL',
          'VERMA SWEETS', 'PATEL HARDWARE', 'MEHTA TEXTILES', 'DESAI BOOKS',
          'RAJA ELECTRONICS', 'SINGH DAIRY', 'KISAN AGRO', 'MUMBAI SNACKS'
        ];
        var shopBgs = [
          '#b91c1c', '#7e22ce', '#0f766e', '#1d4ed8',
          '#c2410c', '#334155', '#be185d', '#065f46',
          '#1e3a8a', '#0284c7', '#4d7c0f', '#9a3412'
        ];
        if (typeof this._shopDeckIdx !== 'number') this._shopDeckIdx = 0;
        var shopIdx = this._shopDeckIdx % shopNames.length;
        this._shopDeckIdx++;
        var signBack = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.88, 0.48, 0.12),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42, metalness: 0.72 })
        );
        signBack.position.set(0, 1.38, d / 2 + 0.11);
        var signFace = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.82, 0.40, 0.06),
          new THREE.MeshStandardMaterial({
            map: makeSignTexture(shopNames[shopIdx], shopBgs[shopIdx], '#fef08a', '#facc15'),
            emissive: isNight ? new THREE.Color(shopBgs[shopIdx]) : 0x000000,
            emissiveIntensity: isNight ? 1.15 : 0,
            roughness: 0.28
          })
        );
        signFace.position.set(0, 1.38, d / 2 + 0.17);
        var brL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.42), paintMat(0x1e293b, 0.4, 0.7));
        brL.position.set(-w * 0.34, 0.88, d / 2 + 0.18);
        var brR = brL.clone(); brR.position.x = w * 0.34;
        g.add(signBack, signFace, brL, brR);
        if (isNight) {
          this._addGlowSprite(g, 0, 1.38, d / 2 + 0.28, shopBgs[shopIdx], w * 0.72, 0.36, this.bloomSprites);
          this._addWetReflectStreak(g, 0, d / 2 + 1.15, shopBgs[shopIdx], w * 0.7, 1.8, 0.22, 0.04);
        }
      }
      g.position.set(x, -0.14, z);
      this.envGroup.add(g);
    },

    _addPetrolPump: function (x, z) {
      var g = new THREE.Group();
      var base = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 1.3), paintMat(0xe2e8f0, 0.7));
      base.position.y = 0.08;
      var pMat = paintMat(0x1d4ed8, 0.45, 0.2);
      var p1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.55, 0.14), pMat); p1.position.set(-0.85, 0.8, 0);
      var p2 = p1.clone(); p2.position.x = 0.85;
      var canopy = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.28, 1.45), paintMat(0xf97316, 0.35));
      canopy.position.y = 1.62; canopy.castShadow = true;
      var fascia = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.34, 0.08),
        new THREE.MeshStandardMaterial({ map: makeSignTexture('BHARAT FUEL', '#1d4ed8', '#fef08a', '#f97316'), roughness: 0.3 })
      );
      fascia.position.set(0, 1.62, 0.74);
      var disp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 0.26), paintMat(0xf8fafc, 0.35)); disp.position.set(0, 0.5, 0);
      g.add(base, p1, p2, canopy, fascia, disp);
      g.position.set(x, -0.1, z);
      this.envGroup.add(g);
    },

    _addBusStop: function (x, z) {
      var g = new THREE.Group();
      var back = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.15, 0.1), paintMat(0x0284c7, 0.35, 0.3)); back.position.set(0, 0.62, -0.32);
      var roof = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.9), paintMat(0xfacc15, 0.35)); roof.position.set(0, 1.24, 0); roof.castShadow = true;
      var bench = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.32), paintMat(0x334155, 0.6)); bench.position.set(0, 0.32, -0.1);
      var sign = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.26, 0.06),
        new THREE.MeshStandardMaterial({ map: makeSignTexture('BUS STOP', '#065f46', '#ffffff', '#fde047'), roughness: 0.3 })
      );
      sign.position.set(0, 1.38, 0.44);
      g.add(back, roof, bench, sign);
      g.position.set(x, -0.1, z);
      this.envGroup.add(g);
    },

    _addRoadDivider: function (x, z, len) {
      var g = new THREE.Group();
      for (var i = 0; i < 4; i++) {
        var seg = new THREE.Mesh(
          new THREE.BoxGeometry(len / 4, 0.2, 0.22),
          paintMat(i % 2 === 0 ? 0xfacc15 : 0x1e293b, 0.6)
        );
        seg.position.x = -len / 2 + (len / 4) * (i + 0.5);
        g.add(seg);
      }
      g.position.set(x, 0.04, z);
      this.envGroup.add(g);
    },

    _addChaiStall: function (x, z, isNight) {
      var g = new THREE.Group();
      var woodMat = paintMat(0x7c340b, 0.78, 0.04);
      var counter = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.74, 0.86), woodMat);
      counter.position.y = 0.37; counter.castShadow = true; counter.receiveShadow = true;
      var counterTop = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.06, 0.92), paintMat(0xd6d3d1, 0.45, 0.35));
      counterTop.position.y = 0.76;
      var pMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.38, metalness: 0.78 });
      var l1 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.56, 6), pMat); l1.position.set(-0.70, 0.78, 0.35);
      var l2 = l1.clone(); l2.position.x = 0.70;
      var l3 = l1.clone(); l3.position.set(-0.70, 0.78, -0.35);
      var l4 = l1.clone(); l4.position.set(0.70, 0.78, -0.35);
      // Corrugated sloped awning roof with front trim flap
      var roof = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.08, 1.18), paintMat(0xea580c, 0.48, 0.14));
      roof.position.y = 1.58; roof.rotation.x = 0.14; roof.castShadow = true;
      var ribMat = paintMat(0xc2410c, 0.55, 0.25);
      for (var ri = -3; ri <= 3; ri++) {
        var rib = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.11, 1.16), ribMat);
        rib.position.set(ri * 0.25, 1.60, 0); rib.rotation.x = 0.14;
        g.add(rib);
      }
      // Classic Indian aluminum chai kettle silhouette + spout + handle!
      var steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.88 });
      var kettleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.125, 0.18, 10), steelMat);
      kettleBody.position.set(-0.34, 0.88, 0.16);
      var kettleLid = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), steelMat);
      kettleLid.position.set(-0.34, 0.97, 0.16);
      var spout = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.028, 0.14, 6), steelMat);
      spout.position.set(-0.22, 0.91, 0.16); spout.rotation.z = -0.78;
      // Stack of cutting-chai glass cups & brass saucer tray
      var tray = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.22), paintMat(0xb45309, 0.35, 0.72));
      tray.position.set(0.24, 0.80, 0.18);
      var glassCupMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.18, metalness: 0.12 });
      for (var ci = 0; ci < 3; ci++) {
        var cup = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.024, 0.075, 8), glassCupMat);
        cup.position.set(0.14 + ci * 0.09, 0.845, 0.18 + (ci % 2) * 0.03);
        g.add(cup);
      }
      // Wooden roadside stool beside stall
      var stool = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.30), woodMat);
      stool.position.set(0.95, 0.32, 0.25);
      var stLeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.32, 6), pMat); stLeg1.position.set(0.82, 0.16, 0.25);
      var stLeg2 = stLeg1.clone(); stLeg2.position.x = 1.08;
      // Layered 3D CHAI TAPRI signboard with metal backing frame
      var signBack = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.34, 0.09), pMat);
      signBack.position.set(0, 1.68, 0.54);
      var sign = new THREE.Mesh(
        new THREE.BoxGeometry(1.36, 0.28, 0.05),
        new THREE.MeshStandardMaterial({
          map: makeSignTexture('CHAI TAPRI', '#dc2626', '#fef08a', '#facc15'),
          emissive: isNight ? 0xd97706 : 0x000000, emissiveIntensity: isNight ? 1.15 : 0
        })
      );
      sign.position.set(0, 1.68, 0.59);
      var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      bulb.position.set(0, 1.38, 0.20);
      g.add(counter, counterTop, l1, l2, l3, l4, roof, kettleBody, kettleLid, spout, tray, stool, stLeg1, stLeg2, signBack, sign, bulb);
      if (isNight) {
        this._addGlowSprite(g, 0, 1.38, 0.20, 0xffaa33, 1.25, 0.88, this.bloomSprites);
        this._addVolumetricCone(g, 0, 0.72, 0.20, 0.10, 0.92, 1.32, 0xf59e0b, 0.18);
        this._addWetReflectStreak(g, 0, 1.05, 0xf59e0b, 1.15, 2.1, 0.28, 0.04);
      }
      g.position.set(x, -0.1, z);
      this.envGroup.add(g);
    },

    _addElectricPoleAndWires: function (x1, x2, z, isNight) {
      var poleMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65, metalness: 0.45 });
      var insMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.28, metalness: 0.55 });
      var xs = [x1, x2];
      for (var i = 0; i < xs.length; i++) {
        var pg = new THREE.Group();
        var post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 3.85, 8), poleMat);
        post.position.y = 1.92;
        var arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 1.25), poleMat);
        arm.position.y = 3.55;
        var arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, 0.95), poleMat);
        arm2.position.y = 3.12;
        pg.add(post, arm, arm2);
        for (var iz = -1; iz <= 1; iz++) {
          var ins = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 6), insMat);
          ins.position.set(0, 3.63, iz * 0.48);
          pg.add(ins);
        }
        pg.position.set(xs[i], -0.18, z);
        this.envGroup.add(pg);
      }
      // Sagging catenary power wires between the poles
      var wireMat = new THREE.LineBasicMaterial({ color: isNight ? 0x334155 : 0x1e293b, transparent: true, opacity: isNight ? 0.65 : 0.78 });
      var wireOffsets = [-0.46, 0.0, 0.46];
      for (var wi = 0; wi < wireOffsets.length; wi++) {
        var wz = z + wireOffsets[wi];
        var curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(x1, 3.48, wz),
          new THREE.Vector3((x1 + x2) / 2, 2.75 - (wi === 1 ? 0.16 : 0.0), wz),
          new THREE.Vector3(x2, 3.48, wz)
        );
        var pts = curve.getPoints(14);
        var geo = new THREE.BufferGeometry().setFromPoints(pts);
        this.envGroup.add(new THREE.Line(geo, wireMat));
      }
    },

    _addBarricade: function (x, z, rotY, isNight) {
      var g = new THREE.Group();
      var legMat = paintMat(0x1f2937, 0.55, 0.55);
      var l1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 0.08), legMat); l1.position.set(-0.46, 0.34, 0);
      var l2 = l1.clone(); l2.position.x = 0.46;
      var f1 = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.42), legMat); f1.position.set(-0.46, 0.03, 0);
      var f2 = f1.clone(); f2.position.x = 0.46;
      g.add(l1, l2, f1, f2);
      for (var si = 0; si < 4; si++) {
        var plank = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.20, 0.07),
          paintMat(si % 2 === 0 ? 0xfacc15 : 0x0f172a, 0.42, 0.18)
        );
        plank.position.set(-0.42 + si * 0.28, 0.52, 0);
        g.add(plank);
      }
      var refMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: isNight ? 1.8 : 0.4 });
      var rL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), refMat); rL.position.set(-0.44, 0.68, 0.04);
      var rR = rL.clone(); rR.position.x = 0.44;
      g.add(rL, rR);
      if (isNight) {
        this._addGlowSprite(g, -0.44, 0.68, 0.05, 0xf59e0b, 0.36, 0.65, this.bloomSprites);
        this._addGlowSprite(g, 0.44, 0.68, 0.05, 0xf59e0b, 0.36, 0.65, this.bloomSprites);
      }
      g.position.set(x, -0.06, z);
      g.rotation.y = rotY || 0;
      this.envGroup.add(g);
    },

    _addPerimeterRoad: function (isNight) {
      // Real outer Indian avenue behind & in front of the plaza for LIVE moving traffic!
      var rMat = new THREE.MeshStandardMaterial({
        color: isNight ? 0x263244 : 0x4b5563,
        roughness: isNight ? 0.28 : 0.80,
        metalness: isNight ? 0.34 : 0.06,
        envMapIntensity: isNight ? 1.3 : 0.4
      });
      var dMat = new THREE.MeshBasicMaterial({ color: 0xfde047, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
      var backRoad = new THREE.Mesh(new THREE.PlaneGeometry(54, 1.9), rMat);
      backRoad.rotation.x = -Math.PI / 2; backRoad.position.set(0, -0.22, -HALF - 2.05);
      var frontRoad = new THREE.Mesh(new THREE.PlaneGeometry(54, 1.9), rMat);
      frontRoad.rotation.x = -Math.PI / 2; frontRoad.position.set(0, -0.22, HALF + 2.05);
      this.envGroup.add(backRoad, frontRoad);
      for (var dx = -22; dx <= 22; dx += 2.4) {
        var dashB = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.08), dMat);
        dashB.rotation.x = -Math.PI / 2; dashB.position.set(dx, -0.214, -HALF - 2.05);
        var dashF = dashB.clone(); dashF.position.z = HALF + 2.05;
        this.envGroup.add(dashB, dashF);
      }
      // Subtle yellow/black corner bollards framing the sidewalk
      var bGeo = new THREE.CylinderGeometry(0.06, 0.075, 0.42, 8);
      var bMatY = paintMat(0xfacc15, 0.4);
      var bMatD = paintMat(0x1e293b, 0.5);
      for (var bi = -1; bi <= 1; bi += 2) {
        var bol1 = new THREE.Mesh(bGeo, bi < 0 ? bMatY : bMatD);
        bol1.position.set(bi * (HALF + 0.5), 0.12, HALF + 0.05);
        var bol2 = new THREE.Mesh(bGeo, bi < 0 ? bMatD : bMatY);
        bol2.position.set(bi * (HALF + 0.5), 0.12, -HALF - 0.05);
        this.envGroup.add(bol1, bol2);
      }
      // Roadside electrical poles with sagging wires & striped Indian road barricades
      this._addElectricPoleAndWires(-HALF - 2.6, HALF + 2.6, -HALF - 3.35, isNight);
      this._addBarricade(-HALF - 0.95, HALF + 0.72, 0.35, isNight);
      this._addBarricade(HALF + 1.05, -HALF - 0.85, -0.28, isNight);
    },

    _buildLiveAmbientWorld: function (env, pal) {
      this._clearGroup(this.ambientGroup);
      this.ambientCars = [];
      this.birds = [];
      this.rainRipples = [];
      var isNight = env.id === 'coastal_night' || env.id === 'festival_city';
      var isRain = env.id === 'rainy_city';

      // 1. LIVE Moving Outer Traffic cruising smoothly along perimeter avenues (beveled cars/autos + wheels + contact shadows!)
      var colors = [0xef4444, 0xfacc15, 0x3b82f6, 0x10b981, 0xf97316, 0xf8fafc];
      var ambTireMat = new THREE.MeshStandardMaterial({ color: 0x151519, roughness: 0.94, metalness: 0.03 });
      var ambRimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
      for (var ti = 0; ti < 6; ti++) {
        var laneBack = (ti % 2 === 0);
        var dir = laneBack ? 1 : -1;
        var car = new THREE.Group();
        var col = colors[ti % colors.length];
        var isAuto = (ti % 3 === 1);
        var aPts = isAuto
          ? [[-0.50, 0.14], [0.44, 0.14], [0.54, 0.34], [0.34, 0.72], [-0.42, 0.78], [-0.52, 0.50]]
          : [[-0.68, 0.14], [0.68, 0.14], [0.68, 0.38], [0.36, 0.46], [0.16, 0.68], [-0.36, 0.68], [-0.56, 0.44], [-0.68, 0.38]];
        car.add(createExtrudedCarBody(aPts, 0.60, 0.04, paintMat(isAuto ? 0xfacc15 : col, 0.18, 0.36)));
        var glassBand = new THREE.Mesh(
          new THREE.BoxGeometry(isAuto ? 0.12 : 0.62, 0.18, 0.66),
          new THREE.MeshStandardMaterial({ color: 0x0f2942, roughness: 0.08, metalness: 0.88 })
        );
        glassBand.position.set(isAuto ? 0.32 : -0.06, isAuto ? 0.56 : 0.56, 0);
        car.add(glassBand);
        // Real outer-traffic rubber wheels + metallic rims + grounded contact shadow
        var wxs = isAuto ? [-0.34, 0.34] : [-0.44, 0.44];
        var wzs = isAuto ? [0] : [-0.32, 0.32];
        for (var wi = 0; wi < wxs.length; wi++) {
          var zsUse = (isAuto && wi === 0) ? [-0.28, 0.28] : wzs;
          for (var wj = 0; wj < zsUse.length; wj++) {
            var wt = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.11, 10), ambTireMat);
            wt.rotation.x = Math.PI / 2; wt.position.set(wxs[wi], 0.14, zsUse[wj]);
            var wr = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 8), ambRimMat);
            wr.rotation.x = Math.PI / 2; wr.position.set(wxs[wi], 0.14, zsUse[wj]);
            car.add(wt, wr);
          }
        }
        if (sharedShadowTex) {
          var ash = new THREE.Mesh(
            new THREE.PlaneGeometry(isAuto ? 1.32 : 1.72, 0.96),
            new THREE.MeshBasicMaterial({ map: sharedShadowTex, transparent: true, opacity: 0.72, depthWrite: false })
          );
          ash.rotation.x = -Math.PI / 2; ash.position.y = 0.02;
          car.add(ash);
        }
        if (isNight || isRain) {
          var hl = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.10, 0.46),
            new THREE.MeshBasicMaterial({ color: 0xfef08a })
          );
          hl.position.set(isAuto ? 0.54 : 0.71, 0.28, 0);
          var tl = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.10, 0.46),
            new THREE.MeshBasicMaterial({ color: 0xef4444 })
          );
          tl.position.set(isAuto ? -0.54 : -0.71, 0.28, 0);
          car.add(hl, tl);
          this._addGlowSprite(car, isAuto ? 0.58 : 0.75, 0.28, 0, 0xfef08a, 0.65, 0.65, this.bloomSprites);
          this._addGlowSprite(car, isAuto ? -0.58 : -0.75, 0.28, 0, 0xef4444, 0.52, 0.58, this.bloomSprites);
          this._addVolumetricCone(car, (isAuto ? 0.55 : 0.72) + 0.78, 0.24, 0, 0.08, 0.44, 1.56, 0xfef08a, isRain ? 0.16 : 0.12, 0, Math.PI / 2);
        }
        car.rotation.y = dir > 0 ? 0 : Math.PI;
        car.position.set(-16 + ti * 6.0, -0.21, laneBack ? (-HALF - 2.05) : (HALF + 2.05));
        car.userData = { dir: dir, speed: 2.8 + (ti % 3) * 0.9 };
        this.ambientGroup.add(car);
        this.ambientCars.push(car);
      }

      // 2. LIVE Gliding Birds across distant skies (subtle, never crosses logo text!)
      if (!isNight && !isRain) {
        var bMat = new THREE.MeshBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.58, side: THREE.DoubleSide });
        for (var bi = 0; bi < 4; bi++) {
          var bird = new THREE.Group();
          var wL = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.09), bMat);
          wL.position.x = -0.16; wL.rotation.x = -Math.PI / 2;
          var wR = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.09), bMat);
          wR.position.x = 0.16; wR.rotation.x = -Math.PI / 2;
          bird.add(wL, wR);
          bird.position.set(-10 + bi * 6.5, 4.4 + (bi % 2) * 0.55, -13.5 - (bi % 2) * 2.5);
          bird.userData = { speed: 1.8 + (bi % 3) * 0.45, phase: bi * 1.4, wL: wL, wR: wR };
          this.ambientGroup.add(bird);
          this.birds.push(bird);
        }
      }

      // 3. LIVE Rain Splash Ripples (14 expanding rings across wet Monsoon asphalt!)
      if (isRain) {
        for (var ri = 0; ri < 14; ri++) {
          var rip = new THREE.Mesh(
            new THREE.RingGeometry(0.10, 0.15, 18),
            new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false })
          );
          rip.rotation.x = -Math.PI / 2;
          rip.position.set((Math.random() - 0.5) * 7.2, 0.045, (Math.random() - 0.5) * 7.2);
          rip.userData = { t: Math.random() };
          this.ambientGroup.add(rip);
          this.rainRipples.push(rip);
        }
      }
    },

    _addMetroTrain: function (yPos, zPos) {
      var train = new THREE.Group();
      var bodyMat = paintMat(0xe2e8f0, 0.22, 0.55);
      var stripeMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });
      var winMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      for (var c = 0; c < 3; c++) {
        var cx = (c - 1) * 3.1;
        var coach = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.85, 0.86), bodyMat);
        coach.position.x = cx;
        var band = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.14, 0.89), stripeMat);
        band.position.set(cx, -0.18, 0);
        var win = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.28, 0.90), winMat);
        win.position.set(cx, 0.14, 0);
        train.add(coach, band, win);
      }
      var hl = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.55), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      hl.position.set(4.56, 0.0, 0);
      train.add(hl);
      train.position.set(-16, yPos, zPos);
      this.envGroup.add(train);
      this.metroTrain = train;
    },

    _buildEnvironmentProps: function (env, pal) {
      this._clearGroup(this.envGroup);
      this.rainDrops = null;
      this.metroTrain = null;
      this.swayTrees = [];
      this.festLights = [];
      this._shopDeckIdx = 0;
      var c = pal.buildingColors;
      var isNight = env.id === 'coastal_night' || env.id === 'festival_city';
      var isLitAtmosphere = isNight || env.id === 'rainy_city';

      // Outer perimeter ring road + corner bollards + layered Indian city skyline silhouettes!
      this._addPerimeterRoad(isLitAtmosphere);
      this._addChaiStall(-HALF - 1.7, -1.6, isLitAtmosphere);
      var skyCol = isNight ? 0x0b1428 : (env.id === 'rainy_city' ? 0x26384d : 0x4b5c73);
      var distMat = new THREE.MeshBasicMaterial({ color: skyCol, transparent: true, opacity: isNight ? 0.62 : 0.42 });
      var winDotMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.72 });
      for (var sx = -20; sx <= 20; sx += 2.8) {
        var idxSky = Math.abs(Math.round(sx));
        var sh = 3.0 + Math.abs(Math.sin(sx * 0.65)) * 6.4;
        var sw = 1.9 + (idxSky % 3) * 0.45;
        var sz = -14.8 - (idxSky % 3) * 1.4;
        var sb = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, 1.3), distMat);
        sb.position.set(sx, sh / 2 - 0.35, sz);
        this.envGroup.add(sb);
        // Stepped crown, Indian heritage dome, or telecom spire silhouette!
        if (idxSky % 5 === 0) {
          var spire = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.14, 2.2, 6), distMat);
          spire.position.set(sx, sh + 0.7, sz);
          this.envGroup.add(spire);
        } else if (idxSky % 4 === 1) {
          var dome = new THREE.Mesh(new THREE.SphereGeometry(sw * 0.38, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), distMat);
          dome.position.set(sx, sh - 0.36, sz);
          this.envGroup.add(dome);
        } else {
          var cap = new THREE.Mesh(new THREE.BoxGeometry(sw * 0.62, 0.9, 1.0), distMat);
          cap.position.set(sx, sh + 0.08, sz);
          this.envGroup.add(cap);
        }
        // Subtle glowing horizon window dots at Night / Monsoon / Festival
        if (isLitAtmosphere && idxSky % 2 === 0) {
          for (var wy = 1.2; wy < sh - 0.8; wy += 1.25) {
            var wd = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.18), winDotMat);
            wd.position.set(sx + ((wy * 3) % 2 - 0.5) * 0.5, wy, sz + 0.67);
            this.envGroup.add(wd);
          }
        }
      }

      // Corner streetlamps framing the plaza cleanly
      this._addStreetLamp(-HALF - 0.55, -HALF - 0.55, isLitAtmosphere);
      this._addStreetLamp(HALF + 0.55, -HALF - 0.55, isLitAtmosphere);
      this._addStreetLamp(-HALF - 0.55, HALF + 0.55, isLitAtmosphere);
      this._addStreetLamp(HALF + 0.55, HALF + 0.55, isLitAtmosphere);

      // Authentic roadside Indian street furniture (original branding)
      if (env.id === 'highway' || env.id === 'indian_city' || env.id === 'mumbai_city') {
        this._addPetrolPump(HALF + 3.2, -HALF - 0.9);
      }
      if (env.id === 'indian_city' || env.id === 'delhi_city' || env.id === 'metro_city' || env.id === 'mumbai_city') {
        this._addBusStop(-HALF - 1.5, 2.2);
      }
      this._addRoadDivider(0, HALF + 0.68, 4.4);

      if (env.id === 'indian_village') {
        // Rural terracotta cottages + golden paddy field + lush banyan trees
        this._addBuilding(-3.6, -6.2, 2.6, 1.8, 2.0, 0xb45309, false, true, false);
        this._addBuilding(0.2, -6.4, 2.8, 2.1, 2.0, 0xd97706, false, true, false);
        this._addBuilding(3.9, -6.1, 2.4, 1.7, 1.9, 0x9a3412, false, true, false);
        var field = new THREE.Mesh(new THREE.PlaneGeometry(36, 14), paintMat(0xeab308, 0.9, 0.0));
        field.rotation.x = -Math.PI / 2; field.position.set(0, -0.24, -14);
        this.envGroup.add(field);
        this._addTree(-5.2, -4.6, 'banyan', 1.35);
        this._addTree(5.8, 4.1, 'banyan', 1.3);
        this._addTree(-5.1, 5.2, 'banyan', 1.15);
        this._addTree(5.4, -4.5, 'banyan', 1.1);
      } else if (env.id === 'rainy_city') {
        this._addBuilding(-3.5, -6.7, 2.6, 5.6, 2.2, c[0], true, false, true);
        this._addBuilding(-0.2, -7.0, 2.8, 7.2, 2.3, c[2], true, false, true);
        this._addBuilding(3.2, -6.6, 2.5, 5.0, 2.2, c[3], true, false, true);
        this._addTree(-5.2, -4.6, 'palm', 1.08);
        this._addTree(5.6, 4.2, 'palm', 1.1);
        // LIVE 3D Slanted Monsoon Rain Streaks (InstancedMesh — single fast draw call, ALWAYS crisp on Android WebGL!)
        var rCount = Math.max(140, (GameConfig.GRAPHICS_PRESETS[this.quality] || GameConfig.GRAPHICS_PRESETS.medium).rainCount || 180);
        var dropGeo = new THREE.BoxGeometry(0.032, 0.92, 0.032);
        var dropMat = new THREE.MeshBasicMaterial({
          color: 0xe0f2fe,
          transparent: true,
          opacity: 0.58,
          depthWrite: false
        });
        var rainMesh = new THREE.InstancedMesh(dropGeo, dropMat, rCount);
        var rainData = [];
        var dummy = new THREE.Object3D();
        for (var ri = 0; ri < rCount; ri++) {
          var d = {
            x: (Math.random() - 0.5) * 18,
            y: Math.random() * 13,
            z: (Math.random() - 0.5) * 16,
            speed: 15 + Math.random() * 8
          };
          rainData.push(d);
          dummy.position.set(d.x, d.y, d.z);
          dummy.rotation.set(0, 0, -0.22);
          dummy.updateMatrix();
          rainMesh.setMatrixAt(ri, dummy.matrix);
        }
        rainMesh.instanceMatrix.needsUpdate = true;
        rainMesh.userData = { drops: rainData, dummy: dummy, lightningTimer: 3.5 + Math.random() * 3.0 };
        this.envGroup.add(rainMesh);
        this.rainDrops = rainMesh;
      } else if (env.id === 'festival_city') {
        this._addBuilding(-3.5, -6.5, 2.4, 3.8, 2.1, c[0], false, true, true);
        this._addBuilding(-0.5, -6.8, 2.6, 4.6, 2.2, c[1], false, true, true);
        this._addBuilding(2.6, -6.4, 2.4, 3.6, 2.1, c[2], false, true, true);
        this._addBuilding(5.4, -6.6, 2.3, 4.2, 2.1, c[3], false, true, true);
        // Festive marigold & glowing golden diya string lights with selective bloom sprites!
        var festColors = [0xfde047, 0xf97316, 0xf43f5e, 0xfef08a];
        for (var fi = -4; fi <= 4; fi++) {
          var fc = festColors[Math.abs(fi) % festColors.length];
          var fy = 2.6 - Math.cos(fi * 0.35) * 0.35;
          var bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 8, 8),
            new THREE.MeshBasicMaterial({ color: fc })
          );
          bulb.position.set(fi * 1.15, fy, -HALF - 0.55);
          this.envGroup.add(bulb);
          this._addGlowSprite(this.envGroup, fi * 1.15, fy, -HALF - 0.55, fc, 0.92, 0.72, this.bloomSprites);
          this._addWetReflectStreak(this.envGroup, fi * 1.15, -HALF + 0.2, fc, 0.55, 1.4, 0.16, 0.025);
          this.festLights.push(bulb);
        }
        this._addTree(-5.2, -4.8, 'banyan', 1.12);
        this._addTree(5.8, 4.2, 'banyan', 1.12);
      } else if (env.id === 'delhi_city') {
        // Wide avenue + metro viaduct + sandstone monumental arch silhouette inspired by New Delhi!
        this._addBuilding(-4.2, -7.2, 2.5, 4.6, 2.2, c[0], false, false, false);
        this._addBuilding(4.2, -7.2, 2.5, 4.6, 2.2, c[1], false, false, false);
        var archMat = paintMat(0xd97706, 0.72, 0.05);
        var ap1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.6, 0.9), archMat); ap1.position.set(-1.3, 2.3, -6.2);
        var ap2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.6, 0.9), archMat); ap2.position.set(1.3, 2.3, -6.2);
        var aTop = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.15, 1.1), archMat); aTop.position.set(0, 4.6, -6.2);
        this.envGroup.add(ap1, ap2, aTop);
        this._addTree(-5.3, -4.6, 'banyan', 1.15);
        this._addTree(5.7, 4.2, 'banyan', 1.15);
      } else if (env.id === 'mumbai_city') {
        this._addBuilding(-3.6, -6.8, 2.6, 6.8, 2.3, c[0], true, false, false);
        this._addBuilding(-0.4, -7.2, 2.8, 8.8, 2.3, c[1], true, false, false);
        this._addBuilding(3.0, -6.7, 2.6, 5.8, 2.2, c[2], true, true, false);
        this._addBuilding(-6.6, -2.5, 2.2, 5.4, 2.4, c[3], true, true, false);
        // Elevated flyover beam + live moving Mumbai Metro Train!
        var fly = new THREE.Mesh(new THREE.BoxGeometry(30, 0.6, 1.4), paintMat(0xe2e8f0, 0.5));
        fly.position.set(0, 3.2, -5.2); this.envGroup.add(fly);
        this._addMetroTrain(3.92, -5.2);
        this._addTree(-5.2, -4.6, 'palm', 1.12);
        this._addTree(5.7, 4.2, 'palm', 1.15);
      } else if (env.id === 'indian_city') {
        this._addBuilding(-3.5, -6.5, 2.4, 3.4, 2.0, c[0], false, true, false);
        this._addBuilding(-0.6, -6.7, 2.5, 4.3, 2.1, c[1], false, true, false);
        this._addBuilding(2.4, -6.4, 2.4, 3.2, 2.0, c[2], false, true, false);
        this._addBuilding(5.3, -6.6, 2.3, 3.9, 2.0, c[3], false, true, false);
        this._addBuilding(-6.6, -2.5, 2.1, 3.5, 2.3, c[4], false, true, false);
        this._addBuilding(-6.7, 0.8, 2.1, 2.8, 2.3, c[5], false, true, false);
        this._addTree(-5.2, -5.1, 'banyan', 1.15);
        this._addTree(5.8, 4.4, 'banyan', 1.15);
        this._addTree(-5.0, 5.5, 'banyan', 1.0);
        this._addTree(1.0, -5.0, 'banyan', 0.85);
        this._addTree(4.0, -5.0, 'banyan', 0.9);
      } else if (env.id === 'metro_city') {
        this._addBuilding(-3.6, -6.9, 2.6, 6.8, 2.3, c[0], true, false, false);
        this._addBuilding(-0.3, -7.2, 2.9, 8.6, 2.4, c[1], true, false, false);
        this._addBuilding(3.1, -6.8, 2.5, 6.0, 2.2, c[2], true, false, false);
        this._addBuilding(-6.8, -2.8, 2.2, 6.2, 2.4, c[3], true, false, false);
        var beam = new THREE.Mesh(new THREE.BoxGeometry(30, 0.68, 1.45), paintMat(0xf1f5f9, 0.45));
        beam.position.set(0, 3.4, -5.3);
        var accent = new THREE.Mesh(new THREE.BoxGeometry(30, 0.2, 1.52), paintMat(0x0ea5e9, 0.3));
        accent.position.set(0, 3.2, -5.3);
        this.envGroup.add(beam, accent);
        this._addMetroTrain(4.15, -5.3);
        for (var px = -9; px <= 9; px += 4.5) {
          var pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 3.4, 10), paintMat(0xe2e8f0, 0.6));
          pillar.position.set(px, 1.55, -5.3); this.envGroup.add(pillar);
        }
        this._addTree(-5.1, -4.7, 'palm', 1.12);
        this._addTree(5.4, -4.5, 'palm', 1.16);
        this._addTree(5.8, 4.4, 'palm', 1.15);
      } else if (env.id === 'coastal_night') {
        // Illuminated Marine Drive skyline + glowing seafront promenade lights!
        this._addBuilding(-3.6, -7.0, 2.6, 6.8, 2.3, c[0], true, false, true);
        this._addBuilding(-0.3, -7.4, 3.0, 8.8, 2.4, c[1], true, false, true);
        this._addBuilding(3.2, -6.9, 2.5, 5.9, 2.2, c[3], true, false, true);
        this._addBuilding(-6.8, -2.5, 2.2, 5.5, 2.4, c[5], true, false, true);
        // Queen's Necklace glowing amber lamps along promenade
        for (var qx = -8; qx <= 8; qx += 2.6) {
          this._addStreetLamp(qx, -4.8, true);
        }
        // Subtle reflective ocean strip far right/back
        var sea = new THREE.Mesh(
          new THREE.PlaneGeometry(60, 18),
          new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.12, metalness: 0.72 })
        );
        sea.rotation.x = -Math.PI / 2;
        sea.position.set(0, -0.25, -18);
        this.envGroup.add(sea);
        this._addTree(-5.2, -4.6, 'palm', 1.05);
        this._addTree(5.8, 4.3, 'palm', 1.1);
      } else {
        this._addBuilding(-5.3, -7.6, 2.9, 3.0, 2.1, c[0], false, false, false);
        this._addBuilding(2.8, -7.8, 3.3, 2.5, 2.0, c[2], false, false, false);
        var gMat = paintMat(0x94a3b8, 0.4, 0.55);
        var gp1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.9, 0.3), gMat); gp1.position.set(-5.0, 1.85, -5.1);
        var gp2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.9, 0.3), gMat); gp2.position.set(5.0, 1.85, -5.1);
        var gBar = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.28, 0.28), gMat); gBar.position.set(0, 3.65, -5.1);
        var nhSign = new THREE.Mesh(
          new THREE.BoxGeometry(4.6, 1.25, 0.16),
          new THREE.MeshStandardMaterial({ map: makeSignTexture('NH-48 → EXIT', '#065f46', '#ffffff', '#fde047'), roughness: 0.35 })
        );
        nhSign.position.set(0, 3.65, -4.92);
        this.envGroup.add(gp1, gp2, gBar, nhSign);
        this._addTree(-6.5, -2.5, 'eucalyptus', 1.22);
        this._addTree(6.0, 4.1, 'eucalyptus', 1.22);
      }
    },

    _addContactShadow: function (group, lenWorld, widthWorld) {
      if (!sharedShadowTex) return;
      // Road top surface is at y = +0.020; sit cleanly above it with polygonOffset so ZERO floating or Z-fighting!
      var sh = new THREE.Mesh(
        new THREE.PlaneGeometry(lenWorld + 0.34, widthWorld + 0.30),
        new THREE.MeshBasicMaterial({
          map: sharedShadowTex,
          transparent: true,
          opacity: 0.88,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2
        })
      );
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.026;
      group.add(sh);
    },

    _addAlloyWheels: function (group, lenWorld, widthWorld, radius, axleInset) {
      var treadPack = (typeof window !== 'undefined' && window.TextureLib && window.TextureLib.getTireTreadPack)
        ? window.TextureLib.getTireTreadPack()
        : null;
      var tireGeo = new THREE.CylinderGeometry(radius, radius, 0.19, 20);
      var tireMat = new THREE.MeshStandardMaterial({
        color: 0x151519,
        bumpMap: treadPack ? treadPack.bump : null,
        bumpScale: 0.025,
        roughnessMap: treadPack ? treadPack.rough : null,
        roughness: 0.94,
        metalness: 0.03
      });
      var rimGeo = new THREE.CylinderGeometry(radius * 0.64, radius * 0.64, 0.20, 12);
      var rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.92, envMapIntensity: 1.35 });
      var hubMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.26, metalness: 0.88 });
      var discMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.35, metalness: 0.82 });
      var caliperMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
      var archMat = new THREE.MeshStandardMaterial({ color: 0x0d1421, roughness: 0.78, metalness: 0.12 });
      var xs = [-lenWorld / 2 + axleInset, lenWorld / 2 - axleInset];
      var zs = [-widthWorld / 2 + 0.02, widthWorld / 2 - 0.02];
      if (!group.userData.wheels) group.userData.wheels = [];
      for (var i = 0; i < xs.length; i++) {
        for (var j = 0; j < zs.length; j++) {
          // Subtle flared wheel arch fender housing!
          var arch = new THREE.Mesh(
            new THREE.CylinderGeometry(radius + 0.055, radius + 0.055, 0.19, 12, 1, false, 0, Math.PI),
            archMat
          );
          arch.rotation.z = Math.PI / 2;
          arch.rotation.y = Math.PI / 2;
          arch.position.set(xs[i], radius + 0.015, zs[j] * 0.96);
          group.add(arch);

          var pivot = new THREE.Group();
          pivot.position.set(xs[i], radius, zs[j]);
          var t = new THREE.Mesh(tireGeo, tireMat); t.rotation.x = Math.PI / 2; t.castShadow = true;
          var r = new THREE.Mesh(rimGeo, rimMat); r.rotation.x = Math.PI / 2;
          var hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.20, radius * 0.20, 0.22, 8), hubMat);
          hub.rotation.x = Math.PI / 2;
          var disc = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.42, radius * 0.42, 0.205, 10), discMat);
          disc.rotation.x = Math.PI / 2;
          // 5-spoke diamond-cut metallic alloy pattern + sporty red brake caliper hint!
          for (var sp = 0; sp < 5; sp++) {
            var spoke = new THREE.Mesh(new THREE.BoxGeometry(radius * 1.12, 0.036, 0.212), archMat);
            spoke.rotation.z = (sp * Math.PI) / 2.5;
            pivot.add(spoke);
          }
          var cal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.208), caliperMat);
          cal.position.set(radius * 0.22, radius * 0.15, 0);
          pivot.add(t, r, disc, hub, cal);
          group.add(pivot);
          group.userData.wheels.push(pivot);
        }
      }
    },

    _addPlate: function (model, x, y, z, rotY, idx) {
      var tex = makePlateTexture(PLATES[idx % PLATES.length]);
      var plate = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.1), new THREE.MeshBasicMaterial({ map: tex }));
      plate.position.set(x, y, z);
      plate.rotation.y = rotY;
      model.add(plate);
    },

    _addClearGlass: function (model, w, h, d, x, y, z, pillars) {
      var glassMat = new THREE.MeshStandardMaterial({
        color: 0x1e3a5f, roughness: 0.05, metalness: 0.88
      });
      var win = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glassMat);
      win.position.set(x, y, z || 0);
      model.add(win);
      // Bright sky-glare reflection band across side glass for instant clarity
      var glareMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe, transparent: true, opacity: 0.36
      });
      var gL = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 0.24, 0.02), glareMat);
      gL.position.set(x - w * 0.06, y + h * 0.16, (z || 0) + d / 2 + 0.008);
      var gR = gL.clone();
      gR.position.z = (z || 0) - d / 2 - 0.008;
      model.add(gL, gR);
      // Crisp vertical window pillars (B/C pillars)
      if (pillars) {
        var pilMat = paintMat(0x0f172a, 0.4, 0.5);
        for (var pi = 1; pi <= pillars; pi++) {
          var px = x - w / 2 + (w / (pillars + 1)) * pi;
          var pil = new THREE.Mesh(new THREE.BoxGeometry(0.05, h + 0.02, d + 0.02), pilMat);
          pil.position.set(px, y, z || 0);
          model.add(pil);
        }
      }
      return win;
    },

    _addBodyDetailing: function (model, L, W, halfL) {
      var darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.50, metalness: 0.38 });
      var chromeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.10, metalness: 0.96 });
      // Sculpted honeycomb upper/lower grille + front splitter lip + chrome emblem bar
      var grille = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, W * 0.52), darkMat);
      grille.position.set(halfL + 0.036, 0.33, 0);
      var chromeBar = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.032, W * 0.50), chromeMat);
      chromeBar.position.set(halfL + 0.04, 0.37, 0);
      var badge = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.065, 0.11), chromeMat);
      badge.position.set(halfL + 0.042, 0.35, 0);
      var splitter = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.045, W * 0.94), darkMat);
      splitter.position.set(halfL + 0.03, 0.18, 0);
      // Projector LED DRL strips + fog lamps
      var drlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe0f2fe, emissiveIntensity: 1.35 });
      var drlL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.028, 0.18), drlMat);
      drlL.position.set(halfL + 0.042, 0.42, W * 0.32);
      var drlR = drlL.clone(); drlR.position.z = -W * 0.32;
      var fogMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.95 });
      var fogL = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.04, 8), fogMat);
      fogL.rotation.z = Math.PI / 2; fogL.position.set(halfL + 0.04, 0.24, W * 0.35);
      var fogR = fogL.clone(); fogR.position.z = -W * 0.35;
      // Full-width connected rear LED taillight strip + rear diffuser + twin chrome exhausts
      var tailBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.045, W * 0.78),
        new THREE.MeshStandardMaterial({ color: 0xf87171, emissive: 0xef4444, emissiveIntensity: 1.1 })
      );
      tailBar.position.set(-halfL - 0.038, 0.40, 0);
      var diffuser = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.055, W * 0.88), darkMat);
      diffuser.position.set(-halfL - 0.03, 0.18, 0);
      var exL = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.10, 8), chromeMat);
      exL.rotation.z = Math.PI / 2; exL.position.set(-halfL - 0.045, 0.22, W * 0.26);
      var exR = exL.clone(); exR.position.z = -W * 0.26;
      // Chrome door handles, lower rocker skirts, shark-fin roof antenna & sunroof glass!
      var skL = new THREE.Mesh(new THREE.BoxGeometry(L * 0.68, 0.058, 0.05), darkMat);
      skL.position.set(0, 0.19, W * 0.49);
      var skR = skL.clone(); skR.position.z = -W * 0.49;
      var dhL1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.04), chromeMat); dhL1.position.set(0.16, 0.54, W * 0.48);
      var dhR1 = dhL1.clone(); dhR1.position.z = -W * 0.48;
      var dhL2 = dhL1.clone(); dhL2.position.x = -0.26;
      var dhR2 = dhL2.clone(); dhR2.position.z = -W * 0.48;
      var wiper1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.28), darkMat);
      wiper1.position.set(halfL * 0.36, 0.62, -0.10); wiper1.rotation.y = 0.22;
      var wiper2 = wiper1.clone(); wiper2.position.z = 0.14; wiper2.rotation.y = 0.14;
      // Distinct door panel seam lines + recessed headlamp/taillight bezels + amber turn signal pips!
      var seamMat = new THREE.MeshBasicMaterial({ color: 0x05080f, transparent: true, opacity: 0.45 });
      var seamFL = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.32, 0.015), seamMat); seamFL.position.set(halfL * 0.32, 0.42, W * 0.495);
      var seamFR = seamFL.clone(); seamFR.position.z = -W * 0.495;
      var seamBL = seamFL.clone(); seamBL.position.x = -0.10;
      var seamBR = seamFR.clone(); seamBR.position.x = -0.10;
      var bezelL = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.13, 0.22), darkMat); bezelL.position.set(halfL + 0.022, 0.38, -W * 0.30);
      var bezelR = bezelL.clone(); bezelR.position.z = W * 0.30;
      var tBezelL = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.12, 0.22), darkMat); tBezelL.position.set(-halfL - 0.022, 0.39, -W * 0.30);
      var tBezelR = tBezelL.clone(); tBezelR.position.z = W * 0.30;
      var blinkMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 1.15 });
      var blF1 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.04, 0.06), blinkMat); blF1.position.set(halfL + 0.042, 0.38, -W * 0.40);
      var blF2 = blF1.clone(); blF2.position.z = W * 0.40;
      var blR1 = blF1.clone(); blR1.position.set(-halfL - 0.042, 0.39, -W * 0.40);
      var blR2 = blR1.clone(); blR2.position.z = W * 0.40;
      // Side mirror stalks + housings (for clear silhouette separation across every vehicle)
      var stalkL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.12), darkMat); stalkL.position.set(halfL * 0.46, 0.56, -W * 0.50);
      var stalkR = stalkL.clone(); stalkR.position.z = W * 0.50;
      var mCapL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.075, 0.09), darkMat); mCapL.position.set(halfL * 0.46, 0.58, -W * 0.57);
      var mCapR = mCapL.clone(); mCapR.position.z = W * 0.57;
      // Brushed metal scuff strip across bumper
      var rearStep = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, W * 0.72), chromeMat); rearStep.position.set(-halfL - 0.04, 0.28, 0);
      var sharkFin = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.13, 4), darkMat);
      sharkFin.position.set(-halfL * 0.32, 0.94, 0); sharkFin.rotation.z = 0.28;
      var sunroof = new THREE.Mesh(
        new THREE.BoxGeometry(L * 0.28, 0.025, W * 0.54),
        new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.06, metalness: 0.9 })
      );
      sunroof.position.set(-0.04, 0.89, 0);
      model.add(grille, chromeBar, badge, splitter, drlL, drlR, fogL, fogR, tailBar, diffuser, exL, exR, skL, skR, dhL1, dhR1, dhL2, dhR2, wiper1, wiper2, seamFL, seamFR, seamBL, seamBR, bezelL, bezelR, tBezelL, tBezelR, blF1, blF2, blR1, blR2, stalkL, stalkR, mCapL, mCapR, rearStep, sharkFin, sunroof);
    },

    _createPadlockBadge: function (L, W) {
      var g = new THREE.Group();
      // Hazard floor frame around locked vehicle
      var fMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
      var ring = new THREE.Mesh(new THREE.RingGeometry(Math.max(L, W) * 0.52, Math.max(L, W) * 0.58, 24), fMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.04;
      g.add(ring);

      // Floating crisp 3D golden padlock
      var lockGrp = new THREE.Group();
      var bodyMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.75 });
      var shackleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.9 });
      var body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.18), bodyMat);
      var band = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.2), paintMat(0xdc2626, 0.3));
      band.position.y = -0.11;
      var shackle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.042, 8, 16, Math.PI), shackleMat);
      shackle.position.y = 0.18;
      var hole = new THREE.Mesh(new THREE.CircleGeometry(0.055, 10), paintMat(0x0f172a));
      hole.position.set(0, 0.02, 0.098);
      var holeB = hole.clone(); holeB.position.z = -0.098; holeB.rotation.y = Math.PI;
      lockGrp.add(body, band, shackle, hole, holeB);
      lockGrp.position.y = 1.95;
      g.add(lockGrp);
      g.userData = { lockGrp: lockGrp, shackle: shackle, ring: ring };
      return g;
    },

    setLockState: function (lockedId, movesLeft) {
      var prevId = this.lockedId;
      var prevLeft = this.lockMovesLeft;
      this.lockedId = lockedId || null;
      this.lockMovesLeft = movesLeft || 0;
      var self = this;
      Object.keys(this.vehicleMeshes).forEach(function (id) {
        var entry = self.vehicleMeshes[id];
        if (!entry) return;
        var shouldLock = (self.lockedId === id && self.lockMovesLeft > 0);
        if (shouldLock && !entry.lockBadge) {
          var badge = self._createPadlockBadge(entry.data.len * CELL - 0.3, CELL * 0.62);
          entry.group.add(badge);
          entry.lockBadge = badge;
        } else if (!shouldLock && entry.lockBadge) {
          // Unlock burst animation!
          if (prevId === id && prevLeft > 0) {
            self.spawnBurst(entry.group.position.x, 1.85, entry.group.position.z, 0xfacc15, 14);
            self.spawnRing(entry.group.position.x, 0.25, entry.group.position.z, 0x22c55e, 1.9);
          }
          entry.group.remove(entry.lockBadge);
          entry.lockBadge = null;
        }
      });
    },

    spawnRing: function (x, y, z, color, maxScale) {
      var geo = new THREE.RingGeometry(0.32, 0.44, 24);
      var mat = new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
      var mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y, z);
      mesh.userData = { life: 0.55, maxLife: 0.55, maxScale: maxScale || 2.4 };
      this.fxGroup.add(mesh);
      this.rings.push(mesh);
    },

    _buildVehicleMesh: function (v, heroSkin, idx) {
      var root = new THREE.Group();
      var model = new THREE.Group();
      // Global curb-safe bounding box: 0.22m clearance per end so NO beveled bus/truck/auto/tractor/bumper/spare clips the curb!
      var L = v.len * CELL - 0.44;
      var W = CELL * 0.58;
      var halfL = L / 2;
      var bodyColor = v.isTarget && heroSkin ? heroSkin.body : (v.color || '#3b82f6');
      var accentColor = v.isTarget && heroSkin ? heroSkin.accent : '#ffffff';
      var trimColor = v.isTarget && heroSkin ? heroSkin.trim : '#16a34a';

      // Crisp automotive metallic paint separation (never muddy grey — pops vividly at Night too!)
      var isNightNow = (this.currentEnvId === 'coastal_night' || this.currentEnvId === 'festival_city');
      var bodyMat = paintMat(bodyColor, v.isTarget ? 0.14 : 0.22, v.isTarget ? 0.42 : 0.28);
      if (isNightNow) {
        bodyMat.emissive = new THREE.Color(bodyColor);
        bodyMat.emissiveIntensity = v.isTarget ? 0.22 : 0.14;
      }
      var glassMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.05, metalness: 0.86 });
      var chromeMat = paintMat(0xf1f5f9, 0.14, 0.92);
      var hlMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfde047, emissiveIntensity: 1.45 });
      var tlMat = new THREE.MeshStandardMaterial({ color: 0xfca5a5, emissive: 0xef4444, emissiveIntensity: 1.15 });
      root.userData.tailMat = tlMat;
      root.userData.isEmergency = (v.type === 'ambulance' || v.type === 'police' || v.type === 'fire_engine');
      if (root.userData.isEmergency) {
        var sHalo = new THREE.Mesh(
          new THREE.PlaneGeometry(L + 0.48, W + 0.46),
          new THREE.MeshBasicMaterial({ map: sharedShadowTex, color: 0xef4444, transparent: true, opacity: 0.28, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })
        );
        sHalo.rotation.x = -Math.PI / 2; sHalo.position.y = 0.028;
        model.add(sHalo);
        this.strobeHalos.push(sHalo.material);
      }

      this._addContactShadow(model, L, W);

      if (v.isTarget && (!v.type || v.type === 'hero' || v.type === 'sedan' || v.type === 'hatch')) {
        // Real Sculpted Beveled Sports Sedan / Hatchback Silhouette!
        var isHatch = v.type === 'hatch';
        var pts = isHatch
          ? [[-halfL, 0.18], [halfL, 0.18], [halfL, 0.44], [halfL - 0.36, 0.56], [halfL - 0.68, 0.88], [-halfL + 0.32, 0.88], [-halfL + 0.05, 0.52], [-halfL, 0.36]]
          : [[-halfL, 0.18], [halfL, 0.18], [halfL, 0.44], [halfL - 0.44, 0.56], [halfL - 0.78, 0.86], [-halfL + 0.68, 0.86], [-halfL + 0.34, 0.56], [-halfL, 0.50]];
        model.add(createExtrudedCarBody(pts, W * 0.88, 0.06, bodyMat));

        // Crisp sky-reflective automotive glass with B-pillar!
        this._addClearGlass(model, L * (isHatch ? 0.56 : 0.48), 0.24, W * 1.06, isHatch ? -0.14 : -0.02, 0.70, 0, 1);
        this._addBodyDetailing(model, L, W, halfL);

        // Chrome bumpers & grille
        var bumperF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, W * 0.96), chromeMat); bumperF.position.set(halfL + 0.02, 0.24, 0);
        var bumperB = bumperF.clone(); bumperB.position.x = -halfL - 0.02;
        model.add(bumperF, bumperB);

        // Side wing mirrors
        var mirL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.12), bodyMat); mirL.position.set(halfL - 0.56, 0.58, -W * 0.54);
        var mirR = mirL.clone(); mirR.position.z = W * 0.54;
        model.add(mirL, mirR);

        // Sculpted LED Headlights & Taillights
        var hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.18), hlMat); hl1.position.set(halfL + 0.03, 0.38, -W * 0.3);
        var hl2 = hl1.clone(); hl2.position.z = W * 0.3;
        var tl1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.18), tlMat); tl1.position.set(-halfL - 0.03, 0.38, -W * 0.3);
        var tl2 = tl1.clone(); tl2.position.z = W * 0.3;
        model.add(hl1, hl2, tl1, tl2);
        this._addPlate(model, halfL + 0.07, 0.28, 0, Math.PI / 2, idx || 0);

        if (v.isTarget) {
          // Tricolor hero racing stripes + rear sport spoiler + animated golden floor halo
          var st1 = new THREE.Mesh(new THREE.BoxGeometry(L * 0.94, 0.025, 0.16), paintMat(accentColor, 0.2)); st1.position.set(0, 0.895, 0);
          var st2 = new THREE.Mesh(new THREE.BoxGeometry(L * 0.48, 0.028, 0.09), paintMat(trimColor, 0.2)); st2.position.set(-0.02, 0.91, 0);
          var hoodArrow = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.28, 3), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfde047, emissiveIntensity: 0.9 }));
          hoodArrow.rotation.z = -Math.PI / 2; hoodArrow.rotation.y = Math.PI / 2; hoodArrow.scale.set(0.9, 1, 0.22); hoodArrow.position.set(halfL - 0.26, 0.56, 0);
          var spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, W * 0.92), paintMat(0x0f172a, 0.3)); spoiler.position.set(-halfL + 0.1, 0.68, 0);
          var halo = new THREE.Mesh(new THREE.PlaneGeometry(L + 0.38, W + 0.34), new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
          halo.rotation.x = -Math.PI / 2; halo.position.y = 0.029;
          this.heroHalo = halo;
          // Floating animated golden chevron beacon + selective bloom halo + subtle volumetric light column!
          var beacon = new THREE.Mesh(
            new THREE.ConeGeometry(0.24, 0.44, 4),
            new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf97316, emissiveIntensity: 1.55 })
          );
          beacon.rotation.x = Math.PI;
          beacon.position.set(0.1, 1.55, 0);
          this.heroBeacon = beacon;
          this._addGlowSprite(beacon, 0, 0, 0, 0xfde047, 1.25, 0.72, this.bloomSprites);
          this._addVolumetricCone(model, 0.1, 0.95, 0, 0.12, 0.78, 1.18, 0xfbbf24, 0.12);
          model.add(halo, st1, st2, hoodArrow, spoiler, beacon);
        }
        this._addAlloyWheels(model, L, W, 0.19, 0.44);
      } else if (v.type === 'sedan' || v.type === 'hatch' || v.type === 'ev_car') {
        var isHatch = v.type === 'hatch';
        var cMat = v.type === 'ev_car' ? paintMat(0x06b6d4, 0.14, 0.44) : bodyMat;
        var ptsC = isHatch
          ? [[-halfL, 0.18], [halfL, 0.18], [halfL, 0.44], [halfL - 0.36, 0.56], [halfL - 0.68, 0.88], [-halfL + 0.32, 0.88], [-halfL + 0.05, 0.52], [-halfL, 0.36]]
          : [[-halfL, 0.18], [halfL, 0.18], [halfL, 0.44], [halfL - 0.44, 0.56], [halfL - 0.78, 0.86], [-halfL + 0.68, 0.86], [-halfL + 0.34, 0.56], [-halfL, 0.50]];
        model.add(createExtrudedCarBody(ptsC, W * 0.88, 0.06, cMat));
        this._addClearGlass(model, L * 0.5, 0.24, W * 1.06, isHatch ? -0.14 : -0.02, 0.7, 0, 1);
        this._addBodyDetailing(model, L, W, halfL);
        var hlC1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.18), hlMat); hlC1.position.set(halfL + 0.03, 0.38, -W * 0.3);
        var hlC2 = hlC1.clone(); hlC2.position.z = W * 0.3;
        var tlC1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.18), tlMat); tlC1.position.set(-halfL - 0.03, 0.38, -W * 0.3);
        var tlC2 = tlC1.clone(); tlC2.position.z = W * 0.3;
        model.add(hlC1, hlC2, tlC1, tlC2);
        if (v.type === 'ev_car') {
          var evBar = new THREE.Mesh(new THREE.BoxGeometry(L * 0.82, 0.04, W * 0.96), paintMat(0x22c55e, 0.2));
          evBar.position.y = 0.24; model.add(evBar);
        }
        this._addAlloyWheels(model, L, W, 0.19, 0.44);
      } else if (v.type === 'premium_suv') {
        var psPts = [[-halfL, 0.2], [halfL, 0.2], [halfL, 0.58], [halfL - 0.38, 0.66], [halfL - 0.64, 1.08], [-halfL + 0.1, 1.08], [-halfL, 0.66]];
        model.add(createExtrudedCarBody(psPts, W * 0.94, 0.06, paintMat(0x273549, 0.14, 0.55)));
        this._addClearGlass(model, L * 0.66, 0.28, W * 1.1, -0.06, 0.86, 0, 2);
        this._addBodyDetailing(model, L, W, halfL);
        var psLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, W * 0.86), hlMat); psLed.position.set(halfL + 0.03, 0.48, 0);
        model.add(psLed);
        this._addAlloyWheels(model, L, W, 0.23, 0.46);
      } else if (v.type === 'e_rickshaw') {
        var erBase = createExtrudedCarBody([[-halfL, 0.18], [halfL, 0.18], [halfL, 0.46], [-halfL, 0.46]], W * 0.8, 0.04, paintMat(0x0284c7, 0.28, 0.2));
        var erRoof = new THREE.Mesh(new THREE.BoxGeometry(L * 0.88, 0.09, W * 0.84), paintMat(0xf8fafc, 0.35)); erRoof.position.set(-0.08, 1.08, 0);
        var pMat = paintMat(0xe2e8f0, 0.3, 0.7);
        for (var ex = -1; ex <= 1; ex += 2) {
          for (var ez = -1; ez <= 1; ez += 2) {
            var ep = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 6), pMat);
            ep.position.set(ex * (halfL * 0.6), 0.76, ez * (W * 0.36)); model.add(ep);
          }
        }
        model.add(erBase, erRoof);
        this._addAlloyWheels(model, L, W, 0.16, 0.42);
      } else if (v.type === 'school_bus') {
        var sbPts = [[-halfL, 0.22], [halfL, 0.22], [halfL, 1.18], [halfL - 0.14, 1.32], [-halfL + 0.1, 1.32], [-halfL, 1.18]];
        model.add(createExtrudedCarBody(sbPts, W * 0.96, 0.07, paintMat(0xfacc15, 0.24, 0.14)));
        this._addClearGlass(model, L * 0.94, 0.38, W * 1.14, 0, 0.88, 0, 4);
        this._addBodyDetailing(model, L, W, halfL);
        var sbBand = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.12, W * 1.15), paintMat(0x111827)); sbBand.position.y = 0.52;
        model.add(sbBand);
        this._addAlloyWheels(model, L, W, 0.24, 0.72);
      } else if (v.type === 'van') {
        var vPts = [[-halfL, 0.2], [halfL, 0.2], [halfL, 0.72], [halfL - 0.34, 0.98], [-halfL, 0.98]];
        model.add(createExtrudedCarBody(vPts, W * 0.9, 0.06, paintMat(v.color || '#0ea5e9', 0.20, 0.24)));
        var vBand = new THREE.Mesh(new THREE.BoxGeometry(L * 0.98, 0.14, W * 1.05), paintMat(0xfef08a)); vBand.position.y = 0.44;
        this._addClearGlass(model, L * 0.28, 0.28, W * 1.08, halfL - 0.52, 0.76, 0, 0);
        this._addBodyDetailing(model, L, W, halfL);
        model.add(vBand);
        this._addAlloyWheels(model, L, W, 0.2, 0.46);
      } else if (v.type === 'mini_truck') {
        var mcPts = [[0.0, 0.2], [halfL, 0.2], [halfL, 0.78], [halfL - 0.24, 0.98], [0.0, 0.98]];
        model.add(createExtrudedCarBody(mcPts, W * 0.88, 0.05, paintMat(0xeab308, 0.35, 0.12)));
        var mBed = new THREE.Mesh(new THREE.BoxGeometry(L * 0.52, 0.36, W * 0.92), paintMat(0x334155, 0.6)); mBed.position.set(-halfL * 0.46, 0.44, 0);
        var mWin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.3, W * 0.86), glassMat); mWin.position.set(halfL + 0.02, 0.72, 0);
        model.add(mBed, mWin);
        this._addAlloyWheels(model, L, W, 0.19, 0.46);
      } else if (v.type === 'tractor') {
        // Rural Indian Tractor: big rear wheels, small front wheels, tall hood & vertical exhaust!
        var trHood = createExtrudedCarBody([[0.0, 0.32], [halfL, 0.32], [halfL, 0.78], [0.0, 0.82]], W * 0.62, 0.04, paintMat(0x16a34a, 0.35, 0.2));
        var trSeat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.52, W * 0.74), paintMat(0x15803d, 0.45)); trSeat.position.set(-halfL * 0.42, 0.78, 0);
        var trEx = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.65, 8), paintMat(0x1f2937, 0.4, 0.8)); trEx.position.set(halfL * 0.45, 1.0, 0.18);
        var wMatT = paintMat(0x18181b, 0.9);
        var bigW1 = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 14), wMatT); bigW1.rotation.x = Math.PI / 2; bigW1.position.set(-halfL * 0.42, 0.36, -W * 0.42);
        var bigW2 = bigW1.clone(); bigW2.position.z = W * 0.42;
        var smW1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 12), wMatT); smW1.rotation.x = Math.PI / 2; smW1.position.set(halfL * 0.62, 0.18, -W * 0.32);
        var smW2 = smW1.clone(); smW2.position.z = W * 0.32;
        model.add(trHood, trSeat, trEx, bigW1, bigW2, smW1, smW2);
      } else if (v.type === 'police') {
        var polPts = [[-halfL, 0.2], [halfL, 0.2], [halfL, 0.52], [halfL - 0.42, 0.62], [halfL - 0.7, 1.0], [-halfL + 0.12, 1.0], [-halfL, 0.62]];
        model.add(createExtrudedCarBody(polPts, W * 0.92, 0.06, paintMat(0xf8fafc, 0.2, 0.22)));
        this._addClearGlass(model, L * 0.62, 0.26, W * 1.1, -0.08, 0.82, 0, 1);
        this._addBodyDetailing(model, L, W, halfL);
        var polStripe = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.12, W * 1.04), paintMat(0x1d4ed8)); polStripe.position.y = 0.42;
        var pbR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.26), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.9 })); pbR.position.set(0.05, 1.08, -0.14);
        var pbB = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.26), new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.9 })); pbB.position.set(0.05, 1.08, 0.14);
        var pbRGlow = this._addGlowSprite(model, 0.05, 1.15, -0.14, 0xef4444, 0.85, 0.80, this.bloomSprites);
        var pbBGlow = this._addGlowSprite(model, 0.05, 1.15, 0.14, 0x3b82f6, 0.85, 0.80, this.bloomSprites);
        this.lightbars.push({ red: pbR.material, blue: pbB.material, redGlow: pbRGlow, blueGlow: pbBGlow });
        model.add(polStripe, pbR, pbB);
        this._addAlloyWheels(model, L, W, 0.22, 0.46);
      } else if (v.type === 'fire_engine') {
        var fePts = [[-halfL, 0.22], [halfL, 0.22], [halfL, 1.05], [halfL - 0.18, 1.18], [-halfL, 1.18]];
        model.add(createExtrudedCarBody(fePts, W * 0.96, 0.07, paintMat(0xdc2626, 0.20, 0.25)));
        this._addClearGlass(model, L * 0.28, 0.34, W * 1.12, halfL - 0.56, 0.86, 0, 0);
        this._addBodyDetailing(model, L, W, halfL);
        var ladder = new THREE.Mesh(new THREE.BoxGeometry(L * 0.72, 0.12, 0.32), chromeMat); ladder.position.set(-0.34, 1.28, 0);
        var fLbR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.28), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.95 })); fLbR.position.set(halfL - 0.52, 1.26, -0.18);
        var fLbB = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.28), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.95 })); fLbB.position.set(halfL - 0.52, 1.26, 0.18);
        var fRGlow = this._addGlowSprite(model, halfL - 0.52, 1.33, -0.18, 0xef4444, 0.90, 0.80, this.bloomSprites);
        var fBGlow = this._addGlowSprite(model, halfL - 0.52, 1.33, 0.18, 0xfacc15, 0.90, 0.80, this.bloomSprites);
        this.lightbars.push({ red: fLbR.material, blue: fLbB.material, redGlow: fRGlow, blueGlow: fBGlow });
        model.add(ladder, fLbR, fLbB);
        this._addAlloyWheels(model, L, W, 0.24, 0.68);
      } else if (v.type === 'bike' || v.type === 'scooter') {
        var isScoot = v.type === 'scooter';
        var bCol = isScoot ? 0x38bdf8 : 0xe11d48;
        var frame = new THREE.Mesh(new THREE.BoxGeometry(L * 0.72, 0.34, 0.26), paintMat(bCol, 0.25, 0.3)); frame.position.y = 0.38;
        var seat = new THREE.Mesh(new THREE.BoxGeometry(L * 0.42, 0.14, 0.28), paintMat(0x18181b, 0.8)); seat.position.set(-0.18, 0.58, 0);
        var handle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.54), chromeMat); handle.position.set(L * 0.24, 0.72, 0);
        var bHl = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), hlMat); bHl.position.set(L * 0.38, 0.56, 0);
        var twGeo = new THREE.CylinderGeometry(isScoot ? 0.18 : 0.24, isScoot ? 0.18 : 0.24, 0.12, 12); var twMat = paintMat(0x18181b, 0.9);
        var twF = new THREE.Mesh(twGeo, twMat); twF.rotation.x = Math.PI / 2; twF.position.set(L * 0.32, isScoot ? 0.18 : 0.24, 0);
        var twB = twF.clone(); twB.position.x = -L * 0.32;
        model.add(frame, seat, handle, bHl, twF, twB);
      } else if (v.type === 'suv') {
        var sPts = [[-halfL, 0.2], [halfL, 0.2], [halfL, 0.52], [halfL - 0.42, 0.62], [halfL - 0.72, 1.02], [-halfL + 0.12, 1.02], [-halfL, 0.62]];
        model.add(createExtrudedCarBody(sPts, W * 0.92, 0.06, bodyMat));
        this._addClearGlass(model, L * 0.64, 0.28, W * 1.10, -0.08, 0.82, 0, 2);
        this._addBodyDetailing(model, L, W, halfL);
        var rack = new THREE.Mesh(new THREE.BoxGeometry(L * 0.48, 0.05, W * 0.72), chromeMat); rack.position.set(-0.14, 1.11, 0);
        var spare = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 12), paintMat(0x18181b, 0.85)); spare.rotation.z = Math.PI / 2; spare.position.set(-halfL - 0.06, 0.54, 0);
        var shl1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.12, 0.18), hlMat); shl1.position.set(halfL + 0.03, 0.44, -W * 0.32);
        var shl2 = shl1.clone(); shl2.position.z = W * 0.32;
        model.add(rack, spare, shl1, shl2);
        this._addAlloyWheels(model, L, W, 0.22, 0.46);
      } else if (v.type === 'auto') {
        // Realistic Curved Indian Auto-Rickshaw (green body + curved yellow canopy!)
        var greenMat = paintMat(0x16a34a, 0.28, 0.2);
        var yellowMat = paintMat(0xfacc15, 0.32, 0.12);
        var aPts = [[-halfL, 0.18], [halfL - 0.12, 0.18], [halfL, 0.4], [halfL - 0.18, 0.56], [-halfL + 0.1, 0.56], [-halfL, 0.42]];
        model.add(createExtrudedCarBody(aPts, W * 0.82, 0.05, greenMat));
        var cPts = [[-halfL + 0.08, 0.56], [halfL - 0.28, 0.56], [halfL - 0.34, 0.96], [-halfL + 0.14, 1.06], [-halfL, 0.82]];
        model.add(createExtrudedCarBody(cPts, W * 0.84, 0.06, yellowMat));
        var wind = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, W * 0.68), glassMat); wind.position.set(halfL - 0.28, 0.78, 0);
        var aHlBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.06, 10), paintMat(0x0f172a, 0.45, 0.6)); aHlBezel.rotation.z = Math.PI / 2; aHlBezel.position.set(halfL + 0.01, 0.38, 0);
        var ahl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 10), hlMat); ahl.rotation.z = Math.PI / 2; ahl.position.set(halfL + 0.02, 0.38, 0);
        var aMirL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.12), paintMat(0x0f172a, 0.45)); aMirL.position.set(halfL - 0.28, 0.74, -W * 0.48);
        var aMirR = aMirL.clone(); aMirR.position.z = W * 0.48;
        var aBumpR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, W * 0.86), chromeMat); aBumpR.position.set(-halfL - 0.02, 0.26, 0);
        var wGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.13, 12); var wMat = paintMat(0x18181b, 0.9);
        var wf = new THREE.Mesh(wGeo, wMat); wf.rotation.x = Math.PI / 2; wf.position.set(halfL - 0.28, 0.16, 0);
        var wr1 = new THREE.Mesh(wGeo, wMat); wr1.rotation.x = Math.PI / 2; wr1.position.set(-halfL + 0.34, 0.16, -W * 0.38);
        var wr2 = wr1.clone(); wr2.position.z = W * 0.38;
        model.add(wind, aHlBezel, ahl, aMirL, aMirR, aBumpR, wf, wr1, wr2);
      } else if (v.type === 'bus') {
        var bPts = [[-halfL, 0.22], [halfL, 0.22], [halfL, 1.18], [halfL - 0.14, 1.32], [-halfL + 0.1, 1.32], [-halfL, 1.18]];
        model.add(createExtrudedCarBody(bPts, W * 0.96, 0.07, bodyMat));
        this._addClearGlass(model, L * 0.95, 0.4, W * 1.14, 0, 0.88, 0, 4);
        this._addBodyDetailing(model, L, W, halfL);
        var bStripe = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.11, W * 1.15), paintMat(0xfde047, 0.25)); bStripe.position.y = 0.52;
        var acUnit = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, W * 0.62), chromeMat); acUnit.position.set(0, 1.4, 0);
        var route = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, W * 0.68), hlMat); route.position.set(halfL + 0.04, 1.14, 0);
        model.add(bStripe, acUnit, route);
        this._addAlloyWheels(model, L, W, 0.24, 0.72);
      } else if (v.type === 'truck') {
        // Indian Highway Truck with rounded cab, painted crown & slatted cargo tarp
        var tCab = [[-0.2, 0.22], [halfL, 0.22], [halfL, 0.88], [halfL - 0.24, 1.12], [0.4, 1.12], [0.35, 0.95], [-0.2, 0.95]];
        model.add(createExtrudedCarBody(tCab, W * 0.94, 0.06, bodyMat));
        var crown = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, W * 0.88), paintMat(0xfacc15, 0.25)); crown.position.set(halfL - 0.32, 1.24, 0);
        this._addClearGlass(model, 0.12, 0.34, W * 0.86, halfL + 0.02, 0.8, 0, 0);
        this._addBodyDetailing(model, L, W, halfL);
        var cargoLen = L - 1.12;
        var cargo = new THREE.Mesh(new THREE.BoxGeometry(cargoLen, 1.05, W * 1.02), paintMat(0xc2410c, 0.58)); cargo.position.set(-0.56, 0.76, 0); cargo.castShadow = true;
        var tarp = new THREE.Mesh(new THREE.BoxGeometry(cargoLen * 0.96, 0.2, W * 0.96), paintMat(0x0ea5e9, 0.38)); tarp.position.set(-0.56, 1.36, 0);
        var band = new THREE.Mesh(new THREE.BoxGeometry(cargoLen * 1.01, 0.14, W * 1.04), paintMat(0xfde047, 0.3)); band.position.set(-0.56, 0.56, 0);
        model.add(crown, cargo, tarp, band);
        this._addAlloyWheels(model, L, W, 0.24, 0.62);
      } else {
        // Emergency Ambulance
        var emPts = [[-halfL, 0.2], [halfL, 0.2], [halfL, 0.76], [halfL - 0.34, 1.0], [-halfL + 0.08, 1.0], [-halfL, 0.88]];
        model.add(createExtrudedCarBody(emPts, W * 0.92, 0.06, paintMat(0xffffff, 0.18, 0.2)));
        var rBand = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.14, W * 0.98), paintMat(0xef4444, 0.25)); rBand.position.y = 0.46;
        this._addClearGlass(model, L * 0.30, 0.28, W * 1.10, halfL - 0.52, 0.78, 0, 0);
        this._addBodyDetailing(model, L, W, halfL);
        var cross1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, W * 1.0), paintMat(0xdc2626)); cross1.position.set(-halfL * 0.3, 0.72, 0);
        var cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.32, W * 1.0), paintMat(0xdc2626)); cross2.position.set(-halfL * 0.3, 0.72, 0);
        var lbRed = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.26), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.9 }));
        lbRed.position.set(halfL - 0.64, 1.09, -0.14);
        var lbBlue = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.26), new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.9 }));
        lbBlue.position.set(halfL - 0.64, 1.09, 0.14);
        var lbRGlow = this._addGlowSprite(model, halfL - 0.64, 1.16, -0.14, 0xef4444, 0.92, 0.84, this.bloomSprites);
        var lbBGlow = this._addGlowSprite(model, halfL - 0.64, 1.16, 0.14, 0x3b82f6, 0.92, 0.84, this.bloomSprites);
        this.lightbars.push({ red: lbRed.material, blue: lbBlue.material, redGlow: lbRGlow, blueGlow: lbBGlow });
        model.add(rBand, cross1, cross2, lbRed, lbBlue);
        this._addAlloyWheels(model, L, W, 0.21, 0.46);
      }

      // Soft volumetric headlight cones + selective headlight/taillight bloom in Night/Rain/Festival!
      var presetNow = GameConfig.GRAPHICS_PRESETS[this.quality] || GameConfig.GRAPHICS_PRESETS.medium;
      var showBeams = presetNow.headlights && (this.currentEnvId === 'coastal_night' || this.currentEnvId === 'rainy_city' || this.currentEnvId === 'festival_city');
      if (showBeams) {
        this._addVolumetricCone(model, halfL + 0.72, 0.34, 0, 0.08, 0.48, 1.48, 0xfef08a, this.currentEnvId === 'rainy_city' ? 0.18 : 0.14, 0, Math.PI / 2);
        this._addGlowSprite(model, halfL + 0.08, 0.38, -W * 0.28, 0xfef08a, 0.56, 0.68, this.bloomSprites);
        this._addGlowSprite(model, halfL + 0.08, 0.38, W * 0.28, 0xfef08a, 0.56, 0.68, this.bloomSprites);
        var tbL = this._addGlowSprite(model, -halfL - 0.08, 0.38, -W * 0.28, 0xef4444, 0.46, 0.58, this.bloomSprites);
        var tbR = this._addGlowSprite(model, -halfL - 0.08, 0.38, W * 0.28, 0xef4444, 0.46, 0.58, this.bloomSprites);
        root.userData.brakeGlows = [tbL, tbR];
      }

      // Generous invisible touch hitbox covering full cell footprint
      var hitbox = new THREE.Mesh(
        new THREE.BoxGeometry(v.len * CELL, 1.5, CELL * 0.96),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
      );
      hitbox.position.y = 0.75;
      model.add(hitbox);

      if (v.dir === 'V') model.rotation.y = -Math.PI / 2;
      model.traverse(function (obj) { if (obj.isMesh) obj.userData.vehicleId = v.id; });

      root.add(model);
      var wp = gridToWorld(v.x, v.y, v.len, v.dir);
      root.position.set(wp.x, 0, wp.z);
      return root;
    },

    _showSlideGuide: function (v, bounds) {
      this._clearGroup(this.guideGroup);
      if (!v || !bounds) return;
      var totalLenCells = (bounds.max - bounds.min) + v.len;
      var wp = gridToWorld(v.dir === 'H' ? bounds.min : v.x, v.dir === 'V' ? bounds.min : v.y, totalLenCells, v.dir);
      var w = (v.dir === 'H' ? totalLenCells * CELL : CELL * 0.88) - 0.12;
      var d = (v.dir === 'V' ? totalLenCells * CELL : CELL * 0.88) - 0.12;
      var track = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.30, side: THREE.DoubleSide })
      );
      track.rotation.x = -Math.PI / 2; track.position.set(wp.x, 0.035, wp.z);
      this.guideGroup.add(track);
    },

    _clearSlideGuide: function () { this._clearGroup(this.guideGroup); },

    applyWeather: function (weather) {
      if (!this.scene || !this.scene.fog) return;
      var w = weather || 'clear';
      if (w === 'heavy_rain') {
        if (this.scene.fog.isFogExp2) this.scene.fog.density = 0.0175;
        if (this.rainDrops) this.rainDrops.material.opacity = 0.72;
      } else if (w === 'light_rain') {
        if (this.scene.fog.isFogExp2) this.scene.fog.density = 0.0135;
        if (this.rainDrops) this.rainDrops.material.opacity = 0.42;
      } else if (w === 'fog') {
        if (this.scene.fog.isFogExp2) this.scene.fog.density = 0.0155;
      } else if (w === 'sunset') {
        this.scene.fog.color.setHex(0xfdba74);
        if (this.scene.fog.isFogExp2) this.scene.fog.density = 0.0112;
      }
    },

    applyModeGrading: function (modeId, envId) {
      if (!this.scene || !this.renderer) return;
      var pal = ENV_PALETTES[envId] || ENV_PALETTES.indian_city;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      // Restore base env palette first, then layer dramatic per-mode tone grading!
      var exp = pal.exposure !== undefined ? pal.exposure : 1.08;
      var dens = pal.fogDensity !== undefined ? pal.fogDensity : 0.0085;
      var fogCol = pal.fogColor;
      if (modeId === 'time_attack' && envId !== 'rainy_city' && envId !== 'coastal_night') {
        // Dramatic warm amber-dusk urgency for Time Attack
        fogCol = 0xd99b66;
        dens = Math.max(dens, 0.0110);
        exp = 1.05;
        if (this.rimLight) { this.rimLight.color.setHex(0xfbbf24); this.rimLight.intensity = 0.85; }
      } else if (modeId === 'emergency') {
        // Crisp dramatic steel-cyan twilight so red/blue emergency strobes pop sharply
        fogCol = (envId === 'rainy_city') ? 0x1e354d : 0x5c7c99;
        dens = Math.max(dens, 0.0122);
        exp = 1.06;
        if (this.rimLight) { this.rimLight.color.setHex(0x38bdf8); this.rimLight.intensity = 0.96; }
      } else if (modeId === 'extreme') {
        // High-contrast dramatic slate tension
        dens = Math.max(dens, 0.0118);
        exp = 1.04;
      }
      this.renderer.toneMappingExposure = exp;
      if (this.scene.fog && this.scene.fog.isFogExp2) {
        this.scene.fog.color.setHex(fogCol);
        this.scene.fog.density = dens;
      }
    },

    loadBoard: function (level, vehicles, skinObj) {
      this.heroSkin = skinObj || GameConfig.SKINS[0];
      if (level.environment && level.environment !== this.currentEnvId) this.setEnvironment(level.environment);
      var activeModeId = level.modeId || (typeof GameManager !== 'undefined' && GameManager.activeMode ? GameManager.activeMode.id : 'classic');
      this.applyModeGrading(activeModeId, this.currentEnvId || 'indian_city');
      this.applyWeather(level.weather);
      this._clearGroup(this.vehicleGroup);
      this._clearGroup(this.hintGroup);
      this._clearSlideGuide();
      this.vehicleMeshes = {};
      this.lightbars = [];
      this.strobeHalos = [];
      this.exitAnim = null;
      this.heroHalo = null;
      this.heroBeacon = null;
      this.lockedId = null;
      this.lockMovesLeft = 0;
      if (this.boomArm) this.boomArm.rotation.x = -0.05;

      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];
        var mesh = this._buildVehicleMesh(v, this.heroSkin, i);
        this.vehicleGroup.add(mesh);
        var wp = gridToWorld(v.x, v.y, v.len, v.dir);
        var startDrop = (this.reduceMotion || this.orbitMode) ? 0 : 0.24;
        mesh.position.y = startDrop;
        this.vehicleMeshes[v.id] = {
          group: mesh, data: Object.assign({}, v),
          targetX: wp.x, targetZ: wp.z, baseY: 0, idx: i,
          dropY: startDrop, dropVel: 0, dropDelay: (this.reduceMotion || this.orbitMode) ? 0 : (i * 0.025),
          brakeFlash: 0, lockBadge: null
        };
      }
      this.setLockState(level.lockedVehicleId || null, level.lockedVehicleId ? (level.unlockAfterMoves || 2) : 0);
      this._spawnRoadCoins(level, vehicles);
    },

    _spawnRoadCoins: function (level, vehicles) {
      // Clear any previous road coins cleanly
      for (var ci = 0; ci < this.roadCoins.length; ci++) {
        this.fxGroup.remove(this.roadCoins[ci]);
        if (this.roadCoins[ci].geometry) this.roadCoins[ci].geometry.dispose();
        if (this.roadCoins[ci].material) this.roadCoins[ci].material.dispose();
      }
      this.roadCoins = [];
      if (this.orbitMode) return;

      // Mark occupied cells so coins sit cleanly on empty road cells
      var occ = {};
      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];
        for (var k = 0; k < v.len; k++) {
          var cx = v.x + (v.dir === 'H' ? k : 0);
          var cy = v.y + (v.dir === 'V' ? k : 0);
          occ[cx + ',' + cy] = true;
        }
      }
      var empties = [];
      for (var ry = 0; ry < GRID; ry++) {
        for (var rx = 0; rx < GRID; rx++) {
          if (!occ[rx + ',' + ry]) empties.push({ x: rx, y: ry });
        }
      }
      // Prioritize exit-row empty cells first so coins feel super rewarding!
      empties.sort(function (a, b) {
        var sa = (a.y === (level.exitRow || 2) ? 0 : 10) + ((a.x * 7 + a.y * 13 + level.id) % 9);
        var sb = (b.y === (level.exitRow || 2) ? 0 : 10) + ((b.x * 7 + b.y * 13 + level.id) % 9);
        return sa - sb;
      });
      var coinCount = Math.min(3, empties.length);
      var cGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.08, 16);
      var cMat = new THREE.MeshStandardMaterial({
        color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.62, metalness: 0.85, roughness: 0.18
      });
      for (var j = 0; j < coinCount; j++) {
        var cell = empties[j];
        var wp = gridToWorld(cell.x, cell.y, 1, 'H');
        var coin = new THREE.Mesh(cGeo, cMat);
        coin.rotation.z = Math.PI / 2;
        coin.position.set(wp.x, 0.52, wp.z);
        coin.userData = { gx: cell.x, gy: cell.y, collected: false, phase: j * 1.4 };
        this.fxGroup.add(coin);
        this.roadCoins.push(coin);
      }
    },

    checkCoinPickup: function (vehicles, onCollect) {
      if (!this.roadCoins.length) return 0;
      var picked = 0;
      for (var i = 0; i < this.roadCoins.length; i++) {
        var coin = this.roadCoins[i];
        if (coin.userData.collected) continue;
        var hit = false;
        for (var vi = 0; vi < vehicles.length; vi++) {
          var v = vehicles[vi];
          for (var k = 0; k < v.len; k++) {
            var cx = v.x + (v.dir === 'H' ? k : 0);
            var cy = v.y + (v.dir === 'V' ? k : 0);
            if (cx === coin.userData.gx && cy === coin.userData.gy) { hit = true; break; }
          }
          if (hit) break;
        }
        if (hit) {
          coin.userData.collected = true;
          this.spawnBurst(coin.position.x, 0.65, coin.position.z, 0xfde047, 12);
          this.spawnRing(coin.position.x, 0.25, coin.position.z, 0xfacc15, 1.8);
          var screenPt = this._projectWorld(coin.position.x, 1.1, coin.position.z);
          this.fxGroup.remove(coin);
          picked++;
          if (onCollect) onCollect(screenPt, 15);
        }
      }
      return picked;
    },

    _projectWorld: function (wx, wy, wz) {
      if (!this.camera || !this.renderer) return null;
      var v = new THREE.Vector3(wx, wy, wz);
      v.project(this.camera);
      var rect = this.renderer.domElement.getBoundingClientRect();
      return {
        x: Math.round((v.x * 0.5 + 0.5) * rect.width),
        y: Math.round((-v.y * 0.5 + 0.5) * rect.height)
      };
    },

    projectVehicleTop: function (vid) {
      var entry = this.vehicleMeshes[vid];
      if (!entry) return null;
      return this._projectWorld(entry.group.position.x, 1.45, entry.group.position.z);
    },

    setPhatakState: function (hasPhatak, isOpen) {
      this.hasPhatak = !!hasPhatak;
      this.phatakOpen = (isOpen !== false);
    },

    setCraneArmed: function (armed) {
      this.craneArmed = !!armed;
    },

    liftVehicleWithCrane: function (vid) {
      var entry = this.vehicleMeshes[vid];
      if (!entry) return;
      this.spawnRing(entry.group.position.x, 0.25, entry.group.position.z, 0xfacc15, 2.2);
      this.spawnBurst(entry.group.position.x, 1.0, entry.group.position.z, 0xfde047, 16);
      this.liftingVehicles.push({ group: entry.group, elapsed: 0, startY: entry.group.position.y });
      delete this.vehicleMeshes[vid];
    },

    triggerSnapBounce: function (vid) {
      var entry = this.vehicleMeshes[vid];
      if (!entry || this.reduceMotion) return;
      entry.squash = 1.0;
    },

    refreshHeroSkin: function (skinObj) {
      this.heroSkin = skinObj;
      var entry = this.vehicleMeshes['HERO'];
      if (!entry) return;
      var pos = entry.group.position.clone();
      var prevY = entry.baseY;
      this.vehicleGroup.remove(entry.group);
      var mesh = this._buildVehicleMesh(entry.data, skinObj, entry.idx || 0);
      mesh.position.copy(pos);
      this.vehicleGroup.add(mesh);
      entry.group = mesh; entry.baseY = prevY;
    },

    syncVehicles: function (vehicles) {
      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];
        var entry = this.vehicleMeshes[v.id];
        if (!entry) continue;
        entry.data = Object.assign({}, v);
        var wp = gridToWorld(v.x, v.y, v.len, v.dir);
        entry.targetX = wp.x; entry.targetZ = wp.z;
      }
    },

    showHint: function (hint) {
      this._clearGroup(this.hintGroup);
      if (!hint) return;
      var entry = this.vehicleMeshes[hint.vehicleId];
      if (!entry) return;
      var v = entry.data;
      var from = gridToWorld(v.x, v.y, v.len, v.dir);
      var to = gridToWorld(hint.toX, hint.toY, v.len, v.dir);
      var fpW = (v.dir === 'H' ? v.len : 1) * CELL - 0.16;
      var fpD = (v.dir === 'V' ? v.len : 1) * CELL - 0.16;
      var footprint = new THREE.Mesh(
        new THREE.PlaneGeometry(fpW, fpD),
        new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.58, side: THREE.DoubleSide })
      );
      footprint.rotation.x = -Math.PI / 2; footprint.position.set(to.x, 0.05, to.z);
      this.hintGroup.add(footprint);

      var arrow = new THREE.Mesh(
        new THREE.ConeGeometry(0.38, 0.8, 4),
        new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x16a34a, emissiveIntensity: 1.0 })
      );
      var dx = to.x - from.x, dz = to.z - from.z;
      arrow.position.set(from.x, 1.9, from.z);
      if (Math.abs(dx) > Math.abs(dz)) arrow.rotation.z = dx > 0 ? -Math.PI / 2 : Math.PI / 2;
      else arrow.rotation.x = dz > 0 ? Math.PI / 2 : -Math.PI / 2;
      arrow.userData = { fromX: from.x, fromZ: from.z, toX: to.x, toZ: to.z };
      this.hintGroup.add(arrow);
      this.hintArrow = arrow;
    },

    clearHint: function () { this._clearGroup(this.hintGroup); this.hintArrow = null; },

    honkHeroBounce: function () {
      var hero = this.vehicleMeshes['HERO'];
      if (!hero) return;
      hero.group.position.y = 0.30;
      this.spawnRing(hero.group.position.x, 0.22, hero.group.position.z, 0xfde047, 2.5);
      this.spawnBurst(hero.group.position.x, 1.0, hero.group.position.z, 0xfde047, 8);
    },

    triggerBump: function (vehicleId) {
      this.shakeTime = 0.20;
      var entry = this.vehicleMeshes[vehicleId];
      if (!entry) return;
      entry.brakeFlash = 0.55;
      entry.squash = 0.9;
      this.spawnBurst(entry.group.position.x, 0.6, entry.group.position.z, 0xfbbf24, 9);
      this.spawnRing(entry.group.position.x, 0.22, entry.group.position.z, 0xf97316, 1.6);
    },

    triggerExitSequence: function (onComplete) {
      var hero = this.vehicleMeshes['HERO'];
      if (!hero) { if (onComplete) onComplete(); return; }
      this.clearHint(); this._clearSlideGuide();
      this.shakeTime = 0.28;
      this.exitAnim = { elapsed: 0, startX: hero.group.position.x, endX: HALF + 8.5, onComplete: onComplete };
      // Multi-wave TRICOLOR confetti fireworks + turbo burst!
      this.spawnBurst(HALF + 0.4, 1.4, hero.group.position.z, 0xf97316, 18);
      this.spawnBurst(HALF + 0.4, 1.7, hero.group.position.z, 0x22c55e, 18);
      this.spawnBurst(HALF + 0.4, 1.9, hero.group.position.z, 0xffffff, 14);
      this.spawnBurst(HALF + 0.6, 2.2, hero.group.position.z, 0xfde047, 16);
      this.spawnRing(hero.group.position.x, 0.25, hero.group.position.z, 0x4ade80, 3.2);
    },

    spawnBurst: function (x, y, z, color, count) {
      var maxP = (GameConfig.GRAPHICS_PRESETS[this.quality] || GameConfig.GRAPHICS_PRESETS.medium).particles;
      var n = Math.min(count || 10, maxP);
      var geo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
      for (var i = 0; i < n; i++) {
        var mat = new THREE.MeshBasicMaterial({ color: color });
        var m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z);
        var ang = Math.random() * Math.PI * 2, spd = 1.6 + Math.random() * 3.0;
        m.userData = { vx: Math.cos(ang) * spd, vy: 3.0 + Math.random() * 3.6, vz: Math.sin(ang) * spd, life: 0.9 + Math.random() * 0.5 };
        this.fxGroup.add(m); this.particles.push(m);
      }
    },

    _pointerToNDC: function (e) {
      var rect = this.renderer.domElement.getBoundingClientRect();
      return new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    },
    _hitGround: function (e) {
      this.raycaster.setFromCamera(this._pointerToNDC(e), this.camera);
      var pt = new THREE.Vector3();
      return this.raycaster.ray.intersectPlane(this.groundPlane, pt);
    },

    _bindPointerEvents: function () {
      var el = this.renderer.domElement;
      el.style.touchAction = 'none';
      var self = this;

      el.addEventListener('pointerdown', function (e) {
        if (self.exitAnim || self.paused) return;
        // Interactive Main Menu Easter Egg: tap the hero car to honk, jump & puff smoke!
        if (self.orbitMode) {
          self.honkHeroBounce();
          if (self.callbacks.onMenuHonk) self.callbacks.onMenuHonk();
          return;
        }
        if (!self.callbacks.canInteract || !self.callbacks.canInteract()) return;
        self.raycaster.setFromCamera(self._pointerToNDC(e), self.camera);
        var hits = self.raycaster.intersectObjects(self.vehicleGroup.children, true);
        if (!hits.length) return;
        var vid = hits[0].object.userData.vehicleId;
        if (!vid || !self.vehicleMeshes[vid]) return;
        if (self.craneArmed) {
          if (self.callbacks.onCraneTarget) self.callbacks.onCraneTarget(vid);
          return;
        }
        var entry = self.vehicleMeshes[vid];
        var bounds = self.callbacks.getSlideBounds ? self.callbacks.getSlideBounds(vid) : null;
        if (!bounds) return;
        var pt = self._hitGround(e);
        if (!pt) return;
        try { el.setPointerCapture(e.pointerId); } catch (err) {}
        // Snap immediately to road surface if grabbed during drop-in cascade
        entry.dropY = 0; entry.dropVel = 0; entry.dropDelay = 0;
        entry.baseY = 0.14;
        self._showSlideGuide(entry.data, bounds);
        self.dragState = {
          id: vid, pointerId: e.pointerId, dir: entry.data.dir, len: entry.data.len,
          startGridX: entry.data.x, startGridY: entry.data.y, startWorld: pt.clone(), bounds: bounds,
          currentGrid: entry.data.dir === 'H' ? entry.data.x : entry.data.y, bumped: false
        };
        if (self.callbacks.onGrab) self.callbacks.onGrab(vid);
      });

      el.addEventListener('pointermove', function (e) {
        if (!self.dragState || e.pointerId !== self.dragState.pointerId) return;
        var ds = self.dragState, entry = self.vehicleMeshes[ds.id];
        if (!entry) return;
        var pt = self._hitGround(e);
        if (!pt) return;
        if (ds.dir === 'H') {
          var desired = ds.startGridX + (pt.x - ds.startWorld.x) / CELL;
          var clamped = Math.max(ds.bounds.min, Math.min(ds.bounds.max, desired));
          var wp = gridToWorld(clamped, ds.startGridY, ds.len, 'H');
          entry.targetX = wp.x; entry.group.position.x = wp.x;
          if (desired < ds.bounds.min - 0.18 || desired > ds.bounds.max + 0.18) {
            if (!ds.bumped) { ds.bumped = true; if (self.callbacks.onBump) self.callbacks.onBump(ds.id); }
          } else ds.bumped = false;
          ds.currentGrid = clamped;
        } else {
          var desiredV = ds.startGridY + (pt.z - ds.startWorld.z) / CELL;
          var clampedV = Math.max(ds.bounds.min, Math.min(ds.bounds.max, desiredV));
          var wpV = gridToWorld(ds.startGridX, clampedV, ds.len, 'V');
          entry.targetZ = wpV.z; entry.group.position.z = wpV.z;
          if (desiredV < ds.bounds.min - 0.18 || desiredV > ds.bounds.max + 0.18) {
            if (!ds.bumped) { ds.bumped = true; if (self.callbacks.onBump) self.callbacks.onBump(ds.id); }
          } else ds.bumped = false;
          ds.currentGrid = clampedV;
        }
      });

      function endDrag() {
        if (!self.dragState) return;
        var ds = self.dragState; self.dragState = null; self._clearSlideGuide();
        var entry = self.vehicleMeshes[ds.id]; if (entry) entry.baseY = 0;
        var startP = ds.dir === 'H' ? ds.startGridX : ds.startGridY;
        var delta = ds.currentGrid - startP;
        var snapped = Math.round(ds.currentGrid);
        if (snapped === startP && Math.abs(delta) >= 0.22) {
          snapped = delta > 0 ? Math.min(ds.bounds.max, startP + 1) : Math.max(ds.bounds.min, startP - 1);
        }
        var finalX = ds.dir === 'H' ? snapped : ds.startGridX;
        var finalY = ds.dir === 'V' ? snapped : ds.startGridY;
        if (self.callbacks.onMoveCommit) self.callbacks.onMoveCommit(ds.id, finalX, finalY);
      }

      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);
    },

    _startLoop: function () {
      var self = this;
      var lastTime = performance.now();

      function tick(now) {
        self.rafId = requestAnimationFrame(tick);
        if (self.paused || self.contextLost) { lastTime = now; return; }
        // Battery-friendly / low-preset frame-rate cap (~30 FPS)
        var minStep = (self.batterySaver || self.quality === 'low') ? 32 : 0;
        if (minStep > 0 && (now - self._lastFrameAt) < minStep) return;
        self._lastFrameAt = now;
        var dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        self.clock += dt;

        // Animate monsoon rain streaks when in Rainy City
        // LIVE 3D Slanted Monsoon Rain Streaks (InstancedMesh) + subtle lightning sheet-flash!
        if (self.rainDrops && self.rainDrops.userData && self.rainDrops.userData.drops && !self.reduceMotion) {
          var rd = self.rainDrops.userData;
          var drops = rd.drops;
          var dummy = rd.dummy;
          for (var ri = 0; ri < drops.length; ri++) {
            var d = drops[ri];
            d.y -= d.speed * dt;
            d.x -= d.speed * 0.22 * dt;
            if (d.y < -0.6) {
              d.y = 11.5 + Math.random() * 2.5;
              d.x = (Math.random() - 0.5) * 18 + 2.0;
              d.z = (Math.random() - 0.5) * 16;
            }
            dummy.position.set(d.x, d.y, d.z);
            dummy.rotation.set(0, 0, -0.22);
            dummy.updateMatrix();
            self.rainDrops.setMatrixAt(ri, dummy.matrix);
          }
          self.rainDrops.instanceMatrix.needsUpdate = true;

          // Subtle monsoon lightning sheet-flash every 5-8s
          rd.lightningTimer -= dt;
          if (rd.lightningTimer <= 0) {
            rd.lightningTimer = 5.0 + Math.random() * 3.5;
            if (self.hemiLight) self.hemiLight.intensity = 2.1;
            var rOv = document.getElementById('rain-overlay');
            if (rOv) {
              rOv.classList.add('lightning');
              setTimeout(function () { if (rOv) rOv.classList.remove('lightning'); }, 130);
            }
          } else if (self.hemiLight && self.hemiLight.intensity > 1.0 && self.currentEnvId === 'rainy_city') {
            self.hemiLight.intensity = Math.max(0.96, self.hemiLight.intensity - dt * 5.2);
          }
        }

        // Forward timer tick to GameManager if running a timed mode!
        if (self.callbacks.onTick) self.callbacks.onTick(dt);

        if (self.orbitMode && self.menuCamPos) {
          var ang = Math.sin(self.clock * 0.26) * 0.22;
          var rx = self.menuCamPos.x * Math.cos(ang) - self.menuCamPos.z * Math.sin(ang);
          var rz = self.menuCamPos.x * Math.sin(ang) + self.menuCamPos.z * Math.cos(ang);
          self.camera.position.set(rx, self.menuCamPos.y, rz);
          self.camera.lookAt(self.menuLookAt);
        } else if (self.shakeTime > 0 && self.baseCamPos) {
          self.shakeTime = Math.max(0, self.shakeTime - dt);
          var mag = self.shakeTime * 0.55;
          self.camera.position.set(self.baseCamPos.x + (Math.random() - 0.5) * mag, self.baseCamPos.y + (Math.random() - 0.5) * mag * 0.5, self.baseCamPos.z);
          if (self.shakeTime === 0) self.camera.position.copy(self.baseCamPos);
          self.camera.lookAt(self.baseLookAt);
        }

        for (var ci = 0; ci < self.clouds.length; ci++) {
          var cl = self.clouds[ci];
          cl.position.x += cl.userData.speed * dt;
          if (cl.position.x > 20) cl.position.x = -20;
        }

        // LIVE World Animations: outer traffic, birds, swaying trees, festival lights & rain ripples!
        if (!self.reduceMotion) {
          for (var aci = 0; aci < self.ambientCars.length; aci++) {
            var ac = self.ambientCars[aci];
            ac.position.x += ac.userData.dir * ac.userData.speed * dt;
            if (ac.position.x > 22) ac.position.x = -22;
            else if (ac.position.x < -22) ac.position.x = 22;
          }
          for (var bi = 0; bi < self.birds.length; bi++) {
            var bd = self.birds[bi];
            bd.position.x += bd.userData.speed * dt;
            if (bd.position.x > 20) bd.position.x = -20;
            var flap = Math.sin(self.clock * 7.5 + bd.userData.phase) * 0.42;
            bd.userData.wL.rotation.z = flap;
            bd.userData.wR.rotation.z = -flap;
          }
          var swayAmp = self.currentEnvId === 'rainy_city' ? 0.085 : 0.032;
          for (var sti = 0; sti < self.swayTrees.length; sti++) {
            var tr = self.swayTrees[sti];
            tr.rotation.z = Math.sin(self.clock * 2.1 + tr.userData.swayPhase) * swayAmp;
          }
          for (var fli = 0; fli < self.festLights.length; fli++) {
            var fl = self.festLights[fli];
            var fs = 0.85 + Math.sin(self.clock * 4.5 + fli * 0.9) * 0.30;
            fl.scale.setScalar(fs);
          }
          for (var rpi = 0; rpi < self.rainRipples.length; rpi++) {
            var rpObj = self.rainRipples[rpi];
            rpObj.userData.t = (rpObj.userData.t + dt * 1.45) % 1;
            var rt = rpObj.userData.t;
            rpObj.scale.set(0.5 + rt * 2.8, 0.5 + rt * 2.8, 1);
            rpObj.material.opacity = (1 - rt) * 0.52;
          }
        }

        var lf = Math.min(1, dt * 18);
        Object.keys(self.vehicleMeshes).forEach(function (id) {
          var entry = self.vehicleMeshes[id];
          var isDragged = self.dragState && self.dragState.id === id;
          var prevX = entry.group.position.x;
          var prevZ = entry.group.position.z;
          if (!isDragged && !(self.exitAnim && id === 'HERO')) {
            if (!self.orbitMode && window.TextureLib) { /* keep smooth lerp */ }
            entry.group.position.x += (entry.targetX - entry.group.position.x) * lf;
            entry.group.position.z += (entry.targetZ - entry.group.position.z) * lf;
          }
          // Live drop-in bounce, wheel rotation, suspension pitch, brake-light flare & lock bob!
          if (entry.dropDelay > 0) {
            entry.dropDelay = Math.max(0, entry.dropDelay - dt);
          } else if (entry.dropY > 0 || Math.abs(entry.dropVel) > 0.01) {
            entry.dropVel -= 24.0 * dt;
            entry.dropY += entry.dropVel * dt;
            if (entry.dropY <= 0) {
              entry.dropY = 0;
              entry.dropVel = Math.abs(entry.dropVel) > 2.2 ? -entry.dropVel * 0.28 : 0;
            }
          }

          var idlePurr = (!self.reduceMotion && (id === 'HERO' || entry.group.userData.isEmergency))
            ? Math.sin(self.clock * 14 + entry.idx) * 0.008 : 0;
          entry.group.position.y += ((entry.baseY + entry.dropY + idlePurr) - entry.group.position.y) * lf;

          var dx = entry.group.position.x - prevX;
          var dz = entry.group.position.z - prevZ;
          var movedDist = (entry.data.dir === 'H') ? dx : dz;
          if (Math.abs(movedDist) > 0.0005) {
            var modelGrp = entry.group.children[0];
            if (modelGrp && modelGrp.userData && modelGrp.userData.wheels) {
              var wArr = modelGrp.userData.wheels;
              for (var wi = 0; wi < wArr.length; wi++) {
                wArr[wi].rotation.z -= movedDist * 4.8;
              }
            }
            if (modelGrp && !self.reduceMotion) {
              var targetPitch = Math.max(-0.055, Math.min(0.055, movedDist * 0.34));
              modelGrp.rotation.z += (targetPitch - modelGrp.rotation.z) * Math.min(1, dt * 14);
            }
          } else {
            var mg = entry.group.children[0];
            if (mg && Math.abs(mg.rotation.z) > 0.0005) {
              mg.rotation.z *= Math.max(0, 1 - dt * 12);
            }
          }

          // Animate squash-and-stretch settle bounce!
          if (entry.squash > 0) {
            entry.squash = Math.max(0, entry.squash - dt * 4.5);
            var sq = Math.sin(entry.squash * Math.PI * 2) * entry.squash * 0.14;
            entry.group.scale.set(1 + sq, 1 - sq * 0.85, 1 + sq * 0.6);
            if (entry.squash === 0) entry.group.scale.set(1, 1, 1);
          }

          // Dynamic brake-light glow + selective bloom flare!
          if (entry.brakeFlash > 0) {
            entry.brakeFlash = Math.max(0, entry.brakeFlash - dt);
            if (entry.group.userData.tailMat) {
              entry.group.userData.tailMat.emissiveIntensity = 1.15 + entry.brakeFlash * 4.2;
            }
            if (entry.group.userData.brakeGlows) {
              var bgArr = entry.group.userData.brakeGlows;
              for (var bgi = 0; bgi < bgArr.length; bgi++) {
                if (bgArr[bgi] && bgArr[bgi].material) {
                  bgArr[bgi].material.opacity = Math.min(1.0, (bgArr[bgi].userData.baseOpacity || 0.55) + entry.brakeFlash * 0.75);
                }
              }
            }
          }

          // Animate floating 3D padlock badge!
          if (entry.lockBadge && entry.lockBadge.userData && entry.lockBadge.userData.lockGrp) {
            var lg = entry.lockBadge.userData.lockGrp;
            lg.position.y = 1.95 + Math.sin(self.clock * 4.2) * 0.12;
            lg.rotation.y = Math.sin(self.clock * 1.8) * 0.35;
            if (entry.lockBadge.userData.ring) {
              var rs = 1.0 + Math.sin(self.clock * 5.0) * 0.05;
              entry.lockBadge.userData.ring.scale.set(rs, rs, 1);
            }
          }
        });

        // Live Moving Elevated Metro Train (Delhi / Mumbai / Metro!)
        if (self.metroTrain && !self.reduceMotion) {
          self.metroTrain.position.x += dt * 5.2;
          if (self.metroTrain.position.x > 22) self.metroTrain.position.x = -22;
        }
        // Animated Traffic Police Constable waving baton!
        if (self.policeCop && self.policeCop.userData && !self.reduceMotion) {
          var isGo = self.signalLights ? (self.signalLights.green.emissiveIntensity > 1.0) : true;
          self.policeCop.userData.batonMat.color.setHex(isGo ? 0x22c55e : 0xef4444);
          self.policeCop.userData.armPivot.rotation.z = isGo
            ? (-2.2 + Math.sin(self.clock * 8.5) * 0.45)
            : (-1.45 + Math.sin(self.clock * 2.5) * 0.12);
        }

        // Spin gleaming 3D collectible road coins!
        for (var rci = 0; rci < self.roadCoins.length; rci++) {
          var rc = self.roadCoins[rci];
          if (rc.userData.collected) continue;
          rc.rotation.x += dt * 3.2;
          rc.position.y = 0.52 + Math.sin(self.clock * 4.5 + rc.userData.phase) * 0.12;
        }

        // Pulse hero car golden floor halo & bobbing chevron beacon for instant target clarity!
        if (self.heroHalo && !self.reduceMotion) {
          self.heroHalo.material.opacity = 0.42 + Math.sin(self.clock * 4.5) * 0.16;
        }
        if (self.heroBeacon && !self.reduceMotion) {
          self.heroBeacon.position.y = 1.56 + Math.sin(self.clock * 5.2) * 0.16;
          self.heroBeacon.rotation.y += dt * 2.4;
        }

        // Expanding soundwave / unlock rings
        for (var rIdx = self.rings.length - 1; rIdx >= 0; rIdx--) {
          var rg = self.rings[rIdx];
          rg.userData.life -= dt;
          var rp = 1 - Math.max(0, rg.userData.life / rg.userData.maxLife);
          var sc = 0.6 + rp * rg.userData.maxScale;
          rg.scale.set(sc, sc, 1);
          rg.material.opacity = (1 - rp) * 0.85;
          if (rg.userData.life <= 0) {
            self.fxGroup.remove(rg);
            rg.geometry.dispose();
            rg.material.dispose();
            self.rings.splice(rIdx, 1);
          }
        }

        var flash = Math.sin(self.clock * 11) > 0;
        for (var li = 0; li < self.lightbars.length; li++) {
          var lb = self.lightbars[li];
          lb.red.emissiveIntensity = flash ? 2.2 : 0.15;
          lb.blue.emissiveIntensity = flash ? 0.15 : 2.2;
          if (lb.redGlow && lb.redGlow.material) lb.redGlow.material.opacity = flash ? 0.88 : 0.08;
          if (lb.blueGlow && lb.blueGlow.material) lb.blueGlow.material.opacity = flash ? 0.08 : 0.88;
        }
        for (var shi = 0; shi < self.strobeHalos.length; shi++) {
          self.strobeHalos[shi].color.setHex(flash ? 0xef4444 : 0x3b82f6);
          self.strobeHalos[shi].opacity = 0.22 + Math.abs(Math.sin(self.clock * 11)) * 0.14;
        }

        if (self.exitArrowMesh) {
          self.exitArrowMesh.children.forEach(function (c, idx) {
            var pulse = (Math.sin(self.clock * 5.2 - idx * 0.9) + 1) * 0.5;
            c.position.y = 0.06 + pulse * 0.08;
          });
        }
        if (self.hintArrow) {
          var ud = self.hintArrow.userData;
          var t = (self.clock * 1.18) % 1;
          self.hintArrow.position.x = ud.fromX + (ud.toX - ud.fromX) * t;
          self.hintArrow.position.z = ud.fromZ + (ud.toZ - ud.fromZ) * t;
          self.hintArrow.position.y = 1.85 + Math.sin(self.clock * 6) * 0.18;
        }
        // Smooth animated Phatak (Indian Railway Crossing Boom Barrier!)
        if (self.boomArm && !self.exitAnim) {
          var targetBoom = (!self.hasPhatak || self.phatakOpen) ? (-Math.PI / 2.25) : -0.04;
          self.boomArm.rotation.x += (targetBoom - self.boomArm.rotation.x) * Math.min(1, dt * 8);
        }

        // Animate Crane Lift flying vehicle straight up off the board!
        for (var lvi = self.liftingVehicles.length - 1; lvi >= 0; lvi--) {
          var lv = self.liftingVehicles[lvi];
          lv.elapsed += dt;
          lv.group.position.y = lv.startY + lv.elapsed * lv.elapsed * 14.0;
          lv.group.rotation.y += dt * 4.5;
          var scLift = Math.max(0.01, 1 - lv.elapsed * 1.15);
          lv.group.scale.setScalar(scLift);
          if (lv.elapsed >= 0.85) {
            self.vehicleGroup.remove(lv.group);
            self.liftingVehicles.splice(lvi, 1);
          }
        }

        if (self.exitAnim) {
          self.exitAnim.elapsed += dt;
          if (self.boomArm) self.boomArm.rotation.x += (-Math.PI / 2.2 - self.boomArm.rotation.x) * Math.min(1, dt * 8);
          var p = Math.min(1, self.exitAnim.elapsed / 1.0);
          var hero = self.vehicleMeshes['HERO'];
          if (hero) {
            var prevHX = hero.group.position.x;
            hero.group.position.x = self.exitAnim.startX + (self.exitAnim.endX - self.exitAnim.startX) * (p * p);
            if (!self.reduceMotion && Math.random() < 0.72) {
              // Turbo orange/cyan exhaust flame stream blasting behind escaping car!
              self.spawnBurst(prevHX - 1.05, 0.34, hero.group.position.z, Math.random() > 0.4 ? 0xf97316 : 0xfde047, 2);
              self.spawnBurst(prevHX - 1.25, 0.28, hero.group.position.z, 0x38bdf8, 1);
            }
          }
          if (p >= 1) { var cb = self.exitAnim.onComplete; self.exitAnim = null; if (cb) cb(); }
        }
        for (var pi = self.particles.length - 1; pi >= 0; pi--) {
          var pm = self.particles[pi];
          pm.userData.life -= dt; pm.userData.vy -= 9.8 * dt;
          pm.position.x += pm.userData.vx * dt; pm.position.y += pm.userData.vy * dt; pm.position.z += pm.userData.vz * dt;
          pm.rotation.x += dt * 4.5; pm.rotation.y += dt * 5.2;
          if (pm.userData.life <= 0) { self.fxGroup.remove(pm); pm.material.dispose(); self.particles.splice(pi, 1); }
        }
        self.renderer.render(self.scene, self.camera);

        // Adaptive WebView 60 FPS safeguard: softly shed heavy volumetric cones & lower DPR if sustained < 32 FPS
        if (!self.autoScaledDown && !self.batterySaver && self.quality !== 'low' && self.clock > 2.0 && dt > 0 && dt < 0.25) {
          self._fpsSamples.push(1 / dt);
          self._fpsCheckAcc += dt;
          if (self._fpsCheckAcc >= 2.5 && self._fpsSamples.length >= 20) {
            var fpsSum = 0;
            for (var fi = 0; fi < self._fpsSamples.length; fi++) fpsSum += self._fpsSamples[fi];
            var avgFps = fpsSum / self._fpsSamples.length;
            self._fpsSamples = [];
            self._fpsCheckAcc = 0;
            if (avgFps < 32) {
              self.autoScaledDown = true;
              for (var vci = 0; vci < self.volumetricCones.length; vci++) {
                if (self.volumetricCones[vci]) self.volumetricCones[vci].visible = false;
              }
              for (var bsi = 0; bsi < self.bloomSprites.length; bsi++) {
                var bsp = self.bloomSprites[bsi];
                if (bsp && bsp.material && bsp.userData) {
                  bsp.material.opacity = (bsp.userData.baseOpacity || 0.65) * 0.52;
                }
              }
              if (self.renderer) self.renderer.setPixelRatio(1.0);
            }
          }
        }
      }
      this.rafId = requestAnimationFrame(tick);
    }
  };

  root.Scene3D = Scene3D;
})(typeof window !== 'undefined' ? window : globalThis);
