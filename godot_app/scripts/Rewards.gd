class_name RewardsData
extends Reference
# Complete progression, XP Ranks, 7-Day Daily Rewards, Lucky Spin Wheel & Achievements catalog.

const RANKS = [
	{"title": "Street Rookie", "min_xp": 0},
	{"title": "Chai Runner", "min_xp": 200},
	{"title": "Gully Driver", "min_xp": 550},
	{"title": "Bazaar Pro", "min_xp": 1100},
	{"title": "Highway Ace", "min_xp": 1900},
	{"title": "Traffic King", "min_xp": 3000},
	{"title": "Bharat Legend", "min_xp": 4500}
]

const DAILY_REWARDS = [
	{"day": 1, "coins": 40, "crane": 0, "green": 0, "label": "₹40"},
	{"day": 2, "coins": 65, "crane": 0, "green": 0, "label": "₹65"},
	{"day": 3, "coins": 90, "crane": 1, "green": 0, "label": "₹90 + Crane"},
	{"day": 4, "coins": 120, "crane": 0, "green": 0, "label": "₹120"},
	{"day": 5, "coins": 150, "crane": 0, "green": 1, "label": "₹150 + Green"},
	{"day": 6, "coins": 190, "crane": 1, "green": 0, "label": "₹190 + Crane"},
	{"day": 7, "coins": 300, "crane": 1, "green": 1, "label": "₹300 + Pack"}
]

const SPIN_SLICES = [
	{"label": "₹30", "coins": 30, "crane": 0, "green": 0, "color": Color("#f97316")},
	{"label": "₹75", "coins": 75, "crane": 0, "green": 0, "color": Color("#0284c7")},
	{"label": "CRANE", "coins": 0, "crane": 1, "green": 0, "color": Color("#d97706")},
	{"label": "₹120", "coins": 120, "crane": 0, "green": 0, "color": Color("#059669")},
	{"label": "₹50", "coins": 50, "crane": 0, "green": 0, "color": Color("#7c3aed")},
	{"label": "GREEN", "coins": 0, "crane": 0, "green": 1, "color": Color("#16a34a")},
	{"label": "₹200", "coins": 200, "crane": 0, "green": 0, "color": Color("#e11d48")},
	{"label": "JACKPOT", "coins": 350, "crane": 1, "green": 1, "color": Color("#ca8a04")}
]

const ACHIEVEMENTS = [
	{"id": "first_win", "title": "First Escape", "desc": "Clear your first traffic jam", "goal": 1, "reward": 50, "stat": "wins"},
	{"id": "five_wins", "title": "Chai Break Pro", "desc": "Clear 5 levels across any mode", "goal": 5, "reward": 100, "stat": "wins"},
	{"id": "fifteen_wins", "title": "Bazaar Navigator", "desc": "Clear 15 levels total", "goal": 15, "reward": 180, "stat": "wins"},
	{"id": "fifty_moves", "title": "Smooth Operator", "desc": "Make 50 vehicle slides", "goal": 50, "reward": 80, "stat": "moves"},
	{"id": "star_collector", "title": "Star Collector", "desc": "Earn 15 total stars", "goal": 15, "reward": 150, "stat": "stars"},
	{"id": "coin_boss", "title": "Desi Tycoon", "desc": "Earn 500 lifetime coins", "goal": 500, "reward": 120, "stat": "coins"},
	{"id": "garage_fan", "title": "Showroom Style", "desc": "Own 3 garage vehicles/paints", "goal": 3, "reward": 120, "stat": "skins"},
	{"id": "spin_lucky", "title": "Lucky Spinner", "desc": "Spin the Lucky Wheel 3 times", "goal": 3, "reward": 90, "stat": "spins"}
]

const GARAGE_CATALOG = [
	{"id": "saffron", "name": "Bharat Sedan • Saffron", "short": "Saffron", "class": "Hero Sedan", "vtype": "sedan", "color": "#f97316", "cost": 0},
	{"id": "royal_blue", "name": "Bharat Sedan • Royal", "short": "Royal Blue", "class": "Hero Sedan", "vtype": "sedan", "color": "#2563eb", "cost": 100},
	{"id": "pearl", "name": "Bharat Sedan • Pearl", "short": "Pearl White", "class": "Hero Sedan", "vtype": "sedan", "color": "#f1f5f9", "cost": 180},
	{"id": "gold", "name": "Maharaja Gold Sedan", "short": "Maharaja", "class": "VIP Sedan", "vtype": "sedan", "color": "#eab308", "cost": 300},
	{"id": "suv_crimson", "name": "Highway SUV • Crimson", "short": "Crimson SUV", "class": "Heavy SUV", "vtype": "suv", "color": "#dc2626", "cost": 220},
	{"id": "suv_emerald", "name": "Forest SUV • Emerald", "short": "Emerald SUV", "class": "Heavy SUV", "vtype": "suv", "color": "#10b981", "cost": 220},
	{"id": "police_suv", "name": "Interceptor Police", "short": "Police SUV", "class": "Emergency", "vtype": "police", "color": "#1d4ed8", "cost": 350},
	{"id": "city_auto", "name": "Mumbai Kaali-Peeli", "short": "City Auto", "class": "3-Wheeler", "vtype": "auto", "color": "#16a34a", "cost": 160},
	{"id": "ambulance", "name": "City Ambulance", "short": "Ambulance", "class": "Rescue Van", "vtype": "ambulance", "color": "#f8fafc", "cost": 280},
	{"id": "bus_express", "name": "Desi Express Bus", "short": "Express Bus", "class": "Showpiece", "vtype": "bus", "color": "#dc2626", "cost": 320},
	{"id": "truck_cargo", "name": "Highway Cargo Truck", "short": "Cargo Truck", "class": "Showpiece", "vtype": "truck", "color": "#c2410c", "cost": 320},
	{"id": "village_tractor", "name": "Gaon Power Tractor", "short": "Tractor", "class": "Classic", "vtype": "tractor", "color": "#15803d", "cost": 240}
]

static func get_rank_info(xp):
	var cur = RANKS[0]
	var nxt = RANKS[1]
	for i in range(RANKS.size()):
		if xp >= RANKS[i]["min_xp"]:
			cur = RANKS[i]
			nxt = RANKS[i + 1] if i + 1 < RANKS.size() else null
	if nxt == null:
		return {"title": cur["title"], "pct": 1.0, "xp": xp, "next_xp": cur["min_xp"]}
	var span = max(1, int(nxt["min_xp"]) - int(cur["min_xp"]))
	var pct = clamp(float(xp - int(cur["min_xp"])) / float(span), 0.0, 1.0)
	return {"title": cur["title"], "pct": pct, "xp": xp, "next_xp": int(nxt["min_xp"])}

static func today_key():
	var dt = OS.get_datetime()
	return "%04d-%02d-%02d" % [int(dt["year"]), int(dt["month"]), int(dt["day"])]
