/* Auto-generated & BFS-verified by scripts/generate_levels.py */
/* All 30 levels verified solvable with exact optimalMoves. */
(function (root) {
  'use strict';
  const LEVELS = [
  {
    "id": 1,
    "name": "Morning Chai Lane",
    "difficulty": "Tutorial",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 2,
    "par3": 2,
    "par2": 4,
    "moveLimit": 14,
    "rewardCoins": 50,
    "vehicles": [
      {
        "id": "HERO",
        "type": "sedan",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "color": "#f97316",
        "isTarget": true
      },
      {
        "id": "V1",
        "type": "auto",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "color": "#f4b400",
        "isTarget": false
      },
      {
        "id": "V2",
        "type": "hatch",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "color": "#2563eb",
        "isTarget": false
      },
      {
        "id": "V3",
        "type": "suv",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "color": "#15803d",
        "isTarget": false
      }
    ]
  },
  {
    "id": 2,
    "name": "Auto Stand Jam",
    "difficulty": "Tutorial",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 4,
    "par3": 4,
    "par2": 6,
    "moveLimit": 16,
    "rewardCoins": 60,
    "vehicles": [
      {
        "id": "HERO",
        "type": "sedan",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "color": "#f97316",
        "isTarget": true
      },
      {
        "id": "V1",
        "type": "auto",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "color": "#f4b400",
        "isTarget": false
      },
      {
        "id": "V2",
        "type": "bus",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "color": "#dc2626",
        "isTarget": false
      },
      {
        "id": "V3",
        "type": "hatch",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "color": "#0ea5e9",
        "isTarget": false
      },
      {
        "id": "V4",
        "type": "sedan",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "color": "#6366f1",
        "isTarget": false
      }
    ]
  },
  {
    "id": 3,
    "name": "School Gate Rush",
    "difficulty": "Tutorial",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 3,
    "par3": 3,
    "par2": 5,
    "moveLimit": 15,
    "rewardCoins": 70,
    "vehicles": [
      {
        "id": "HERO",
        "type": "sedan",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "color": "#f97316",
        "isTarget": true
      },
      {
        "id": "V1",
        "type": "bus",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "color": "#dc2626",
        "isTarget": false
      },
      {
        "id": "V2",
        "type": "hatch",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "color": "#ec4899",
        "isTarget": false
      },
      {
        "id": "V3",
        "type": "auto",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "color": "#f4b400",
        "isTarget": false
      },
      {
        "id": "V4",
        "type": "emergency",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "color": "#f8fafc",
        "isTarget": false
      },
      {
        "id": "V5",
        "type": "suv",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "color": "#1e293b",
        "isTarget": false
      }
    ]
  },
  {
    "id": 4,
    "name": "Bazaar Turning",
    "difficulty": "Tutorial",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 3,
    "par3": 3,
    "par2": 5,
    "moveLimit": 15,
    "rewardCoins": 80,
    "vehicles": [
      {
        "id": "HERO",
        "type": "sedan",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "color": "#f97316",
        "isTarget": true
      },
      {
        "id": "V1",
        "type": "truck",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "color": "#d97706",
        "isTarget": false
      },
      {
        "id": "V2",
        "type": "hatch",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "color": "#10b981",
        "isTarget": false
      },
      {
        "id": "V3",
        "type": "auto",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "color": "#f4b400",
        "isTarget": false
      },
      {
        "id": "V4",
        "type": "sedan",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "color": "#0d9488",
        "isTarget": false
      },
      {
        "id": "V5",
        "type": "bus",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "color": "#2563eb",
        "isTarget": false
      },
      {
        "id": "V6",
        "type": "suv",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "color": "#7c3aed",
        "isTarget": false
      }
    ]
  },
  {
    "id": 5,
    "name": "City Bus Crossing",
    "difficulty": "Tutorial",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 17,
    "rewardCoins": 90,
    "vehicles": [
      {
        "id": "HERO",
        "type": "sedan",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "color": "#f97316",
        "isTarget": true
      },
      {
        "id": "V1",
        "type": "auto",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "color": "#f4b400",
        "isTarget": false
      },
      {
        "id": "V2",
        "type": "bus",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "color": "#dc2626",
        "isTarget": false
      },
      {
        "id": "V3",
        "type": "hatch",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "color": "#0ea5e9",
        "isTarget": false
      },
      {
        "id": "V4",
        "type": "truck",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "color": "#c2410c",
        "isTarget": false
      },
      {
        "id": "V5",
        "type": "emergency",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "color": "#f8fafc",
        "isTarget": false
      },
      {
        "id": "V6",
        "type": "sedan",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "color": "#6366f1",
        "isTarget": false
      },
      {
        "id": "V7",
        "type": "suv",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "color": "#15803d",
        "isTarget": false
      }
    ]
  },
  {
    "id": 6,
    "name": "Temple Street",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 18,
    "rewardCoins": 132,
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 7,
    "name": "Market Square",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 18,
    "rewardCoins": 144,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      }
    ]
  },
  {
    "id": 8,
    "name": "Sabzi Mandi Block",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 20,
    "rewardCoins": 156,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      }
    ]
  },
  {
    "id": 9,
    "name": "Cycle Rickshaw Row",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 18,
    "rewardCoins": 168,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f97316"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      }
    ]
  },
  {
    "id": 10,
    "name": "Monsoon Detour",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 21,
    "rewardCoins": 180,
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      }
    ]
  },
  {
    "id": 11,
    "name": "Cyber Hub Signal",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 21,
    "rewardCoins": 265,
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      }
    ]
  },
  {
    "id": 12,
    "name": "Metro Pillar Grid",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 22,
    "rewardCoins": 280,
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      }
    ]
  },
  {
    "id": 13,
    "name": "IT Park Exit",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 23,
    "rewardCoins": 295,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V11",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      }
    ]
  },
  {
    "id": 14,
    "name": "Mall Basement",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 23,
    "rewardCoins": 310,
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      }
    ]
  },
  {
    "id": 15,
    "name": "Flyover Merge",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 24,
    "rewardCoins": 325,
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      }
    ]
  },
  {
    "id": 16,
    "name": "Business Plaza",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 23,
    "rewardCoins": 340,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      }
    ]
  },
  {
    "id": 17,
    "name": "Ring Road Loop",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "par3": 11,
    "par2": 16,
    "moveLimit": 25,
    "rewardCoins": 355,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      }
    ]
  },
  {
    "id": 18,
    "name": "Tech Park Rush",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 24,
    "rewardCoins": 370,
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      }
    ]
  },
  {
    "id": 19,
    "name": "Station Approach",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "par3": 13,
    "par2": 19,
    "moveLimit": 27,
    "rewardCoins": 385,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 20,
    "name": "Skyline Bottleneck",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "par3": 12,
    "par2": 18,
    "moveLimit": 26,
    "rewardCoins": 400,
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f97316"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 21,
    "name": "Expressway Toll",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "par3": 11,
    "par2": 16,
    "moveLimit": 29,
    "rewardCoins": 528,
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f97316"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 22,
    "name": "NH-48 Gridlock",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "par3": 15,
    "par2": 22,
    "moveLimit": 33,
    "rewardCoins": 546,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 23,
    "name": "Trucker's Convoy",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "par3": 14,
    "par2": 21,
    "moveLimit": 32,
    "rewardCoins": 564,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V10",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V11",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      }
    ]
  },
  {
    "id": 24,
    "name": "Golden Quadrilateral",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 16,
    "par3": 16,
    "par2": 24,
    "moveLimit": 34,
    "rewardCoins": 582,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      }
    ]
  },
  {
    "id": 25,
    "name": "Bypass Junction",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "par3": 14,
    "par2": 21,
    "moveLimit": 32,
    "rewardCoins": 600,
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f97316"
      }
    ]
  },
  {
    "id": 26,
    "name": "Freight Corridor",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "par3": 13,
    "par2": 19,
    "moveLimit": 31,
    "rewardCoins": 618,
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      }
    ]
  },
  {
    "id": 27,
    "name": "Monsoon Highway",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "par3": 14,
    "par2": 21,
    "moveLimit": 32,
    "rewardCoins": 636,
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f97316"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V12",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      }
    ]
  },
  {
    "id": 28,
    "name": "Overpass Squeeze",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 16,
    "par3": 16,
    "par2": 24,
    "moveLimit": 34,
    "rewardCoins": 654,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      }
    ]
  },
  {
    "id": 29,
    "name": "Midnight Tollgate",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 19,
    "par3": 19,
    "par2": 28,
    "moveLimit": 37,
    "rewardCoins": 672,
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#eab308"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f4b400"
      },
      {
        "id": "V11",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V12",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V13",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 30,
    "name": "Grand Bharat Escape",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "par3": 15,
    "par2": 22,
    "moveLimit": 33,
    "rewardCoins": 690,
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "hero",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#64748b"
      }
    ]
  }
];

  const LevelData = {
    GRID_SIZE: 6,
    EXIT_ROW: 2,
    getAll: function () { return LEVELS; },
    getById: function (id) {
      return LEVELS.find(function (l) { return l.id === Number(id); }) || null;
    },
    getCount: function () { return LEVELS.length; },
    getDailyLevel: function (dateStr) {
      // Deterministic daily challenge selected from verified Medium/Hard levels
      var s = dateStr || new Date().toISOString().slice(0, 10);
      var hash = 0;
      for (var i = 0; i < s.length; i++) { hash = ((hash << 5) - hash) + s.charCodeAt(i); hash |= 0; }
      var pool = LEVELS.filter(function (l) { return l.id >= 8; });
      var pick = pool[Math.abs(hash) % pool.length];
      return JSON.parse(JSON.stringify(Object.assign({}, pick, {
        isDaily: true,
        dailyDate: s,
        name: 'Daily Challenge (' + pick.name + ')',
        rewardCoins: pick.rewardCoins + 120
      })));
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = LevelData;
  else root.LevelData = LevelData;
})(typeof window !== 'undefined' ? window : globalThis);
