/* Bharat Traffic Escape - Level Validator & Exact BFS Puzzle Solver */
(function (root) {
  'use strict';

  var PuzzleSolver = {
    /**
     * Validate a level configuration completely:
     * - grid dimensions
     * - unique vehicle IDs
     * - valid direction H/V, length 2/3
     * - within grid bounds
     * - zero overlapping cells
     * - exactly 1 target vehicle on exitRow facing H
     */
    validateLevel: function (level) {
      var errors = [];
      if (!level || !Array.isArray(level.vehicles)) {
        return { valid: false, errors: ['Missing vehicles array'] };
      }
      var G = level.gridSize || 6;
      var exitRow = typeof level.exitRow === 'number' ? level.exitRow : 2;
      if (G < 4 || G > 10) errors.push('Invalid gridSize: ' + G);
      if (exitRow < 0 || exitRow >= G) errors.push('Invalid exitRow: ' + exitRow);

      var occ = {};
      var ids = {};
      var targetCount = 0;

      for (var i = 0; i < level.vehicles.length; i++) {
        var v = level.vehicles[i];
        if (!v || !v.id) { errors.push('Vehicle missing id at index ' + i); continue; }
        if (ids[v.id]) errors.push('Duplicate vehicle id: ' + v.id);
        ids[v.id] = true;

        if (v.dir !== 'H' && v.dir !== 'V') {
          errors.push('Invalid dir for ' + v.id + ': ' + v.dir);
          continue;
        }
        if (v.len !== 2 && v.len !== 3) {
          errors.push('Invalid len for ' + v.id + ': ' + v.len);
          continue;
        }
        if (!Number.isInteger(v.x) || !Number.isInteger(v.y)) {
          errors.push('Non-integer coords for ' + v.id);
          continue;
        }
        if (v.x < 0 || v.y < 0 || v.x >= G || v.y >= G) {
          errors.push('Coords out of bounds for ' + v.id);
          continue;
        }
        if (v.dir === 'H' && v.x + v.len > G) {
          errors.push('Horizontal overflow for ' + v.id);
          continue;
        }
        if (v.dir === 'V' && v.y + v.len > G) {
          errors.push('Vertical overflow for ' + v.id);
          continue;
        }
        if (v.isTarget) {
          targetCount++;
          if (v.dir !== 'H' || v.y !== exitRow) {
            errors.push('Target vehicle must be H on exitRow ' + exitRow);
          }
        }
        for (var k = 0; k < v.len; k++) {
          var cx = v.x + (v.dir === 'H' ? k : 0);
          var cy = v.y + (v.dir === 'V' ? k : 0);
          var key = cx + ',' + cy;
          if (occ[key]) {
            errors.push('Overlap at (' + cx + ',' + cy + ') between ' + occ[key] + ' and ' + v.id);
          } else {
            occ[key] = v.id;
          }
        }
      }

      if (targetCount !== 1) errors.push('Expected 1 target vehicle, found ' + targetCount);
      return { valid: errors.length === 0, errors: errors };
    },

    /** Build occupancy grid for current vehicles array */
    buildOccupancy: function (vehicles, gridSize) {
      var G = gridSize || 6;
      var grid = new Array(G * G).fill(null);
      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];
        for (var k = 0; k < v.len; k++) {
          var cx = v.x + (v.dir === 'H' ? k : 0);
          var cy = v.y + (v.dir === 'V' ? k : 0);
          grid[cy * G + cx] = v.id;
        }
      }
      return grid;
    },

    /** Compute legal [minCoord, maxCoord] slide range along vehicle's axis */
    getSlideBounds: function (vehicles, vehicleId, gridSize) {
      var G = gridSize || 6;
      var v = null;
      for (var i = 0; i < vehicles.length; i++) {
        if (vehicles[i].id === vehicleId) { v = vehicles[i]; break; }
      }
      if (!v) return null;
      var occ = this.buildOccupancy(vehicles, G);
      var minP, maxP;
      if (v.dir === 'H') {
        minP = v.x;
        while (minP - 1 >= 0 && !occ[v.y * G + (minP - 1)]) minP--;
        maxP = v.x;
        while (maxP + v.len < G && !occ[v.y * G + (maxP + v.len)]) maxP++;
      } else {
        minP = v.y;
        while (minP - 1 >= 0 && !occ[(minP - 1) * G + v.x]) minP--;
        maxP = v.y;
        while (maxP + v.len < G && !occ[(maxP + v.len) * G + v.x]) maxP++;
      }
      return { min: minP, max: maxP, axis: v.dir };
    },

    /** Check if target vehicle has an unobstructed exit path to the right edge */
    canTargetExit: function (vehicles, gridSize, exitRow) {
      var G = gridSize || 6;
      var target = null;
      for (var i = 0; i < vehicles.length; i++) {
        if (vehicles[i].isTarget) { target = vehicles[i]; break; }
      }
      if (!target) return false;
      var occ = this.buildOccupancy(vehicles, G);
      var row = typeof exitRow === 'number' ? exitRow : target.y;
      for (var x = target.x + target.len; x < G; x++) {
        if (occ[row * G + x]) return false;
      }
      return true;
    },

    /**
     * Exact BFS shortest-path solver (1 slide = 1 move).
     * Uses compact string keys and fast numeric mask arrays (safe for 6x6 up to 10x10).
     * Returns { solvable, optimalMoves, firstMove: { vehicleId, toX, toY }, statesExplored }
     */
    solve: function (vehicles, gridSize, exitRow, maxStates) {
      var G = gridSize || 6;
      var limit = maxStates || 45000;
      var n = vehicles.length;
      var isH = new Uint8Array(n);
      var lens = new Uint8Array(n);
      var fixed = new Uint8Array(n);
      var start = new Uint8Array(n);
      var ids = new Array(n);
      var targetIdx = -1;

      for (var i = 0; i < n; i++) {
        var v = vehicles[i];
        ids[i] = v.id;
        isH[i] = v.dir === 'H' ? 1 : 0;
        lens[i] = v.len;
        fixed[i] = isH[i] ? v.y : v.x;
        start[i] = isH[i] ? v.x : v.y;
        if (v.isTarget) targetIdx = i;
      }
      if (targetIdx === -1) {
        return { solvable: false, optimalMoves: -1, firstMove: null, statesExplored: 0 };
      }
      var goalX = G - lens[targetIdx];
      var tRow = typeof exitRow === 'number' ? exitRow : fixed[targetIdx];

      if (start[targetIdx] === goalX) {
        return { solvable: true, optimalMoves: 0, firstMove: null, statesExplored: 1 };
      }

      // Fast key encoder (works for G <= 10 using single char digits or code)
      function encode(arr) {
        var s = '';
        for (var k = 0; k < n; k++) s += arr[k];
        return s;
      }

      var occ = new Uint8Array(G * G);
      function fillOcc(state) {
        occ.fill(0);
        for (var i = 0; i < n; i++) {
          var p = state[i], f = fixed[i], L = lens[i];
          if (isH[i]) {
            var base = f * G + p;
            for (var k = 0; k < L; k++) occ[base + k] = 1;
          } else {
            for (var k = 0; k < L; k++) occ[(p + k) * G + f] = 1;
          }
        }
      }

      var visited = new Set();
      var startKey = encode(start);
      visited.add(startKey);

      // Ring-like queue using array + head index (much faster than shift())
      var qState = [start];
      var qDist = [0];
      var qFirstIdx = [-1];
      var qFirstPos = [-1];
      var head = 0;
      var states = 0;

      while (head < qState.length) {
        var state = qState[head];
        var dist = qDist[head];
        var fi = qFirstIdx[head];
        var fp = qFirstPos[head];
        head++;
        states++;

        if (states > limit) {
          return { solvable: false, optimalMoves: -1, firstMove: null, statesExplored: states, limitHit: true };
        }

        fillOcc(state);

        // Quick exit check: if target can slide straight to right edge, we win in dist+1
        var tp = state[targetIdx];
        var tl = lens[targetIdx];
        var clear = true;
        for (var x = tp + tl; x < G; x++) {
          if (occ[tRow * G + x]) { clear = false; break; }
        }
        if (clear) {
          var moveIdx = fi === -1 ? targetIdx : fi;
          var movePos = fi === -1 ? goalX : fp;
          return {
            solvable: true,
            optimalMoves: dist + 1,
            statesExplored: states,
            firstMove: {
              vehicleId: ids[moveIdx],
              toX: isH[moveIdx] ? movePos : fixed[moveIdx],
              toY: isH[moveIdx] ? fixed[moveIdx] : movePos
            }
          };
        }

        var nd = dist + 1;
        for (var i = 0; i < n; i++) {
          var p = state[i];
          var f = fixed[i];
          var L = lens[i];
          var np;

          if (isH[i]) {
            // Left
            for (np = p - 1; np >= 0; np--) {
              if (occ[f * G + np]) break;
              var ns = new Uint8Array(state);
              ns[i] = np;
              var key = encode(ns);
              if (!visited.has(key)) {
                visited.add(key);
                qState.push(ns);
                qDist.push(nd);
                qFirstIdx.push(fi === -1 ? i : fi);
                qFirstPos.push(fi === -1 ? np : fp);
              }
            }
            // Right
            for (np = p + 1; np + L <= G; np++) {
              if (occ[f * G + np + L - 1]) break;
              var ns2 = new Uint8Array(state);
              ns2[i] = np;
              var key2 = encode(ns2);
              if (!visited.has(key2)) {
                visited.add(key2);
                qState.push(ns2);
                qDist.push(nd);
                qFirstIdx.push(fi === -1 ? i : fi);
                qFirstPos.push(fi === -1 ? np : fp);
              }
            }
          } else {
            // Up
            for (np = p - 1; np >= 0; np--) {
              if (occ[np * G + f]) break;
              var ns3 = new Uint8Array(state);
              ns3[i] = np;
              var key3 = encode(ns3);
              if (!visited.has(key3)) {
                visited.add(key3);
                qState.push(ns3);
                qDist.push(nd);
                qFirstIdx.push(fi === -1 ? i : fi);
                qFirstPos.push(fi === -1 ? np : fp);
              }
            }
            // Down
            for (np = p + 1; np + L <= G; np++) {
              if (occ[(np + L - 1) * G + f]) break;
              var ns4 = new Uint8Array(state);
              ns4[i] = np;
              var key4 = encode(ns4);
              if (!visited.has(key4)) {
                visited.add(key4);
                qState.push(ns4);
                qDist.push(nd);
                qFirstIdx.push(fi === -1 ? i : fi);
                qFirstPos.push(fi === -1 ? np : fp);
              }
            }
          }
        }
      }

      return { solvable: false, optimalMoves: -1, firstMove: null, statesExplored: states };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = PuzzleSolver;
  else root.PuzzleSolver = PuzzleSolver;
})(typeof window !== 'undefined' ? window : globalThis);
