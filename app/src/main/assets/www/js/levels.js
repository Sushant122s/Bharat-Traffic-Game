/* Auto-generated & BFS-verified by scripts/generate_levels.py (v2.0 - 80 Clean Levels) */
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
    "moveLimit": 16,
    "rewardCoins": 60,
    "vehicles": [
      {
        "id": "HERO",
        "type": "hero",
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
        "color": "#facc15",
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
    "optimalMoves": 3,
    "par3": 3,
    "par2": 5,
    "moveLimit": 17,
    "rewardCoins": 70,
    "vehicles": [
      {
        "id": "HERO",
        "type": "hero",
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
        "color": "#facc15",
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
    "moveLimit": 17,
    "rewardCoins": 80,
    "vehicles": [
      {
        "id": "HERO",
        "type": "hero",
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
        "color": "#facc15",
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
    "moveLimit": 17,
    "rewardCoins": 92,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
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
    "optimalMoves": 3,
    "par3": 3,
    "par2": 5,
    "moveLimit": 17,
    "rewardCoins": 100,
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
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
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
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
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
    "optimalMoves": 3,
    "par3": 3,
    "par2": 5,
    "moveLimit": 17,
    "rewardCoins": 108,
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
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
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
    "optimalMoves": 3,
    "par3": 3,
    "par2": 5,
    "moveLimit": 17,
    "rewardCoins": 116,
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
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 2,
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
    "id": 8,
    "name": "Sabzi Mandi Block",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 4,
    "par3": 4,
    "par2": 6,
    "moveLimit": 18,
    "rewardCoins": 124,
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
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      }
    ]
  },
  {
    "id": 9,
    "name": "Rickshaw Row",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 4,
    "par3": 4,
    "par2": 6,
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
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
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
    "optimalMoves": 4,
    "par3": 4,
    "par2": 6,
    "moveLimit": 18,
    "rewardCoins": 140,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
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
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 11,
    "name": "Haweli Corner",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 4,
    "par3": 4,
    "par2": 6,
    "moveLimit": 18,
    "rewardCoins": 148,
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
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 12,
    "name": "Chowk Signal",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 19,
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
        "x": 0,
        "y": 3,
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
        "color": "#6366f1"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 13,
    "name": "Lassi Corner",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 20,
    "rewardCoins": 164,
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
        "type": "auto",
        "color": "#facc15"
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
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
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
    "name": "Station Road",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 21,
    "rewardCoins": 172,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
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
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      }
    ]
  },
  {
    "id": 15,
    "name": "Clock Tower",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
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
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 16,
    "name": "Old Delhi Gate",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 20,
    "rewardCoins": 188,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      }
    ]
  },
  {
    "id": 17,
    "name": "Johari Bazaar",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 19,
    "rewardCoins": 196,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      }
    ]
  },
  {
    "id": 18,
    "name": "Charminar Lane",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 19,
    "rewardCoins": 204,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 19,
    "name": "Connaught Outer",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 21,
    "rewardCoins": 212,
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
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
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
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 2,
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
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 5,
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
    "name": "Gandhi Marg",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 20,
    "rewardCoins": 220,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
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
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      }
    ]
  },
  {
    "id": 21,
    "name": "Park Street",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 20,
    "rewardCoins": 228,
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
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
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
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 22,
    "name": "College Road",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 20,
    "rewardCoins": 236,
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
        "type": "hatch",
        "color": "#0ea5e9"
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
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 23,
    "name": "Jodhpur Blue Lane",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 22,
    "rewardCoins": 244,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V2",
        "x": 4,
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
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 24,
    "name": "Mall Road Twist",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 23,
    "rewardCoins": 252,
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
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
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
      }
    ]
  },
  {
    "id": 25,
    "name": "Hawa Mahal Path",
    "difficulty": "Easy",
    "environment": "indian_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 22,
    "rewardCoins": 260,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      }
    ]
  },
  {
    "id": 26,
    "name": "Cyber Hub Signal",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 20,
    "rewardCoins": 360,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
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
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 27,
    "name": "Metro Pillar Grid",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 24,
    "rewardCoins": 370,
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
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      }
    ]
  },
  {
    "id": 28,
    "name": "IT Park Exit",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 21,
    "rewardCoins": 380,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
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
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 29,
    "name": "Mall Basement",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 22,
    "rewardCoins": 390,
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
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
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
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 4,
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
    "id": 30,
    "name": "Flyover Merge",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 23,
    "rewardCoins": 400,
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
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      }
    ]
  },
  {
    "id": 31,
    "name": "Business Plaza",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 21,
    "rewardCoins": 410,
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
        "color": "#e11d48"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 2,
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
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 32,
    "name": "Ring Road Loop",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 23,
    "rewardCoins": 420,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 1,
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
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 33,
    "name": "Tech Park Rush",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 24,
    "rewardCoins": 430,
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
        "type": "bus",
        "color": "#16a34a"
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
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 34,
    "name": "Station Approach",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 22,
    "rewardCoins": 440,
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
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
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
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V7",
        "x": 0,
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
    "id": 35,
    "name": "Skyline Gate",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 21,
    "rewardCoins": 450,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 3,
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
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      }
    ]
  },
  {
    "id": 36,
    "name": "Glass Tower Turn",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 24,
    "rewardCoins": 460,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 2,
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
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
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
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 37,
    "name": "Express Metro",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 22,
    "rewardCoins": 470,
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
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 38,
    "name": "BKC Crossing",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 22,
    "rewardCoins": 480,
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
        "color": "#c2410c"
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
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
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
      },
      {
        "id": "V8",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      }
    ]
  },
  {
    "id": 39,
    "name": "Hitec Avenue",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 22,
    "rewardCoins": 490,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      }
    ]
  },
  {
    "id": 40,
    "name": "Whitefield Jam",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 24,
    "rewardCoins": 500,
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
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 3,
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
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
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
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 41,
    "name": "Indiranagar Curve",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 23,
    "rewardCoins": 510,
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
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      }
    ]
  },
  {
    "id": 42,
    "name": "MG Road Rush",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 23,
    "rewardCoins": 520,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 1,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 43,
    "name": "Bandra Link",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 24,
    "rewardCoins": 530,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 44,
    "name": "Noida Sector 18",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 23,
    "rewardCoins": 540,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 4,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      }
    ]
  },
  {
    "id": 45,
    "name": "Cyber City Loop",
    "difficulty": "Medium",
    "environment": "metro_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 23,
    "rewardCoins": 550,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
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
        "color": "#6366f1"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      }
    ]
  },
  {
    "id": 46,
    "name": "Expressway Toll",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 25,
    "rewardCoins": 692,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 2,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V6",
        "x": 2,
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
    "id": 47,
    "name": "NH-48 Gridlock",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 24,
    "rewardCoins": 704,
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
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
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
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 48,
    "name": "Trucker's Convoy",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 25,
    "rewardCoins": 716,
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
        "type": "truck",
        "color": "#d97706"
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
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      }
    ]
  },
  {
    "id": 49,
    "name": "Golden Quad",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 24,
    "rewardCoins": 728,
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
        "y": 3,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 50,
    "name": "Bypass Junction",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 24,
    "rewardCoins": 740,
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
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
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
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 51,
    "name": "Freight Corridor",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 25,
    "rewardCoins": 752,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      }
    ]
  },
  {
    "id": 52,
    "name": "Monsoon Highway",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 25,
    "rewardCoins": 764,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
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
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 53,
    "name": "Overpass Squeeze",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 26,
    "rewardCoins": 776,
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
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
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
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      }
    ]
  },
  {
    "id": 54,
    "name": "Sunset Tollgate",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 25,
    "rewardCoins": 788,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      }
    ]
  },
  {
    "id": 55,
    "name": "Yamuna Express",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 25,
    "rewardCoins": 800,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 56,
    "name": "Mumbai-Pune Exit",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 26,
    "rewardCoins": 812,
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
        "color": "#facc15"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 57,
    "name": "Ghat Turn",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "par3": 12,
    "par2": 18,
    "moveLimit": 29,
    "rewardCoins": 824,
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
        "y": 0,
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
        "x": 4,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 0,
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
    "id": 58,
    "name": "FastTag Lane",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 27,
    "rewardCoins": 836,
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
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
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
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      }
    ]
  },
  {
    "id": 59,
    "name": "Highway Dhaba",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 26,
    "rewardCoins": 848,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      }
    ]
  },
  {
    "id": 60,
    "name": "Outer Ring Exit",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 27,
    "rewardCoins": 860,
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
        "color": "#ea580c"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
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
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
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
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 61,
    "name": "Container Depot",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "par3": 14,
    "par2": 21,
    "moveLimit": 31,
    "rewardCoins": 872,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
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
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 62,
    "name": "State Border Gate",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "par3": 11,
    "par2": 16,
    "moveLimit": 28,
    "rewardCoins": 884,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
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
        "color": "#15803d"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      }
    ]
  },
  {
    "id": 63,
    "name": "NH-44 Stretch",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 27,
    "rewardCoins": 896,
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
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0d9488"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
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
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 64,
    "name": "Bridge Approach",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "par3": 12,
    "par2": 18,
    "moveLimit": 29,
    "rewardCoins": 908,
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
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V2",
        "x": 4,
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
        "y": 5,
        "len": 2,
        "dir": "H",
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
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 65,
    "name": "Grand Trunk Jam",
    "difficulty": "Hard",
    "environment": "highway",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 27,
    "rewardCoins": 920,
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
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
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
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      }
    ]
  },
  {
    "id": 66,
    "name": "Marine Drive Night",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 27,
    "rewardCoins": 932,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 67,
    "name": "Gateway Harbour",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 29,
    "rewardCoins": 944,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 68,
    "name": "Bandra Sea Link",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 27,
    "rewardCoins": 956,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 0,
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
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 69,
    "name": "Neon Promenade",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 27,
    "rewardCoins": 968,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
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
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 70,
    "name": "Midnight Ferry",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "par3": 13,
    "par2": 19,
    "moveLimit": 32,
    "rewardCoins": 980,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 71,
    "name": "Colaba Causeway",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 29,
    "rewardCoins": 992,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V2",
        "x": 4,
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
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 72,
    "name": "Juhu Beach Lane",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 29,
    "rewardCoins": 1004,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V10",
        "x": 0,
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
    "id": 73,
    "name": "Kochi Backwaters",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "par3": 12,
    "par2": 18,
    "moveLimit": 31,
    "rewardCoins": 1016,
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
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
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
        "type": "hatch",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 74,
    "name": "Goa Shacks Turn",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "par3": 12,
    "par2": 18,
    "moveLimit": 31,
    "rewardCoins": 1028,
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
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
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
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      }
    ]
  },
  {
    "id": 75,
    "name": "Vizag Coastline",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "par3": 13,
    "par2": 19,
    "moveLimit": 32,
    "rewardCoins": 1040,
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
        "type": "bus",
        "color": "#16a34a"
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
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ea580c"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 76,
    "name": "Puducherry Grid",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 29,
    "rewardCoins": 1052,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 2,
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
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#7c3aed"
      }
    ]
  },
  {
    "id": 77,
    "name": "Lighthouse Curve",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 29,
    "rewardCoins": 1064,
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
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#c2410c"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 0,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 3,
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
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#15803d"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 78,
    "name": "Harbour Lights",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "par3": 13,
    "par2": 19,
    "moveLimit": 32,
    "rewardCoins": 1076,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#cbd5e1"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "emergency",
        "color": "#f8fafc"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#e11d48"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#6366f1"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#475569"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 79,
    "name": "Moonlight Drive",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "par3": 14,
    "par2": 21,
    "moveLimit": 33,
    "rewardCoins": 1088,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#16a34a"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 1,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#b45309"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#3b82f6"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#0f766e"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      }
    ]
  },
  {
    "id": 80,
    "name": "Grand Bharat Finale",
    "difficulty": "Master",
    "environment": "coastal_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "par3": 11,
    "par2": 16,
    "moveLimit": 30,
    "rewardCoins": 1100,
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
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#facc15"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#1e293b"
      }
    ]
  },
  {
    "id": 81,
    "name": "Mumbai Dadar Rush",
    "difficulty": "Expert",
    "environment": "mumbai_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 22,
    "rewardCoins": 275,
    "hasSignal": true,
    "missionType": "emergency",
    "heroVehicle": "ambulance",
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "ambulance",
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
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 82,
    "name": "Marine Flyover Clear",
    "difficulty": "Expert",
    "environment": "mumbai_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 21,
    "rewardCoins": 290,
    "hasSignal": false,
    "missionType": "police",
    "heroVehicle": "police",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "police",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#14b8a6"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 83,
    "name": "BEST Bus Depot Turn",
    "difficulty": "Expert",
    "environment": "mumbai_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 21,
    "rewardCoins": 305,
    "hasSignal": true,
    "missionType": "school",
    "heroVehicle": "school_bus",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "school_bus",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 84,
    "name": "Bandra Worli Breeze",
    "difficulty": "Expert",
    "environment": "mumbai_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 23,
    "rewardCoins": 320,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "ev_car",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "ev_car",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 85,
    "name": "Connaught Signal Gate",
    "difficulty": "Expert",
    "environment": "delhi_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "par3": 9,
    "par2": 14,
    "moveLimit": 25,
    "rewardCoins": 335,
    "hasSignal": true,
    "missionType": "fire",
    "heroVehicle": "fire_engine",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "fire_engine",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 86,
    "name": "Rajpath Crossing",
    "difficulty": "Expert",
    "environment": "delhi_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 21,
    "rewardCoins": 350,
    "hasSignal": true,
    "missionType": "police",
    "heroVehicle": "police",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "police",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 87,
    "name": "Delhi Metro Junction",
    "difficulty": "Expert",
    "environment": "delhi_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 21,
    "rewardCoins": 365,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "premium_suv",
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "premium_suv",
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
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 88,
    "name": "ITO Peak Traffic",
    "difficulty": "Expert",
    "environment": "delhi_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 21,
    "rewardCoins": 380,
    "hasSignal": true,
    "missionType": "emergency",
    "heroVehicle": "ambulance",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "ambulance",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 89,
    "name": "Kisan Mandi Road",
    "difficulty": "Expert",
    "environment": "indian_village",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 21,
    "rewardCoins": 395,
    "hasSignal": false,
    "missionType": "tractor",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "tractor",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 90,
    "name": "Banyan Tree Lane",
    "difficulty": "Expert",
    "environment": "indian_village",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 21,
    "rewardCoins": 410,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "e_rickshaw",
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "e_rickshaw",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 91,
    "name": "Village Rail Crossing",
    "difficulty": "Expert",
    "environment": "indian_village",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 22,
    "rewardCoins": 425,
    "hasSignal": true,
    "missionType": "railway",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "tractor",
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
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#14b8a6"
      }
    ],
    "hasBarrier": true
  },
  {
    "id": 92,
    "name": "Harvest Convoy",
    "difficulty": "Expert",
    "environment": "indian_village",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 21,
    "rewardCoins": 440,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "mini_truck",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "mini_truck",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#334155"
      }
    ],
    "lockedVehicleId": "V2",
    "unlockAfterMoves": 2
  },
  {
    "id": 93,
    "name": "Monsoon Street Splash",
    "difficulty": "Expert",
    "environment": "rainy_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "par3": 7,
    "par2": 11,
    "moveLimit": 23,
    "rewardCoins": 455,
    "hasSignal": true,
    "missionType": "emergency",
    "heroVehicle": "ambulance",
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "ambulance",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 94,
    "name": "Wet Asphalt Drift",
    "difficulty": "Expert",
    "environment": "rainy_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 22,
    "rewardCoins": 470,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "ev_car",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "ev_car",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 95,
    "name": "Rainy School Drop",
    "difficulty": "Expert",
    "environment": "rainy_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "par3": 8,
    "par2": 12,
    "moveLimit": 24,
    "rewardCoins": 485,
    "hasSignal": true,
    "missionType": "school",
    "heroVehicle": "school_bus",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "school_bus",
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
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 96,
    "name": "Storm Signal Switch",
    "difficulty": "Boss",
    "environment": "rainy_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 23,
    "rewardCoins": 500,
    "hasSignal": true,
    "missionType": "fire",
    "heroVehicle": "fire_engine",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "fire_engine",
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
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#2563eb"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 97,
    "name": "Diwali Lantern Lane",
    "difficulty": "Boss",
    "environment": "festival_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "par3": 6,
    "par2": 9,
    "moveLimit": 24,
    "rewardCoins": 515,
    "hasSignal": false,
    "missionType": "festival",
    "heroVehicle": "premium_suv",
    "vehicles": [
      {
        "id": "HERO",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "premium_suv",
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
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 98,
    "name": "Marigold Bazaar Jam",
    "difficulty": "Boss",
    "environment": "festival_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "par3": 10,
    "par2": 15,
    "moveLimit": 28,
    "rewardCoins": 530,
    "hasSignal": true,
    "missionType": "police",
    "heroVehicle": "police",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "police",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 99,
    "name": "Grand Festival Parade",
    "difficulty": "Boss",
    "environment": "festival_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 23,
    "rewardCoins": 545,
    "hasSignal": true,
    "missionType": "emergency",
    "heroVehicle": "ambulance",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "ambulance",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#10b981"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 100,
    "name": "Bharat Grand Finale",
    "difficulty": "Boss",
    "environment": "festival_city",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "par3": 5,
    "par2": 8,
    "moveLimit": 23,
    "rewardCoins": 560,
    "hasSignal": true,
    "missionType": "fire",
    "heroVehicle": "fire_engine",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "fire_engine",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#14b8a6"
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
    getByDifficulty: function (diff) {
      return LEVELS.filter(function (l) { return l.difficulty === diff; });
    },
    getByEnvironment: function (env) {
      return LEVELS.filter(function (l) { return l.environment === env; });
    },
    getDailyLevel: function (dateStr) {
      var s = dateStr || new Date().toISOString().slice(0, 10);
      var hash = 0;
      for (var i = 0; i < s.length; i++) { hash = ((hash << 5) - hash) + s.charCodeAt(i); hash |= 0; }
      var pool = LEVELS.filter(function (l) { return l.id >= 10; });
      var pick = pool[Math.abs(hash) % pool.length];
      return JSON.parse(JSON.stringify(Object.assign({}, pick, {
        isDaily: true,
        dailyDate: s,
        name: 'Daily Challenge (' + pick.name + ')',
        rewardCoins: pick.rewardCoins + 150
      })));
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = LevelData;
  else root.LevelData = LevelData;
})(typeof window !== 'undefined' ? window : globalThis);
