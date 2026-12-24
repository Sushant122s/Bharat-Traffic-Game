/* Bharat Traffic Escape - Stylized Low-Poly 3D Engine (Three.js WebGL) */
(function (root) {
  'use strict';

  var CELL = 1.18;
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
    ctx.fillStyle = envId === 'metro_city' ? '#2c3440' : (envId === 'highway' ? '#34373c' : '#3a3e45');
    ctx.fillRect(0, 0, 512, 512);

    // Subtle aggregate grain
    for (var i = 0; i < 4200; i++) {
      var x = Math.random() * 512;
      var y = Math.random() * 512;
      var v = 45 + Math.floor(Math.random() * 35);
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + (v + 4) + ',0.32)';
      ctx.fillRect(x, y, 2, 2);
    }

    // Crisp grid tile borders & subtle lane markings
    var step = 512 / GRID;
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 2;
    for (var k = 0; k <= GRID; k++) {
      ctx.beginPath(); ctx.moveTo(k * step, 0); ctx.lineTo(k * step, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, k * step); ctx.lineTo(512, k * step); ctx.stroke();
    }

    // Subtle dashed lane marks on exit row (row 2)
    var ey = (2 + 0.5) * step;
    ctx.strokeStyle = envId === 'metro_city' ? 'rgba(56,189,248,0.45)' : 'rgba(251,191,36,0.55)';
    ctx.lineWidth = 5;
    ctx.setLineDash([18, 16]);
    ctx.beginPath(); ctx.moveTo(10, ey); ctx.lineTo(502, ey); ctx.stroke();
    ctx.setLineDash([]);

    // Zebra crossing along right edge (just before EXIT gate)
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    var rowTop = 2 * step + 6;
    for (var z = 0; z < 4; z++) {
      ctx.fillRect(512 - 22, rowTop + z * ((step - 12) / 4) + 3, 18, 11);
    }

    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSkyTexture(topHex, bottomHex) {
    var c = document.createElement('canvas');
    c.width = 64;
    c.height = 256;
    var ctx = c.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, 256);
    var t = '#' + topHex.toString(16).padStart(6, '0');
    var b = '#' + bottomHex.toString(16).padStart(6, '0');
    g.addColorStop(0, t);
    g.addColorStop(0.62, b);
    g.addColorStop(1, b);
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
    // Slight vertical shade
    var gr = ctx.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, 'rgba(255,255,255,0.12)');
    gr.addColorStop(1, 'rgba(0,0,0,0.16)');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, 128, 256);

    for (var r = 0; r < 8; r++) {
      for (var col = 0; col < 4; col++) {
        var x = 14 + col * 28;
        var y = 18 + r * 28;
        if (isGlass) {
          ctx.fillStyle = (r + col) % 3 === 0 ? 'rgba(224,242,254,0.88)' : 'rgba(125,211,252,0.52)';
        } else {
          ctx.fillStyle = Math.random() > 0.3 ? 'rgba(255,248,220,0.72)' : 'rgba(30,41,59,0.55)';
        }
        ctx.fillRect(x, y, 16, 16);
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
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, 248, 88);
    }
    ctx.fillStyle = fg;
    ctx.font = 'bold 46px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 50);
    var tex = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function roundedMat(color, rough, metal) {
    return new THREE.MeshStandardMaterial({
      color: color,
      roughness: rough !== undefined ? rough : 0.42,
      metalness: metal !== undefined ? metal : 0.14
    });
  }

  var Scene3D = {
    container: null,
    renderer: null,
    scene: null,
    camera: null,
    boardGroup: null,
    envGroup: null,
    vehicleGroup: null,
    fxGroup: null,
    hintGroup: null,
    boomArm: null,
    exitArrowMesh: null,
    lightbars: [],
    vehicleMeshes: {}, // id -> { group, data, targetX, targetZ, bumpOffset }
    particles: [],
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

      this.camera = new THREE.PerspectiveCamera(36, w / h, 0.5, 160);
      this._updateCameraForAspect(w / h);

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
      this.renderer.toneMappingExposure = 1.06;

      container.innerHTML = '';
      container.appendChild(this.renderer.domElement);

      // Groups
      this.envGroup = new THREE.Group();
      this.boardGroup = new THREE.Group();
      this.vehicleGroup = new THREE.Group();
      this.hintGroup = new THREE.Group();
      this.fxGroup = new THREE.Group();
      this.scene.add(this.envGroup, this.boardGroup, this.vehicleGroup, this.hintGroup, this.fxGroup);

      // Lighting references
      this.hemiLight = new THREE.HemisphereLight(0xfff5e6, 0x7a6c5d, 0.78);
      this.scene.add(this.hemiLight);

      this.sunLight = new THREE.DirectionalLight(0xfff0cc, 1.15);
      this.sunLight.position.set(10, 16, 11);
      this.sunLight.castShadow = preset.shadows;
      this.sunLight.shadow.mapSize.width = 1024;
      this.sunLight.shadow.mapSize.height = 1024;
      this.sunLight.shadow.camera.near = 2;
      this.sunLight.shadow.camera.far = 48;
      var sc = 9.5;
      this.sunLight.shadow.camera.left = -sc;
      this.sunLight.shadow.camera.right = sc;
      this.sunLight.shadow.camera.top = sc;
      this.sunLight.shadow.camera.bottom = -sc;
      this.sunLight.shadow.bias = -0.0005;
      this.scene.add(this.sunLight);

      // Soft rim light for crisp low-poly separation
      this.rimLight = new THREE.DirectionalLight(0xbae6fd, 0.36);
      this.rimLight.position.set(-10, 9, -10);
      this.scene.add(this.rimLight);

      this.raycaster = new THREE.Raycaster();
      this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

      this._bindPointerEvents();
      window.addEventListener('resize', this._onResize.bind(this));

      this._initialized = true;
      this.setEnvironment('indian_city');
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
      // Exact frustum fitting so the full 6x6 board + curbs + EXIT archway never clip
      // on narrow 20:9 phones (Vivo T2 Pro 5G, aspect ~0.45) or tablets.
      var fovRad = (36 * Math.PI) / 180;
      var tanHalf = Math.tan(fovRad / 2);
      var requiredWidth = 9.8;   // 6*1.18 board (7.08) + curbs + EXIT gate + margin
      var requiredHeight = 11.4; // board depth + vertical margin for HUD top/bottom bars
      var distForW = (requiredWidth / 2) / (tanHalf * Math.max(0.35, aspect));
      var distForH = (requiredHeight / 2) / tanHalf;
      var dist = Math.max(distForW, distForH);
      // Isometric-like elevated angle looking down-forward at board center + slight right bias for EXIT gate
      this.baseLookAt = new THREE.Vector3(0.45, 0.0, 0.05);
      this.baseCamPos = new THREE.Vector3(
        this.baseLookAt.x + dist * 0.04,
        dist * 0.78,
        dist * 0.62
      );
      this.camera.aspect = aspect;
      this.camera.position.copy(this.baseCamPos);
      this.camera.lookAt(this.baseLookAt);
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
      if (!orbit && this.camera && this.baseCamPos) {
        this.camera.position.copy(this.baseCamPos);
        this.camera.lookAt(this.baseLookAt);
      }
    },

    _clearGroup: function (group) {
      while (group.children.length > 0) {
        var child = group.children[0];
        child.traverse(function (node) {
          if (node.geometry && typeof node.geometry.dispose === 'function') {
            node.geometry.dispose();
          }
          if (node.material) {
            var mats = Array.isArray(node.material) ? node.material : [node.material];
            mats.forEach(function (m) {
              if (m && m.map && typeof m.map.dispose === 'function') m.map.dispose();
              if (m && typeof m.dispose === 'function') m.dispose();
            });
          }
        });
        group.remove(child);
      }
    },

    setEnvironment: function (envId) {
      var env = GameConfig.ENVIRONMENTS[envId] || GameConfig.ENVIRONMENTS.indian_city;
      this.currentEnvId = env.id;

      // Sky & Fog (dispose previous sky texture to avoid GPU memory leaks)
      if (this.scene.background && typeof this.scene.background.dispose === 'function') {
        this.scene.background.dispose();
      }
      this.scene.background = makeSkyTexture(env.skyTop, env.skyBottom);
      this.scene.fog = new THREE.Fog(env.fogColor, 34, 88);

      // Lighting
      this.hemiLight.color.setHex(env.ambientColor);
      this.hemiLight.intensity = env.ambientIntensity;
      this.sunLight.color.setHex(env.sunColor);
      this.sunLight.intensity = env.sunIntensity;
      this.sunLight.position.set(env.sunPos[0], env.sunPos[1], env.sunPos[2]);

      this._buildBoard(env);
      this._buildEnvironmentProps(env);
    },

    _buildBoard: function (env) {
      this._clearGroup(this.boardGroup);
      var boardW = GRID * CELL;

      // Vast outer ground
      var outer = new THREE.Mesh(
        new THREE.PlaneGeometry(110, 110),
        new THREE.MeshStandardMaterial({ color: env.groundColor, roughness: 0.92, metalness: 0.0 })
      );
      outer.rotation.x = -Math.PI / 2;
      outer.position.y = -0.22;
      outer.receiveShadow = true;
      this.boardGroup.add(outer);

      // Raised sidewalk plinth around intersection
      var apronW = boardW + 1.15;
      var apron = new THREE.Mesh(
        new THREE.BoxGeometry(apronW, 0.24, apronW),
        roundedMat(env.id === 'metro_city' ? 0xcbd5e1 : 0xd6c7b2, 0.85, 0.05)
      );
      apron.position.y = -0.14;
      apron.receiveShadow = true;
      this.boardGroup.add(apron);

      // Asphalt 6x6 road surface
      var roadMat = new THREE.MeshStandardMaterial({
        map: makeAsphaltTexture(env.id),
        roughness: 0.86,
        metalness: 0.06
      });
      var road = new THREE.Mesh(new THREE.BoxGeometry(boardW, 0.06, boardW), roadMat);
      road.position.y = -0.02;
      road.receiveShadow = true;
      this.boardGroup.add(road);

      // Exit extension lane leading right from row 2
      var exitRowZ = (2 + 0.5) * CELL - HALF;
      var exitLane = new THREE.Mesh(
        new THREE.BoxGeometry(6.8, 0.06, CELL * 0.96),
        new THREE.MeshStandardMaterial({ color: env.roadColor, roughness: 0.85 })
      );
      exitLane.position.set(HALF + 3.4, -0.025, exitRowZ);
      exitLane.receiveShadow = true;
      this.boardGroup.add(exitLane);

      // Exit glowing chevron guide strip on road
      var arrowGeo = new THREE.ConeGeometry(0.28, 0.48, 3);
      var arrowMat = new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x16a34a,
        emissiveIntensity: 0.65,
        roughness: 0.3
      });
      var arrowGroup = new THREE.Group();
      for (var ai = 0; ai < 3; ai++) {
        var ar = new THREE.Mesh(arrowGeo, arrowMat);
        ar.rotation.z = -Math.PI / 2;
        ar.rotation.y = Math.PI / 2;
        ar.scale.set(0.85, 1, 0.25);
        ar.position.set(HALF + 0.55 + ai * 0.55, 0.04, exitRowZ);
        arrowGroup.add(ar);
      }
      this.exitArrowMesh = arrowGroup;
      this.boardGroup.add(arrowGroup);

      // Alternating painted curbs around all 4 edges (leaving exit opening at row 2 right!)
      var matA = roundedMat(env.curbA, 0.75, 0.05);
      var matB = roundedMat(env.curbB, 0.75, 0.05);
      var segLen = CELL / 2;
      var curbH = 0.16;
      var curbT = 0.2;

      for (var i = 0; i < GRID * 2; i++) {
        var m = i % 2 === 0 ? matA : matB;
        var pos = -HALF + segLen * (i + 0.5);
        // Top & Bottom curbs
        var cTop = new THREE.Mesh(new THREE.BoxGeometry(segLen, curbH, curbT), m);
        cTop.position.set(pos, curbH / 2, -HALF - curbT / 2);
        cTop.castShadow = true; cTop.receiveShadow = true;
        this.boardGroup.add(cTop);

        var cBot = new THREE.Mesh(new THREE.BoxGeometry(segLen, curbH, curbT), m);
        cBot.position.set(pos, curbH / 2, HALF + curbT / 2);
        cBot.castShadow = true; cBot.receiveShadow = true;
        this.boardGroup.add(cBot);

        // Left curb
        var cLeft = new THREE.Mesh(new THREE.BoxGeometry(curbT, curbH, segLen), m);
        cLeft.position.set(-HALF - curbT / 2, curbH / 2, pos);
        cLeft.castShadow = true; cLeft.receiveShadow = true;
        this.boardGroup.add(cLeft);

        // Right curb (OPEN at exit row 2: i = 4, 5)
        if (i !== 4 && i !== 5) {
          var cRight = new THREE.Mesh(new THREE.BoxGeometry(curbT, curbH, segLen), m);
          cRight.position.set(HALF + curbT / 2, curbH / 2, pos);
          cRight.castShadow = true; cRight.receiveShadow = true;
          this.boardGroup.add(cRight);
        }
      }

      // EXIT Gate Archway & Boom Barrier
      var pillarMat = roundedMat(env.id === 'highway' ? 0xf59e0b : 0x1e293b, 0.5, 0.25);
      var p1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.85, 0.24), pillarMat);
      p1.position.set(HALF + 0.36, 0.9, exitRowZ - CELL * 0.54);
      p1.castShadow = true;
      var p2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.85, 0.24), pillarMat);
      p2.position.set(HALF + 0.36, 0.9, exitRowZ + CELL * 0.54);
      p2.castShadow = true;
      this.boardGroup.add(p1, p2);

      // Overhead EXIT signboard
      var signTex = makeSignTexture('EXIT →', '#16a34a', '#ffffff', '#facc15');
      var signBoard = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.44, CELL * 1.18),
        [
          new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 }),
          new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 }),
          roundedMat(0x14532d), roundedMat(0x14532d),
          roundedMat(0x14532d), roundedMat(0x14532d)
        ]
      );
      signBoard.position.set(HALF + 0.36, 1.9, exitRowZ);
      signBoard.castShadow = true;
      this.boardGroup.add(signBoard);

      // Hinged Boom Barrier arm
      var pivot = new THREE.Group();
      pivot.position.set(HALF + 0.36, 0.62, exitRowZ - CELL * 0.48);
      var armMatW = roundedMat(0xf8fafc, 0.4);
      var armMatR = roundedMat(0xef4444, 0.4);
      for (var bi = 0; bi < 4; bi++) {
        var seg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, CELL * 0.24), bi % 2 === 0 ? armMatR : armMatW);
        seg.position.set(0, 0, CELL * 0.12 + bi * CELL * 0.24);
        pivot.add(seg);
      }
      pivot.rotation.x = -0.05; // closed slightly angled
      this.boomArm = pivot;
      this.boardGroup.add(pivot);
    },

    _addTree: function (x, z, style, scale) {
      var g = new THREE.Group();
      var trunkH = style === 'palm' ? 1.5 : 0.72;
      var trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.14, trunkH, 7),
        roundedMat(0x6d4c41, 0.9)
      );
      trunk.position.y = trunkH / 2;
      trunk.castShadow = true;
      g.add(trunk);

      if (style === 'palm') {
        var leafMat = roundedMat(0x16a34a, 0.8);
        for (var i = 0; i < 6; i++) {
          var leaf = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.72), leafMat);
          leaf.position.y = trunkH + 0.05;
          leaf.rotation.y = (i / 6) * Math.PI * 2;
          leaf.rotation.x = 0.32;
          leaf.translateZ(0.32);
          leaf.castShadow = true;
          g.add(leaf);
        }
      } else if (style === 'eucalyptus') {
        var fMat = roundedMat(0x3f6212, 0.85);
        var c1 = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.35, 7), fMat);
        c1.position.y = trunkH + 0.6; c1.castShadow = true;
        var c2 = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.0, 7), roundedMat(0x4d7c0f, 0.85));
        c2.position.y = trunkH + 1.15; c2.castShadow = true;
        g.add(c1, c2);
      } else {
        // Lush Indian banyan/neem rounded canopy
        var cMain = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 0), roundedMat(0x22c55e, 0.82));
        cMain.position.y = trunkH + 0.36; cMain.castShadow = true;
        var cSide = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), roundedMat(0x16a34a, 0.82));
        cSide.position.set(0.3, trunkH + 0.25, 0.12); cSide.castShadow = true;
        g.add(cMain, cSide);
      }

      g.position.set(x, -0.05, z);
      g.scale.setScalar(scale || 1);
      this.envGroup.add(g);
    },

    _addBuilding: function (x, z, w, h, d, color, isGlass, addAwning) {
      var g = new THREE.Group();
      var tex = makeBuildingWindowTexture(color, isGlass);
      var wallMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: isGlass ? 0.22 : 0.72,
        metalness: isGlass ? 0.45 : 0.05
      });
      var roofMat = roundedMat(color, 0.65, 0.1);
      var body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [wallMat, wallMat, roofMat, roofMat, wallMat, wallMat]);
      body.position.y = h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      // Rooftop parapet trim
      var trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.12, d + 0.08), roundedMat(0xf8fafc, 0.7));
      trim.position.y = h + 0.04;
      g.add(trim);

      if (addAwning) {
        var awnColors = [0xf97316, 0x0ea5e9, 0xe11d48, 0xfacc15];
        var ac = awnColors[Math.abs(Math.round(x + z * 3)) % awnColors.length];
        var awning = new THREE.Mesh(new THREE.BoxGeometry(w * 0.85, 0.1, 0.52), roundedMat(ac, 0.6));
        awning.position.set(0, 0.78, d / 2 + 0.22);
        awning.rotation.x = 0.22;
        g.add(awning);
      }

      g.position.set(x, -0.1, z);
      this.envGroup.add(g);
    },

    _buildEnvironmentProps: function (env) {
      this._clearGroup(this.envGroup);
      var pal = env.buildingPalette;

      if (env.id === 'indian_city') {
        // Colorful shophouses behind & left of intersection
        this._addBuilding(-2.6, -5.6, 2.2, 2.9, 1.9, pal[0], false, true);
        this._addBuilding(-0.1, -5.8, 2.1, 3.6, 1.8, pal[1], false, true);
        this._addBuilding(2.4, -5.5, 2.2, 2.6, 1.8, pal[2], false, true);
        this._addBuilding(-5.7, -2.5, 1.9, 3.2, 2.2, pal[3], false, true);
        this._addBuilding(-5.8, 0.3, 1.8, 2.5, 2.0, pal[4], false, true);
        this._addBuilding(-5.5, 3.0, 1.9, 2.9, 2.1, pal[5], false, true);

        // Chai stall corner prop
        var stall = new THREE.Group();
        var counter = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.65, 0.72), roundedMat(0x92400e, 0.8));
        counter.position.y = 0.32; counter.castShadow = true;
        var roof = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.95), roundedMat(0xf59e0b, 0.55));
        roof.position.y = 1.25; roof.rotation.x = 0.15; roof.castShadow = true;
        stall.add(counter, roof);
        stall.position.set(4.55, -0.08, -4.6);
        this.envGroup.add(stall);

        // Marigold & neem trees framing the plaza
        this._addTree(-4.7, -4.6, 'banyan', 1.15);
        this._addTree(5.2, 4.1, 'banyan', 1.1);
        this._addTree(-4.5, 4.9, 'banyan', 0.95);
        this._addTree(1.2, -4.4, 'banyan', 0.78);
        this._addTree(5.8, -1.6, 'banyan', 0.88);
      } else if (env.id === 'metro_city') {
        // Modern glass skyline towers
        this._addBuilding(-3.2, -6.2, 2.4, 6.2, 2.2, pal[0], true, false);
        this._addBuilding(-0.2, -6.4, 2.6, 8.0, 2.2, pal[2], true, false);
        this._addBuilding(3.0, -6.1, 2.3, 5.4, 2.0, pal[3], true, false);
        this._addBuilding(-6.2, -2.8, 2.1, 5.8, 2.4, pal[1], true, false);
        this._addBuilding(-6.1, 0.6, 2.0, 4.6, 2.2, pal[4], true, false);

        // Elevated Metro Viaduct beam in the back
        var beam = new THREE.Mesh(new THREE.BoxGeometry(26, 0.62, 1.35), roundedMat(0xe2e8f0, 0.6));
        beam.position.set(0, 3.1, -4.6);
        beam.castShadow = true;
        var accentStripe = new THREE.Mesh(new THREE.BoxGeometry(26, 0.14, 1.4), roundedMat(0x0ea5e9, 0.4));
        accentStripe.position.set(0, 2.9, -4.6);
        this.envGroup.add(beam, accentStripe);

        for (var px = -9; px <= 9; px += 4.5) {
          var pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 3.1, 10), roundedMat(0xcbd5e1, 0.75));
          pillar.position.set(px, 1.45, -4.6);
          pillar.castShadow = true;
          this.envGroup.add(pillar);
        }

        // Sleek palm planters
        this._addTree(-4.6, -4.2, 'palm', 1.0);
        this._addTree(4.9, -3.9, 'palm', 1.05);
        this._addTree(5.2, 3.9, 'palm', 1.1);
        this._addTree(-4.6, 4.6, 'palm', 0.95);
      } else {
        // Highway Traffic theme: sunset towers, toll gantry, guardrails & eucalyptus trees
        this._addBuilding(-4.8, -6.8, 2.8, 2.6, 2.0, pal[2], false, false);
        this._addBuilding(2.4, -7.2, 3.2, 2.1, 1.8, pal[5], false, false);

        // Overhead Highway Directional Gantry behind board
        var gMat = roundedMat(0x64748b, 0.45, 0.55);
        var gp1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.6, 0.28), gMat);
        gp1.position.set(-4.6, 1.7, -4.5);
        var gp2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.6, 0.28), gMat);
        gp2.position.set(4.6, 1.7, -4.5);
        var gBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.24, 0.24), gMat);
        gBar.position.set(0, 3.4, -4.5);
        var nhSign = new THREE.Mesh(
          new THREE.BoxGeometry(3.8, 0.95, 0.14),
          new THREE.MeshStandardMaterial({ map: makeSignTexture('NH-48 → EXIT', '#065f46', '#ffffff', '#facc15'), roughness: 0.4 })
        );
        nhSign.position.set(0, 3.38, -4.35);
        this.envGroup.add(gp1, gp2, gBar, nhSign);

        // Guardrails along back edge
        var rail = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.22, 0.12), roundedMat(0xe2e8f0, 0.4, 0.5));
        rail.position.set(0, 0.28, -4.05);
        this.envGroup.add(rail);

        // Highway trees
        this._addTree(-6.0, -2.5, 'eucalyptus', 1.15);
        this._addTree(-5.9, 1.4, 'eucalyptus', 1.05);
        this._addTree(5.4, -3.5, 'eucalyptus', 1.0);
        this._addTree(5.6, 3.7, 'eucalyptus', 1.2);
        this._addTree(-4.4, 4.9, 'eucalyptus', 0.95);
      }
    },

    _addWheels: function (group, lenWorld, widthWorld, radius, axleInset) {
      var wheelGeo = new THREE.CylinderGeometry(radius, radius, 0.16, 12);
      var wheelMat = roundedMat(0x18181b, 0.88, 0.05);
      var hubMat = roundedMat(0xcbd5e1, 0.3, 0.7);
      var hubGeo = new THREE.CylinderGeometry(radius * 0.48, radius * 0.48, 0.18, 8);

      var xs = [-lenWorld / 2 + axleInset, lenWorld / 2 - axleInset];
      var zs = [-widthWorld / 2 + 0.04, widthWorld / 2 - 0.04];

      for (var i = 0; i < xs.length; i++) {
        for (var j = 0; j < zs.length; j++) {
          var w = new THREE.Mesh(wheelGeo, wheelMat);
          w.rotation.x = Math.PI / 2;
          w.position.set(xs[i], radius, zs[j]);
          w.castShadow = true;
          var h = new THREE.Mesh(hubGeo, hubMat);
          h.rotation.x = Math.PI / 2;
          h.position.set(xs[i], radius, zs[j]);
          group.add(w, h);
        }
      }
    },

    _buildVehicleMesh: function (v, heroSkin) {
      var root = new THREE.Group();
      var model = new THREE.Group(); // oriented along +X length
      var L = v.len * CELL - 0.18;
      var W = CELL * 0.72;
      var bodyColor = v.isTarget && heroSkin ? heroSkin.body : (v.color || '#3b82f6');
      var accentColor = v.isTarget && heroSkin ? heroSkin.accent : '#ffffff';
      var trimColor = v.isTarget && heroSkin ? heroSkin.trim : '#16a34a';

      var bodyMat = roundedMat(bodyColor, v.isTarget ? 0.28 : 0.38, v.isTarget ? 0.28 : 0.18);
      var glassMat = roundedMat(0x1e293b, 0.12, 0.65);
      var hlMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfde047, emissiveIntensity: 0.75 });
      var tlMat = new THREE.MeshStandardMaterial({ color: 0xfca5a5, emissive: 0xef4444, emissiveIntensity: 0.65 });

      if (v.isTarget) {
        // Stylized Hero Sports Car with glowing tricolor stripe & golden under-ring
        var base = new THREE.Mesh(new THREE.BoxGeometry(L, 0.42, W), bodyMat);
        base.position.y = 0.38; base.castShadow = true; base.receiveShadow = true;
        var cab = new THREE.Mesh(new THREE.BoxGeometry(L * 0.56, 0.34, W * 0.84), bodyMat);
        cab.position.set(-0.08, 0.72, 0); cab.castShadow = true;
        var glass = new THREE.Mesh(new THREE.BoxGeometry(L * 0.58, 0.24, W * 0.86), glassMat);
        glass.position.set(-0.08, 0.70, 0);
        // Tricolor / Skin accent stripe on hood & roof
        var stripe1 = new THREE.Mesh(new THREE.BoxGeometry(L * 0.96, 0.04, 0.18), roundedMat(accentColor, 0.3));
        stripe1.position.set(0, 0.60, 0);
        var stripe2 = new THREE.Mesh(new THREE.BoxGeometry(L * 0.54, 0.04, 0.12), roundedMat(trimColor, 0.3));
        stripe2.position.set(-0.08, 0.90, 0);
        // Subtle exit arrow painted on front hood (+X)
        var hoodArrow = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.32, 3), new THREE.MeshStandardMaterial({
          color: 0xffffff, emissive: 0xfde047, emissiveIntensity: 0.35
        }));
        hoodArrow.rotation.z = -Math.PI / 2;
        hoodArrow.rotation.y = Math.PI / 2;
        hoodArrow.scale.set(0.9, 1, 0.22);
        hoodArrow.position.set(L * 0.29, 0.62, 0);

        // Headlights (+X front) & taillights (-X back)
        var hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.18), hlMat);
        hl1.position.set(L / 2 - 0.01, 0.42, -W * 0.3);
        var hl2 = hl1.clone(); hl2.position.z = W * 0.3;
        var tl1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.2), tlMat);
        tl1.position.set(-L / 2 + 0.01, 0.42, -W * 0.3);
        var tl2 = tl1.clone(); tl2.position.z = W * 0.3;

        // Golden ground glow halo around target vehicle
        var ring = new THREE.Mesh(
          new THREE.PlaneGeometry(L + 0.28, W + 0.28),
          new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.32, side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.02;

        model.add(ring, base, cab, glass, stripe1, stripe2, hoodArrow, hl1, hl2, tl1, tl2);
        this._addWheels(model, L, W, 0.19, 0.44);
      } else if (v.type === 'auto') {
        // Iconic Indian Yellow-Green Auto-Rickshaw!
        var greenMat = roundedMat(0x15803d, 0.45, 0.1);
        var yellowMat = roundedMat(0xfacc15, 0.38, 0.1);
        var lower = new THREE.Mesh(new THREE.BoxGeometry(L * 0.86, 0.46, W * 0.86), greenMat);
        lower.position.set(-0.08, 0.38, 0); lower.castShadow = true;
        var nose = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.42, W * 0.6), greenMat);
        nose.position.set(L * 0.32, 0.36, 0); nose.castShadow = true;
        var canopy = new THREE.Mesh(new THREE.BoxGeometry(L * 0.8, 0.46, W * 0.88), yellowMat);
        canopy.position.set(-0.08, 0.82, 0); canopy.castShadow = true;
        var dome = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.43, W * 0.43, L * 0.78, 10, 1, false, 0, Math.PI), yellowMat);
        dome.rotation.z = Math.PI / 2;
        dome.position.set(-0.08, 1.03, 0);
        var wind = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, W * 0.64), glassMat);
        wind.position.set(L * 0.33, 0.74, 0);
        var singleHl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 8), hlMat);
        singleHl.rotation.z = Math.PI / 2;
        singleHl.position.set(L * 0.54, 0.38, 0);
        // 3 wheels (1 front, 2 rear)
        var wGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.13, 10);
        var wMat = roundedMat(0x18181b, 0.9);
        var wf = new THREE.Mesh(wGeo, wMat); wf.rotation.x = Math.PI / 2; wf.position.set(L * 0.34, 0.16, 0);
        var wr1 = new THREE.Mesh(wGeo, wMat); wr1.rotation.x = Math.PI / 2; wr1.position.set(-L * 0.32, 0.16, -W * 0.36);
        var wr2 = wr1.clone(); wr2.position.z = W * 0.36;
        model.add(lower, nose, canopy, dome, wind, singleHl, wf, wr1, wr2);
      } else if (v.type === 'bus') {
        // Tall 3-cell Indian City Bus
        var busBody = new THREE.Mesh(new THREE.BoxGeometry(L, 1.15, W * 1.04), bodyMat);
        busBody.position.y = 0.78; busBody.castShadow = true; busBody.receiveShadow = true;
        var winBand = new THREE.Mesh(new THREE.BoxGeometry(L * 0.98, 0.42, W * 1.06), glassMat);
        winBand.position.y = 0.96;
        var roof = new THREE.Mesh(new THREE.BoxGeometry(L * 0.92, 0.14, W * 0.96), roundedMat(0xf8fafc, 0.6));
        roof.position.y = 1.42;
        var routeBoard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, W * 0.7), hlMat);
        routeBoard.position.set(L / 2 + 0.01, 1.24, 0);
        var stripe = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.1, W * 1.05), roundedMat(0xfacc15, 0.4));
        stripe.position.y = 0.56;
        model.add(busBody, winBand, roof, routeBoard, stripe);
        this._addWheels(model, L, W * 1.04, 0.24, 0.65);
      } else if (v.type === 'truck') {
        // Colorful Indian Highway Truck
        var cabW = W * 0.98;
        var cab = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.96, cabW), bodyMat);
        cab.position.set(L / 2 - 0.5, 0.68, 0); cab.castShadow = true;
        var crown = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, cabW * 0.9), roundedMat(0xfacc15, 0.4));
        crown.position.set(L / 2 - 0.25, 1.26, 0);
        var cabGlass = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, cabW * 0.84), glassMat);
        cabGlass.position.set(L / 2 - 0.02, 0.88, 0);
        var cargoLen = L - 1.08;
        var cargo = new THREE.Mesh(new THREE.BoxGeometry(cargoLen, 1.15, W * 1.04), roundedMat(0x92400e, 0.72));
        cargo.position.set(-0.52, 0.80, 0); cargo.castShadow = true;
        var tarp = new THREE.Mesh(new THREE.BoxGeometry(cargoLen * 0.96, 0.22, W * 0.98), roundedMat(0x0ea5e9, 0.6));
        tarp.position.set(-0.52, 1.44, 0);
        var band = new THREE.Mesh(new THREE.BoxGeometry(cargoLen * 1.01, 0.14, W * 1.05), roundedMat(0xf97316, 0.45));
        band.position.set(-0.52, 0.58, 0);
        model.add(cab, crown, cabGlass, cargo, tarp, band);
        this._addWheels(model, L, W * 1.04, 0.24, 0.58);
      } else if (v.type === 'emergency') {
        // Ambulance with flashing red/blue lightbar
        var ambBody = new THREE.Mesh(new THREE.BoxGeometry(L, 0.86, W * 0.98), roundedMat(0xf8fafc, 0.32, 0.12));
        ambBody.position.y = 0.62; ambBody.castShadow = true;
        var redBand = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.14, W * 1.0), roundedMat(0xef4444, 0.35));
        redBand.position.y = 0.48;
        var cabWin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.3, 0.3, W * 0.88), glassMat);
        cabWin.position.set(L * 0.26, 0.86, 0);
        var cross1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, W * 1.02), roundedMat(0xdc2626));
        cross1.position.set(-L * 0.18, 0.78, 0);
        var cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.32, W * 1.02), roundedMat(0xdc2626));
        cross2.position.set(-L * 0.18, 0.78, 0);
        // Lightbar
        var lbRed = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.28), new THREE.MeshStandardMaterial({
          color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.1
        }));
        lbRed.position.set(L * 0.14, 1.12, -0.15);
        var lbBlue = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.28), new THREE.MeshStandardMaterial({
          color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.1
        }));
        lbBlue.position.set(L * 0.14, 1.12, 0.15);
        this.lightbars.push({ red: lbRed.material, blue: lbBlue.material });
        model.add(ambBody, redBand, cabWin, cross1, cross2, lbRed, lbBlue);
        this._addWheels(model, L, W * 0.98, 0.2, 0.46);
      } else if (v.type === 'suv') {
        var suvLower = new THREE.Mesh(new THREE.BoxGeometry(L, 0.5, W), bodyMat);
        suvLower.position.y = 0.44; suvLower.castShadow = true;
        var suvCab = new THREE.Mesh(new THREE.BoxGeometry(L * 0.74, 0.42, W * 0.92), bodyMat);
        suvCab.position.set(-0.1, 0.86, 0); suvCab.castShadow = true;
        var suvGlass = new THREE.Mesh(new THREE.BoxGeometry(L * 0.76, 0.28, W * 0.94), glassMat);
        suvGlass.position.set(-0.1, 0.84, 0);
        var rack = new THREE.Mesh(new THREE.BoxGeometry(L * 0.52, 0.06, W * 0.74), roundedMat(0x18181b, 0.5));
        rack.position.set(-0.1, 1.10, 0);
        var spare = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 10), roundedMat(0x18181b, 0.8));
        spare.rotation.z = Math.PI / 2; spare.position.set(-L / 2 - 0.05, 0.56, 0);
        model.add(suvLower, suvCab, suvGlass, rack, spare);
        this._addWheels(model, L, W, 0.22, 0.44);
      } else {
        // Hatchback & Sedan
        var isSedan = v.type === 'sedan';
        var cBase = new THREE.Mesh(new THREE.BoxGeometry(L, 0.4, W * 0.94), bodyMat);
        cBase.position.y = 0.36; cBase.castShadow = true;
        var cTop = new THREE.Mesh(new THREE.BoxGeometry(L * (isSedan ? 0.56 : 0.66), 0.34, W * 0.84), bodyMat);
        cTop.position.set(isSedan ? -0.05 : -0.18, 0.70, 0); cTop.castShadow = true;
        var cGlass = new THREE.Mesh(new THREE.BoxGeometry(L * (isSedan ? 0.58 : 0.68), 0.24, W * 0.86), glassMat);
        cGlass.position.set(isSedan ? -0.05 : -0.18, 0.68, 0);
        var fhl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.16), hlMat);
        fhl.position.set(L / 2, 0.38, -W * 0.28);
        var fhl2 = fhl.clone(); fhl2.position.z = W * 0.28;
        model.add(cBase, cTop, cGlass, fhl, fhl2);
        this._addWheels(model, L, W * 0.94, 0.18, 0.42);
      }

      if (v.dir === 'V') {
        model.rotation.y = -Math.PI / 2;
      }

      // Attach vehicleId to all child meshes for instant raycast picking
      model.traverse(function (obj) {
        if (obj.isMesh) obj.userData.vehicleId = v.id;
      });

      root.add(model);
      var wp = gridToWorld(v.x, v.y, v.len, v.dir);
      root.position.set(wp.x, 0, wp.z);
      return root;
    },

    loadBoard: function (level, vehicles, skinObj) {
      this.heroSkin = skinObj || GameConfig.SKINS[0];
      if (level.environment && level.environment !== this.currentEnvId) {
        this.setEnvironment(level.environment);
      }
      this._clearGroup(this.vehicleGroup);
      this._clearGroup(this.hintGroup);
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
          group: mesh,
          data: Object.assign({}, v),
          targetX: wp.x,
          targetZ: wp.z,
          baseY: 0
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

      // Glowing target footprint rectangle on the road
      var fpW = (v.dir === 'H' ? v.len : 1) * CELL - 0.14;
      var fpD = (v.dir === 'V' ? v.len : 1) * CELL - 0.14;
      var footprint = new THREE.Mesh(
        new THREE.PlaneGeometry(fpW, fpD),
        new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
      );
      footprint.rotation.x = -Math.PI / 2;
      footprint.position.set(to.x, 0.04, to.z);
      this.hintGroup.add(footprint);

      // Floating animated chevron arrow above vehicle
      var arrow = new THREE.Mesh(
        new THREE.ConeGeometry(0.32, 0.66, 4),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.85 })
      );
      var dx = to.x - from.x;
      var dz = to.z - from.z;
      arrow.position.set(from.x, 1.85, from.z);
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

    triggerBump: function (vehicleId, dirSign) {
      this.shakeTime = 0.18;
      var entry = this.vehicleMeshes[vehicleId];
      if (!entry) return;
      var pos = entry.group.position;
      this.spawnBurst(pos.x, 0.45, pos.z, 0xfbbf24, 6);
    },

    triggerExitSequence: function (onComplete) {
      var hero = this.vehicleMeshes['HERO'];
      if (!hero) { if (onComplete) onComplete(); return; }
      this.clearHint();
      this.exitAnim = {
        elapsed: 0,
        startX: hero.group.position.x,
        endX: HALF + 6.5,
        onComplete: onComplete
      };
      this.spawnBurst(HALF + 0.4, 1.2, hero.group.position.z, 0xf97316, 14);
      this.spawnBurst(HALF + 0.4, 1.4, hero.group.position.z, 0x22c55e, 14);
      this.spawnBurst(HALF + 0.4, 1.5, hero.group.position.z, 0xffffff, 10);
    },

    spawnBurst: function (x, y, z, color, count) {
      var maxP = (GameConfig.GRAPHICS_PRESETS[this.quality] || GameConfig.GRAPHICS_PRESETS.balanced).particles;
      var n = Math.min(count || 10, maxP);
      var geo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
      for (var i = 0; i < n; i++) {
        var mat = new THREE.MeshBasicMaterial({ color: color });
        var m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z);
        var ang = Math.random() * Math.PI * 2;
        var spd = 1.6 + Math.random() * 3.0;
        m.userData = {
          vx: Math.cos(ang) * spd,
          vy: 2.8 + Math.random() * 3.5,
          vz: Math.sin(ang) * spd,
          life: 0.9 + Math.random() * 0.5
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
        entry.baseY = 0.08;
        self.dragState = {
          id: vid,
          pointerId: e.pointerId,
          dir: entry.data.dir,
          len: entry.data.len,
          startGridX: entry.data.x,
          startGridY: entry.data.y,
          startWorld: pt.clone(),
          bounds: bounds,
          lastSnapped: entry.data.dir === 'H' ? entry.data.x : entry.data.y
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
          entry.targetX = wp.x;
          entry.group.position.x = wp.x;
          if (desired < ds.bounds.min - 0.18 || desired > ds.bounds.max + 0.18) {
            if (!ds.bumped) {
              ds.bumped = true;
              if (self.callbacks.onBump) self.callbacks.onBump(ds.id);
            }
          } else {
            ds.bumped = false;
          }
          ds.currentGrid = clamped;
        } else {
          var dzCells = (pt.z - ds.startWorld.z) / CELL;
          var desiredV = ds.startGridY + dzCells;
          var clampedV = Math.max(ds.bounds.min, Math.min(ds.bounds.max, desiredV));
          var wpV = gridToWorld(ds.startGridX, clampedV, ds.len, 'V');
          entry.targetZ = wpV.z;
          entry.group.position.z = wpV.z;
          if (desiredV < ds.bounds.min - 0.18 || desiredV > ds.bounds.max + 0.18) {
            if (!ds.bumped) {
              ds.bumped = true;
              if (self.callbacks.onBump) self.callbacks.onBump(ds.id);
            }
          } else {
            ds.bumped = false;
          }
          ds.currentGrid = clampedV;
        }
      });

      function endDrag(e) {
        if (!self.dragState) return;
        var ds = self.dragState;
        self.dragState = null;
        var entry = self.vehicleMeshes[ds.id];
        if (entry) entry.baseY = 0;

        var rawPos = ds.currentGrid !== undefined ? ds.currentGrid : (ds.dir === 'H' ? ds.startGridX : ds.startGridY);
        var snapped = Math.round(rawPos);
        var finalX = ds.dir === 'H' ? snapped : ds.startGridX;
        var finalY = ds.dir === 'V' ? snapped : ds.startGridY;

        if (self.callbacks.onMoveCommit) {
          self.callbacks.onMoveCommit(ds.id, finalX, finalY);
        }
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

        // Ambient menu orbit
        if (self.orbitMode && self.baseCamPos) {
          var ang = Math.sin(self.clock * 0.25) * 0.16;
          var rx = self.baseCamPos.x * Math.cos(ang) - self.baseCamPos.z * Math.sin(ang);
          var rz = self.baseCamPos.x * Math.sin(ang) + self.baseCamPos.z * Math.cos(ang);
          self.camera.position.set(rx, self.baseCamPos.y, rz);
          self.camera.lookAt(self.baseLookAt);
        } else if (self.shakeTime > 0 && self.baseCamPos) {
          self.shakeTime = Math.max(0, self.shakeTime - dt);
          var mag = self.shakeTime * 0.65;
          self.camera.position.set(
            self.baseCamPos.x + (Math.random() - 0.5) * mag,
            self.baseCamPos.y + (Math.random() - 0.5) * mag * 0.5,
            self.baseCamPos.z
          );
          if (self.shakeTime === 0) self.camera.position.copy(self.baseCamPos);
          self.camera.lookAt(self.baseLookAt);
        }

        // Smooth vehicle interpolation
        var lerpFactor = Math.min(1, dt * 15);
        Object.keys(self.vehicleMeshes).forEach(function (id) {
          var entry = self.vehicleMeshes[id];
          var isDragged = self.dragState && self.dragState.id === id;
          if (!isDragged && !(self.exitAnim && id === 'HERO')) {
            entry.group.position.x += (entry.targetX - entry.group.position.x) * lerpFactor;
            entry.group.position.z += (entry.targetZ - entry.group.position.z) * lerpFactor;
          }
          entry.group.position.y += (entry.baseY - entry.group.position.y) * lerpFactor;
        });

        // Flashing emergency vehicle lightbars
        var flash = Math.sin(self.clock * 11) > 0;
        for (var li = 0; li < self.lightbars.length; li++) {
          self.lightbars[li].red.emissiveIntensity = flash ? 1.5 : 0.15;
          self.lightbars[li].blue.emissiveIntensity = flash ? 0.15 : 1.5;
        }

        // Exit arrow pulse
        if (self.exitArrowMesh) {
          self.exitArrowMesh.children.forEach(function (c, idx) {
            var pulse = (Math.sin(self.clock * 5 - idx * 0.9) + 1) * 0.5;
            c.position.y = 0.04 + pulse * 0.06;
          });
        }

        // Hint arrow bobbing slide
        if (self.hintArrow) {
          var ud = self.hintArrow.userData;
          var t = (self.clock * 1.15) % 1;
          self.hintArrow.position.x = ud.fromX + (ud.toX - ud.fromX) * t;
          self.hintArrow.position.z = ud.fromZ + (ud.toZ - ud.fromZ) * t;
          self.hintArrow.position.y = 1.78 + Math.sin(self.clock * 6) * 0.16;
        }

        // Exit gate victory drive-out sequence
        if (self.exitAnim) {
          self.exitAnim.elapsed += dt;
          if (self.boomArm) {
            self.boomArm.rotation.x += (-Math.PI / 2.2 - self.boomArm.rotation.x) * Math.min(1, dt * 8);
          }
          var p = Math.min(1, self.exitAnim.elapsed / 1.05);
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

        // Particles update
        for (var pi = self.particles.length - 1; pi >= 0; pi--) {
          var pm = self.particles[pi];
          pm.userData.life -= dt;
          pm.userData.vy -= 9.8 * dt;
          pm.position.x += pm.userData.vx * dt;
          pm.position.y += pm.userData.vy * dt;
          pm.position.z += pm.userData.vz * dt;
          pm.rotation.x += dt * 4;
          pm.rotation.y += dt * 5;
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
