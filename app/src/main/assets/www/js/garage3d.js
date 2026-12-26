/* Bharat Traffic Escape v5.4.0 - Live 3D Rotating Garage Showroom Turntable */
/* Lightweight dedicated mini-renderer that auto-pauses when leaving the Garage screen. */
(function (root) {
  'use strict';

  var Garage3D = {
    container: null, renderer: null, scene: null, camera: null,
    turntable: null, carMesh: null, rafId: null, active: false,
    dragging: false, lastX: 0, rotY: 0.65, currentKey: '',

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
      this.renderer.toneMappingExposure = 1.22;

      container.innerHTML = '';
      this.renderer.domElement.style.display = 'block';
      this.renderer.domElement.style.width = '100%';
      this.renderer.domElement.style.height = '100%';
      this.renderer.domElement.style.touchAction = 'pan-y';
      container.appendChild(this.renderer.domElement);

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(34, w / h, 0.2, 40);
      this.camera.position.set(0, 2.0, 5.2);
      this.camera.lookAt(0, 0.55, 0);

      // Studio showroom 3-point lighting!
      this.scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 1.05));
      var key = new THREE.DirectionalLight(0xfff7e6, 1.85);
      key.position.set(5, 7, 6);
      var rim = new THREE.DirectionalLight(0xd9a547, 0.85);
      rim.position.set(-5, 3.5, -5);
      var fill = new THREE.DirectionalLight(0x60a5fa, 0.55);
      fill.position.set(-4, 5, 4);
      this.scene.add(key, rim, fill);

      // Luxury obsidian & brushed-gold showroom podium disc
      this.turntable = new THREE.Group();
      var base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.98, 2.14, 0.16, 48),
        new THREE.MeshStandardMaterial({ color: 0x0b1120, roughness: 0.18, metalness: 0.82 })
      );
      base.position.y = -0.08;
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.95, 0.032, 12, 64),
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
        new THREE.CylinderGeometry(2.6, 2.6, 0.01, 48),
        new THREE.MeshStandardMaterial({ color: 0x090f1d, roughness: 0.35, metalness: 0.55 })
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

    _buildShowcaseModel: function (opts) {
      var g = new THREE.Group();
      var color = opts.color || '#f97316';
      var accent = opts.accent || '#ffffff';
      var trim = opts.trim || '#16a34a';
      var isLong = (opts.len === 3 || opts.type === 'bus' || opts.type === 'school_bus' || opts.type === 'truck' || opts.type === 'fire_engine');
      var L = isLong ? 2.75 : 2.15;
      var W = 1.05;
      var halfL = L / 2;

      var bodyMat = THREE.MeshPhysicalMaterial
        ? new THREE.MeshPhysicalMaterial({ color: color, roughness: 0.16, metalness: 0.42, clearcoat: 0.95, clearcoatRoughness: 0.12 })
        : new THREE.MeshStandardMaterial({ color: color, roughness: 0.18, metalness: 0.42 });
      var glassMat = new THREE.MeshStandardMaterial({ color: 0x0f2942, roughness: 0.06, metalness: 0.9 });
      var darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65, metalness: 0.25 });
      var chromeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.12, metalness: 0.95 });
      var hlMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      var tlMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

      var hBase = isLong ? 0.85 : 0.46;
      var lower = new THREE.Mesh(new THREE.BoxGeometry(L, hBase, W), bodyMat);
      lower.position.y = 0.24 + hBase / 2;
      g.add(lower);

      if (!isLong) {
        var cabin = new THREE.Mesh(new THREE.BoxGeometry(L * 0.56, 0.36, W * 0.86), bodyMat);
        cabin.position.set(-0.08, 0.84, 0);
        var win = new THREE.Mesh(new THREE.BoxGeometry(L * 0.52, 0.26, W * 0.90), glassMat);
        win.position.set(-0.08, 0.83, 0);
        var stripe = new THREE.Mesh(new THREE.BoxGeometry(L * 0.54, 0.028, 0.14), new THREE.MeshBasicMaterial({ color: accent }));
        stripe.position.set(-0.08, 1.03, 0);
        var tStripe = new THREE.Mesh(new THREE.BoxGeometry(L * 0.52, 0.032, 0.06), new THREE.MeshBasicMaterial({ color: trim }));
        tStripe.position.set(-0.08, 1.034, 0);
        var fin = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.12, 4), darkMat);
        fin.position.set(-0.46, 1.07, 0);
        g.add(cabin, win, stripe, tStripe, fin);
      } else {
        var winB = new THREE.Mesh(new THREE.BoxGeometry(L * 0.90, 0.32, W * 1.03), glassMat);
        winB.position.set(0, 0.86, 0);
        var band = new THREE.Mesh(new THREE.BoxGeometry(L * 1.01, 0.10, W * 1.03), new THREE.MeshBasicMaterial({ color: accent }));
        band.position.y = 0.54;
        g.add(winB, band);
      }

      // Headlights, connected rear LED bar, chrome grille & splitter
      var hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.10, W * 0.72), hlMat);
      hl.position.set(halfL + 0.01, 0.44, 0);
      var tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, W * 0.80), tlMat);
      tl.position.set(-halfL - 0.01, 0.46, 0);
      var gr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.15, W * 0.48), chromeMat);
      gr.position.set(halfL + 0.01, 0.32, 0);
      g.add(hl, tl, gr);

      // 4 5-spoke metallic alloy wheels!
      var wGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.20, 18);
      var rGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.215, 10);
      var xs = [-halfL + 0.46, halfL - 0.46];
      var zs = [-W / 2 - 0.02, W / 2 + 0.02];
      for (var i = 0; i < 2; i++) {
        for (var j = 0; j < 2; j++) {
          var wt = new THREE.Mesh(wGeo, darkMat); wt.rotation.x = Math.PI / 2; wt.position.set(xs[i], 0.24, zs[j]);
          var wr = new THREE.Mesh(rGeo, chromeMat); wr.rotation.x = Math.PI / 2; wr.position.set(xs[i], 0.24, zs[j]);
          g.add(wt, wr);
        }
      }
      return g;
    },

    show: function (container, opts) {
      if (!this.ensureInit(container)) return;
      opts = opts || {};
      var key = (opts.type || 'sedan') + '|' + (opts.color || '#f97316') + '|' + (opts.accent || '#fff');
      if (this.currentKey !== key) {
        this.currentKey = key;
        if (this.carMesh) this.turntable.remove(this.carMesh);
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
      function frame() {
        if (!self.active) { self.rafId = null; return; }
        self.rafId = requestAnimationFrame(frame);
        if (!self.dragging) self.rotY += 0.014;
        if (self.turntable) self.turntable.rotation.y = self.rotY;
        if (self.renderer && self.scene && self.camera) {
          self.renderer.render(self.scene, self.camera);
        }
      }
      this.rafId = requestAnimationFrame(frame);
    }
  };

  root.Garage3D = Garage3D;
})(typeof window !== 'undefined' ? window : globalThis);
