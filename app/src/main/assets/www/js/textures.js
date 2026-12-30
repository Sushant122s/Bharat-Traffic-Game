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
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = TextureLib;
  else root.TextureLib = TextureLib;
})(typeof window !== 'undefined' ? window : globalThis);
