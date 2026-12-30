/* Bharat Traffic Escape v5.9.0 - Live 3D Showroom Turntable (All 18 Distinct Indian Vehicles) */
/* Dedicated lightweight mini-renderer with clearcoat paint, tire treads, live emergency strobes,
   proper GPU disposal, and auto-pause when leaving the Garage screen. */
(function (root) {
  'use strict';

  var Garage3D = {
    container: null, renderer: null, scene: null, camera: null,
    turntable: null, carMesh: null, lightbarRefs: [], rafId: null, active: false,
    dragging: false, lastX: 0, rotY: 0.65, currentKey: '', clock: 0, _lastTime: 0,

    ensureInit: function (container) {
      if (!container || typeof THREE === 'undefined') return false;
      this.container = container;
      if (this.renderer) {
        this._resize();
        return true;
      }
      var w = Math.max(240, container.clientWidth || 320);
      var h = Math.max(150, container.clientHeight || 180);
      try {
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      } catch (e) {
        return false;
      }
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      this.renderer.setSize(w, h);
      if (THREE.SRGBColorSpace) this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.24;

      container.innerHTML = '';
      this.renderer.domElement.style.display = 'block';
      this.renderer.domElement.style.width = '100%';
      this.renderer.domElement.style.height = '100%';
      this.renderer.domElement.style.touchAction = 'pan-y';
      container.appendChild(this.renderer.domElement);

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(34, w / h, 0.2, 40);
      this.camera.position.set(0, 2.05, 5.25);
      this.camera.lookAt(0, 0.56, 0);

      // Studio showroom 3-point lighting with warm metallic-gold rim
      this.scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 1.08));
      var key = new THREE.DirectionalLight(0xfff7e6, 1.9);
      key.position.set(5, 7, 6);
      var rim = new THREE.DirectionalLight(0xd9a547, 0.95);
      rim.position.set(-5, 3.5, -5);
      var fill = new THREE.DirectionalLight(0x60a5fa, 0.6);
      fill.position.set(-4, 5, 4);
      this.scene.add(key, rim, fill);

      // Luxury obsidian & brushed-gold showroom podium disc
      this.turntable = new THREE.Group();
      var base = new THREE.Mesh(
        new THREE.CylinderGeometry(2.0, 2.16, 0.16, 48),
        new THREE.MeshStandardMaterial({ color: 0x0b1120, roughness: 0.18, metalness: 0.84 })
      );
      base.position.y = -0.08;
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.97, 0.032, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0xd9a547 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.01;
      var innerRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.56, 0.016, 8, 64),
        new THREE.MeshBasicMaterial({ color: 0xf3d284, transparent: true, opacity: 0.45 })
      );
      innerRing.rotation.x = Math.PI / 2;
      innerRing.position.y = 0.012;
      var floorHalo = new THREE.Mesh(
        new THREE.CylinderGeometry(2.65, 2.65, 0.01, 48),
        new THREE.MeshStandardMaterial({ color: 0x090f1d, roughness: 0.32, metalness: 0.58 })
      );
      floorHalo.position.y = -0.17;
      this.turntable.add(floorHalo, base, ring, innerRing);
      this.scene.add(this.turntable);

      this._bindSpin();
      return true;
    },

    _resize: function () {
      if (!this.container || !this.renderer || !this.camera) return;
      var w = Math.max(240, this.container.clientWidth || 320);
      var h = Math.max(150, this.container.clientHeight || 180);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    },

    _bindSpin: function () {
      var el = this.renderer.domElement;
      var self = this;
      el.addEventListener('pointerdown', function (e) {
        self.dragging = true;
        self.lastX = e.clientX;
      });
      window.addEventListener('pointermove', function (e) {
        if (!self.dragging || !self.active) return;
        var dx = e.clientX - self.lastX;
        self.lastX = e.clientX;
        self.rotY += dx * 0.016;
      });
      window.addEventListener('pointerup', function () { self.dragging = false; });
    },

    _disposeGroup: function (group) {
      if (!group) return;
      var isCached = function (tex) {
        if (!tex) return true;
        if (typeof window !== 'undefined' && window.TextureLib && typeof window.TextureLib.isCached === 'function') {
          return window.TextureLib.isCached(tex);
        }
        return !!(tex.userData && tex.userData._bteCached);
      };
      group.traverse(function (node) {
        if (node.geometry && typeof node.geometry.dispose === 'function') node.geometry.dispose();
        if (node.material) {
          var mats = Array.isArray(node.material) ? node.material : [node.material];
          mats.forEach(function (m) {
            if (!m) return;
            ['map', 'bumpMap', 'roughnessMap', 'normalMap', 'emissiveMap'].forEach(function (k) {
              if (m[k] && !isCached(m[k]) && typeof m[k].dispose === 'function') m[k].dispose();
            });
            if (typeof m.dispose === 'function') m.dispose();
          });
        }
      });
    },

    _extrude: function (pts, depth, bevel, mat) {
      var s = new THREE.Shape();
      s.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
      s.closePath();
      var geo = new THREE.ExtrudeGeometry(s, {
        depth: depth,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel * 0.78,
        bevelSegments: 2
      });
      geo.translate(0, 0, -depth / 2);
      return new THREE.Mesh(geo, mat);
    },

    _addGlow: function (parent, x, y, z, color, scale, opacity) {
      if (typeof THREE.Sprite === 'undefined') return null;
      var tex = (typeof window !== 'undefined' && window.TextureLib && window.TextureLib.getGlowSpriteTexture)
        ? window.TextureLib.getGlowSpriteTexture()
        : null;
      if (!tex) return null;
      var sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, color: color, transparent: true, opacity: opacity || 0.75,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      sp.position.set(x, y, z);
      sp.scale.set(scale, scale, 1);
      parent.add(sp);
      return sp;
    },

    _addWheel: function (g, x, y, z, r, w, tireMat, rimMat, archMat, calMat) {
      var pivot = new THREE.Group();
      pivot.position.set(x, y, z);
      var t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 20), tireMat);
      t.rotation.x = Math.PI / 2;
      var rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, w + 0.014, 12), rimMat);
      rim.rotation.x = Math.PI / 2;
      pivot.add(t, rim);
      for (var sp = 0; sp < 5; sp++) {
        var spoke = new THREE.Mesh(new THREE.BoxGeometry(r * 1.08, 0.036, w + 0.022), archMat);
        spoke.rotation.z = (sp * Math.PI) / 2.5;
        pivot.add(spoke);
      }
      if (calMat) {
        var cal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, w + 0.018), calMat);
        cal.position.set(r * 0.22, r * 0.14, 0);
        pivot.add(cal);
      }
      g.add(pivot);
    },

    _addFourWheels: function (g, L, W, r, inset, tireMat, rimMat, archMat, calMat) {
      var xs = [-L / 2 + inset, L / 2 - inset];
      var zs = [-W / 2 + 0.01, W / 2 - 0.01];
      for (var i = 0; i < 2; i++) {
        for (var j = 0; j < 2; j++) {
          this._addWheel(g, xs[i], r, zs[j], r, 0.21, tireMat, rimMat, archMat, calMat);
        }
      }
    },

    _addLightsAndMirrors: function (g, halfL, W, yHl, yMir, hlMat, tlMat, darkMat, chromeMat, accent) {
      var bezelL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.24), darkMat);
      bezelL.position.set(halfL + 0.01, yHl, -W * 0.30);
      var bezelR = bezelL.clone(); bezelR.position.z = W * 0.30;
      var hlL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.10, 0.19), hlMat);
      hlL.position.set(halfL + 0.02, yHl, -W * 0.30);
      var hlR = hlL.clone(); hlR.position.z = W * 0.30;
      var tl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.08, W * 0.78), tlMat);
      tl.position.set(-halfL - 0.015, yHl + 0.03, 0);
      var gr = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, W * 0.44), chromeMat);
      gr.position.set(halfL + 0.02, yHl - 0.10, 0);
      var mL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.14), darkMat);
      mL.position.set(halfL * 0.44, yMir, -W * 0.56);
      var mR = mL.clone(); mR.position.z = W * 0.56;
      g.add(bezelL, bezelR, hlL, hlR, tl, gr, mL, mR);
      if (accent) {
        this._addGlow(g, halfL + 0.10, yHl, -W * 0.30, 0xfef08a, 0.52, 0.55);
        this._addGlow(g, halfL + 0.10, yHl, W * 0.30, 0xfef08a, 0.52, 0.55);
      }
    },

    _buildShowcaseModel: function (opts) {
      var g = new THREE.Group();
      this.lightbarRefs = [];
      var t = opts.type || 'sedan';
      var color = opts.color || '#f97316';
      var accent = opts.accent || '#ffffff';
      var trim = opts.trim || '#16a34a';
      var isLong = (opts.len === 3 || t === 'bus' || t === 'school_bus' || t === 'truck' || t === 'fire_engine');
      var L = isLong ? 2.86 : (t === 'bike' || t === 'scooter' ? 1.92 : (t === 'auto' || t === 'e_rickshaw' ? 2.02 : 2.26));
      var W = (t === 'bike' || t === 'scooter') ? 0.48 : 1.08;
      var halfL = L / 2;

      var treadPack = (typeof window !== 'undefined' && window.TextureLib && window.TextureLib.getTireTreadPack)
        ? window.TextureLib.getTireTreadPack()
        : null;
      var paint = function (col, rough, metal) {
        var r = rough !== undefined ? rough : 0.16;
        var m = metal !== undefined ? metal : 0.42;
        if (THREE.MeshPhysicalMaterial && r <= 0.32) {
          return new THREE.MeshPhysicalMaterial({ color: col, roughness: r, metalness: m, clearcoat: 0.95, clearcoatRoughness: 0.11 });
        }
        return new THREE.MeshStandardMaterial({ color: col, roughness: r, metalness: m });
      };

      var bodyMat = paint(color, 0.16, 0.42);
      var glassMat = new THREE.MeshStandardMaterial({ color: 0x0f2942, roughness: 0.05, metalness: 0.92 });
      var darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.72, metalness: 0.2 });
      var tireMat = new THREE.MeshStandardMaterial({
        color: 0x151519,
        bumpMap: treadPack ? treadPack.bump : null,
        bumpScale: 0.025,
        roughnessMap: treadPack ? treadPack.rough : null,
        roughness: 0.94,
        metalness: 0.03
      });
      var chromeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.12, metalness: 0.95 });
      var calMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
      var hlMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfde047, emissiveIntensity: 1.5 });
      var tlMat = new THREE.MeshStandardMaterial({ color: 0xfca5a5, emissive: 0xef4444, emissiveIntensity: 1.25 });

      if (t === 'auto') {
        // Iconic Yellow-Green 3-Wheeler Auto-Rickshaw
        var aLower = this._extrude([[-halfL, 0.18], [halfL - 0.14, 0.18], [halfL, 0.44], [halfL - 0.22, 0.62], [-halfL + 0.12, 0.62], [-halfL, 0.44]], W * 0.84, 0.05, paint('#16a34a', 0.24, 0.22));
        var aCanopy = this._extrude([[-halfL + 0.08, 0.62], [halfL - 0.30, 0.62], [halfL - 0.38, 1.12], [-halfL + 0.16, 1.24], [-halfL, 0.92]], W * 0.86, 0.06, paint('#facc15', 0.28, 0.14));
        var aWind = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.38, W * 0.72), glassMat); aWind.position.set(halfL - 0.30, 0.88, 0);
        var aBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12), darkMat); aBezel.rotation.z = Math.PI / 2; aBezel.position.set(halfL + 0.02, 0.44, 0);
        var aHl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12), hlMat); aHl.rotation.z = Math.PI / 2; aHl.position.set(halfL + 0.03, 0.44, 0);
        var aMirL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.14), darkMat); aMirL.position.set(halfL - 0.32, 0.82, -W * 0.50);
        var aMirR = aMirL.clone(); aMirR.position.z = W * 0.50;
        var aBumper = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.09, W * 0.86), chromeMat); aBumper.position.set(-halfL - 0.02, 0.28, 0);
        g.add(aLower, aCanopy, aWind, aBezel, aHl, aMirL, aMirR, aBumper);
        this._addGlow(g, halfL + 0.12, 0.44, 0, 0xfef08a, 0.65, 0.62);
        this._addWheel(g, halfL - 0.32, 0.19, 0, 0.19, 0.15, tireMat, chromeMat, darkMat, null);
        this._addWheel(g, -halfL + 0.40, 0.19, -W * 0.40, 0.19, 0.16, tireMat, chromeMat, darkMat, null);
        this._addWheel(g, -halfL + 0.40, 0.19, W * 0.40, 0.19, 0.16, tireMat, chromeMat, darkMat, null);
      } else if (t === 'e_rickshaw') {
        // Blue-White Open-Canopy Electric Toto Rickshaw
        var erBase = this._extrude([[-halfL, 0.20], [halfL, 0.20], [halfL, 0.52], [-halfL, 0.52]], W * 0.84, 0.04, paint('#0284c7', 0.22, 0.24));
        var erRoof = new THREE.Mesh(new THREE.BoxGeometry(L * 0.90, 0.10, W * 0.88), paint('#f8fafc', 0.28, 0.18));
        erRoof.position.set(-0.08, 1.24, 0);
        var erSeat = new THREE.Mesh(new THREE.BoxGeometry(L * 0.58, 0.26, W * 0.72), darkMat);
        erSeat.position.set(-0.24, 0.62, 0);
        g.add(erBase, erRoof, erSeat);
        for (var ex = -1; ex <= 1; ex += 2) {
          for (var ez = -1; ez <= 1; ez += 2) {
            var post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.72, 6), chromeMat);
            post.position.set(ex * (halfL * 0.62), 0.86, ez * (W * 0.37));
            g.add(post);
          }
        }
        var erHl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 10), hlMat); erHl.rotation.z = Math.PI / 2; erHl.position.set(halfL + 0.03, 0.40, 0);
        g.add(erHl);
        this._addGlow(g, halfL + 0.10, 0.40, 0, 0xfef08a, 0.58, 0.58);
        this._addWheel(g, halfL - 0.34, 0.19, 0, 0.19, 0.14, tireMat, chromeMat, darkMat, null);
        this._addWheel(g, -halfL + 0.38, 0.19, -W * 0.39, 0.19, 0.15, tireMat, chromeMat, darkMat, null);
        this._addWheel(g, -halfL + 0.38, 0.19, W * 0.39, 0.19, 0.15, tireMat, chromeMat, darkMat, null);
      } else if (t === 'bike' || t === 'scooter') {
        var isScoot = (t === 'scooter');
        var bCol = isScoot ? '#38bdf8' : '#e11d48';
        var bFrame = new THREE.Mesh(new THREE.BoxGeometry(L * 0.74, isScoot ? 0.38 : 0.34, 0.28), paint(bCol, 0.16, 0.45));
        bFrame.position.y = 0.44;
        var bTank = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.26, 0.34), paint(bCol, 0.14, 0.55));
        bTank.position.set(isScoot ? 0.36 : 0.24, isScoot ? 0.70 : 0.68, 0);
        var bSeat = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.32), darkMat);
        bSeat.position.set(-0.26, 0.68, 0);
        var bFork = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.58, 0.18), chromeMat);
        bFork.position.set(0.58, 0.54, 0); bFork.rotation.z = 0.26;
        var bHandle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.74), chromeMat);
        bHandle.position.set(0.46, 0.90, 0);
        var bExhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.82, 10), chromeMat);
        bExhaust.rotation.z = Math.PI / 2 - 0.12; bExhaust.position.set(-0.34, 0.34, 0.20);
        var bHl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), hlMat);
        bHl.position.set(0.66, 0.78, 0);
        var bTl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.16), tlMat);
        bTl.position.set(-0.78, 0.62, 0);
        g.add(bFrame, bTank, bSeat, bFork, bHandle, bExhaust, bHl, bTl);
        this._addGlow(g, 0.78, 0.78, 0, 0xfef08a, 0.68, 0.62);
        var wr = isScoot ? 0.22 : 0.29;
        this._addWheel(g, 0.62, wr, 0, wr, 0.14, tireMat, chromeMat, darkMat, calMat);
        this._addWheel(g, -0.62, wr, 0, wr, 0.15, tireMat, chromeMat, darkMat, calMat);
      } else if (t === 'tractor') {
        // Rural Indian Farm Tractor: massive rear tires, vertical exhaust, high hood
        var trHood = this._extrude([[-0.10, 0.36], [halfL, 0.36], [halfL, 0.88], [-0.10, 0.94]], W * 0.66, 0.05, paint('#16a34a', 0.28, 0.25));
        var trCab = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.66, W * 0.78), paint('#15803d', 0.36, 0.18));
        trCab.position.set(-halfL * 0.44, 0.94, 0);
        var trRoof = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, W * 0.86), paint('#fef08a', 0.3));
        trRoof.position.set(-halfL * 0.44, 1.48, 0);
        var trEx = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.82, 10), darkMat);
        trEx.position.set(halfL * 0.46, 1.18, 0.22);
        var trGr = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.34, W * 0.48), chromeMat);
        trGr.position.set(halfL + 0.03, 0.62, 0);
        g.add(trHood, trCab, trRoof, trEx, trGr);
        this._addWheel(g, -halfL * 0.44, 0.44, -W * 0.44, 0.44, 0.26, tireMat, paint('#facc15', 0.3, 0.25), darkMat, null);
        this._addWheel(g, -halfL * 0.44, 0.44, W * 0.44, 0.44, 0.26, tireMat, paint('#facc15', 0.3, 0.25), darkMat, null);
        this._addWheel(g, halfL * 0.64, 0.22, -W * 0.34, 0.22, 0.16, tireMat, paint('#facc15', 0.3, 0.25), darkMat, null);
        this._addWheel(g, halfL * 0.64, 0.22, W * 0.34, 0.22, 0.16, tireMat, paint('#facc15', 0.3, 0.25), darkMat, null);
      } else if (t === 'truck') {
        var tCab = this._extrude([[-0.15, 0.22], [halfL, 0.22], [halfL, 0.94], [halfL - 0.26, 1.24], [0.42, 1.24], [0.36, 1.02], [-0.15, 1.02]], W * 0.95, 0.06, bodyMat);
        var crown = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, W * 0.90), paint('#facc15', 0.25, 0.2)); crown.position.set(halfL - 0.38, 1.38, 0);
        var cabWin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, W * 0.88), glassMat); cabWin.position.set(halfL - 0.08, 0.92, 0);
        var cargoLen = L - 1.15;
        var cargo = new THREE.Mesh(new THREE.BoxGeometry(cargoLen, 1.16, W * 1.03), paint('#c2410c', 0.56, 0.12)); cargo.position.set(-0.56, 0.82, 0);
        var tarp = new THREE.Mesh(new THREE.BoxGeometry(cargoLen * 0.96, 0.22, W * 0.98), paint('#0ea5e9', 0.36, 0.12)); tarp.position.set(-0.56, 1.50, 0);
        var band = new THREE.Mesh(new THREE.BoxGeometry(cargoLen * 1.01, 0.15, W * 1.05), paint('#fde047', 0.28, 0.12)); band.position.set(-0.56, 0.62, 0);
        g.add(tCab, crown, cabWin, cargo, tarp, band);
        this._addLightsAndMirrors(g, halfL, W, 0.44, 0.92, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.25, 0.62, tireMat, chromeMat, darkMat, calMat);
      } else if (t === 'mini_truck') {
        var mCab = this._extrude([[0.0, 0.20], [halfL, 0.20], [halfL, 0.84], [halfL - 0.26, 1.08], [0.0, 1.08]], W * 0.90, 0.05, bodyMat);
        var mBed = new THREE.Mesh(new THREE.BoxGeometry(L * 0.54, 0.40, W * 0.94), darkMat); mBed.position.set(-halfL * 0.46, 0.48, 0);
        var mWin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, W * 0.86), glassMat); mWin.position.set(halfL - 0.06, 0.80, 0);
        g.add(mCab, mBed, mWin);
        this._addLightsAndMirrors(g, halfL, W, 0.38, 0.78, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.21, 0.46, tireMat, chromeMat, darkMat, calMat);
      } else if (t === 'bus' || t === 'school_bus') {
        var isSchool = (t === 'school_bus');
        var bPts = [[-halfL, 0.22], [halfL, 0.22], [halfL, 1.24], [halfL - 0.16, 1.40], [-halfL + 0.12, 1.40], [-halfL, 1.24]];
        var bBody = this._extrude(bPts, W * 0.96, 0.07, isSchool ? paint('#facc15', 0.22, 0.16) : bodyMat);
        var bWin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.93, 0.40, W * 1.05), glassMat); bWin.position.set(0, 0.94, 0);
        var bBand = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.12, W * 1.06), paint(isSchool ? '#111827' : '#fde047', 0.26, 0.2)); bBand.position.y = 0.56;
        g.add(bBody, bWin, bBand);
        if (!isSchool) {
          var acUnit = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.15, W * 0.62), chromeMat); acUnit.position.set(0, 1.49, 0);
          var route = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, W * 0.68), hlMat); route.position.set(halfL + 0.05, 1.20, 0);
          g.add(acUnit, route);
        }
        this._addLightsAndMirrors(g, halfL, W, 0.42, 0.96, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.25, 0.72, tireMat, chromeMat, darkMat, calMat);
      } else if (t === 'fire_engine') {
        var feBody = this._extrude([[-halfL, 0.22], [halfL, 0.22], [halfL, 1.12], [halfL - 0.18, 1.26], [-halfL, 1.26]], W * 0.96, 0.07, paint('#dc2626', 0.18, 0.28));
        var feWin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.28, 0.36, W * 1.05), glassMat); feWin.position.set(halfL - 0.56, 0.92, 0);
        var ladder = new THREE.Mesh(new THREE.BoxGeometry(L * 0.72, 0.12, 0.36), chromeMat); ladder.position.set(-0.34, 1.37, 0);
        var lbR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.28), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 2.0 })); lbR.position.set(halfL - 0.52, 1.35, -0.20);
        var lbA = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.28), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 2.0 })); lbA.position.set(halfL - 0.52, 1.35, 0.20);
        this.lightbarRefs.push({ a: lbR.material, b: lbA.material, ga: this._addGlow(g, halfL - 0.52, 1.42, -0.20, 0xef4444, 0.95, 0.85), gb: this._addGlow(g, halfL - 0.52, 1.42, 0.20, 0xfacc15, 0.95, 0.85) });
        g.add(feBody, feWin, ladder, lbR, lbA);
        this._addLightsAndMirrors(g, halfL, W, 0.44, 0.92, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.25, 0.68, tireMat, chromeMat, darkMat, calMat);
      } else if (t === 'ambulance') {
        var amBody = this._extrude([[-halfL, 0.20], [halfL, 0.20], [halfL, 0.82], [halfL - 0.34, 1.12], [-halfL + 0.08, 1.12], [-halfL, 0.98]], W * 0.94, 0.06, paint('#f8fafc', 0.16, 0.24));
        var rBand = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.14, W * 1.02), paint('#ef4444', 0.25, 0.2)); rBand.position.y = 0.50;
        var aWin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.32, 0.30, W * 1.05), glassMat); aWin.position.set(halfL - 0.52, 0.86, 0);
        var cr1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.11, W * 1.04), paint('#dc2626', 0.3)); cr1.position.set(-halfL * 0.30, 0.80, 0);
        var cr2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.36, W * 1.04), paint('#dc2626', 0.3)); cr2.position.set(-halfL * 0.30, 0.80, 0);
        var lbR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.26), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 2.0 })); lbR.position.set(halfL - 0.66, 1.21, -0.16);
        var lbB = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.26), new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 2.0 })); lbB.position.set(halfL - 0.66, 1.21, 0.16);
        this.lightbarRefs.push({ a: lbR.material, b: lbB.material, ga: this._addGlow(g, halfL - 0.66, 1.28, -0.16, 0xef4444, 0.92, 0.85), gb: this._addGlow(g, halfL - 0.66, 1.28, 0.16, 0x3b82f6, 0.92, 0.85) });
        g.add(amBody, rBand, aWin, cr1, cr2, lbR, lbB);
        this._addLightsAndMirrors(g, halfL, W, 0.42, 0.84, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.22, 0.48, tireMat, chromeMat, darkMat, calMat);
      } else if (t === 'police') {
        var polBody = this._extrude([[-halfL, 0.20], [halfL, 0.20], [halfL, 0.56], [halfL - 0.42, 0.68], [halfL - 0.72, 1.08], [-halfL + 0.12, 1.08], [-halfL, 0.68]], W * 0.94, 0.06, paint('#f8fafc', 0.16, 0.26));
        var pStripe = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.13, W * 1.04), paint('#1d4ed8', 0.24, 0.3)); pStripe.position.y = 0.46;
        var pWin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.62, 0.28, W * 1.05), glassMat); pWin.position.set(-0.08, 0.89, 0);
        var pbR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.26), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 2.0 })); pbR.position.set(0.05, 1.17, -0.15);
        var pbB = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.26), new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 2.0 })); pbB.position.set(0.05, 1.17, 0.15);
        this.lightbarRefs.push({ a: pbR.material, b: pbB.material, ga: this._addGlow(g, 0.05, 1.24, -0.15, 0xef4444, 0.92, 0.85), gb: this._addGlow(g, 0.05, 1.24, 0.15, 0x3b82f6, 0.92, 0.85) });
        g.add(polBody, pStripe, pWin, pbR, pbB);
        this._addLightsAndMirrors(g, halfL, W, 0.42, 0.72, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.23, 0.48, tireMat, chromeMat, darkMat, calMat);
      } else if (t === 'suv' || t === 'premium_suv') {
        var isPrem = (t === 'premium_suv');
        var suvBody = this._extrude([[-halfL, 0.20], [halfL, 0.20], [halfL, 0.58], [halfL - 0.40, 0.68], [halfL - 0.68, 1.10], [-halfL + 0.12, 1.10], [-halfL, 0.68]], W * 0.94, 0.06, isPrem ? paint('#1e293b', 0.14, 0.58) : bodyMat);
        var sWin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.64, 0.30, W * 1.05), glassMat); sWin.position.set(-0.08, 0.90, 0);
        g.add(suvBody, sWin);
        if (isPrem) {
          var ledBar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, W * 0.88), hlMat); ledBar.position.set(halfL + 0.04, 0.50, 0);
          var roofGlass = new THREE.Mesh(new THREE.BoxGeometry(L * 0.42, 0.03, W * 0.62), glassMat); roofGlass.position.set(-0.08, 1.14, 0);
          g.add(ledBar, roofGlass);
        } else {
          var rack = new THREE.Mesh(new THREE.BoxGeometry(L * 0.50, 0.05, W * 0.74), chromeMat); rack.position.set(-0.14, 1.18, 0);
          var spare = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.15, 14), tireMat); spare.rotation.z = Math.PI / 2; spare.position.set(-halfL - 0.07, 0.58, 0);
          g.add(rack, spare);
        }
        this._addLightsAndMirrors(g, halfL, W, 0.46, 0.74, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.24, 0.48, tireMat, chromeMat, darkMat, calMat);
      } else if (t === 'van') {
        var vBody = this._extrude([[-halfL, 0.20], [halfL, 0.20], [halfL, 0.76], [halfL - 0.34, 1.08], [-halfL, 1.08]], W * 0.92, 0.06, bodyMat);
        var vBand = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.14, W * 1.02), paint('#fef08a', 0.28, 0.15)); vBand.position.y = 0.48;
        var vWin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.30, 0.30, W * 1.05), glassMat); vWin.position.set(halfL - 0.52, 0.84, 0);
        g.add(vBody, vBand, vWin);
        this._addLightsAndMirrors(g, halfL, W, 0.42, 0.82, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.22, 0.46, tireMat, chromeMat, darkMat, calMat);
      } else {
        // Hatchback, Sedan, and EV Car (beveled sculpted silhouette + racing stripe + shark-fin!)
        var isHatch = (t === 'hatch');
        var isEv = (t === 'ev_car');
        var cMat = isEv ? paint('#06b6d4', 0.14, 0.48) : bodyMat;
        var cPts = isHatch
          ? [[-halfL, 0.18], [halfL, 0.18], [halfL, 0.46], [halfL - 0.36, 0.58], [halfL - 0.70, 0.94], [-halfL + 0.34, 0.94], [-halfL + 0.05, 0.54], [-halfL, 0.38]]
          : [[-halfL, 0.18], [halfL, 0.18], [halfL, 0.46], [halfL - 0.46, 0.58], [halfL - 0.80, 0.92], [-halfL + 0.70, 0.92], [-halfL + 0.36, 0.58], [-halfL, 0.52]];
        g.add(this._extrude(cPts, W * 0.90, 0.06, cMat));
        var win = new THREE.Mesh(new THREE.BoxGeometry(L * (isHatch ? 0.56 : 0.48), 0.26, W * 1.02), glassMat);
        win.position.set(isHatch ? -0.14 : -0.02, 0.74, 0);
        var stripe = new THREE.Mesh(new THREE.BoxGeometry(L * 0.54, 0.028, 0.15), new THREE.MeshBasicMaterial({ color: accent }));
        stripe.position.set(-0.04, 0.985, 0);
        var tStripe = new THREE.Mesh(new THREE.BoxGeometry(L * 0.52, 0.032, 0.065), new THREE.MeshBasicMaterial({ color: trim }));
        tStripe.position.set(-0.04, 0.99, 0);
        var fin = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.13, 4), darkMat);
        fin.position.set(-0.46, 1.04, 0); fin.rotation.z = 0.24;
        g.add(win, stripe, tStripe, fin);
        if (isEv) {
          var evTrim = new THREE.Mesh(new THREE.BoxGeometry(L * 0.84, 0.045, W * 1.01), paint('#22c55e', 0.22, 0.3));
          evTrim.position.y = 0.26;
          g.add(evTrim);
        }
        this._addLightsAndMirrors(g, halfL, W, 0.39, 0.64, hlMat, tlMat, darkMat, chromeMat, true);
        this._addFourWheels(g, L, W, 0.22, 0.46, tireMat, chromeMat, darkMat, calMat);
      }

      return g;
    },

    show: function (container, opts) {
      if (!this.ensureInit(container)) return;
      opts = opts || {};
      var key = (opts.type || 'sedan') + '|' + (opts.color || '#f97316') + '|' + (opts.accent || '#fff');
      if (this.currentKey !== key) {
        this.currentKey = key;
        if (this.carMesh) {
          this.turntable.remove(this.carMesh);
          this._disposeGroup(this.carMesh);
        }
        this.carMesh = this._buildShowcaseModel(opts);
        this.turntable.add(this.carMesh);
      }
      this.active = true;
      this._resize();
      if (!this.rafId) this._loop();
    },

    hide: function () {
      this.active = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    },

    _loop: function () {
      var self = this;
      self._lastTime = performance.now();
      function frame(now) {
        if (!self.active) { self.rafId = null; return; }
        self.rafId = requestAnimationFrame(frame);
        var dt = Math.min(0.05, (now - self._lastTime) / 1000);
        self._lastTime = now;
        self.clock += dt;
        if (!self.dragging) self.rotY += dt * 0.85;
        if (self.turntable) self.turntable.rotation.y = self.rotY;
        if (self.lightbarRefs && self.lightbarRefs.length) {
          var flash = Math.sin(self.clock * 11) > 0;
          for (var i = 0; i < self.lightbarRefs.length; i++) {
            var lb = self.lightbarRefs[i];
            lb.a.emissiveIntensity = flash ? 2.2 : 0.15;
            lb.b.emissiveIntensity = flash ? 0.15 : 2.2;
            if (lb.ga && lb.ga.material) lb.ga.material.opacity = flash ? 0.88 : 0.08;
            if (lb.gb && lb.gb.material) lb.gb.material.opacity = flash ? 0.08 : 0.88;
          }
        }
        if (self.renderer && self.scene && self.camera) {
          self.renderer.render(self.scene, self.camera);
        }
      }
      this.rafId = requestAnimationFrame(frame);
    }
  };

  root.Garage3D = Garage3D;
})(typeof window !== 'undefined' ? window : globalThis);
