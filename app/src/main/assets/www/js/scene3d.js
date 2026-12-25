/* Bharat Traffic Escape - Upgraded Vibrant Stylized Low-Poly 3D Engine */
(function (root) {
  'use strict';

  var CELL = 1.22;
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

  function makeAsphaltTexture(envId) {
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    var ctx = c.getContext('2d');
    // Brighter, cleaner modern mobile-game slate asphalt (not gloomy black!)
    var base = envId === 'metro_city' ? '#475569' : (envId === 'highway' ? '#4b5563' : '#525b68');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);

    // Soft alternating checkerboard tint so players can read grid cells INSTANTLY!
    var step = 512 / GRID;
    for (var r = 0; r < GRID; r++) {
      for (var col = 0; col < GRID; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.06)';
        ctx.fillRect(col * step, r * step, step, step);
      }
    }

    // Highlight the EXIT lane (row 2) subtly with golden/emerald runway tint!
    var exitTop = 2 * step;
    ctx.fillStyle = envId === 'metro_city' ? 'rgba(56,189,248,0.14)' : 'rgba(251,191,36,0.14)';
    ctx.fillRect(0, exitTop, 512, step);

    // Subtle aggregate grain
    for (var i = 0; i < 2400; i++) {
      var x = Math.random() * 512;
      var y = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(x, y, 2, 2);
    }

    // Crisp subtle lane grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2;
    for (var k = 0; k <= GRID; k++) {
      ctx.beginPath(); ctx.moveTo(k * step, 0); ctx.lineTo(k * step, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, k * step); ctx.lineTo(512, k * step); ctx.stroke();
    }

    // Crisp dashed gold centerline on Exit Row
    var ey = (2 + 0.5) * step;
    ctx.strokeStyle = envId === 'metro_city' ? '#7dd3fc' : '#fde047';
    ctx.lineWidth = 6;
    ctx.setLineDash([20, 16]);
    ctx.beginPath(); ctx.moveTo(12, ey); ctx.lineTo(468, ey); ctx.stroke();
    ctx.setLineDash([]);

    // Forward chevron arrows painted subtly inside exit lane
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    for (var ax = 68; ax < 440; ax += 90) {
      ctx.beginPath();
      ctx.moveTo(ax, ey - 16); ctx.lineTo(ax + 16, ey); ctx.lineTo(ax, ey + 16);
      ctx.lineTo(ax + 10, ey + 16); ctx.lineTo(ax + 26, ey); ctx.lineTo(ax + 10, ey - 16);
      ctx.closePath();
      ctx.fill();
    }

    // Bright Zebra crossing before EXIT gate
    ctx.fillStyle = '#ffffff';
    for (var z = 0; z < 4; z++) {
      ctx.fillRect(512 - 26, exitTop + 8 + z * ((step - 16) / 4) + 3, 20, 12);
    }

    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSkyTexture(topHex, midHex, bottomHex) {
    var c = document.createElement('canvas');
    c.width = 64;
    c.height = 256;
    var ctx = c.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#' + topHex.toString(16).padStart(6, '0'));
    g.addColorStop(0.55, '#' + midHex.toString(16).padStart(6, '0'));
    g.addColorStop(1, '#' + bottomHex.toString(16).padStart(6, '0'));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 256);
    var tex = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeBuildingWindowTexture(baseColor, isGlass) {
    var c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#' + baseColor.toString(16).padStart(6, '0');
    ctx.fillRect(0, 0, 128, 256);

    var gr = ctx.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, 'rgba(255,255,255,0.22)');
    gr.addColorStop(1, 'rgba(15,23,42,0.12)');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, 128, 256);

    // Painted trim band
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(0, 122, 128, 6);

    for (var r = 0; r < 7; r++) {
      for (var col = 0; col < 3; col++) {
        var x = 16 + col * 36;
        var y = 18 + r * 32;
        if (isGlass) {
          ctx.fillStyle = (r + col) % 3 === 0 ? '#e0f2fe' : '#7dd3fc';
          ctx.fillRect(x, y, 22, 20);
          ctx.fillStyle = 'rgba(255,255,255,0.38)';
          ctx.fillRect(x + 2, y + 2, 6, 16);
        } else {
          // Warm Indian arched-style window frame
          ctx.fillStyle = '#fffbeb';
          ctx.fillRect(x - 2, y - 2, 24, 22);
          ctx.fillStyle = (r + col) % 4 === 0 ? '#fde68a' : '#334155';
          ctx.fillRect(x, y, 20, 18);
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          ctx.fillRect(x + 2, y + 2, 5, 14);
        }
      }
    }
    var tex = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSignTexture(text, bg, fg, border) {
    var c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    var ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 96);
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, 246, 86);
    }
    ctx.fillStyle = fg;
    ctx.font = (text.length > 7 ? '900 32px' : '900 44px') + ' system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 50);
    var tex = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeContactShadowTexture() {
    var c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    var ctx = c.getContext('2d');
    var g = ctx.createRadialGradient(32, 32, 6, 32, 32, 30);
    g.addColorStop(0, 'rgba(15,23,42,0.48)');
    g.addColorStop(0.65, 'rgba(15,23,42,0.22)');
    g.addColorStop(1, 'rgba(15,23,42,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  function glossyMat(color, rough, metal) {
    return new THREE.MeshStandardMaterial({
      color: color,
      roughness: rough !== undefined ? rough : 0.30,
      metalness: metal !== undefined ? metal : 0.16
    });
  }

  var sharedShadowTex = null;

  var ENV_PALETTES = {
    indian_city: {
      skyTop: 0x1d8cf8, skyMid: 0x70c7ff, skyBottom: 0xfff1cc,
      fogColor: 0xffe8bf,
      groundColor: 0x78c679, // lush sunny park green grass!
      plazaColor: 0xf4e4c1,  // warm sandstone plaza
      buildingColors: [0xf97316, 0xfbbf24, 0xf43f5e, 0x06b6d4, 0xfb923c, 0xa855f7]
    },
    metro_city: {
      skyTop: 0x0ea5e9, skyMid: 0x7dd3fc, skyBottom: 0xe0f2fe,
      fogColor: 0xdbeafe,
      groundColor: 0x6ee7b7, // manicured metro park lawn
      plazaColor: 0xe2e8f0,
      buildingColors: [0x38bdf8, 0x6366f1, 0x0284c7, 0x64748b, 0x0ea5e9, 0x334155]
    },
    highway: {
      skyTop: 0x3730a3, skyMid: 0xf97316, skyBottom: 0xfde047,
      fogColor: 0xfecba1,
      groundColor: 0xd9b372, // warm golden highway earth
      plazaColor: 0xe7d8bd,
      buildingColors: [0xf59e0b, 0xea580c, 0x0d9488, 0xb45309, 0x475569, 0xdc2626]
    }
  };

  var Scene3D = {
    container: null,
    renderer: null,
    scene: null,
    camera: null,
    boardGroup: null,
    envGroup: null,
    cloudsGroup: null,
    vehicleGroup: null,
    guideGroup: null,
    fxGroup: null,
    hintGroup: null,
    boomArm: null,
    exitArrowMesh: null,
    lightbars: [],
    vehicleMeshes: {},
    particles: [],
    clouds: [],
    currentEnvId: null,
    quality: 'balanced',
    rafId: null,
    clock: 0,
    paused: false,
    orbitMode: true,
    exitAnim: null,
    shakeTime: 0,
    dragState: null,
    raycaster: null,
    groundPlane: null,
    callbacks: {},
    heroSkin: null,
    _initialized: false,

    init: function (container, callbacks, quality) {
      this.container = container;
      this.callbacks = callbacks || {};
      this.quality = quality || 'balanced';
      if (this._initialized) return;

      var preset = GameConfig.GRAPHICS_PRESETS[this.quality] || GameConfig.GRAPHICS_PRESETS.balanced;
      this.scene = new THREE.Scene();

      var w = Math.max(320, container.clientWidth || window.innerWidth);
      var h = Math.max(400, container.clientHeight || window.innerHeight);

      this.camera = new THREE.PerspectiveCamera(36, w / h, 0.5, 180);

      this.renderer = new THREE.WebGLRenderer({
        antialias: preset.antialias,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
      this.renderer.setSize(w, h);
      this.renderer.shadowMap.enabled = preset.shadows;
      if (preset.shadows) this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      if (THREE.SRGBColorSpace) this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.18;

      container.innerHTML = '';
      this.renderer.domElement.style.touchAction = 'none';
      this.renderer.domElement.style.display = 'block';
      container.appendChild(this.renderer.domElement);

      sharedShadowTex = makeContactShadowTexture();

      this.envGroup = new THREE.Group();
      this.cloudsGroup = new THREE.Group();
      this.boardGroup = new THREE.Group();
      this.guideGroup = new THREE.Group();
      this.vehicleGroup = new THREE.Group();
      this.hintGroup = new THREE.Group();
      this.fxGroup = new THREE.Group();
      this.scene.add(
        this.envGroup, this.cloudsGroup, this.boardGroup,
        this.guideGroup, this.vehicleGroup, this.hintGroup, this.fxGroup
      );

      // Bright joyful three-point stylized daylight lighting
      this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 0.98);
      this.scene.add(this.hemiLight);

      this.sunLight = new THREE.DirectionalLight(0xfff8dc, 1.35);
      this.sunLight.position.set(10, 18, 12);
      this.sunLight.castShadow = preset.shadows;
      this.sunLight.shadow.mapSize.width = 1024;
      this.sunLight.shadow.mapSize.height = 1024;
      this.sunLight.shadow.camera.near = 2;
      this.sunLight.shadow.camera.far = 55;
      var sc = 11;
      this.sunLight.shadow.camera.left = -sc;
      this.sunLight.shadow.camera.right = sc;
      this.sunLight.shadow.camera.top = sc;
      this.sunLight.shadow.camera.bottom = -sc;
      this.sunLight.shadow.bias = -0.0005;
      this.scene.add(this.sunLight);

      this.rimLight = new THREE.DirectionalLight(0xe0f2fe, 0.55);
      this.rimLight.position.set(-11, 10, -8);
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
      this.quality = GameConfig.GRAPHICS_PRESETS[quality] ? quality : 'balanced';
      if (!this.renderer) return;
      var preset = GameConfig.GRAPHICS_PRESETS[this.quality];
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
      this.renderer.shadowMap.enabled = preset.shadows;
      if (this.sunLight) this.sunLight.castShadow = preset.shadows;
      this._onResize();
    },

    _updateCameraForAspect: function (aspect) {
      var fovRad = (36 * Math.PI) / 180;
      var tanHalf = Math.tan(fovRad / 2);
      var requiredWidth = 10.6;
      var requiredHeight = 13.0;
      var distForW = (requiredWidth / 2) / (tanHalf * Math.max(0.36, aspect));
      var distForH = (requiredHeight / 2) / tanHalf;
      var dist = Math.max(distForW, distForH);

      if (this.orbitMode) {
        // Dramatic low-angle showcase showing sky, clouds, colorful city skyline & cars!
        this.menuLookAt = new THREE.Vector3(0.45, 0.3, -0.5);
        this.menuCamPos = new THREE.Vector3(-4.2, dist * 0.42, dist * 0.68);
        this.camera.position.copy(this.menuCamPos);
        this.camera.lookAt(this.menuLookAt);
      } else {
        // Crisp playable isometric view: full 6x6 board + curbs + readable EXIT arch!
        this.baseLookAt = new THREE.Vector3(0.55, 0.0, 0.0);
        this.baseCamPos = new THREE.Vector3(
          this.baseLookAt.x - dist * 0.06,
          dist * 0.72,
          dist * 0.64
        );
        this.camera.position.copy(this.baseCamPos);
        this.camera.lookAt(this.baseLookAt);
      }
      this.baseLookAt = this.baseLookAt || new THREE.Vector3(0.55, 0.0, 0.0);
      this.baseCamPos = this.baseCamPos || new THREE.Vector3(0.0, dist * 0.72, dist * 0.64);
      this.menuLookAt = this.menuLookAt || new THREE.Vector3(0.45, 0.3, -0.5);
      this.menuCamPos = this.menuCamPos || new THREE.Vector3(-4.2, dist * 0.42, dist * 0.68);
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

    setPaused: function (paused) {
      this.paused = !!paused;
    },

    setOrbitMode: function (orbit) {
      this.orbitMode = !!orbit;
      var w = Math.max(320, (this.container && this.container.clientWidth) || window.innerWidth);
      var h = Math.max(400, (this.container && this.container.clientHeight) || window.innerHeight);
      this._updateCameraForAspect(w / h);
    },

    _clearGroup: function (group) {
      while (group.children.length > 0) {
        var child = group.children[0];
        child.traverse(function (node) {
          if (node.geometry && typeof node.geometry.dispose === 'function') node.geometry.dispose();
          if (node.material) {
            var mats = Array.isArray(node.material) ? node.material : [node.material];
            mats.forEach(function (m) {
              if (m && m.map && m.map !== sharedShadowTex && typeof m.map.dispose === 'function') m.map.dispose();
              if (m && typeof m.dispose === 'function') m.dispose();
            });
          }
        });
        group.remove(child);
      }
    },

    _buildClouds: function () {
      this._clearGroup(this.cloudsGroup);
      this.clouds = [];
      var cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
      for (var i = 0; i < 6; i++) {
        var g = new THREE.Group();
        var s1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 1), cloudMat);
        var s2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), cloudMat);
        s2.position.set(0.85, -0.1, 0);
        var s3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 1), cloudMat);
        s3.position.set(-0.78, -0.12, 0.1);
        g.add(s1, s2, s3);
        g.position.set(-14 + i * 5.8, 7.2 + (i % 3) * 1.4, -10 - (i % 2) * 3.5);
        g.scale.set(1.2, 0.65, 0.85);
        g.userData = { speed: 0.35 + (i % 3) * 0.14 };
        this.cloudsGroup.add(g);
        this.clouds.push(g);
      }
    },

    setEnvironment: function (envId) {
      var env = GameConfig.ENVIRONMENTS[envId] || GameConfig.ENVIRONMENTS.indian_city;
      var pal = ENV_PALETTES[env.id] || ENV_PALETTES.indian_city;
      this.currentEnvId = env.id;

      if (this.scene.background && typeof this.scene.background.dispose === 'function') {
        this.scene.background.dispose();
      }
      this.scene.background = makeSkyTexture(pal.skyTop, pal.skyMid, pal.skyBottom);
      this.scene.fog = new THREE.Fog(pal.fogColor, 36, 92);

      this.hemiLight.color.setHex(env.id === 'highway' ? 0xffe4b5 : 0xffffff);
      this.hemiLight.groundColor.setHex(env.id === 'metro_city' ? 0x94a3b8 : 0x7c8d6a);
      this.hemiLight.intensity = 1.0;
      this.sunLight.color.setHex(env.id === 'highway' ? 0xffc680 : 0xfff8dc);
      this.sunLight.intensity = 1.38;
      this.sunLight.position.set(env.sunPos[0], env.sunPos[1] + 2, env.sunPos[2]);

      this._buildBoard(env, pal);
      this._buildEnvironmentProps(env, pal);
    },

    _buildBoard: function (env, pal) {
      this._clearGroup(this.boardGroup);
      var boardW = GRID * CELL;

      // Lush expansive ground lawn / terrain
      var outer = new THREE.Mesh(
        new THREE.PlaneGeometry(130, 130),
        new THREE.MeshStandardMaterial({ color: pal.groundColor, roughness: 0.95, metalness: 0.0 })
      );
      outer.rotation.x = -Math.PI / 2;
      outer.position.y = -0.26;
      outer.receiveShadow = true;
      this.boardGroup.add(outer);

      // Raised sunlit plaza sidewalk slab
      var apronW = boardW + 1.4;
      var apron = new THREE.Mesh(
        new THREE.BoxGeometry(apronW, 0.28, apronW),
        glossyMat(pal.plazaColor, 0.85, 0.02)
      );
      apron.position.y = -0.16;
      apron.receiveShadow = true;
      this.boardGroup.add(apron);

      // Crisp 6x6 Asphalt Road Board
      var roadMat = new THREE.MeshStandardMaterial({
        map: makeAsphaltTexture(env.id),
        roughness: 0.82,
        metalness: 0.05
      });
      var road = new THREE.Mesh(new THREE.BoxGeometry(boardW, 0.08, boardW), roadMat);
      road.position.y = -0.02;
      road.receiveShadow = true;
      this.boardGroup.add(road);

      // Bright Exit Extension Highway Lane
      var exitRowZ = (2 + 0.5) * CELL - HALF;
      var exitLane = new THREE.Mesh(
        new THREE.BoxGeometry(8.2, 0.08, CELL * 0.96),
        glossyMat(0x475569, 0.8, 0.05)
      );
      exitLane.position.set(HALF + 4.1, -0.025, exitRowZ);
      exitLane.receiveShadow = true;
      this.boardGroup.add(exitLane);

      // Animated Glowing Emerald Exit Chevron Carpet
      var arrowGeo = new THREE.ConeGeometry(0.32, 0.56, 3);
      var arrowMat = new THREE.MeshStandardMaterial({
        color: 0x4ade80,
        emissive: 0x16a34a,
        emissiveIntensity: 0.8,
        roughness: 0.25
      });
      var arrowGroup = new THREE.Group();
      for (var ai = 0; ai < 3; ai++) {
        var ar = new THREE.Mesh(arrowGeo, arrowMat);
        ar.rotation.z = -Math.PI / 2;
        ar.rotation.y = Math.PI / 2;
        ar.scale.set(0.95, 1, 0.28);
        ar.position.set(HALF + 0.72 + ai * 0.65, 0.06, exitRowZ);
        arrowGroup.add(ar);
      }
      this.exitArrowMesh = arrowGroup;
      this.boardGroup.add(arrowGroup);

      // Alternating bright Indian painted curbs around all sides (EXIT row open!)
      var matA = glossyMat(env.curbA, 0.55, 0.05);
      var matB = glossyMat(env.id === 'indian_city' ? 0xf8fafc : env.curbB, 0.55, 0.05);
      var segLen = CELL / 2;
      var curbH = 0.2;
      var curbT = 0.24;

      for (var i = 0; i < GRID * 2; i++) {
        var m = i % 2 === 0 ? matA : matB;
        var pos = -HALF + segLen * (i + 0.5);

        var cTop = new THREE.Mesh(new THREE.BoxGeometry(segLen, curbH, curbT), m);
        cTop.position.set(pos, curbH / 2, -HALF - curbT / 2);
        cTop.castShadow = true; cTop.receiveShadow = true;
        this.boardGroup.add(cTop);

        var cBot = new THREE.Mesh(new THREE.BoxGeometry(segLen, curbH, curbT), m);
        cBot.position.set(pos, curbH / 2, HALF + curbT / 2);
        cBot.castShadow = true; cBot.receiveShadow = true;
        this.boardGroup.add(cBot);

        var cLeft = new THREE.Mesh(new THREE.BoxGeometry(curbT, curbH, segLen), m);
        cLeft.position.set(-HALF - curbT / 2, curbH / 2, pos);
        cLeft.castShadow = true; cLeft.receiveShadow = true;
        this.boardGroup.add(cLeft);

        if (i !== 4 && i !== 5) {
          var cRight = new THREE.Mesh(new THREE.BoxGeometry(curbT, curbH, segLen), m);
          cRight.position.set(HALF + curbT / 2, curbH / 2, pos);
          cRight.castShadow = true; cRight.receiveShadow = true;
          this.boardGroup.add(cRight);
        }
      }

      // Prominent Angled EXIT Archway & Signboard (facing player camera clearly!)
      var pillarMat = glossyMat(0xf59e0b, 0.35, 0.25);
      var p1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.15, 0.28), pillarMat);
      p1.position.set(HALF + 0.38, 1.05, exitRowZ - CELL * 0.58);
      p1.castShadow = true;
      var p2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.15, 0.28), pillarMat);
      p2.position.set(HALF + 0.38, 1.05, exitRowZ + CELL * 0.58);
      p2.castShadow = true;
      this.boardGroup.add(p1, p2);

      // Bold glowing EXIT sign angled toward the player so "EXIT →" is 100% readable!
      var signTex = makeSignTexture('EXIT →', '#16a34a', '#ffffff', '#fde047');
      var signMat = new THREE.MeshStandardMaterial({
        map: signTex, emissive: 0x16a34a, emissiveIntensity: 0.35, roughness: 0.3
      });
      var signBoard = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.62, 0.18), [
        glossyMat(0x14532d), glossyMat(0x14532d),
        glossyMat(0x14532d), glossyMat(0x14532d),
        signMat, signMat
      ]);
      signBoard.position.set(HALF + 0.56, 2.28, exitRowZ);
      signBoard.rotation.y = -0.1;
      signBoard.castShadow = true;
      this.boardGroup.add(signBoard);

      // Hinged Boom Barrier arm
      var pivot = new THREE.Group();
      pivot.position.set(HALF + 0.38, 0.72, exitRowZ - CELL * 0.5);
      var armMatW = glossyMat(0xffffff, 0.3);
      var armMatR = glossyMat(0xef4444, 0.3);
      for (var bi = 0; bi < 4; bi++) {
        var seg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, CELL * 0.26), bi % 2 === 0 ? armMatR : armMatW);
        seg.position.set(0, 0, CELL * 0.13 + bi * CELL * 0.26);
        pivot.add(seg);
      }
      pivot.rotation.x = -0.05;
      this.boomArm = pivot;
      this.boardGroup.add(pivot);
    },

    _addTree: function (x, z, style, scale) {
      var g = new THREE.Group();
      var trunkH = style === 'palm' ? 1.55 : 0.76;
      var trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.16, trunkH, 7),
        glossyMat(0x8d5524, 0.88, 0.0)
      );
      trunk.position.y = trunkH / 2;
      trunk.castShadow = true;
      g.add(trunk);

      if (style === 'palm') {
        var leafMat = glossyMat(0x22c55e, 0.65, 0.0);
        for (var i = 0; i < 6; i++) {
          var leaf = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.82), leafMat);
          leaf.position.y = trunkH + 0.05;
          leaf.rotation.y = (i / 6) * Math.PI * 2;
          leaf.rotation.x = 0.3;
          leaf.translateZ(0.36);
          leaf.castShadow = true;
          g.add(leaf);
        }
      } else if (style === 'eucalyptus') {
        var c1 = new THREE.Mesh(new THREE.ConeGeometry(0.52, 1.4, 7), glossyMat(0x65a30d, 0.7));
        c1.position.y = trunkH + 0.65; c1.castShadow = true;
        var c2 = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.0, 7), glossyMat(0x84cc16, 0.7));
        c2.position.y = trunkH + 1.25; c2.castShadow = true;
        g.add(c1, c2);
      } else {
        var cMain = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), glossyMat(0x22c55e, 0.7));
        cMain.position.y = trunkH + 0.4; cMain.castShadow = true;
        var cSide = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), glossyMat(0x4ade80, 0.7));
        cSide.position.set(0.34, trunkH + 0.28, 0.14); cSide.castShadow = true;
        g.add(cMain, cSide);
      }

      g.position.set(x, -0.1, z);
      g.scale.setScalar(scale || 1);
      this.envGroup.add(g);
    },

    _addBuilding: function (x, z, w, h, d, color, isGlass, addAwning) {
      var g = new THREE.Group();
      var tex = makeBuildingWindowTexture(color, isGlass);
      var wallMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: isGlass ? 0.2 : 0.62,
        metalness: isGlass ? 0.4 : 0.05
      });
      var roofMat = glossyMat(color, 0.5, 0.1);
      var body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [wallMat, wallMat, roofMat, roofMat, wallMat, wallMat]);
      body.position.y = h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      // Decorative cream parapet trim + Indian rooftop water tank!
      var trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.16, d + 0.12), glossyMat(0xfffbeb, 0.55));
      trim.position.y = h + 0.06;
      g.add(trim);

      if (!isGlass) {
        var tank = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.42, 10), glossyMat(0x0f172a, 0.5));
        tank.position.set(w * 0.24, h + 0.32, -d * 0.2);
        g.add(tank);
      }

      if (addAwning) {
        var awnColors = [0xfef08a, 0x0ea5e9, 0xf97316, 0x10b981];
        var ac = awnColors[Math.abs(Math.round(x * 2 + z * 3)) % awnColors.length];
        var awning = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.12, 0.58), glossyMat(ac, 0.5));
        awning.position.set(0, 0.88, d / 2 + 0.25);
        awning.rotation.x = 0.26;
        g.add(awning);
      }

      g.position.set(x, -0.14, z);
      this.envGroup.add(g);
    },

    _buildEnvironmentProps: function (env, pal) {
      this._clearGroup(this.envGroup);
      var c = pal.buildingColors;

      if (env.id === 'indian_city') {
        this._addBuilding(-3.2, -6.1, 2.3, 3.2, 1.9, c[0], false, true);
        this._addBuilding(-0.5, -6.3, 2.4, 4.1, 2.0, c[1], false, true);
        this._addBuilding(2.3, -6.0, 2.3, 3.0, 1.9, c[2], false, true);
        this._addBuilding(5.1, -6.2, 2.2, 3.7, 1.9, c[3], false, true);
        this._addBuilding(-6.2, -2.5, 2.0, 3.4, 2.2, c[4], false, true);
        this._addBuilding(-6.3, 0.6, 2.0, 2.7, 2.2, c[5], false, true);
        this._addBuilding(-6.0, 3.5, 2.0, 3.2, 2.1, c[1], false, true);

        // Festive Marigold & Neem plaza trees
        this._addTree(-4.8, -4.8, 'banyan', 1.18);
        this._addTree(5.4, 4.1, 'banyan', 1.18);
        this._addTree(-4.6, 5.2, 'banyan', 1.0);
        this._addTree(1.0, -4.6, 'banyan', 0.84);
        this._addTree(3.8, -4.7, 'banyan', 0.9);
        this._addTree(6.2, -1.6, 'banyan', 0.95);

        // Chai Stall with striped umbrella canopy
        var stall = new THREE.Group();
        var counter = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.7, 0.75), glossyMat(0xb45309, 0.7));
        counter.position.y = 0.35;
        var roof = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 1.05), glossyMat(0xfacc15, 0.45));
        roof.position.y = 1.32; roof.rotation.x = 0.18;
        stall.add(counter, roof);
        stall.position.set(5.1, -0.1, -4.6);
        this.envGroup.add(stall);
      } else if (env.id === 'metro_city') {
        this._addBuilding(-3.4, -6.5, 2.5, 6.4, 2.2, c[0], true, false);
        this._addBuilding(-0.3, -6.8, 2.8, 8.2, 2.3, c[1], true, false);
        this._addBuilding(3.0, -6.4, 2.4, 5.8, 2.1, c[2], true, false);
        this._addBuilding(-6.4, -2.8, 2.2, 6.0, 2.4, c[3], true, false);
        this._addBuilding(-6.3, 0.8, 2.1, 4.8, 2.2, c[4], true, false);

        var beam = new THREE.Mesh(new THREE.BoxGeometry(28, 0.66, 1.4), glossyMat(0xf1f5f9, 0.45));
        beam.position.set(0, 3.25, -4.9);
        var accent = new THREE.Mesh(new THREE.BoxGeometry(28, 0.18, 1.48), glossyMat(0x0ea5e9, 0.3));
        accent.position.set(0, 3.05, -4.9);
        this.envGroup.add(beam, accent);
        for (var px = -9; px <= 9; px += 4.5) {
          var pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 3.25, 10), glossyMat(0xe2e8f0, 0.6));
          pillar.position.set(px, 1.5, -4.9);
          this.envGroup.add(pillar);
        }
        this._addTree(-4.8, -4.4, 'palm', 1.08);
        this._addTree(5.0, -4.2, 'palm', 1.12);
        this._addTree(5.4, 4.1, 'palm', 1.15);
        this._addTree(-4.7, 4.9, 'palm', 1.0);
      } else {
        this._addBuilding(-5.0, -7.2, 2.8, 2.9, 2.0, c[0], false, false);
        this._addBuilding(2.6, -7.4, 3.2, 2.4, 1.9, c[2], false, false);

        var gMat = glossyMat(0x94a3b8, 0.4, 0.55);
        var gp1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.8, 0.3), gMat); gp1.position.set(-4.8, 1.8, -4.8);
        var gp2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.8, 0.3), gMat); gp2.position.set(4.8, 1.8, -4.8);
        var gBar = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.28, 0.28), gMat); gBar.position.set(0, 3.55, -4.8);
        var nhSign = new THREE.Mesh(
          new THREE.BoxGeometry(4.2, 1.08, 0.16),
          new THREE.MeshStandardMaterial({ map: makeSignTexture('NH-48 → EXIT', '#065f46', '#ffffff', '#fde047'), roughness: 0.35 })
        );
        nhSign.position.set(0, 3.55, -4.64);
        this.envGroup.add(gp1, gp2, gBar, nhSign);

        var rail = new THREE.Mesh(new THREE.BoxGeometry(11, 0.24, 0.14), glossyMat(0xf8fafc, 0.4));
        rail.position.set(0, 0.28, -4.25);
        this.envGroup.add(rail);

        this._addTree(-6.2, -2.5, 'eucalyptus', 1.2);
        this._addTree(-6.1, 1.5, 'eucalyptus', 1.1);
        this._addTree(5.6, -3.7, 'eucalyptus', 1.05);
        this._addTree(5.8, 3.9, 'eucalyptus', 1.22);
        this._addTree(-4.6, 5.1, 'eucalyptus', 1.0);
      }
    },

    _addContactShadow: function (group, lenWorld, widthWorld) {
      if (!sharedShadowTex) return;
      var sh = new THREE.Mesh(
        new THREE.PlaneGeometry(lenWorld + 0.35, widthWorld + 0.35),
        new THREE.MeshBasicMaterial({ map: sharedShadowTex, transparent: true, depthWrite: false })
      );
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.015;
      group.add(sh);
    },

    _addWheels: function (group, lenWorld, widthWorld, radius, axleInset) {
      var wheelGeo = new THREE.CylinderGeometry(radius, radius, 0.18, 12);
      var wheelMat = glossyMat(0x1f2937, 0.85, 0.05);
      var hubMat = glossyMat(0xf8fafc, 0.25, 0.65);
      var hubGeo = new THREE.CylinderGeometry(radius * 0.5, radius * 0.5, 0.2, 8);
      var xs = [-lenWorld / 2 + axleInset, lenWorld / 2 - axleInset];
      var zs = [-widthWorld / 2 + 0.04, widthWorld / 2 - 0.04];
      for (var i = 0; i < xs.length; i++) {
        for (var j = 0; j < zs.length; j++) {
          var w = new THREE.Mesh(wheelGeo, wheelMat);
          w.rotation.x = Math.PI / 2;
          w.position.set(xs[i], radius, zs[j]);
          var h = new THREE.Mesh(hubGeo, hubMat);
          h.rotation.x = Math.PI / 2;
          h.position.set(xs[i], radius, zs[j]);
          group.add(w, h);
        }
      }
    },

    _buildVehicleMesh: function (v, heroSkin) {
      var root = new THREE.Group();
      var model = new THREE.Group();
      var L = v.len * CELL - 0.2;
      var W = CELL * 0.72;
      var bodyColor = v.isTarget && heroSkin ? heroSkin.body : (v.color || '#3b82f6');
      var accentColor = v.isTarget && heroSkin ? heroSkin.accent : '#ffffff';
      var trimColor = v.isTarget && heroSkin ? heroSkin.trim : '#16a34a';

      var bodyMat = glossyMat(bodyColor, v.isTarget ? 0.22 : 0.30, v.isTarget ? 0.28 : 0.16);
      var glassMat = glossyMat(0x38bdf8, 0.08, 0.55); // bright sky-tinted glossy windows!
      var hlMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfde047, emissiveIntensity: 0.9 });
      var tlMat = new THREE.MeshStandardMaterial({ color: 0xfca5a5, emissive: 0xef4444, emissiveIntensity: 0.75 });

      this._addContactShadow(model, L, W);

      if (v.isTarget) {
        var base = new THREE.Mesh(new THREE.BoxGeometry(L, 0.44, W), bodyMat);
        base.position.y = 0.4; base.castShadow = true;
        var cab = new THREE.Mesh(new THREE.BoxGeometry(L * 0.58, 0.36, W * 0.86), bodyMat);
        cab.position.set(-0.08, 0.76, 0); cab.castShadow = true;
        var glass = new THREE.Mesh(new THREE.BoxGeometry(L * 0.6, 0.25, W * 0.88), glassMat);
        glass.position.set(-0.08, 0.74, 0);
        var stripe1 = new THREE.Mesh(new THREE.BoxGeometry(L * 0.98, 0.045, 0.22), glossyMat(accentColor, 0.25));
        stripe1.position.set(0, 0.63, 0);
        var stripe2 = new THREE.Mesh(new THREE.BoxGeometry(L * 0.56, 0.05, 0.12), glossyMat(trimColor, 0.25));
        stripe2.position.set(-0.08, 0.95, 0);
        var hoodArrow = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.36, 3), new THREE.MeshStandardMaterial({
          color: 0xffffff, emissive: 0xfde047, emissiveIntensity: 0.6
        }));
        hoodArrow.rotation.z = -Math.PI / 2; hoodArrow.rotation.y = Math.PI / 2;
        hoodArrow.scale.set(0.95, 1, 0.24);
        hoodArrow.position.set(L * 0.3, 0.66, 0);
        var hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.18), hlMat); hl1.position.set(L / 2, 0.42, -W * 0.3);
        var hl2 = hl1.clone(); hl2.position.z = W * 0.3;
        var tl1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.2), tlMat); tl1.position.set(-L / 2, 0.42, -W * 0.3);
        var tl2 = tl1.clone(); tl2.position.z = W * 0.3;
        var ring = new THREE.Mesh(
          new THREE.PlaneGeometry(L + 0.34, W + 0.34),
          new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03;
        model.add(ring, base, cab, glass, stripe1, stripe2, hoodArrow, hl1, hl2, tl1, tl2);
        this._addWheels(model, L, W, 0.2, 0.46);
      } else if (v.type === 'auto') {
        var greenMat = glossyMat(0x16a34a, 0.35, 0.1);
        var yellowMat = glossyMat(0xfacc15, 0.3, 0.1);
        var lower = new THREE.Mesh(new THREE.BoxGeometry(L * 0.86, 0.48, W * 0.86), greenMat);
        lower.position.set(-0.08, 0.39, 0); lower.castShadow = true;
        var nose = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, W * 0.62), greenMat);
        nose.position.set(L * 0.32, 0.37, 0); nose.castShadow = true;
        var canopy = new THREE.Mesh(new THREE.BoxGeometry(L * 0.82, 0.48, W * 0.9), yellowMat);
        canopy.position.set(-0.08, 0.84, 0); canopy.castShadow = true;
        var dome = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.44, W * 0.44, L * 0.8, 10, 1, false, 0, Math.PI), yellowMat);
        dome.rotation.z = Math.PI / 2; dome.position.set(-0.08, 1.07, 0);
        var wind = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, W * 0.66), glassMat);
        wind.position.set(L * 0.34, 0.76, 0);
        var singleHl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 8), hlMat);
        singleHl.rotation.z = Math.PI / 2; singleHl.position.set(L * 0.56, 0.39, 0);
        var wGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.14, 10);
        var wMat = glossyMat(0x1f2937, 0.9);
        var wf = new THREE.Mesh(wGeo, wMat); wf.rotation.x = Math.PI / 2; wf.position.set(L * 0.34, 0.16, 0);
        var wr1 = new THREE.Mesh(wGeo, wMat); wr1.rotation.x = Math.PI / 2; wr1.position.set(-L * 0.32, 0.16, -W * 0.36);
        var wr2 = wr1.clone(); wr2.position.z = W * 0.36;
        model.add(lower, nose, canopy, dome, wind, singleHl, wf, wr1, wr2);
      } else if (v.type === 'bus') {
        var busBody = new THREE.Mesh(new THREE.BoxGeometry(L, 1.18, W * 1.04), bodyMat);
        busBody.position.y = 0.8; busBody.castShadow = true;
        var winBand = new THREE.Mesh(new THREE.BoxGeometry(L * 0.98, 0.44, W * 1.06), glassMat);
        winBand.position.y = 0.98;
        var roof = new THREE.Mesh(new THREE.BoxGeometry(L * 0.94, 0.16, W * 0.96), glossyMat(0xffffff, 0.45));
        roof.position.y = 1.46;
        var routeBoard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.2, W * 0.72), hlMat);
        routeBoard.position.set(L / 2 + 0.01, 1.26, 0);
        var stripe = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.12, W * 1.05), glossyMat(0xfacc15, 0.3));
        stripe.position.y = 0.56;
        model.add(busBody, winBand, roof, routeBoard, stripe);
        this._addWheels(model, L, W * 1.04, 0.24, 0.68);
      } else if (v.type === 'truck') {
        var cabW = W * 0.98;
        var cab = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.98, cabW), bodyMat);
        cab.position.set(L / 2 - 0.52, 0.69, 0); cab.castShadow = true;
        var crown = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, cabW * 0.9), glossyMat(0xfacc15, 0.3));
        crown.position.set(L / 2 - 0.26, 1.28, 0);
        var cabGlass = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.38, cabW * 0.84), glassMat);
        cabGlass.position.set(L / 2 - 0.02, 0.89, 0);
        var cargoLen = L - 1.1;
        var cargo = new THREE.Mesh(new THREE.BoxGeometry(cargoLen, 1.16, W * 1.04), glossyMat(0xb45309, 0.65));
        cargo.position.set(-0.54, 0.82, 0); cargo.castShadow = true;
        var tarp = new THREE.Mesh(new THREE.BoxGeometry(cargoLen * 0.96, 0.24, W * 0.98), glossyMat(0x0ea5e9, 0.45));
        tarp.position.set(-0.54, 1.48, 0);
        var band = new THREE.Mesh(new THREE.BoxGeometry(cargoLen * 1.01, 0.14, W * 1.05), glossyMat(0xfde047, 0.35));
        band.position.set(-0.54, 0.58, 0);
        model.add(cab, crown, cabGlass, cargo, tarp, band);
        this._addWheels(model, L, W * 1.04, 0.24, 0.6);
      } else if (v.type === 'emergency') {
        var ambBody = new THREE.Mesh(new THREE.BoxGeometry(L, 0.88, W * 0.98), glossyMat(0xffffff, 0.28));
        ambBody.position.y = 0.64; ambBody.castShadow = true;
        var redBand = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.16, W * 1.0), glossyMat(0xef4444, 0.3));
        redBand.position.y = 0.48;
        var cabWin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.32, 0.32, W * 0.88), glassMat);
        cabWin.position.set(L * 0.26, 0.88, 0);
        var cross1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, W * 1.02), glossyMat(0xdc2626));
        cross1.position.set(-L * 0.18, 0.8, 0);
        var cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, W * 1.02), glossyMat(0xdc2626));
        cross2.position.set(-L * 0.18, 0.8, 0);
        var lbRed = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.28), new THREE.MeshStandardMaterial({
          color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.3
        }));
        lbRed.position.set(L * 0.14, 1.15, -0.15);
        var lbBlue = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.28), new THREE.MeshStandardMaterial({
          color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.3
        }));
        lbBlue.position.set(L * 0.14, 1.15, 0.15);
        this.lightbars.push({ red: lbRed.material, blue: lbBlue.material });
        model.add(ambBody, redBand, cabWin, cross1, cross2, lbRed, lbBlue);
        this._addWheels(model, L, W * 0.98, 0.21, 0.46);
      } else if (v.type === 'suv') {
        var suvLower = new THREE.Mesh(new THREE.BoxGeometry(L, 0.52, W), bodyMat);
        suvLower.position.y = 0.45; suvLower.castShadow = true;
        var suvCab = new THREE.Mesh(new THREE.BoxGeometry(L * 0.76, 0.44, W * 0.92), bodyMat);
        suvCab.position.set(-0.1, 0.88, 0); suvCab.castShadow = true;
        var suvGlass = new THREE.Mesh(new THREE.BoxGeometry(L * 0.78, 0.3, W * 0.94), glassMat);
        suvGlass.position.set(-0.1, 0.86, 0);
        var rack = new THREE.Mesh(new THREE.BoxGeometry(L * 0.54, 0.06, W * 0.74), glossyMat(0x1f2937, 0.4));
        rack.position.set(-0.1, 1.13, 0);
        var spare = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 10), glossyMat(0x1f2937, 0.8));
        spare.rotation.z = Math.PI / 2; spare.position.set(-L / 2 - 0.05, 0.56, 0);
        model.add(suvLower, suvCab, suvGlass, rack, spare);
        this._addWheels(model, L, W, 0.22, 0.45);
      } else {
        var isSedan = v.type === 'sedan';
        var cBase = new THREE.Mesh(new THREE.BoxGeometry(L, 0.42, W * 0.94), bodyMat);
        cBase.position.y = 0.37; cBase.castShadow = true;
        var cTop = new THREE.Mesh(new THREE.BoxGeometry(L * (isSedan ? 0.58 : 0.68), 0.35, W * 0.86), bodyMat);
        cTop.position.set(isSedan ? -0.04 : -0.18, 0.72, 0); cTop.castShadow = true;
        var cGlass = new THREE.Mesh(new THREE.BoxGeometry(L * (isSedan ? 0.6 : 0.7), 0.25, W * 0.88), glassMat);
        cGlass.position.set(isSedan ? -0.04 : -0.18, 0.7, 0);
        var fhl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, 0.18), hlMat); fhl.position.set(L / 2, 0.39, -W * 0.28);
        var fhl2 = fhl.clone(); fhl2.position.z = W * 0.28;
        model.add(cBase, cTop, cGlass, fhl, fhl2);
        this._addWheels(model, L, W * 0.94, 0.19, 0.42);
      }

      // Generous invisible touch hitbox covering the ENTIRE grid footprint for effortless mobile dragging!
      var hitbox = new THREE.Mesh(
        new THREE.BoxGeometry(v.len * CELL, 1.55, CELL * 0.98),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
      );
      hitbox.position.y = 0.78;
      hitbox.userData.vehicleId = v.id;
      model.add(hitbox);

      if (v.dir === 'V') model.rotation.y = -Math.PI / 2;

      model.traverse(function (obj) {
        if (obj.isMesh) obj.userData.vehicleId = v.id;
      });

      root.add(model);
      var wp = gridToWorld(v.x, v.y, v.len, v.dir);
      root.position.set(wp.x, 0, wp.z);
      return root;
    },

    _showSlideGuide: function (v, bounds) {
      this._clearGroup(this.guideGroup);
      if (!v || !bounds) return;
      var minC = bounds.min;
      var maxC = bounds.max;
      var totalLenCells = (maxC - minC) + v.len;
      var wpStart = gridToWorld(v.dir === 'H' ? minC : v.x, v.dir === 'V' ? minC : v.y, totalLenCells, v.dir);
      var w = (v.dir === 'H' ? totalLenCells * CELL : CELL * 0.9) - 0.1;
      var d = (v.dir === 'V' ? totalLenCells * CELL : CELL * 0.9) - 0.1;
      var track = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
      );
      track.rotation.x = -Math.PI / 2;
      track.position.set(wpStart.x, 0.035, wpStart.z);
      this.guideGroup.add(track);
    },

    _clearSlideGuide: function () {
      this._clearGroup(this.guideGroup);
    },

    loadBoard: function (level, vehicles, skinObj) {
      this.heroSkin = skinObj || GameConfig.SKINS[0];
      if (level.environment && level.environment !== this.currentEnvId) {
        this.setEnvironment(level.environment);
      }
      this._clearGroup(this.vehicleGroup);
      this._clearGroup(this.hintGroup);
      this._clearSlideGuide();
      this.vehicleMeshes = {};
      this.lightbars = [];
      this.exitAnim = null;
      if (this.boomArm) this.boomArm.rotation.x = -0.05;

      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];
        var mesh = this._buildVehicleMesh(v, this.heroSkin);
        this.vehicleGroup.add(mesh);
        var wp = gridToWorld(v.x, v.y, v.len, v.dir);
        this.vehicleMeshes[v.id] = {
          group: mesh, data: Object.assign({}, v),
          targetX: wp.x, targetZ: wp.z, baseY: 0
        };
      }
    },

    refreshHeroSkin: function (skinObj) {
      this.heroSkin = skinObj;
      var entry = this.vehicleMeshes['HERO'];
      if (!entry) return;
      var pos = entry.group.position.clone();
      var prevY = entry.baseY;
      this.vehicleGroup.remove(entry.group);
      var mesh = this._buildVehicleMesh(entry.data, skinObj);
      mesh.position.copy(pos);
      this.vehicleGroup.add(mesh);
      entry.group = mesh;
      entry.baseY = prevY;
    },

    syncVehicles: function (vehicles) {
      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];
        var entry = this.vehicleMeshes[v.id];
        if (!entry) continue;
        entry.data = Object.assign({}, v);
        var wp = gridToWorld(v.x, v.y, v.len, v.dir);
        entry.targetX = wp.x;
        entry.targetZ = wp.z;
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

      var fpW = (v.dir === 'H' ? v.len : 1) * CELL - 0.14;
      var fpD = (v.dir === 'V' ? v.len : 1) * CELL - 0.14;
      var footprint = new THREE.Mesh(
        new THREE.PlaneGeometry(fpW, fpD),
        new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      footprint.rotation.x = -Math.PI / 2;
      footprint.position.set(to.x, 0.05, to.z);
      this.hintGroup.add(footprint);

      var arrow = new THREE.Mesh(
        new THREE.ConeGeometry(0.38, 0.78, 4),
        new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x16a34a, emissiveIntensity: 0.95 })
      );
      var dx = to.x - from.x;
      var dz = to.z - from.z;
      arrow.position.set(from.x, 1.95, from.z);
      if (Math.abs(dx) > Math.abs(dz)) {
        arrow.rotation.z = dx > 0 ? -Math.PI / 2 : Math.PI / 2;
      } else {
        arrow.rotation.x = dz > 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      arrow.userData = { fromX: from.x, fromZ: from.z, toX: to.x, toZ: to.z };
      this.hintGroup.add(arrow);
      this.hintArrow = arrow;
    },

    clearHint: function () {
      this._clearGroup(this.hintGroup);
      this.hintArrow = null;
    },

    honkHeroBounce: function () {
      var hero = this.vehicleMeshes['HERO'];
      if (!hero) return;
      hero.group.position.y = 0.24;
      this.spawnBurst(hero.group.position.x, 1.05, hero.group.position.z, 0xfde047, 8);
    },

    triggerBump: function (vehicleId) {
      this.shakeTime = 0.16;
      var entry = this.vehicleMeshes[vehicleId];
      if (!entry) return;
      var pos = entry.group.position;
      this.spawnBurst(pos.x, 0.5, pos.z, 0xfbbf24, 6);
    },

    triggerExitSequence: function (onComplete) {
      var hero = this.vehicleMeshes['HERO'];
      if (!hero) { if (onComplete) onComplete(); return; }
      this.clearHint();
      this._clearSlideGuide();
      this.exitAnim = {
        elapsed: 0, startX: hero.group.position.x, endX: HALF + 7.2, onComplete: onComplete
      };
      this.spawnBurst(HALF + 0.4, 1.3, hero.group.position.z, 0xf97316, 14);
      this.spawnBurst(HALF + 0.4, 1.5, hero.group.position.z, 0x22c55e, 14);
      this.spawnBurst(HALF + 0.4, 1.6, hero.group.position.z, 0xffffff, 10);
    },

    spawnBurst: function (x, y, z, color, count) {
      var maxP = (GameConfig.GRAPHICS_PRESETS[this.quality] || GameConfig.GRAPHICS_PRESETS.balanced).particles;
      var n = Math.min(count || 10, maxP);
      var geo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
      for (var i = 0; i < n; i++) {
        var mat = new THREE.MeshBasicMaterial({ color: color });
        var m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z);
        var ang = Math.random() * Math.PI * 2;
        var spd = 1.6 + Math.random() * 3.0;
        m.userData = {
          vx: Math.cos(ang) * spd, vy: 3.0 + Math.random() * 3.6,
          vz: Math.sin(ang) * spd, life: 0.9 + Math.random() * 0.5
        };
        this.fxGroup.add(m);
        this.particles.push(m);
      }
    },

    _pointerToNDC: function (e) {
      var rect = this.renderer.domElement.getBoundingClientRect();
      return new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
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
        if (self.orbitMode || self.exitAnim || self.paused) return;
        if (!self.callbacks.canInteract || !self.callbacks.canInteract()) return;
        self.raycaster.setFromCamera(self._pointerToNDC(e), self.camera);
        var hits = self.raycaster.intersectObjects(self.vehicleGroup.children, true);
        if (!hits.length) return;
        var vid = hits[0].object.userData.vehicleId;
        if (!vid || !self.vehicleMeshes[vid]) return;
        var entry = self.vehicleMeshes[vid];
        var bounds = self.callbacks.getSlideBounds ? self.callbacks.getSlideBounds(vid) : null;
        if (!bounds) return;
        var pt = self._hitGround(e);
        if (!pt) return;

        try { el.setPointerCapture(e.pointerId); } catch (err) {}
        entry.baseY = 0.14;
        self._showSlideGuide(entry.data, bounds);
        self.dragState = {
          id: vid, pointerId: e.pointerId, dir: entry.data.dir, len: entry.data.len,
          startGridX: entry.data.x, startGridY: entry.data.y,
          startWorld: pt.clone(), bounds: bounds,
          currentGrid: entry.data.dir === 'H' ? entry.data.x : entry.data.y,
          bumped: false
        };
        if (self.callbacks.onGrab) self.callbacks.onGrab(vid);
      });

      el.addEventListener('pointermove', function (e) {
        if (!self.dragState || e.pointerId !== self.dragState.pointerId) return;
        var ds = self.dragState;
        var entry = self.vehicleMeshes[ds.id];
        if (!entry) return;
        var pt = self._hitGround(e);
        if (!pt) return;

        if (ds.dir === 'H') {
          var dxCells = (pt.x - ds.startWorld.x) / CELL;
          var desired = ds.startGridX + dxCells;
          var clamped = Math.max(ds.bounds.min, Math.min(ds.bounds.max, desired));
          var wp = gridToWorld(clamped, ds.startGridY, ds.len, 'H');
          entry.targetX = wp.x; entry.group.position.x = wp.x;
          if (desired < ds.bounds.min - 0.18 || desired > ds.bounds.max + 0.18) {
            if (!ds.bumped) { ds.bumped = true; if (self.callbacks.onBump) self.callbacks.onBump(ds.id); }
          } else ds.bumped = false;
          ds.currentGrid = clamped;
        } else {
          var dzCells = (pt.z - ds.startWorld.z) / CELL;
          var desiredV = ds.startGridY + dzCells;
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
        var ds = self.dragState;
        self.dragState = null;
        self._clearSlideGuide();
        var entry = self.vehicleMeshes[ds.id];
        if (entry) entry.baseY = 0;

        var startP = ds.dir === 'H' ? ds.startGridX : ds.startGridY;
        var delta = ds.currentGrid - startP;
        // Responsive swipe assist: a short quick flick (>0.2 cells) snaps 1 cell in that direction!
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
        if (self.paused) { lastTime = now; return; }
        var dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        self.clock += dt;

        // Ambient menu showcase orbit showing sunny sky + city skyline + cars!
        if (self.orbitMode && self.menuCamPos) {
          var ang = Math.sin(self.clock * 0.28) * 0.22;
          var rx = self.menuCamPos.x * Math.cos(ang) - self.menuCamPos.z * Math.sin(ang);
          var rz = self.menuCamPos.x * Math.sin(ang) + self.menuCamPos.z * Math.cos(ang);
          self.camera.position.set(rx, self.menuCamPos.y, rz);
          self.camera.lookAt(self.menuLookAt);
        } else if (self.shakeTime > 0 && self.baseCamPos) {
          self.shakeTime = Math.max(0, self.shakeTime - dt);
          var mag = self.shakeTime * 0.6;
          self.camera.position.set(
            self.baseCamPos.x + (Math.random() - 0.5) * mag,
            self.baseCamPos.y + (Math.random() - 0.5) * mag * 0.5,
            self.baseCamPos.z
          );
          if (self.shakeTime === 0) self.camera.position.copy(self.baseCamPos);
          self.camera.lookAt(self.baseLookAt);
        }

        // Gently drift fluffy clouds
        for (var ci = 0; ci < self.clouds.length; ci++) {
          var cl = self.clouds[ci];
          cl.position.x += cl.userData.speed * dt;
          if (cl.position.x > 18) cl.position.x = -18;
        }

        // Smooth vehicle sliding interpolation
        var lerpFactor = Math.min(1, dt * 18);
        Object.keys(self.vehicleMeshes).forEach(function (id) {
          var entry = self.vehicleMeshes[id];
          var isDragged = self.dragState && self.dragState.id === id;
          if (!isDragged && !(self.exitAnim && id === 'HERO')) {
            entry.group.position.x += (entry.targetX - entry.group.position.x) * lerpFactor;
            entry.group.position.z += (entry.targetZ - entry.group.position.z) * lerpFactor;
          }
          entry.group.position.y += (entry.baseY - entry.group.position.y) * lerpFactor;
        });

        // Flashing ambulance lightbars
        var flash = Math.sin(self.clock * 11) > 0;
        for (var li = 0; li < self.lightbars.length; li++) {
          self.lightbars[li].red.emissiveIntensity = flash ? 1.6 : 0.15;
          self.lightbars[li].blue.emissiveIntensity = flash ? 0.15 : 1.6;
        }

        // Exit arrows pulse
        if (self.exitArrowMesh) {
          self.exitArrowMesh.children.forEach(function (c, idx) {
            var pulse = (Math.sin(self.clock * 5.2 - idx * 0.9) + 1) * 0.5;
            c.position.y = 0.06 + pulse * 0.08;
          });
        }

        // Hint arrow bobbing slide
        if (self.hintArrow) {
          var ud = self.hintArrow.userData;
          var t = (self.clock * 1.18) % 1;
          self.hintArrow.position.x = ud.fromX + (ud.toX - ud.fromX) * t;
          self.hintArrow.position.z = ud.fromZ + (ud.toZ - ud.fromZ) * t;
          self.hintArrow.position.y = 1.9 + Math.sin(self.clock * 6) * 0.18;
        }

        // Victory exit drive-out
        if (self.exitAnim) {
          self.exitAnim.elapsed += dt;
          if (self.boomArm) {
            self.boomArm.rotation.x += (-Math.PI / 2.2 - self.boomArm.rotation.x) * Math.min(1, dt * 8);
          }
          var p = Math.min(1, self.exitAnim.elapsed / 1.0);
          var ease = p * p;
          var hero = self.vehicleMeshes['HERO'];
          if (hero) {
            hero.group.position.x = self.exitAnim.startX + (self.exitAnim.endX - self.exitAnim.startX) * ease;
          }
          if (p >= 1) {
            var cb = self.exitAnim.onComplete;
            self.exitAnim = null;
            if (cb) cb();
          }
        }

        // Confetti particles
        for (var pi = self.particles.length - 1; pi >= 0; pi--) {
          var pm = self.particles[pi];
          pm.userData.life -= dt;
          pm.userData.vy -= 9.8 * dt;
          pm.position.x += pm.userData.vx * dt;
          pm.position.y += pm.userData.vy * dt;
          pm.position.z += pm.userData.vz * dt;
          pm.rotation.x += dt * 4.5;
          pm.rotation.y += dt * 5.2;
          if (pm.userData.life <= 0) {
            self.fxGroup.remove(pm);
            pm.material.dispose();
            self.particles.splice(pi, 1);
          }
        }

        self.renderer.render(self.scene, self.camera);
      }

      this.rafId = requestAnimationFrame(tick);
    }
  };

  root.Scene3D = Scene3D;
})(typeof window !== 'undefined' ? window : globalThis);
