/* Auto-generated & BFS-verified by scripts/generate_v4_levels.py (V4.0 - 100 Ascending Challenging Levels) */
(function (root) {
  'use strict';
  const LEVELS = [
  {
    "id": 1,
    "name": "Chai Lane",
    "difficulty": "Easy",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 3,
    "branchFactor": 1.5,
    "par3": 3,
    "par2": 4,
    "moveLimit": 7,
    "rewardCoins": 60,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 2,
    "name": "Auto Stand",
    "difficulty": "Easy",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 3,
    "branchFactor": 1.5,
    "par3": 3,
    "par2": 4,
    "moveLimit": 7,
    "rewardCoins": 65,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 3,
    "name": "Bazaar Turn",
    "difficulty": "Easy",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 3,
    "branchFactor": 2.1,
    "par3": 3,
    "par2": 4,
    "moveLimit": 7,
    "rewardCoins": 70,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "e_rickshaw",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 4,
    "name": "School Gate",
    "difficulty": "Easy",
    "environment": "highway",
    "weather": "sunset",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 4,
    "branchFactor": 4.5,
    "par3": 4,
    "par2": 5,
    "moveLimit": 8,
    "rewardCoins": 75,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 5,
    "name": "Bus Crossing",
    "difficulty": "Easy",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "branchFactor": 3.2,
    "par3": 5,
    "par2": 7,
    "moveLimit": 9,
    "rewardCoins": 80,
    "hasSignal": false,
    "missionType": "classic",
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
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 6,
    "name": "Temple Street",
    "difficulty": "Easy",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "branchFactor": 8.9,
    "par3": 5,
    "par2": 7,
    "moveLimit": 9,
    "rewardCoins": 85,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "tractor",
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 7,
    "name": "Market Square",
    "difficulty": "Easy",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "branchFactor": 11.2,
    "par3": 5,
    "par2": 7,
    "moveLimit": 9,
    "rewardCoins": 90,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 8,
    "name": "Mandi Block",
    "difficulty": "Easy",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "branchFactor": 24.0,
    "par3": 5,
    "par2": 7,
    "moveLimit": 9,
    "rewardCoins": 95,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "police",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 9,
    "name": "Rickshaw Row",
    "difficulty": "Easy",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "branchFactor": 24.0,
    "par3": 5,
    "par2": 7,
    "moveLimit": 9,
    "rewardCoins": 100,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#d97706"
      }
    ]
  },
  {
    "id": 10,
    "name": "Clock Tower",
    "difficulty": "Easy",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 5,
    "branchFactor": 24.0,
    "par3": 5,
    "par2": 7,
    "moveLimit": 9,
    "rewardCoins": 105,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "scooter",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 11,
    "name": "Dadar Rush",
    "difficulty": "Easy",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "branchFactor": 11.1,
    "par3": 6,
    "par2": 8,
    "moveLimit": 10,
    "rewardCoins": 110,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 12,
    "name": "Marine Loop",
    "difficulty": "Easy",
    "environment": "indian_village",
    "weather": "fog",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 6,
    "branchFactor": 17.0,
    "par3": 6,
    "par2": 8,
    "moveLimit": 10,
    "rewardCoins": 115,
    "hasSignal": true,
    "missionType": "classic",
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
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 13,
    "name": "BEST Depot",
    "difficulty": "Medium",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "branchFactor": 15.7,
    "par3": 7,
    "par2": 9,
    "moveLimit": 11,
    "rewardCoins": 120,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 14,
    "name": "Bandra Lock",
    "difficulty": "Medium",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "branchFactor": 19.8,
    "par3": 7,
    "par2": 9,
    "moveLimit": 11,
    "rewardCoins": 125,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "fire_engine",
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
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 15,
    "name": "Andheri Jam",
    "difficulty": "Medium",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "branchFactor": 21.8,
    "par3": 7,
    "par2": 9,
    "moveLimit": 11,
    "rewardCoins": 130,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 16,
    "name": "Kurla Signal",
    "difficulty": "Medium",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "branchFactor": 24.0,
    "par3": 7,
    "par2": 9,
    "moveLimit": 10,
    "rewardCoins": 135,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "school_bus",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 17,
    "name": "Colaba Turn",
    "difficulty": "Medium",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "branchFactor": 24.0,
    "par3": 7,
    "par2": 9,
    "moveLimit": 10,
    "rewardCoins": 140,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 18,
    "name": "Lower Parel",
    "difficulty": "Medium",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "branchFactor": 24.0,
    "par3": 7,
    "par2": 9,
    "moveLimit": 10,
    "rewardCoins": 145,
    "hasSignal": true,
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
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 19,
    "name": "Worli Loop",
    "difficulty": "Medium",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 7,
    "branchFactor": 24.0,
    "par3": 7,
    "par2": 9,
    "moveLimit": 10,
    "rewardCoins": 150,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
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
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#d97706"
      }
    ]
  },
  {
    "id": 20,
    "name": "Powai Gate",
    "difficulty": "Medium",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "branchFactor": 6.1,
    "par3": 8,
    "par2": 10,
    "moveLimit": 11,
    "rewardCoins": 155,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "tractor",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#334155"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 21,
    "name": "Connaught Gate",
    "difficulty": "Medium",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "branchFactor": 9.5,
    "par3": 8,
    "par2": 10,
    "moveLimit": 11,
    "rewardCoins": 160,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#8b5cf6"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 22,
    "name": "Rajpath Cross",
    "difficulty": "Medium",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "branchFactor": 14.6,
    "par3": 8,
    "par2": 10,
    "moveLimit": 11,
    "rewardCoins": 165,
    "hasSignal": false,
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
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#2563eb"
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
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 23,
    "name": "Metro Pillar",
    "difficulty": "Medium",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "branchFactor": 22.2,
    "par3": 8,
    "par2": 10,
    "moveLimit": 11,
    "rewardCoins": 170,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 24,
    "name": "ITO Peak",
    "difficulty": "Medium",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "branchFactor": 24.0,
    "par3": 8,
    "par2": 10,
    "moveLimit": 11,
    "rewardCoins": 175,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 25,
    "name": "Lajpat Jam",
    "difficulty": "Medium",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "branchFactor": 24.0,
    "par3": 8,
    "par2": 10,
    "moveLimit": 11,
    "rewardCoins": 180,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#8b5cf6"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 26,
    "name": "Karol Bagh",
    "difficulty": "Medium",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 8,
    "branchFactor": 24.0,
    "par3": 8,
    "par2": 10,
    "moveLimit": 11,
    "rewardCoins": 185,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "tractor",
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
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 27,
    "name": "Saket Circle",
    "difficulty": "Medium",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "branchFactor": 16.7,
    "par3": 9,
    "par2": 12,
    "moveLimit": 12,
    "rewardCoins": 190,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 28,
    "name": "Nehru Place",
    "difficulty": "Medium",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "branchFactor": 24.0,
    "par3": 9,
    "par2": 12,
    "moveLimit": 12,
    "rewardCoins": 195,
    "hasSignal": false,
    "missionType": "emergency",
    "heroVehicle": "police",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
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
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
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
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 29,
    "name": "CP Outer",
    "difficulty": "Medium",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "branchFactor": 24.0,
    "par3": 9,
    "par2": 12,
    "moveLimit": 12,
    "rewardCoins": 200,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ev_car",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 30,
    "name": "AIIMS Signal",
    "difficulty": "Medium",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 9,
    "branchFactor": 24.0,
    "par3": 9,
    "par2": 12,
    "moveLimit": 12,
    "rewardCoins": 205,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 4,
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
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 31,
    "name": "NH-48 Toll",
    "difficulty": "Hard",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 8.2,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 210,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 32,
    "name": "Expressway",
    "difficulty": "Hard",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 12.5,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 215,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "van",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 33,
    "name": "Truck Convoy",
    "difficulty": "Hard",
    "environment": "indian_village",
    "weather": "fog",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 15.9,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 220,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#8b5cf6"
      },
      {
        "id": "V11",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 34,
    "name": "Golden Quad",
    "difficulty": "Hard",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 19.3,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 225,
    "hasSignal": false,
    "missionType": "emergency",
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
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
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
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 35,
    "name": "Bypass Gate",
    "difficulty": "Hard",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 24.0,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 230,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#10b981"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 36,
    "name": "Freight Lane",
    "difficulty": "Hard",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 24.0,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 235,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 37,
    "name": "FastTag Jam",
    "difficulty": "Hard",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 24.0,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 240,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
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
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 38,
    "name": "Dhaba Turn",
    "difficulty": "Hard",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 24.0,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 245,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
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
        "type": "premium_suv",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#334155"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 39,
    "name": "Ghat Squeeze",
    "difficulty": "Hard",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 10,
    "branchFactor": 24.0,
    "par3": 10,
    "par2": 13,
    "moveLimit": 13,
    "rewardCoins": 250,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 40,
    "name": "Border Check",
    "difficulty": "Hard",
    "environment": "highway",
    "weather": "sunset",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 2.0,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 255,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "school_bus",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "school_bus",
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
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 2,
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
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#ec4899"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 41,
    "name": "Kisan Mandi",
    "difficulty": "Hard",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 3.6,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 260,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 2,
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
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#10b981"
      },
      {
        "id": "V12",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 42,
    "name": "Banyan Lane",
    "difficulty": "Hard",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 7.3,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 265,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#ec4899"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 43,
    "name": "Rail Crossing",
    "difficulty": "Hard",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 10.6,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 270,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 44,
    "name": "Harvest Run",
    "difficulty": "Hard",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 12.7,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 275,
    "hasSignal": false,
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
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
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
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 45,
    "name": "Panchayat Turn",
    "difficulty": "Hard",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 19.2,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 280,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 2,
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
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#8b5cf6"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V12",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 46,
    "name": "Paddy Road",
    "difficulty": "Hard",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 24.0,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 285,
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
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 47,
    "name": "Tractor Track",
    "difficulty": "Hard",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 24.0,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 290,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "mini_truck",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 48,
    "name": "Well Square",
    "difficulty": "Hard",
    "environment": "indian_village",
    "weather": "fog",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 24.0,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 295,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "tractor",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#f43f5e"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 49,
    "name": "Haat Bazaar",
    "difficulty": "Hard",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 24.0,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 300,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#d97706"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 50,
    "name": "Canal Bridge",
    "difficulty": "Hard",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 11,
    "branchFactor": 24.0,
    "par3": 11,
    "par2": 14,
    "moveLimit": 14,
    "rewardCoins": 305,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#059669"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#2563eb"
      },
      {
        "id": "V12",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#ec4899"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 51,
    "name": "Monsoon Splash",
    "difficulty": "Hard",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 2.9,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 310,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "bike",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 52,
    "name": "Wet Asphalt",
    "difficulty": "Hard",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 5.2,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 315,
    "hasSignal": false,
    "missionType": "emergency",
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
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#ec4899"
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
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 53,
    "name": "Storm Signal",
    "difficulty": "Hard",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 7.6,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 320,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#10b981"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 54,
    "name": "Cloudburst",
    "difficulty": "Hard",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 15.8,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 325,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 55,
    "name": "Flooded Turn",
    "difficulty": "Hard",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 20.4,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 330,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "tractor",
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
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#8b5cf6"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 56,
    "name": "Mist Avenue",
    "difficulty": "Expert",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 24.0,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 335,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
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
        "type": "ev_car",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#ec4899"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 57,
    "name": "Drizzle Exit",
    "difficulty": "Expert",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 24.0,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 340,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 58,
    "name": "Puddle Block",
    "difficulty": "Expert",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 24.0,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 345,
    "hasSignal": false,
    "missionType": "emergency",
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
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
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
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#14b8a6"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 59,
    "name": "Heavy Shower",
    "difficulty": "Expert",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 24.0,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 350,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "e_rickshaw",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 60,
    "name": "Cloud Crest",
    "difficulty": "Expert",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 12,
    "branchFactor": 24.0,
    "par3": 12,
    "par2": 15,
    "moveLimit": 14,
    "rewardCoins": 355,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "van",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#059669"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 61,
    "name": "Night Drive",
    "difficulty": "Expert",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 3.8,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 360,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 62,
    "name": "Harbour Glow",
    "difficulty": "Expert",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 5.9,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 365,
    "hasSignal": false,
    "missionType": "classic",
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
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 63,
    "name": "Neon Strip",
    "difficulty": "Expert",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 13.7,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 370,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 64,
    "name": "Midnight Jam",
    "difficulty": "Expert",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 21.2,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 375,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "police",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 65,
    "name": "Beacon Lane",
    "difficulty": "Expert",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 24.0,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 380,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#d97706"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 66,
    "name": "Sea Link",
    "difficulty": "Expert",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 24.0,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 385,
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 67,
    "name": "Pier Exit",
    "difficulty": "Expert",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 24.0,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 390,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#0ea5e9"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 68,
    "name": "Moonlight Rd",
    "difficulty": "Expert",
    "environment": "highway",
    "weather": "sunset",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 24.0,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 395,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V12",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 69,
    "name": "Starlight Turn",
    "difficulty": "Expert",
    "environment": "indian_village",
    "weather": "fog",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 13,
    "branchFactor": 24.0,
    "par3": 13,
    "par2": 17,
    "moveLimit": 15,
    "rewardCoins": 400,
    "hasSignal": true,
    "missionType": "classic",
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
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#8b5cf6"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f59e0b"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 70,
    "name": "Night Toll",
    "difficulty": "Expert",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 2.2,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 405,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "school_bus",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "school_bus",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 3,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      },
      {
        "id": "V12",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#059669"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 71,
    "name": "Diwali Lantern",
    "difficulty": "Expert",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 2.8,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 410,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f59e0b"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 72,
    "name": "Marigold Jam",
    "difficulty": "Expert",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 4.2,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 415,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 73,
    "name": "Festival Gate",
    "difficulty": "Expert",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 4.8,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 420,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "e_rickshaw",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#d97706"
      },
      {
        "id": "V12",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 74,
    "name": "Parade Clear",
    "difficulty": "Expert",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 5.4,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 425,
    "hasSignal": false,
    "missionType": "emergency",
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
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#059669"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 75,
    "name": "Rangoli Lane",
    "difficulty": "Expert",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 9.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 430,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#d97706"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 2
  },
  {
    "id": 76,
    "name": "Dussehra Exit",
    "difficulty": "Expert",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 9.6,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 435,
    "hasSignal": false,
    "missionType": "classic",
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
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#14b8a6"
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
      },
      {
        "id": "V9",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 77,
    "name": "Lights Avenue",
    "difficulty": "Expert",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 15.4,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 440,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ambulance",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#d97706"
      },
      {
        "id": "V10",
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
    "id": 78,
    "name": "Mela Traffic",
    "difficulty": "Expert",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 18.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 445,
    "hasSignal": true,
    "missionType": "emergency",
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
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 79,
    "name": "Utsav Junction",
    "difficulty": "Expert",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 23.3,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 450,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "bike",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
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
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 80,
    "name": "Grand Trunk",
    "difficulty": "Expert",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 24.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 455,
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
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 81,
    "name": "Yamuna Jam",
    "difficulty": "Expert",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 24.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 460,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "hatch",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#0ea5e9"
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
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 82,
    "name": "Deccan Pass",
    "difficulty": "Expert",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 24.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 465,
    "hasSignal": false,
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
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 83,
    "name": "Aravalli Turn",
    "difficulty": "Expert",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 24.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 470,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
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
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 84,
    "name": "Konkan Gate",
    "difficulty": "Expert",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 24.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 475,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "premium_suv",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f43f5e"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#059669"
      },
      {
        "id": "V12",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 85,
    "name": "Ganges Bridge",
    "difficulty": "Expert",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 24.5,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 480,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ev_car",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f59e0b"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#dc2626"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 86,
    "name": "Howrah Rush",
    "difficulty": "Master",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 28.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 510,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 87,
    "name": "Charminar Rd",
    "difficulty": "Master",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 28.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 515,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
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
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#d97706"
      }
    ]
  },
  {
    "id": 88,
    "name": "Silk Board",
    "difficulty": "Master",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 14,
    "branchFactor": 28.0,
    "par3": 14,
    "par2": 18,
    "moveLimit": 16,
    "rewardCoins": 520,
    "hasSignal": false,
    "missionType": "emergency",
    "heroVehicle": "police",
    "vehicles": [
      {
        "id": "HERO",
        "x": 1,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#2563eb"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 89,
    "name": "Outer Ring",
    "difficulty": "Master",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 6.5,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 525,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#0ea5e9"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V12",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 90,
    "name": "Cyber Hub",
    "difficulty": "Master",
    "environment": "indian_village",
    "weather": "fog",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 10.2,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 530,
    "hasSignal": true,
    "missionType": "classic",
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
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#ec4899"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#14b8a6"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 91,
    "name": "Station Cross",
    "difficulty": "Master",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 17.2,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 535,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#0ea5e9"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#8b5cf6"
      },
      {
        "id": "V12",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 92,
    "name": "Depot Twist",
    "difficulty": "Master",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 23.6,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 540,
    "hasSignal": false,
    "missionType": "emergency",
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
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#ec4899"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f43f5e"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 93,
    "name": "Market Finale",
    "difficulty": "Master",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 24.0,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 545,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 94,
    "name": "Flyover Maze",
    "difficulty": "Master",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 24.0,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 550,
    "hasSignal": false,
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
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#14b8a6"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 95,
    "name": "Metro Grid",
    "difficulty": "Master",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 24.0,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 555,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#f59e0b"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#dc2626"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#d97706"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 96,
    "name": "Old Gate",
    "difficulty": "Master",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 26.2,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 560,
    "hasSignal": true,
    "missionType": "emergency",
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
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f43f5e"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#059669"
      },
      {
        "id": "V12",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 97,
    "name": "Johari Lane",
    "difficulty": "Master",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 28.0,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 565,
    "hasSignal": false,
    "missionType": "classic",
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#f59e0b"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#dc2626"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#d97706"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#0ea5e9"
      },
      {
        "id": "V13",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 98,
    "name": "Lassi Corner",
    "difficulty": "Master",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 28.0,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 570,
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
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#334155"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#059669"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 99,
    "name": "Station Road",
    "difficulty": "Master",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 28.0,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 575,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ev_car",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#d97706"
      }
    ]
  },
  {
    "id": 100,
    "name": "Mall Road",
    "difficulty": "Master",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 15,
    "branchFactor": 28.0,
    "par3": 15,
    "par2": 19,
    "moveLimit": 17,
    "rewardCoins": 580,
    "hasSignal": false,
    "missionType": "emergency",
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
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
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
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#2563eb"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#ec4899"
      },
      {
        "id": "V12",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f43f5e"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 101,
    "name": "Chai Lane Pro",
    "difficulty": "Master",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 16,
    "branchFactor": 8.5,
    "par3": 16,
    "par2": 20,
    "moveLimit": 18,
    "rewardCoins": 585,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "e_rickshaw",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 102,
    "name": "Auto Stand Pro",
    "difficulty": "Master",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 16,
    "branchFactor": 19.4,
    "par3": 16,
    "par2": 20,
    "moveLimit": 18,
    "rewardCoins": 590,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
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
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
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
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 103,
    "name": "Bazaar Turn Pro",
    "difficulty": "Master",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 16,
    "branchFactor": 24.0,
    "par3": 16,
    "par2": 20,
    "moveLimit": 18,
    "rewardCoins": 595,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 104,
    "name": "School Gate Pro",
    "difficulty": "Master",
    "environment": "highway",
    "weather": "sunset",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 16,
    "branchFactor": 28.0,
    "par3": 16,
    "par2": 20,
    "moveLimit": 18,
    "rewardCoins": 600,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "tractor",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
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
        "type": "van",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 105,
    "name": "Bus Crossing Pro",
    "difficulty": "Master",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 16,
    "branchFactor": 28.0,
    "par3": 16,
    "par2": 20,
    "moveLimit": 18,
    "rewardCoins": 605,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ambulance",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#8b5cf6"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 106,
    "name": "Temple Street Pro",
    "difficulty": "Master",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 4.8,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 610,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "police",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 107,
    "name": "Market Square Pro",
    "difficulty": "Master",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 5.3,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 615,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#f59e0b"
      },
      {
        "id": "V11",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#dc2626"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#d97706"
      },
      {
        "id": "V13",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 108,
    "name": "Mandi Block Pro",
    "difficulty": "Master",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 10.1,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 620,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "scooter",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 4,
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
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      }
    ]
  },
  {
    "id": 109,
    "name": "Rickshaw Row Pro",
    "difficulty": "Master",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 17.3,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 625,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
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
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f59e0b"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#dc2626"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#d97706"
      }
    ]
  },
  {
    "id": 110,
    "name": "Clock Tower Pro",
    "difficulty": "Master",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 24.0,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 630,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 111,
    "name": "Dadar Rush Pro",
    "difficulty": "Master",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 24.0,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 635,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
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
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#d97706"
      }
    ]
  },
  {
    "id": 112,
    "name": "Marine Loop Pro",
    "difficulty": "Master",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 24.0,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 640,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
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
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#ec4899"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#2563eb"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#ec4899"
      },
      {
        "id": "V12",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f43f5e"
      },
      {
        "id": "V13",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 113,
    "name": "BEST Depot Pro",
    "difficulty": "Master",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 28.0,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 645,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 114,
    "name": "Bandra Lock Pro",
    "difficulty": "Master",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 17,
    "branchFactor": 28.0,
    "par3": 17,
    "par2": 22,
    "moveLimit": 19,
    "rewardCoins": 650,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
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
        "type": "premium_suv",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#ec4899"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 115,
    "name": "Andheri Jam Pro",
    "difficulty": "Master",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 4.7,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 655,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#10b981"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#8b5cf6"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#f59e0b"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 116,
    "name": "Kurla Signal Pro",
    "difficulty": "Master",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 10.7,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 660,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "van",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#ec4899"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#ec4899"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f43f5e"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#14b8a6"
      },
      {
        "id": "V12",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 117,
    "name": "Colaba Turn Pro",
    "difficulty": "Master",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 13.3,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 665,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "mini_truck",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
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
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 0,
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
    "id": 118,
    "name": "Lower Parel Pro",
    "difficulty": "Master",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 14.8,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 670,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#14b8a6"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 119,
    "name": "Worli Loop Pro",
    "difficulty": "Master",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 22.1,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 675,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "tractor",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 120,
    "name": "Powai Gate Pro",
    "difficulty": "Master",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 24.0,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 680,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f43f5e"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#059669"
      },
      {
        "id": "V12",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#2563eb"
      },
      {
        "id": "V13",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#ec4899"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 121,
    "name": "Connaught Gate Pro",
    "difficulty": "Extreme",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 25.8,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 685,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#d97706"
      },
      {
        "id": "V12",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V13",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 122,
    "name": "Rajpath Cross Pro",
    "difficulty": "Extreme",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 28.0,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 690,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#2563eb"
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
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#334155"
      }
    ]
  },
  {
    "id": 123,
    "name": "Metro Pillar Pro",
    "difficulty": "Extreme",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 28.0,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 695,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#0ea5e9"
      },
      {
        "id": "V12",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 124,
    "name": "ITO Peak Pro",
    "difficulty": "Extreme",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 28.0,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 700,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 125,
    "name": "Lajpat Jam Pro",
    "difficulty": "Extreme",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 28.0,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 705,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#0ea5e9"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 126,
    "name": "Karol Bagh Pro",
    "difficulty": "Extreme",
    "environment": "indian_village",
    "weather": "fog",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 28.0,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 710,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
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
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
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
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#ec4899"
      },
      {
        "id": "V11",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f43f5e"
      }
    ]
  },
  {
    "id": 127,
    "name": "Saket Circle Pro",
    "difficulty": "Extreme",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 28.0,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 715,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ev_car",
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#10b981"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#d97706"
      },
      {
        "id": "V9",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#0ea5e9"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#10b981"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 128,
    "name": "Nehru Place Pro",
    "difficulty": "Extreme",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 18,
    "branchFactor": 28.0,
    "par3": 18,
    "par2": 23,
    "moveLimit": 20,
    "rewardCoins": 720,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f43f5e"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 129,
    "name": "CP Outer Pro",
    "difficulty": "Extreme",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 19,
    "branchFactor": 4.1,
    "par3": 19,
    "par2": 24,
    "moveLimit": 21,
    "rewardCoins": 725,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#d97706"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#8b5cf6"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#f59e0b"
      },
      {
        "id": "V12",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 130,
    "name": "AIIMS Signal Pro",
    "difficulty": "Extreme",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 19,
    "branchFactor": 15.1,
    "par3": 19,
    "par2": 24,
    "moveLimit": 21,
    "rewardCoins": 730,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#2563eb"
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
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f43f5e"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#334155"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 131,
    "name": "NH-48 Toll Pro",
    "difficulty": "Extreme",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 19,
    "branchFactor": 16.5,
    "par3": 19,
    "par2": 24,
    "moveLimit": 21,
    "rewardCoins": 735,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#8b5cf6"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#f59e0b"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#dc2626"
      },
      {
        "id": "V12",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#d97706"
      },
      {
        "id": "V13",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 132,
    "name": "Expressway Pro",
    "difficulty": "Extreme",
    "environment": "highway",
    "weather": "sunset",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 19,
    "branchFactor": 24.0,
    "par3": 19,
    "par2": 24,
    "moveLimit": 21,
    "rewardCoins": 740,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#334155"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#059669"
      },
      {
        "id": "V12",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 133,
    "name": "Truck Convoy Pro",
    "difficulty": "Extreme",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 19,
    "branchFactor": 28.0,
    "par3": 19,
    "par2": 24,
    "moveLimit": 21,
    "rewardCoins": 745,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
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
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#0ea5e9"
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
      },
      {
        "id": "V8",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#dc2626"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#d97706"
      }
    ]
  },
  {
    "id": 134,
    "name": "Golden Quad Pro",
    "difficulty": "Extreme",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 19,
    "branchFactor": 28.0,
    "par3": 19,
    "par2": 24,
    "moveLimit": 21,
    "rewardCoins": 750,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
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
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#334155"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#2563eb"
      }
    ]
  },
  {
    "id": 135,
    "name": "Bypass Gate Pro",
    "difficulty": "Extreme",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 19,
    "branchFactor": 28.0,
    "par3": 19,
    "par2": 24,
    "moveLimit": 21,
    "rewardCoins": 755,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#d97706"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 136,
    "name": "Freight Lane Pro",
    "difficulty": "Extreme",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 6.5,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 760,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#2563eb"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 137,
    "name": "FastTag Jam Pro",
    "difficulty": "Extreme",
    "environment": "mumbai_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 11.2,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 765,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "hatch",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#dc2626"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#ec4899"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#0ea5e9"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 138,
    "name": "Dhaba Turn Pro",
    "difficulty": "Extreme",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 15.1,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 770,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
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
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#14b8a6"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#2563eb"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#ec4899"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f43f5e"
      },
      {
        "id": "V12",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 139,
    "name": "Ghat Squeeze Pro",
    "difficulty": "Extreme",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 15.3,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 775,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#dc2626"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#0ea5e9"
      },
      {
        "id": "V4",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#8b5cf6"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#10b981"
      }
    ]
  },
  {
    "id": 140,
    "name": "Border Check Pro",
    "difficulty": "Extreme",
    "environment": "indian_village",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 16.0,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 780,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "tractor",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#059669"
      },
      {
        "id": "V2",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#2563eb"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V4",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#f43f5e"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#334155"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#2563eb"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#ec4899"
      },
      {
        "id": "V10",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#f43f5e"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 141,
    "name": "Kisan Mandi Pro",
    "difficulty": "Extreme",
    "environment": "rainy_city",
    "weather": "light_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 21.9,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 785,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "ev_car",
        "color": "#d97706"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#d97706"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#8b5cf6"
      },
      {
        "id": "V5",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#dc2626"
      },
      {
        "id": "V7",
        "x": 5,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#0ea5e9"
      },
      {
        "id": "V9",
        "x": 3,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "truck",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#f59e0b"
      }
    ]
  },
  {
    "id": 142,
    "name": "Banyan Lane Pro",
    "difficulty": "Extreme",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 24.0,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 790,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#2563eb"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#ec4899"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#14b8a6"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#059669"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#2563eb"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V10",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#14b8a6"
      }
    ]
  },
  {
    "id": 143,
    "name": "Rail Crossing Pro",
    "difficulty": "Extreme",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 28.0,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 795,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "e_rickshaw",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#10b981"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#8b5cf6"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f59e0b"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ev_car",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 3,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#0ea5e9"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#f59e0b"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#dc2626"
      }
    ]
  },
  {
    "id": 144,
    "name": "Harvest Run Pro",
    "difficulty": "Extreme",
    "environment": "indian_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 28.0,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 800,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "school_bus",
        "color": "#0ea5e9"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#14b8a6"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 1,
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
        "type": "auto",
        "color": "#059669"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#2563eb"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#ec4899"
      },
      {
        "id": "V8",
        "x": 2,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#14b8a6"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#334155"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "tractor",
        "color": "#059669"
      }
    ]
  },
  {
    "id": 145,
    "name": "Panchayat Turn Pro",
    "difficulty": "Extreme",
    "environment": "delhi_city",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 20,
    "branchFactor": 28.0,
    "par3": 20,
    "par2": 25,
    "moveLimit": 22,
    "rewardCoins": 805,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "color": "#ec4899"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "police",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#f59e0b"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#dc2626"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#d97706"
      },
      {
        "id": "V6",
        "x": 1,
        "y": 1,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#10b981"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#8b5cf6"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#f59e0b"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "van",
        "color": "#dc2626"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
  },
  {
    "id": 146,
    "name": "Paddy Road Pro",
    "difficulty": "Extreme",
    "environment": "highway",
    "weather": "clear",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 23,
    "branchFactor": 19.6,
    "par3": 23,
    "par2": 29,
    "moveLimit": 25,
    "rewardCoins": 810,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "tractor",
        "color": "#f43f5e"
      },
      {
        "id": "V2",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#f43f5e"
      },
      {
        "id": "V3",
        "x": 2,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "sedan",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#059669"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#2563eb"
      },
      {
        "id": "V6",
        "x": 2,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#ec4899"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#f43f5e"
      },
      {
        "id": "V8",
        "x": 5,
        "y": 3,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 5,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "auto",
        "color": "#334155"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#059669"
      },
      {
        "id": "V11",
        "x": 0,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "school_bus",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 147,
    "name": "Tractor Track Pro",
    "difficulty": "Extreme",
    "environment": "indian_village",
    "weather": "fog",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 23,
    "branchFactor": 20.8,
    "par3": 23,
    "par2": 29,
    "moveLimit": 25,
    "rewardCoins": 815,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "tractor",
    "vehicles": [
      {
        "id": "HERO",
        "x": 0,
        "y": 2,
        "len": 2,
        "dir": "H",
        "isTarget": true,
        "type": "tractor",
        "color": "#f97316"
      },
      {
        "id": "V1",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#8b5cf6"
      },
      {
        "id": "V2",
        "x": 5,
        "y": 2,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#8b5cf6"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#dc2626"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#d97706"
      },
      {
        "id": "V5",
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V6",
        "x": 0,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#10b981"
      },
      {
        "id": "V7",
        "x": 2,
        "y": 1,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "truck",
        "color": "#059669"
      },
      {
        "id": "V8",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#f59e0b"
      },
      {
        "id": "V9",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#dc2626"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "tractor",
        "color": "#d97706"
      },
      {
        "id": "V11",
        "x": 4,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#0ea5e9"
      }
    ]
  },
  {
    "id": 148,
    "name": "Well Square Pro",
    "difficulty": "Extreme",
    "environment": "rainy_city",
    "weather": "heavy_rain",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 24,
    "branchFactor": 28.0,
    "par3": 24,
    "par2": 30,
    "moveLimit": 26,
    "rewardCoins": 820,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "police",
        "color": "#14b8a6"
      },
      {
        "id": "V2",
        "x": 2,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#334155"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#059669"
      },
      {
        "id": "V4",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#2563eb"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 0,
        "len": 3,
        "dir": "V",
        "isTarget": false,
        "type": "school_bus",
        "color": "#dc2626"
      },
      {
        "id": "V6",
        "x": 3,
        "y": 5,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "bike",
        "color": "#f43f5e"
      },
      {
        "id": "V7",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#14b8a6"
      },
      {
        "id": "V8",
        "x": 3,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ev_car",
        "color": "#334155"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#059669"
      },
      {
        "id": "V10",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "ambulance",
        "color": "#2563eb"
      },
      {
        "id": "V11",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "scooter",
        "color": "#ec4899"
      }
    ]
  },
  {
    "id": 149,
    "name": "Haat Bazaar Pro",
    "difficulty": "Extreme",
    "environment": "coastal_night",
    "weather": "night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 25,
    "branchFactor": 28.0,
    "par3": 25,
    "par2": 32,
    "moveLimit": 27,
    "rewardCoins": 825,
    "hasSignal": false,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "bike",
        "color": "#f59e0b"
      },
      {
        "id": "V2",
        "x": 1,
        "y": 4,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#f59e0b"
      },
      {
        "id": "V3",
        "x": 1,
        "y": 5,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "bus",
        "color": "#334155"
      },
      {
        "id": "V4",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "van",
        "color": "#0ea5e9"
      },
      {
        "id": "V5",
        "x": 5,
        "y": 2,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "ambulance",
        "color": "#10b981"
      },
      {
        "id": "V6",
        "x": 4,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "scooter",
        "color": "#8b5cf6"
      },
      {
        "id": "V7",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "suv",
        "color": "#f59e0b"
      },
      {
        "id": "V8",
        "x": 1,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#dc2626"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#d97706"
      },
      {
        "id": "V10",
        "x": 2,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#0ea5e9"
      },
      {
        "id": "V11",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "hatch",
        "color": "#10b981"
      },
      {
        "id": "V12",
        "x": 4,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#8b5cf6"
      }
    ]
  },
  {
    "id": 150,
    "name": "Canal Bridge Pro",
    "difficulty": "Extreme",
    "environment": "festival_city",
    "weather": "festival_night",
    "gridSize": 6,
    "exitRow": 2,
    "optimalMoves": 26,
    "branchFactor": 28.0,
    "par3": 26,
    "par2": 33,
    "moveLimit": 28,
    "rewardCoins": 830,
    "hasSignal": true,
    "missionType": "classic",
    "heroVehicle": "hero",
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
        "type": "scooter",
        "color": "#334155"
      },
      {
        "id": "V2",
        "x": 3,
        "y": 1,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "suv",
        "color": "#059669"
      },
      {
        "id": "V3",
        "x": 3,
        "y": 0,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "auto",
        "color": "#2563eb"
      },
      {
        "id": "V4",
        "x": 5,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "mini_truck",
        "color": "#ec4899"
      },
      {
        "id": "V5",
        "x": 4,
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "police",
        "color": "#f43f5e"
      },
      {
        "id": "V6",
        "x": 1,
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
        "y": 3,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "premium_suv",
        "color": "#334155"
      },
      {
        "id": "V8",
        "x": 0,
        "y": 3,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "e_rickshaw",
        "color": "#059669"
      },
      {
        "id": "V9",
        "x": 0,
        "y": 0,
        "len": 3,
        "dir": "H",
        "isTarget": false,
        "type": "fire_engine",
        "color": "#10b981"
      },
      {
        "id": "V10",
        "x": 4,
        "y": 4,
        "len": 2,
        "dir": "V",
        "isTarget": false,
        "type": "bike",
        "color": "#ec4899"
      },
      {
        "id": "V11",
        "x": 2,
        "y": 4,
        "len": 2,
        "dir": "H",
        "isTarget": false,
        "type": "sedan",
        "color": "#f43f5e"
      }
    ],
    "lockedVehicleId": "V1",
    "unlockAfterMoves": 3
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
      var pool = LEVELS.filter(function (l) { return l.id >= 20; });
      var pick = pool[Math.abs(hash) % pool.length];
      return JSON.parse(JSON.stringify(Object.assign({}, pick, {
        isDaily: true,
        dailyDate: s,
        name: 'Daily Challenge (' + pick.name + ')',
        rewardCoins: pick.rewardCoins + 180
      })));
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = LevelData;
  else root.LevelData = LevelData;
})(typeof window !== 'undefined' ? window : globalThis);
