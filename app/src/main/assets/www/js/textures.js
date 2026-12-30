/* Bharat Traffic Escape V5.0.0 - Cached Studio PBR Texture & 2K Skybox Manager */
(function (root) {
  'use strict';

  var TextureLib = {
    cache: {},
    loader: null,

    _ensureLoader: function () {
      if (!this.loader && typeof THREE !== 'undefined' && THREE.TextureLoader) {
        this.loader = new THREE.TextureLoader();
      }
      return this.loader;
    },

    isCached: function (tex) {
      return !!(tex && tex.userData && tex.userData._bteCached === true);
    },

    load: function (relPath, opts) {
      opts = opts || {};
      var key = relPath + '|' + (opts.repeat ? opts.repeat.join('x') : '1x1') + '|' + (opts.srgb ? 's' : 'l');
      if (this.cache[key]) return this.cache[key];
      var loader = this._ensureLoader();
      if (!loader) return null;
      var tex = loader.load(relPath, function (loaded) {
        if (opts.onLoad) opts.onLoad(loaded);
      });
      tex.userData = tex.userData || {};
      tex.userData._bteCached = true;
      if (opts.anisotropy) tex.anisotropy = opts.anisotropy;
      if (opts.srgb && typeof THREE !== 'undefined' && THREE.SRGBColorSpace) {
        tex.colorSpace = THREE.SRGBColorSpace;
      }
      if (opts.repeat) {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(opts.repeat[0], opts.repeat[1]);
      }
      if (opts.equirect && typeof THREE !== 'undefined') {
        tex.mapping = THREE.EquirectangularReflectionMapping;
      }
      this.cache[key] = tex;
      return tex;
    },

    getAsphaltPack: function (envId) {
      var k = 'city';
      if (envId === 'highway') k = 'highway';
      else if (envId === 'rainy_city') k = 'rain';
      else if (envId === 'coastal_night' || envId === 'festival_city') k = 'night';
      else if (envId === 'indian_village') k = 'village';
      var normName = (k === 'rain' || k === 'night') ? 'rain' : 'city';
      return {
        map: this.load('textures/asphalt_' + k + '_albedo.png', { srgb: true, anisotropy: 8 }),
        rough: this.load('textures/asphalt_' + k + '_rough.png', { srgb: false }),
        normal: this.load('textures/asphalt_' + normName + '_normal.png', { srgb: false })
      };
    },

    getSkyboxUrl: function (envId) {
      if (envId === 'highway') return 'textures/sky_sunset.jpg';
      if (envId === 'rainy_city') return 'textures/sky_rain.jpg';
      if (envId === 'coastal_night') return 'textures/sky_night.jpg';
      if (envId === 'festival_city') return 'textures/sky_festival.jpg';
      return 'textures/sky_day.jpg';
    },

    getFacadeUrl: function (envId, idx) {
      if (envId === 'coastal_night') return 'textures/bldg_glass_night.png';
      if (envId === 'festival_city') return 'textures/bldg_festival_night.png';
      if (envId === 'indian_village') return 'textures/bldg_village_cottage.png';
      if (envId === 'metro_city' || envId === 'mumbai_city' || envId === 'rainy_city') return 'textures/bldg_glass_modern.png';
      var list = ['textures/bldg_indian_bazaar_1.png', 'textures/bldg_indian_bazaar_2.png', 'textures/bldg_indian_bazaar_3.png'];
      return list[Math.abs(idx || 0) % list.length];
    },

    /* Deterministic pseudo-random helper so puddles & treads match across reloads */
    _rand: function (seed) {
      var s = seed % 2147483647;
      if (s <= 0) s += 2147483646;
      return function () {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
    },

    _tagCached: function (key, tex) {
      if (!tex) return null;
      tex.userData = tex.userData || {};
      tex.userData._bteCached = true;
      this.cache[key] = tex;
      return tex;
    },

    /* Soft radial falloff glow sprite used for selective emissive bloom (zero post-processing cost!) */
    getGlowSpriteTexture: function () {
      var key = '__proc_glow_sprite__';
      if (this.cache[key]) return this.cache[key];
      if (typeof document === 'undefined' || typeof THREE === 'undefined') return null;
      var c = document.createElement('canvas');
      c.width = 128; c.height = 128;
      var ctx = c.getContext('2d');
      var g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0.0, 'rgba(255,255,255,1.0)');
      g.addColorStop(0.18, 'rgba(255,255,255,0.72)');
      g.addColorStop(0.42, 'rgba(255,255,255,0.22)');
      g.addColorStop(0.75, 'rgba(255,255,255,0.04)');
      g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      var tex = new THREE.CanvasTexture(c);
      if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      return this._tagCached(key, tex);
    },

    /* Elongated soft streak texture for wet asphalt lamp/neon/headlight reflection smears */
    getWetStreakTexture: function () {
      var key = '__proc_wet_streak__';
      if (this.cache[key]) return this.cache[key];
      if (typeof document === 'undefined' || typeof THREE === 'undefined') return null;
      var c = document.createElement('canvas');
      c.width = 64; c.height = 256;
      var ctx = c.getContext('2d');
      var g = ctx.createRadialGradient(32, 128, 4, 32, 128, 118);
      g.addColorStop(0.0, 'rgba(255,255,255,0.90)');
      g.addColorStop(0.35, 'rgba(255,255,255,0.38)');
      g.addColorStop(0.72, 'rgba(255,255,255,0.08)');
      g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
      ctx.save();
      ctx.scale(0.55, 1.0);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 256);
      ctx.restore();
      var tex = new THREE.CanvasTexture(c);
      if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      return this._tagCached(key, tex);
    },

    /* Localized puddle roughnessMap + metalnessMap (near-zero roughness in puddles, rough dry asphalt outside) */
    getPuddleMaps: function (envId) {
      var isRain = envId === 'rainy_city';
      var isNightWet = envId === 'coastal_night' || envId === 'festival_city';
      var mode = isRain ? 'rain' : (isNightWet ? 'nightwet' : 'dry');
      var rKey = '__proc_puddle_rough_' + mode;
      var mKey = '__proc_puddle_metal_' + mode;
      if (this.cache[rKey] && this.cache[mKey]) {
        return { rough: this.cache[rKey], metal: this.cache[mKey] };
      }
      if (typeof document === 'undefined' || typeof THREE === 'undefined') return null;

      var S = 512;
      var rc = document.createElement('canvas'); rc.width = S; rc.height = S;
      var rctx = rc.getContext('2d');
      var mc = document.createElement('canvas'); mc.width = S; mc.height = S;
      var mctx = mc.getContext('2d');

      // Base roughness: dry matte asphalt vs damp monsoon concrete
      rctx.fillStyle = isRain ? '#8d8d8d' : (isNightWet ? '#a8a8a8' : '#e0e0e0');
      rctx.fillRect(0, 0, S, S);
      // Base metalness: dielectric asphalt
      mctx.fillStyle = isRain ? '#202020' : (isNightWet ? '#141414' : '#050505');
      mctx.fillRect(0, 0, S, S);

      var rnd = this._rand(isRain ? 9041 : (isNightWet ? 5521 : 1337));
      // Micro-grain contrast so dry pavement never looks flat plastic
      for (var i = 0; i < 4200; i++) {
        var gx = rnd() * S, gy = rnd() * S;
        var v = Math.round((isRain ? 105 : 195) + rnd() * 48);
        rctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.32)';
        rctx.fillRect(gx, gy, 2, 2);
      }

      if (isRain || isNightWet) {
        // Organic localized rain puddles (near-zero roughness 0.04–0.11 + higher Fresnel metalness sheen)
        var count = isRain ? 28 : 14;
        for (var p = 0; p < count; p++) {
          var px = rnd() * S, py = rnd() * S;
          var rx = (isRain ? 28 : 22) + rnd() * (isRain ? 58 : 38);
          var ry = rx * (0.55 + rnd() * 0.45);
          rctx.save();
          rctx.translate(px, py);
          rctx.rotate(rnd() * Math.PI);
          rctx.scale(1, ry / rx);
          var rg = rctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
          rg.addColorStop(0.0, isRain ? '#0c0c0c' : '#181818');
          rg.addColorStop(0.55, isRain ? '#1e1e1e' : '#303030');
          rg.addColorStop(1.0, 'rgba(145,145,145,0)');
          rctx.fillStyle = rg;
          rctx.beginPath(); rctx.arc(0, 0, rx, 0, Math.PI * 2); rctx.fill();
          rctx.restore();

          mctx.save();
          mctx.translate(px, py);
          mctx.rotate(rnd() * Math.PI);
          mctx.scale(1, ry / rx);
          var mg = mctx.createRadialGradient(0, 0, rx * 0.10, 0, 0, rx);
          mg.addColorStop(0.0, isRain ? '#787878' : '#4a4a4a');
          mg.addColorStop(0.65, isRain ? '#3c3c3c' : '#262626');
          mg.addColorStop(1.0, 'rgba(20,20,20,0)');
          mctx.fillStyle = mg;
          mctx.beginPath(); mctx.arc(0, 0, rx, 0, Math.PI * 2); mctx.fill();
          mctx.restore();
        }
      }

      // Glossy painted lane-line contrast strip along EXIT row (row 2)
      var step = S / 6;
      var ey = (2 + 0.5) * step;
      rctx.fillStyle = isRain ? '#555555' : '#808080';
      for (var dx = 12; dx < 465; dx += 32) {
        rctx.fillRect(dx, ey - 3, 18, 6);
      }

      var rTex = new THREE.CanvasTexture(rc);
      var mTex = new THREE.CanvasTexture(mc);
      return {
        rough: this._tagCached(rKey, rTex),
        metal: this._tagCached(mKey, mTex)
      };
    },

    /* Matte rubber tire tread bump & roughness texture */
    getTireTreadPack: function () {
      var bKey = '__proc_tire_tread_bump__';
      var rKey = '__proc_tire_tread_rough__';
      if (this.cache[bKey] && this.cache[rKey]) {
        return { bump: this.cache[bKey], rough: this.cache[rKey] };
      }
      if (typeof document === 'undefined' || typeof THREE === 'undefined') return null;
      var c = document.createElement('canvas'); c.width = 128; c.height = 128;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#404040';
      ctx.fillRect(0, 0, 128, 128);
      ctx.fillStyle = '#e5e5e5';
      for (var y = 0; y < 128; y += 16) {
        ctx.fillRect(6, y + 2, 48, 8);
        ctx.fillRect(74, y + 8, 48, 8);
      }
      // Circumferential grooves
      ctx.fillStyle = '#181818';
      ctx.fillRect(58, 0, 12, 128);
      var bump = new THREE.CanvasTexture(c);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(1, 3);

      var rc = document.createElement('canvas'); rc.width = 64; rc.height = 64;
      var rctx = rc.getContext('2d');
      rctx.fillStyle = '#ebebeb';
      rctx.fillRect(0, 0, 64, 64);
      rctx.fillStyle = '#c8c8c8';
      for (var ry = 0; ry < 64; ry += 16) rctx.fillRect(0, ry, 64, 4);
      var rough = new THREE.CanvasTexture(rc);
      rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
      rough.repeat.set(1, 3);

      return {
        bump: this._tagCached(bKey, bump),
        rough: this._tagCached(rKey, rough)
      };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = TextureLib;
  else root.TextureLib = TextureLib;
})(typeof window !== 'undefined' ? window : globalThis);
