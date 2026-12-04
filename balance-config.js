/* ASHEN COVENANT v1.5 — editable balance settings.
 * Edit the values below and reopen index.html in this source folder. No rebuild or server needed.
 * To distribute a new single-file game, run: node build.js
 * IMPORTANT: export a save and end the expedition before tuning. Structural changes
 * (seed, encounter counts, class order, loot assignments) may invalidate old saves.
 * Keep the fixed class/slot identities and stable catalog seed unless starting fresh.
 * All probabilities are FRACTIONS (0.25 = 25%). Base probabilities of each source must sum to <=1.
 */
const BAL = {
  // Save schema version. Leave at 1 for the existing save format.
  "version": 1,
  // Deterministic catalog seed. DO NOT change if using existing saves.
  "seed": 830271,
  // Fraction of every discovered item’s raw stats added permanently to the discovering character.
  "collection": 0.01,
  // Player DR = DEF/(DEF+defK), with effective stat capped. 50 DEF yields 10%.
  "defK": 450,
  "defCap": 0.9,
  // Independent Agility conversions (dodge and interval); critical chance comes from Luck.
  "agiK": 2400,
  "intervalK": 1100,
  // Effective stat limit = highest legal total across all classes minus this margin.
  "statCapMargin": 75,
  "critK": 2600,
  "dodgeCap": 0.5,
  "critCap": 0.6,
  "intervalCap": 0.5,
  // Minimum normal attack interval in seconds; default 0.5. Keep >= 0.5.
  "minInterval": 0.5,
  // Critical raw damage multiplier.
  "critMult": 1.65,
  // Personal class affinities: multiply the input to the named benefit only.
  // HP is multiplied before its global raw-stat cap. These do not change global buffs.
  "affinities": [
    { "def": 1.15 },
    { "dodge": 1.25 },
    { "hp": 1.15 },
    { "crit": 1.25 },
    { "loot": 1.25 }
  ],
  // Boss heal fractions of maximum HP; each individual boss once per expedition.
  "miniHeal": 0.25,
  "bossHeal": 0.5,
  // Additional enemy HP/damage multiplier per prestige rank (rank 1 => 1.25).
  "prestige": 0.25,
  // Simulated seconds between auto-progress encounters.
  "transition": 0.5,
  // Real milliseconds before End Expedition / Main Menu unlocks; return to map is immediate.
  "summaryMs": 2000,
  // Maximum live scheduler gap eligible for catch-up, in milliseconds.
  "suspensionMs": 60000,
  // Default level cap. Changing this or the XP curve is best done with a fresh save.
  "levelCap": 100,
  // XP requirement = round(xpBase + xpGrowth * (level - 1)^xpPower).
  "xpBase": 170,
  "xpGrowth": 625,
  "xpPower": 1.55,
  // Starting weapon raw damage by class: Warrior, Rogue, Paladin, Archer, Priest.
  "starterDamage": [8, 8, 4, 3, 5],
  // Starting weapon base attack intervals in seconds (same class order).
  "starterInterval": [1.8, 1.55, 2.2, 2.4, 1.65],
  // Enemy HP/DMG, progression, boss multipliers, defense, attack intervals and XP.
  "enemy": {
    // Base normal-enemy HP; hpVariant adds per enemy variant (0, 1, 2).
    "hpBase": 34,
    "hpVariant": 4,
    // Base raw damage; damageVariant adds per enemy variant.
    "damageBase": 4.4,
    "damageVariant": 0.6,
    // Polynomial HP scale: 1 + a*tier + b*tier^2 + c*tier^3. Tier defined in world.
    "hpCurve": [0.95, 0.55, 0.023],
    // Polynomial raw DMG scale, same formula as HP curve.
    "damageCurve": [0.18, 0.035, 0.002],
    // Additional strength by encounter position, ramping from 1 to 1+progress.
    "progress": 0.28,
    // Continue increasing difficulty beyond the configured tier threshold at a gentler rate.
    "lateTierStart": 1.3,
    "lateTierRate": 0.43,
    // Miniboss/final boss HP multipliers on normal scaled HP. Also influences enemy defense.
    "miniHP": 1.5,
    "bossHP": 2.1,
    // Miniboss/final boss damage multipliers on normal scaled damage.
    "miniDMG": 1.35,
    "bossDMG": 1.7,
    // Normal enemy intervals for three variants; bossInterval applies to both boss types.
    "intervals": [
      2.1,
      1.7,
      2.6
    ],
    "bossInterval": 2.6,
    // Enemy defense scaling per tier (plus variant and boss multipliers).
    "defTier": 3,
    // Base XP = a + b*tier + c*tier^2. Boss multipliers are in tuning.enemyXP.
    "xpCurve": [
      5,
      5,
      1.1
    ]
  },
  // Gear budgets: regionStep/dungeonStep are additive; weights ordered HP, DMG, DEF, AGI, Luck.
  "gear": {
    "regionStep": 4,
    "dungeonStep": 0.5,
    "bowDamageFactor": 4.05,
    "weights": [
      3.5,
      0.65,
      0.85,
      0.85,
      1.5
    ]
  },
  // Base weapon attack interval ranges in seconds. Preserve one/two-handed separation.
  "weaponRanges": {
    "Dagger": [
      1.25,
      1.55
    ],
    "Sword": [
      1.2,
      1.8
    ],
    "Wand": [1.25, 1.75],
    "Hammer": [1.95, 2.35],
    "Bow": [2.36, 2.46],
    "Staff": [2.5, 3.1]
  },
  // Class order is fixed. base and bonus arrays use HP, DMG, DEF, AGI, Luck. bonus applies globally per level gained.
  "classes": [
    {
      "name": "Warrior",
      "base": [100, 15, 12, 3, 0],
      "weapon": "Sword",
      "starter": "Rusty Sword",
      "bonus": [
        0,
        0,
        0.5,
        0,
        0
      ]
    },
    {
      "name": "Rogue",
      "base": [95, 10, 3, 12, 0],
      "weapon": "Dagger",
      "starter": "Worn Dagger",
      "bonus": [
        0,
        0,
        0,
        0.5,
        0
      ]
    },
    {
      "name": "Paladin",
      "base": [115, 22, 8, 2, 0],
      "weapon": "Hammer",
      "starter": "Cracked Hammer",
      "bonus": [
        2,
        0,
        0,
        0,
        0
      ]
    },
    {
      "name": "Archer",
      "base": [120, 25, 4, 7, 0],
      "weapon": "Bow",
      "starter": "Old Hunting Bow",
      "bonus": [
        0,
        0.25,
        0,
        0,
        0
      ]
    },
    {
      "name": "Priest",
      "base": [100, 14, 4, 4, 10],
      "weapon": "Wand",
      "starter": "Wooden Wand",
      "bonus": [
        0,
        0,
        0,
        0,
        0.5
      ]
    }
  ],
  // Region labels; do not reorder if preserving saves.
  "regions": [
    "Forgotten Kingdom",
    "Corrupted Forest",
    "Cursed Highlands",
    "Forsaken Desert",
    "Frozen Wasteland",
    "Volcanic Depths",
    "Abyssal Realm",
    "Shattered Empire",
    "Celestial Ruins",
    "Realm of the Ancients"
  ],
  // Regular dungeon encounter-count min/max by region, interpolated from dungeon 1 to 7. Structural: changes boss positions/loot sources.
  "counts": [
    [
      20,
      20
    ],
    [
      25,
      30
    ],
    [
      30,
      40
    ],
    [
      40,
      50
    ],
    [
      50,
      70
    ],
    [
      60,
      80
    ],
    [
      70,
      90
    ],
    [
      80,
      100
    ],
    [
      90,
      110
    ],
    [
      100,
      120
    ]
  ],
  "rarities": [
    "Common",
    "Uncommon",
    "Epic",
    "Exotic",
    "Legendary"
  ],
  // Additive item budgets by rarity: Common, Uncommon, Epic, Exotic, Legendary.
  "rarityBudget": [
    10,
    14,
    19,
    25,
    32
  ],
  // Base probability per normal-source item by rarity. Source sum includes owned items and must be <=1.
  "normalChance": [
    0.026,
    0.018,
    0.01,
    0.005,
    0.0025
  ],
  // Base probability per miniboss/final boss item by rarity.
  "bossChance": [
    0.19,
    0.15,
    0.11,
    0.08,
    0.05
  ],
  // Base probability of each Artifact from its exclusive boss source (raised to 32%).
  "artifactChance": 0.32,
  // Artifact percentages/fractions, including chances and healing. Periodic attack counts are in tuning.
  "artifact": {
    "thunder": 0.1,
    "treasure": 0.2,
    "titan": 0.15,
    "echo": 0.2,
    "thief": 0.25,
    "shadow": 0.15,
    "chalice": 0.05,
    "blessing": 0.2,
    "wrath": 0.05,
    "volley": 0.2,
    "bounty": 0.4,
    "piercing": 0.3,
    "fortune": 0.25,
    "retribution": 0.5,
    "salvation": 0.1,
    "salvationHeal": 0.08
  },
  // Tier scale, special dungeon tiers/counts, miniboss spacing and recommended power.
  "world": {
    "regionTierStep": 1,
    // Each regular dungeon increases tier by 1/divisor. Each region increases tier by regionTierStep.
    "dungeonTierDivisor": 7,
    // Special dungeon difficulty tiers, keyed by zero-based region index 2, 5, 8 (Regions 3, 6, 9).
    "specialTiers": {
      "2": 5.35,
      "5": 8.4,
      "8": 11.4
    },
    // Special dungeon encounter counts; structural, use a fresh save if changing.
    "specialCounts": {
      "2": 75,
      "5": 100,
      "8": 125
    },
    // Approximate regular spacing in encounters (Region 1 always has one miniboss). Structural.
    "minibossSpacing": 14,
    // Recommended power = a + b*tier + c*tier^2. Guidance only; never a gate.
    "recommended": [
      140,
      95,
      12
    ]
  },
  // Additional tuning: region/dungeon multipliers, boss EXP, enemy avoidance, loot and item budgets.
  "tuning": {
    // Ten direct region HP multipliers (Region 1 to 10); multiply the polynomial result.
    // HP deliberately grows faster than damage to lengthen fights without impassable attrition.
    "regionHP": [1.1, 1.55, 1.9, 2, 2.1, 2.2, 2.3, 2.4, 2.55, 2.7],
    // Ten direct region damage multipliers.
    "regionDMG": [0.9, 0.7, 0.6, 0.61, 0.6, 0.57, 0.55, 0.52, 0.49, 0.46],
    // Optional direct per-dungeon HP multipliers: e.g. { "r1d1": 0.8, "r3d8": 1.2 }.
    "dungeonHP": {"r1d2": 1.04, "r1d3": 1.08, "r1d4": 1.12, "r1d5": 1.16, "r1d6": 1.2, "r1d7": 1.24},
    // Optional per-dungeon damage multipliers; same ID format. Missing IDs = 1.
    "dungeonDMG": {"r3d8": 0.88, "r6d8": 0.86, "r9d8": 0.8},
    // Miniboss/final boss XP multipliers.
    "enemyXP": {
      "mini": 3,
      "boss": 6
    },
    // Default enemy dodge chance and enemyCrit chance (fractions).
    "enemyDodge": 0,
    "enemyCrit": 0,
    // Loot multiplier = 1 + Luck/luckScale, limited by original table total.
    "luckScale": 275,
    // Thunderstrike normal-attack count; retributionEvery is Holy Retribution count.
    "thunderEvery": 5,
    "retributionEvery": 4,
    // Fraction of budget used for weapon damage; gearNonWeaponShare is remaining budget. Primary/secondary stat shares follow.
    "gearWeaponShare": 0.44,
    "gearPrimaryShare": 0.72,
    "gearSecondaryShare": 0.28,
    "gearNonWeaponShare": 0.56,
    // Reference interval for weapon damage scaling.
    "gearIntervalReference": 1.5,
    // Damage factors for non-bow weapons (the bow uses gear.bowDamageFactor).
    "weaponDamageFactors": {"Dagger": 0.95, "Sword": 1.1, "Hammer": 1.8, "Wand": 1.05, "Staff": 1.8}
  }
};
if (typeof module !== "undefined") module.exports = BAL;
