'use strict';
const B = typeof BAL !== 'undefined' ? BAL : require('./balance-config.js');
const SLOTS = ['Helmet', 'Chestplate', 'Gloves', 'Pants', 'Shoes', 'Ring 1', 'Ring 2', 'Main hand', 'Offhand', 'Artifact'], STAT = ['HP', 'DMG', 'DEF', 'AGI', 'Luck'];
const clone = x => JSON.parse(JSON.stringify(x)), sum = a => a.reduce((x, y) => x + y, 0), zero = () => [0, 0, 0, 0, 0], add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), clamp = (x, a, b) => Math.max(a, Math.min(x, b));
function rand(o) {
    let x = o.rng >>> 0;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    o.rng = x >>> 0 || 1;
    return o.rng / 4294967296;
}
const pick = (o, a) => a[Math.floor(rand(o) * a.length)];
const places = [['Ashen Gate', 'Gallows Keep', 'Hollow Chapel', 'Gravewatch', 'Cinder Mill', 'Widow’s Crypt', 'Crown of Ruin'], ['Thornwold', 'Rotwood Hollow', 'Briar Shrine', 'Mire of Teeth', 'Witchroot', 'Moonfen', 'Heart of Blight'], ['Black Cairn', 'Howling Pass', 'Raven Tor', 'Dread Abbey', 'Storm Barrow', 'Wraith Peak', 'King’s Sepulcher', 'Vault of Thunder'], ['Salt Tomb', 'Sable Oasis', 'Glass Dunes', 'Scorpion Court', 'Sunken Ziggurat', 'Bone Caravan', 'Sunless Pyramid'], ['Frostgate', 'Pale Lake', 'Winter Crypt', 'Icefang', 'White Bastion', 'Glacier Maw', 'Throne of Rime'], ['Ember Mine', 'Sulfur Hollow', 'Obsidian Forge', 'Magma Rift', 'Cinder Cathedral', 'Ash Titan’s Hall', 'Infernal Crown', 'Reliquary of Flame'], ['Drowned Steps', 'Void Reef', 'Gloom Trench', 'Leviathan’s Wake', 'Night Shrine', 'Hollow Tide', 'Abyssal Throne'], ['Broken Aqueduct', 'Iron Forum', 'Traitor’s Citadel', 'War Mausoleum', 'Sundered Palace', 'Bannerfall', 'Last Imperator'], ['Starfall Court', 'Astral Tomb', 'Moon Basilica', 'Solar Ruins', 'Comet Spire', 'Eclipse Hall', 'Heaven’s Wound', 'Sanctum of Eternity'], ['Elder Grove', 'First Monolith', 'Serpent Archive', 'Titan’s Grave', 'Primordial Gate', 'Worldroot', 'End of Ages']];
const mobs = [['Grave Rat', 'Hollow Soldier', 'Crypt Hound', 'Bone Knight', 'Fallen Castellan'], ['Sporeling', 'Briar Stalker', 'Mire Wolf', 'Rotwood Sentinel', 'Blight Matron'], ['Cairn Wisp', 'Raven Revenant', 'Hill Warg', 'Storm Warden', 'Cursed King'], ['Dune Crawler', 'Salt Revenant', 'Glass Scorpion', 'Tomb Guardian', 'Nameless Pharaoh'], ['Ice Wisp', 'Frost Wolf', 'Rime Draugr', 'Glacier Knight', 'Winter Tyrant'], ['Ember Imp', 'Basalt Hound', 'Ash Revenant', 'Forge Golem', 'Flame Sovereign'], ['Void Leech', 'Drowned Hunter', 'Deep Horror', 'Abyssal Knight', 'Tide Leviathan'], ['Broken Legionary', 'Iron Hound', 'Banner Wraith', 'Imperial Guard', 'Last Emperor'], ['Star Wisp', 'Moon Revenant', 'Astral Hound', 'Eclipse Seraph', 'Fallen Celestial'], ['Root Horror', 'Elder Shade', 'Primordial Beast', 'Titan Guardian', 'First Ancient']];
const materials = ['Ashen', 'Briar', 'Cairn', 'Sable', 'Rime', 'Obsidian', 'Abyssal', 'Imperial', 'Astral', 'Elder'];
const epithets = ['Pilgrim’s', 'Sentinel’s', 'Graveborn', 'Warden’s', 'Exile’s', 'Oathbound', 'Forlorn', 'Bloodmarked', 'Witchwoven', 'Runecarved', 'Moonlit', 'Gilded', 'Hallowed', 'Duskforged', 'Veiled', 'Ironbound', 'Emberwrought', 'Wayfarer’s', 'Duskwalker’s', 'Huntsman’s', 'Vigilant', 'Ghostwoven', 'Crowned', 'Blackened', 'Seeker’s', 'Ancient', 'Sorrowful', 'Starbound', 'Dreadbound', 'Silvered', 'Cinderbound', 'Fatewoven', 'Raven’s', 'Thorned', 'Hollow', 'Votive', 'Grim', 'Widow’s', 'Penitent', 'Sovereign’s', 'Ashmarked', 'Wraithforged', 'Sable', 'Twilight', 'Merciful'];
const artifactPct = x => +(x * 100).toFixed(4) + '%';
const artifacts = [['Thunderstrike', 'thunder', `Every ${B.tuning.thunderEvery} normal attacks adds ${artifactPct(B.artifact.thunder)} of max HP as raw damage.`], ["Assassin’s Echo", 'echo', `${artifactPct(B.artifact.echo)} chance after a normal attack to attack again.`], ['Sacred Chalice', 'chalice', `Heal ${artifactPct(B.artifact.chalice)} max HP per kill.`], ['Rapid Volley', 'volley', `${artifactPct(B.artifact.volley)} chance of a bonus arrow after a normal attack.`], ['Blessing of Fortune', 'fortune', `${artifactPct(B.artifact.fortune)} chance of an extra loot roll per kill.`], ["Treasure Hunter’s Shield", 'treasure', `${artifactPct(B.artifact.treasure)} chance of an extra loot roll per kill.`], ["Thief’s Fortune", 'thief', `${artifactPct(B.artifact.thief)} chance of an extra loot roll per kill.`], ['Treasure Blessing', 'blessing', `${artifactPct(B.artifact.blessing)} chance of an extra loot roll per kill.`], ["Hunter’s Bounty", 'bounty', `${artifactPct(B.artifact.bounty)} chance of an extra loot roll on a critical kill.`], ['Holy Retribution', 'retribution', `Every ${B.tuning.retributionEvery} normal attacks adds ${artifactPct(B.artifact.retribution)} raw attack damage.`], ["Titan’s Bulwark", 'titan', `${artifactPct(B.artifact.titan)} chance to block a non-dodged attack.`], ['Shadow Veil', 'shadow', `+${artifactPct(B.artifact.shadow)} dodge (percentage points), subject to the player dodge cap.`], ['Divine Wrath', 'wrath', `Normal attacks add ${artifactPct(B.artifact.wrath)} of max HP as raw damage.`], ['Piercing Soul', 'piercing', `Ignore ${artifactPct(B.artifact.piercing)} of enemy Defense.`], ['Light of Salvation', 'salvation', `After surviving damage, ${artifactPct(B.artifact.salvation)} chance to heal ${artifactPct(B.artifact.salvationHeal)} max HP.`]];
const D = {}, ITEMS = {}, TABLE = {}, REGIONS = [];
let g = { rng: B.seed };
function allowedTypes(c) {
    return ['Helmet', 'Chestplate', 'Gloves', 'Pants', 'Shoes', 'Ring', B.classes[c].weapon, ...(['Shield', 'Dagger', 'Shield', 'Quiver', 'Prayer beads'][c] ? [['Shield', 'Dagger', 'Shield', 'Quiver', 'Prayer beads'][c]] : []), ...(c === 4 ? ['Crucifix', 'Staff'] : [])];
}
function insert(it) {
    if (ITEMS[it.id])
        throw Error('duplicate');
    ITEMS[it.id] = it;
    (TABLE[it.source] ??= []).push(it);
}
function makeItem(id, name, c, type, r, raw, interval, d, source, p, effect = '', description = '') {
    return { id, name, c, type, r, raw, interval, handedness: ['Bow', 'Staff'].includes(type) ? 2 : interval ? 1 : 0, dungeon: d, source, p, effect, description: description || `${materials[D[d].region]} relic from ${D[d].name}.` };
}
for (let r = 0; r < 10; r++) {
    let reg = { name: B.regions[r], dungeons: [] };
    REGIONS.push(reg);
    for (let n = 0; n < places[r].length; n++) {
        let id = `r${r + 1}d${n + 1}`, special = n === 7, tier = special ? B.world.specialTiers[r] : r * B.world.regionTierStep + n / B.world.dungeonTierDivisor, count = special ? B.world.specialCounts[r] : Math.round(B.counts[r][0] + (B.counts[r][1] - B.counts[r][0]) * n / 6), minis = r === 0 ? 1 : Math.max(1, Math.round(count / B.world.minibossSpacing) - 1), bossPositions = Array.from({ length: minis }, (_, i) => Math.round(count * (i + 1) / (minis + 1)));
        let d = { id, name: places[r][n], region: r, number: n + 1, special, tier, count, bossPositions, encounters: [], recommended: Math.round(B.world.recommended[0] + B.world.recommended[1] * tier + B.world.recommended[2] * tier * tier) };
        D[id] = d;
        reg.dungeons.push(id);
        TABLE[id + 'n'] = [];
        for (let i = 1; i <= count; i++) {
            let combatTier = Math.min(tier, B.enemy.lateTierStart) + Math.max(0, tier - B.enemy.lateTierStart) * B.enemy.lateTierRate;
            let kind = i === count ? 'boss' : bossPositions.includes(i) ? 'mini' : 'normal', k = kind === 'boss' ? B.enemy.bossHP : kind === 'mini' ? B.enemy.miniHP : 1, variant = (i + n) % 3, progress = 1 + B.enemy.progress * (i - 1) / (count - 1), scale = 1 + B.enemy.hpCurve.reduce((a, v, j) => a + v * combatTier ** (j + 1), 0);
            let hp = (B.enemy.hpBase + variant * B.enemy.hpVariant) * scale * progress * k * B.tuning.regionHP[r] * (B.tuning.dungeonHP[id] ?? 1), damage = (B.enemy.damageBase + variant * B.enemy.damageVariant) * (1 + B.enemy.damageCurve.reduce((a, v, j) => a + v * combatTier ** (j + 1), 0)) * progress * (kind === 'boss' ? B.enemy.bossDMG : kind === 'mini' ? B.enemy.miniDMG : 1) * B.tuning.regionDMG[r] * (B.tuning.dungeonDMG[id] ?? 1);
            let source = kind === 'normal' ? id + 'n' : id + 'e' + i;
            let e = { id: id + 'e' + i, source, kind, name: kind === 'normal' ? mobs[r][variant] : kind === 'mini' ? `${['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth'][bossPositions.indexOf(i)]} ${mobs[r][3]} of ${places[r][n]}` : `${mobs[r][4]} of ${places[r][n]}`, hp, damage, def: Math.round((tier * B.enemy.defTier + variant) * k), interval: kind === 'normal' ? B.enemy.intervals[variant] : B.enemy.bossInterval, xp: Math.round((B.enemy.xpCurve[0] + tier * B.enemy.xpCurve[1] + tier * tier * B.enemy.xpCurve[2]) * (kind === 'boss' ? B.tuning.enemyXP.boss : kind === 'mini' ? B.tuning.enemyXP.mini : 1)), dodge: B.tuning.enemyDodge, crit: B.tuning.enemyCrit };
            d.encounters.push(e);
            TABLE[source] ??= [];
        }
    }
}
// 3000 ordinary entries including starters: first 60 dungeons 43, last 10 42.
let regular = Object.values(D).filter(d => !d.special);
regular.forEach((d, di) => {
    let count = di < 60 ? 43 : 42;
    for (let j = 0; j < count; j++) {
        let c = (j + di) % 5, type = allowedTypes(c)[Math.floor(rand(g) * allowedTypes(c).length)], rarity = j < 30 ? (j % 15 === 0 ? 4 : j % 10 === 0 ? 3 : j % 5 === 0 ? 2 : j % 3 === 0 ? 1 : 0) : j % 5;
        let source = j < 30 ? d.id + 'n' : d.encounters.filter(e => e.kind !== 'normal')[(j - 30) % (d.bossPositions.length + 1)].source;
        let id = `v1-${d.id}-${j + 1}`, name = `${epithets[j]} ${materials[d.region]} ${type} of ${d.name}`, raw = zero(), interval = 0;
        let budget = B.rarityBudget[rarity] + B.gear.regionStep * d.region + B.gear.dungeonStep * (d.number - 1);
        let primary = Math.floor(rand(g) * 5), secondary = (primary + 1 + Math.floor(rand(g) * 4)) % 5;
        let weights = B.gear.weights;
        if (B.weaponRanges[type]) {
            let [a, b] = B.weaponRanges[type];
            interval = +(a + (b - a) * rand(g)).toFixed(2);
            raw[1] = Math.max(1, Math.round(budget * B.tuning.gearWeaponShare * interval / B.tuning.gearIntervalReference * (type === 'Bow' ? B.gear.bowDamageFactor : (B.tuning.weaponDamageFactors[type] ?? 1))));
            budget *= B.tuning.gearNonWeaponShare;
        }
        raw[primary] += Math.max(1, Math.round(budget * B.tuning.gearPrimaryShare * weights[primary]));
        raw[secondary] += Math.max(1, Math.round(budget * B.tuning.gearSecondaryShare * weights[secondary]));
        if (di === 0 && j < 5) {
            c = j;
            type = B.classes[c].weapon;
            name = B.classes[c].starter;
            rarity = 0;
            raw = [0, B.starterDamage[c], 0, 0, 0];
            interval = B.starterInterval[c];
        }
        insert(makeItem(id, name, c, type, rarity, raw, interval, d.id, source, (j < 30 ? B.normalChance : B.bossChance)[rarity]));
    }
});
[2, 5, 8].forEach((r, k) => {
    let d = D[`r${r + 1}d8`], bosses = d.encounters.filter(e => e.kind !== 'normal');
    for (let c = 0; c < 5; c++) {
        let a = artifacts[k * 5 + c];
        insert(makeItem('v1-art-' + k + '-' + c, a[0], c, 'Artifact', 4, zero(), 0, d.id, bosses[Math.floor(c * (bosses.length - 1) / 4)].source, B.artifactChance, a[1], a[2]));
    }
});
// Relocate ten normal-table entries per special dungeon, preserving the 3000 ordinary total.
[2, 5, 8].forEach((r, k) => {
    let special = D[`r${r + 1}d8`], empty = special.encounters.filter(e => e.kind !== 'normal' && !TABLE[e.source].length).map(e => e.source);
    let donors = regular.slice(k * 20 + 10, k * 20 + 20);
    for (let n = 0; n < 10; n++) {
        let d = donors[n], it = ITEMS[`v1-${d.id}-${25 + n % 5}`], old = TABLE[it.source];
        old.splice(old.indexOf(it), 1);
        it.dungeon = special.id;
        it.source = empty[n] || special.id + 'n';
        it.name = `${epithets[n + 15]} ${materials[r]} ${it.type} of ${special.name}`;
        it.description = `Relic of ${special.name}, recovered from its exclusive source.`;
        it.p = (it.source === special.id + 'n' ? B.normalChance : B.bossChance)[it.r];
        TABLE[it.source].push(it);
    }
});
const CATALOG = Object.values(ITEMS);
const starter = c => `v1-r1d1-${c + 1}`;
function validateCatalog() {
    let err = [];
    const finite = (x, min = 0) => Number.isFinite(x) && x >= min, prob = x => finite(x) && x <= 1;
    const positive = x => finite(x) && x > 0;
    if (!Number.isInteger(B.levelCap) || B.levelCap < 1 || !positive(B.defK) || !positive(B.agiK) || !positive(B.intervalK) || !finite(B.statCapMargin) || !positive(B.critK) || !positive(B.tuning.luckScale) || !prob(B.defCap) || B.defCap > .9 || !prob(B.intervalCap) || B.intervalCap > .5 || !prob(B.dodgeCap) || B.dodgeCap >= 1 || !prob(B.critCap) || B.critCap >= 1 || !finite(B.minInterval, .5) || !positive(B.critMult) || !prob(B.collection) || !prob(B.miniHeal) || !prob(B.bossHeal) || !finite(B.summaryMs) || !finite(B.transition) || !positive(B.suspensionMs) || !positive(B.xpBase) || !finite(B.xpGrowth) || !positive(B.xpPower) || !finite(B.prestige) || !Number.isInteger(B.tuning.thunderEvery) || B.tuning.thunderEvery < 1 || !Number.isInteger(B.tuning.retributionEvery) || B.tuning.retributionEvery < 1)
        err.push('Invalid balance constants');
    if (B.classes.length !== 5 || B.classes.some(c => !Array.isArray(c.base) || c.base.length !== 5 || !c.base.every(x => finite(x)) || c.base[0] <= 0 || c.base[1] <= 0 || !Array.isArray(c.bonus) || c.bonus.length !== 5 || !c.bonus.every(x => finite(x))))
        err.push('Invalid class stats');
    if (!Array.isArray(B.affinities) || B.affinities.length !== 5 || B.affinities.some(a => Object.values(a).some(x => !positive(x))))
        err.push('Invalid class affinities');
    if (!Object.values(B.artifact).every(x => prob(x)))
        err.push('Invalid Artifact values');
    for (let d of Object.values(D)) {
        if (!Number.isInteger(d.count) || d.count < 2 || d.encounters.length !== d.count || d.encounters.some(e => !positive(e.hp) || !finite(e.damage) || !finite(e.def) || !positive(e.interval) || !Number.isInteger(e.xp) || !finite(e.xp) || !prob(e.dodge) || !prob(e.crit)))
            err.push(d.id + ' invalid encounter tuning');
    }
    if (CATALOG.length !== 3015 || CATALOG.filter(i => i.type === 'Artifact').length !== 15 || Object.keys(D).length !== 73)
        err.push('counts');
    if (new Set(CATALOG.map(i => i.name)).size !== CATALOG.length)
        err.push('names');
    for (let i of CATALOG) {
        if (!D[i.dungeon] || !TABLE[i.source]?.includes(i) || !i.raw.every(x => Number.isFinite(x) && x >= 0) || i.c < 0 || i.c > 4)
            err.push(i.id);
        if (!Number.isFinite(i.p) || i.p < 0 || i.p > 1)
            err.push(i.id + ' probability');
        if (i.interval) {
            let a = B.weaponRanges[i.type];
            if (!a || i.interval < a[0] || i.interval > a[1] || i.raw[1] <= 0)
                err.push(i.id + ' interval');
        }
    }
    for (let [s, t] of Object.entries(TABLE))
        if (sum(t.map(i => i.p)) > 1 + 1e-10)
            err.push(s + ' probability');
    for (let d of Object.values(D))
        if (d.encounters.some(e => !TABLE[e.source].length))
            err.push(d.id + ' empty');
    return err;
}
function fresh() {
    return { version: B.version, selected: 0, settings: { auto: true, speed: 1, guideSeen: false, pickerFilters: null }, chars: B.classes.map((_, c) => ({ c, level: 1, xp: 0, totalXp: 0, owned: [starter(c)], reviewed: Object.fromEntries(SLOTS.map(slot => [slot, [starter(c)]])), gear: { 'Main hand': starter(c) }, presets: ['Pushing', 'Luck farming', 'EXP farming'].map(name => ({ name, gear: { 'Main hand': starter(c) } })), unlocks: [], speed: false, rank: 0, records: {}, cycle: {}, history: [] })), run: null };
}
const xpNeed = l => Math.round(B.xpBase + B.xpGrowth * Math.pow(l - 1, B.xpPower));
function gainXP(c, x) {
    c.totalXp += x;
    if (c.level === B.levelCap)
        return;
    c.xp += x;
    while (c.level < B.levelCap && c.xp >= xpNeed(c.level)) {
        c.xp -= xpNeed(c.level);
        c.level++;
    }
    if (c.level === B.levelCap)
        c.xp = 0;
}
function globalStats(s) {
    return s.chars.reduce((a, c) => add(a, B.classes[c.c].bonus, c.level - 1), zero());
}
function collection(c) {
    return [...new Set(c.owned)].reduce((a, id) => ITEMS[id] ? add(a, ITEMS[id].raw, B.collection) : a, zero());
}
function fits(c, slot, it) {
    if (!it || it.c !== c)
        return false;
    if (slot.startsWith('Ring'))
        return it.type === 'Ring';
    if (slot === 'Main hand')
        return !!it.interval;
    if (slot === 'Offhand')
        return [['Shield'], ['Dagger'], ['Shield'], ['Quiver'], ['Prayer beads', 'Crucifix']][c].includes(it.type);
    return it.type === slot;
}
function legal(c, gear) {
    if (!gear || !gear['Main hand'])
        return false;
    let ids = Object.values(gear).filter(Boolean);
    if (new Set(ids).size !== ids.length)
        return false;
    for (let [slot, id] of Object.entries(gear))
        if (!SLOTS.includes(slot) || !c.owned.includes(id) || !fits(c.c, slot, ITEMS[id]))
            return false;
    return !(ITEMS[gear['Main hand']].type === 'Staff' && gear.Offhand);
}
function candidate(c, slot, id) {
    let gear = { ...c.gear };
    if (id)
        gear[slot] = id;
    else
        delete gear[slot];
    if (slot === 'Main hand' && ITEMS[id]?.type === 'Staff')
        delete gear.Offhand;
    return legal(c, gear) ? gear : null;
}
// Calculate exact specialist ceilings from the deterministic catalog, including legal hand pairs.
function statMaxima() {
    const col = CATALOG.reduce((a, i) => add(a, i.raw, B.collection), zero());
    const global = B.classes.reduce((a, c) => add(a, c.bonus, B.levelCap - 1), zero());
    return B.classes.map((c, ci) => STAT.map((_, k) => {
        const compatible = CATALOG.filter(i => i.c === ci);
        let gear = 0;
        for (const slot of SLOTS.filter(x => !['Main hand', 'Offhand', 'Ring 1', 'Ring 2'].includes(x))) {
            gear += Math.max(0, ...compatible.filter(i => fits(ci, slot, i)).map(i => i.raw[k]));
        }
        const rings = compatible.filter(i => i.type === 'Ring').map(i => i.raw[k]).sort((a,b) => b-a);
        gear += (rings[0] || 0) + (rings[1] || 0);
        let hands = 0;
        for (const main of compatible.filter(i => fits(ci, 'Main hand', i))) {
            for (const off of [null, ...compatible.filter(i => fits(ci, 'Offhand', i))]) {
                if (off && (main.id === off.id || main.type === 'Staff')) continue;
                const total = main.raw[k] + (off?.raw[k] || 0);
                hands = Math.max(hands, ci === 1 && off && k === 1 ? total / 2 : total);
            }
        }
        return (c.base[k] + gear + hands + col[k] + global[k]) * (k === 0 ? (B.affinities[ci]?.hp ?? 1) : 1);
    }));
}
const MAXIMA = statMaxima();
const STAT_CAPS = STAT.map((_, k) => Math.max(k < 2 ? 1 : 0, Math.max(...MAXIMA.map(row => row[k])) - B.statCapMargin));
// Caps are shared; affinities apply only to the named conversion.
const affinity = (c, key) => B.affinities[c]?.[key] ?? 1;
const limit = (k, constant, hard, key) => {
    const x = STAT_CAPS[k] * Math.max(1, ...B.affinities.map(a => a[key] ?? 1));
    return Math.min(hard, x / (x + constant));
};
const LIMITS = { dr: limit(2, B.defK, B.defCap, 'def'), dodge: limit(3, B.agiK, B.dodgeCap, 'dodge'), crit: limit(4, B.critK, B.critCap, 'crit'), red: limit(3, B.intervalK, B.intervalCap, 'speed') };
function derive(raw, baseInterval, effect = '', c = -1) {
    const effectiveRaw = raw.map((v, k) => Math.min(v * (k === 0 ? affinity(c, 'hp') : 1), STAT_CAPS[k]));
    const [hp, damage, def, agi, luck] = effectiveRaw;
    const red = Math.min(LIMITS.red, agi / (agi + B.intervalK));
    const dodgeInput = agi * affinity(c, 'dodge');
    // Shadow Veil retains its explicit bonus, limited by the configured hard dodge cap.
    const dodge = Math.min(B.dodgeCap, dodgeInput / (dodgeInput + B.agiK) + (effect === 'shadow' ? B.artifact.shadow : 0));
    const critInput = luck * affinity(c, 'crit');
    const crit = Math.min(LIMITS.crit, critInput / (critInput + B.critK));
    const interval = Math.max(B.minInterval, baseInterval * (1 - red));
    const lootLuck = luck * affinity(c, 'loot');
    return { effectiveRaw, hp, damage, def, agi, luck, lootLuck, red, dodge, crit, interval, dr: dr(def * affinity(c, 'def')), dps: damage / interval, power: hp + damage / interval + def + agi };
}
function newGear(c, slot) {
    let seen = new Set(c.reviewed?.[slot] || []);
    return c.owned.filter(id => !seen.has(id) && c.gear[slot] !== id && fits(c.c, slot, ITEMS[id]) && candidate(c, slot, id));
}
function reviewGear(c, slot) {
    c.reviewed ??= {};
    c.reviewed[slot] = [...new Set([...(c.reviewed[slot] || []), ...c.owned.filter(id => fits(c.c, slot, ITEMS[id]) && candidate(c, slot, id))])];
}
function equip(s, slot, id) {
    if (s.run)
        return false;
    let c = s.chars[s.selected];
    if ((c.gear[slot] || null) === (id || null))
        return false;
    let gear = candidate(c, slot, id);
    if (!gear)
        return false;
    c.gear = gear;
    return true;
}
const dr = d => Math.min(B.defCap, d / (d + B.defK));
function stats(s, c, gear = c.gear) {
    let base = B.classes[c.c].base, col = collection(c), global = globalStats(s), eq = zero(), art = zero(), main = ITEMS[gear['Main hand']], off = ITEMS[gear.Offhand], a = ITEMS[gear.Artifact];
    let interval = main.interval;
    for (let [slot, id] of Object.entries(gear)) {
        if (slot === 'Artifact')
            art = add(art, ITEMS[id].raw);
        else
            eq = add(eq, ITEMS[id].raw);
    }
    if (c.c === 1 && off?.type === 'Dagger') {
        eq[1] -= (main.raw[1] + off.raw[1]) / 2;
        interval = (main.interval + off.interval) / 2;
    }
    const raw = add(add(add(add(base, eq), col), global), art);
    const effect = a?.effect || '';
    return { raw, base, eq, col, global, art, ...derive(raw, interval, effect, c.c), baseInterval: interval, effect, gear: clone(gear), rank: c.rank };
}
function effective(source, luck) {
    let t = TABLE[source] || [], b = sum(t.map(i => i.p));
    return b ? Math.min(1 + luck / B.tuning.luckScale, 1 / b) : 0;
}
function chance(c, source, luck) {
    let m = effective(source, luck);
    return sum((TABLE[source] || []).filter(i => !c.owned.includes(i.id)).map(i => i.p * m));
}
function roll(c, source, luck, r) {
    let x = rand(r), m = effective(source, luck);
    for (let i of TABLE[source] || []) {
        x -= i.p * m;
        if (x < 0) {
            if (c.owned.includes(i.id))
                return null;
            c.owned.push(i.id);
            return i.id;
        }
    }
    return null;
}
function totals() {
    return { kills: 0, xp: 0, levels: 0, dealt: 0, taken: 0, crits: 0, dodges: 0, blocks: 0, healed: 0, items: [], time: 0 };
}
function start(s, seed = Date.now() >>> 0) {
    if (s.run)
        return false;
    let c = s.chars[s.selected], snap = stats(s, c);
    s.run = { c: c.c, snap, hp: snap.hp, rng: seed || 1, phase: 'map', cleared: [], checkpoints: {}, heals: [], tot: totals(), visit: null, log: [], speed: s.settings.speed === 2 && c.speed ? 2 : 1, auto: s.settings.auto, time: 0 };
    return true;
}
function available(s, id) {
    let r = s.run, d = D[id];
    return !!(r && d && r.phase === 'map' && !r.cleared.includes(id) && (!d.special || s.chars[r.c].unlocks.includes(id)));
}
function enter(s, id) {
    if (!available(s, id))
        return false;
    let r = s.run, cp = r.checkpoints?.[id];
    r.checkpoints ??= {};
    r.visit = { id, index: cp ? cp.index : 0, tot: cp ? clone(cp.tot) : totals() };
    delete r.checkpoints[id];
    fight(r);
    return true;
}
function dungeonProgress(r, id) {
    let d = D[id];
    if (!r || !d)
        return 0;
    if (r.cleared.includes(id))
        return d.count;
    if (r.visit?.id === id)
        return Math.min(d.count, r.visit.index + (r.enemy?.hp === 0 ? 1 : 0));
    return r.checkpoints?.[id]?.index || 0;
}
function fight(r) {
    let e = D[r.visit.id].encounters[r.visit.index], m = 1 + B.prestige * r.snap.rank;
    r.enemy = { ...e, maxHP: e.hp * m, hp: e.hp * m, damage: e.damage * m };
    r.pt = r.snap.interval;
    r.et = e.interval;
    r.counter = 0;
    r.phase = 'fight';
    r.delay = 0;
    log(r, `Encounter ${r.visit.index + 1}: ${e.name}`);
}
function log(r, t) {
    r.log.push(t);
    if (r.log.length > 36)
        r.log.shift();
}
function tally(r, k, n) {
    r.tot[k] += n;
    r.visit.tot[k] += n;
}
function heal(r, n, why) {
    let h = Math.min(n, r.snap.hp - r.hp);
    if (r.hp <= 0)
        return;
    r.hp += h;
    tally(r, 'healed', h);
    log(r, `${why}: +${h.toFixed(1)} HP`);
}
function reward(s, critical) {
    let r = s.run, c = s.chars[r.c], e = r.enemy, a = r.snap.effect, lv = c.level;
    gainXP(c, e.xp);
    tally(r, 'xp', e.xp);
    tally(r, 'levels', c.level - lv);
    tally(r, 'kills', 1);
    function loot() {
        let id = roll(c, e.source, r.snap.lootLuck, r);
        if (id) {
            r.tot.items.push(id);
            r.visit.tot.items.push(id);
            log(r, 'Discovered: ' + ITEMS[id].name);
        }
    }
    loot();
    if (['treasure', 'thief', 'blessing', 'fortune', 'bounty'].includes(a) && (a !== 'bounty' || critical) && rand(r) < B.artifact[a]) {
        log(r, 'Artifact: extra loot roll');
        loot();
    }
    if (a === 'chalice')
        heal(r, r.snap.hp * B.artifact.chalice, 'Sacred Chalice');
    if (e.kind !== 'normal' && !r.heals.includes(e.id)) {
        r.heals.push(e.id);
        heal(r, r.snap.hp * (e.kind === 'boss' ? B.bossHeal : B.miniHeal), 'Boss healing');
    }
    let rec = c.records[r.visit.id] ??= { kills: 0, clears: 0, best: null, farthest: 0 };
    rec.kills++;
    rec.farthest = Math.max(rec.farthest, r.visit.index + 1);
    if (e.kind === 'boss') {
        r.cleared.push(r.visit.id);
        rec.clears++;
        rec.best = rec.best === null ? r.visit.tot.time : Math.min(rec.best, r.visit.tot.time);
        c.cycle[r.visit.id] = (c.cycle[r.visit.id] || 0) + 1;
        let d = D[r.visit.id];
        if (!d.special) {
            c.speed = true;
            if (d.number === 7 && [2, 5, 8].includes(d.region)) {
                let id = `r${d.region + 1}d8`;
                if (!c.unlocks.includes(id))
                    c.unlocks.push(id);
            }
        }
        summary(r, 'cleared');
    }
    else {
        r.phase = 'between';
        r.delay = B.transition;
    }
}
function summary(r, kind) {
    r.phase = 'summary';
    r.summary = kind;
    r.lockUntil = Date.now() + B.summaryMs;
}
function attack(s, player, mode = 'normal', bonus = 0) {
    let r = s.run, p = r.snap, e = r.enemy, a = p.effect;
    let periodic = mode === 'periodic';
    if (player) {
        if (!periodic && rand(r) < e.dodge) {
            log(r, 'Enemy dodges');
            return;
        }
        let crit = !periodic && rand(r) < p.crit;
        let raw = periodic ? bonus : p.damage + (mode === 'normal' && a === 'wrath' ? p.hp * B.artifact.wrath : 0);
        let damage = raw * (crit ? B.critMult : 1) * (1 - dr(e.def * (a === 'piercing' ? 1 - B.artifact.piercing : 1)));
        e.hp = Math.max(0, e.hp - damage);
        tally(r, 'dealt', damage);
        if (crit)
            tally(r, 'crits', 1);
        log(r, `${periodic ? 'Artifact' : mode === 'bonus' ? 'Bonus strike' : 'You'} ${crit ? 'crit' : 'hit'} ${damage.toFixed(1)}`);
        if (e.hp <= 0)
            reward(s, crit);
    }
    else {
        if (rand(r) < p.dodge) {
            tally(r, 'dodges', 1);
            log(r, 'You dodge');
            return;
        }
        if (a === 'titan' && rand(r) < B.artifact.titan) {
            tally(r, 'blocks', 1);
            log(r, 'Titan’s Bulwark blocks');
            return;
        }
        let crit = rand(r) < e.crit, damage = e.damage * (crit ? B.critMult : 1) * (1 - p.dr);
        r.hp = Math.max(0, r.hp - damage);
        tally(r, 'taken', damage);
        log(r, `Enemy hits ${damage.toFixed(1)}`);
        if (r.hp <= 0) {
            summary(r, 'death');
            return;
        }
        if (a === 'salvation' && rand(r) < B.artifact.salvation)
            heal(r, p.hp * B.artifact.salvationHeal, 'Light of Salvation');
    }
}
// One event pathway; callback after each durable event, time is simulated seconds.
function advance(s, dt, commit = () => {
}) {
    let r = s.run;
    if (!r || !Number.isFinite(dt) || dt < 0)
        return;
    let guard = 0;
    while (dt > 1e-9 && ++guard < 100000) {
        if (r.phase === 'between') {
            if (!r.auto)
                return;
            let t = Math.min(dt, r.delay);
            dt -= t;
            r.delay -= t;
            r.time += t;
            tally(r, 'time', t);
            if (r.delay <= 1e-9) {
                next(s);
                commit();
            }
            continue;
        }
        if (r.phase !== 'fight')
            return;
        let t = Math.min(dt, r.pt, r.et);
        r.pt -= t;
        r.et -= t;
        r.time += t;
        tally(r, 'time', t);
        dt -= t;
        if (r.pt <= 1e-9) {
            r.pt = r.snap.interval;
            r.counter++;
            attack(s, true);
            if (r.phase === 'fight') {
                let a = r.snap.effect;
                if ((a === 'thunder' && r.counter % B.tuning.thunderEvery === 0) || (a === 'retribution' && r.counter % B.tuning.retributionEvery === 0))
                    attack(s, true, 'periodic', a === 'thunder' ? r.snap.hp * B.artifact.thunder : r.snap.damage * B.artifact.retribution);
                else if ((a === 'echo' || a === 'volley') && rand(r) < B.artifact[a])
                    attack(s, true, 'bonus');
            }
            commit();
        }
        if (r.phase === 'fight' && r.et <= 1e-9) {
            r.et = r.enemy.interval;
            attack(s, false);
            commit();
        }
    }
}
function next(s) {
    let r = s.run;
    if (r?.phase !== 'between')
        return false;
    r.visit.index++;
    fight(r);
    return true;
}
function flee(s) {
    if (s.run?.phase !== 'between')
        return false;
    summary(s.run, 'fled');
    return true;
}
function end(s) {
    let r = s.run;
    if (!r || !['map', 'between', 'summary'].includes(r.phase))
        return false;
    if (r.phase === 'summary' && Date.now() < r.lockUntil)
        return false;
    summary(r, 'ended');
    return true;
}
function navigate(s, to, now = Date.now()) {
    let r = s.run;
    if (!r || r.phase !== 'summary')
        return false;
    if (to === 'map' && ['cleared', 'fled'].includes(r.summary)) {
        if (r.summary === 'fled') {
            r.checkpoints ??= {};
            r.checkpoints[r.visit.id] = { index: r.visit.index + 1, tot: clone(r.visit.tot) };
        }
        r.phase = 'map';
        r.visit = null;
        r.enemy = null;
        return true;
    }
    if (to === 'menu' && now >= r.lockUntil) {
        s.run = null;
        return true;
    }
    return false;
}
function eligible(c) {
    return c.level === B.levelCap && !!c.cycle.r9d8 && c.owned.includes('v1-art-2-' + c.c);
}
function prestige(s) {
    if (s.run)
        return false;
    let c = s.chars[s.selected];
    if (!eligible(c))
        return false;
    c.history.push({ rank: c.rank, items: c.owned.length, date: Date.now() });
    c.rank++;
    c.owned = c.owned.filter(id => ITEMS[id].type === 'Artifact');
    c.owned.push(starter(c.c));
    let a = c.gear.Artifact;
    c.gear = { 'Main hand': starter(c.c) };
    if (a)
        c.gear.Artifact = a;
    c.presets = c.presets.map(p => ({ name: p.name, gear: { 'Main hand': starter(c.c) } }));
    c.cycle = {};
    c.reviewed = Object.fromEntries(SLOTS.map(slot => [slot, c.owned.filter(id => fits(c.c, slot, ITEMS[id]))]));
    return true;
}
function validateSave(s) {
    try {
        const num = (x, min = 0) => typeof x === 'number' && Number.isFinite(x) && x >= min, integer = (x, min = 0) => num(x, min) && Number.isInteger(x), vec = a => Array.isArray(a) && a.length === 5 && a.every(x => num(x)), unique = a => Array.isArray(a) && new Set(a).size === a.length, close = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b)), plain = o => o && typeof o === 'object' && !Array.isArray(o), record = (d, r) => plain(r) && integer(r.kills) && integer(r.clears) && integer(r.farthest) && r.farthest <= d.count && (r.best === null || num(r.best)), validTotals = (t, c) => plain(t) && ['kills', 'xp', 'levels', 'crits', 'dodges', 'blocks'].every(k => integer(t[k])) && ['dealt', 'taken', 'healed', 'time'].every(k => num(t[k])) && unique(t.items) && t.items.every(id => ITEMS[id] && c.owned.includes(id));
        if (!s || s.version !== B.version || !integer(s.selected) || s.selected > 4 || !Array.isArray(s.chars) || s.chars.length !== 5 || typeof s.settings?.auto !== 'boolean' || ![1, 2].includes(s.settings?.speed))
            return false;
        for (let [i, c] of s.chars.entries()) {
            if (c.c !== i || !integer(c.level, 1) || c.level > B.levelCap || !integer(c.xp) || !integer(c.totalXp) || !integer(c.rank) || !unique(c.owned) || !c.owned.includes(starter(i)) || c.owned.some(id => !ITEMS[id]) || !legal(c, c.gear) || !Array.isArray(c.presets) || c.presets.length !== 3 || c.presets.some(p => typeof p.name !== 'string' || p.name.length > 80 || !legal(c, p.gear)) || !unique(c.unlocks) || c.unlocks.some(id => !D[id]?.special) || typeof c.speed !== 'boolean' || !plain(c.records) || !plain(c.cycle) || !Array.isArray(c.history) || c.history.length !== c.rank)
                return false;
            if (c.reviewed !== undefined && (!plain(c.reviewed) || Object.entries(c.reviewed).some(([slot, ids]) => !SLOTS.includes(slot) || !unique(ids) || ids.some(id => !c.owned.includes(id)))))
                return false;
            if (c.level < B.levelCap && c.xp >= xpNeed(c.level) || c.level === B.levelCap && c.xp !== 0)
                return false;
            if (Object.entries(c.records).some(([id, r]) => !D[id] || !record(D[id], r)) || Object.entries(c.cycle).some(([id, n]) => !D[id] || !integer(n, 1) || n > (c.records[id]?.clears || 0)))
                return false;
        }
        let r = s.run;
        if (r === null)
            return true;
        if (!plain(r) || r.c !== s.selected || !['map', 'fight', 'between', 'summary'].includes(r.phase))
            return false;
        let c = s.chars[r.c], p = r.snap;
        if (!p || !legal(c, p.gear) || !['raw', 'base', 'eq', 'col', 'global', 'art'].every(k => vec(p[k])) || p.rank !== c.rank || !num(r.hp) || r.hp > p.hp || !num(p.hp, 1) || !num(p.interval, .5) || !integer(r.rng, 1) || r.rng > 4294967295 || !unique(r.cleared) || r.cleared.some(id => !D[id]) || !unique(r.heals) || r.heals.some(id => !Object.values(D).some(d => d.encounters.some(e => e.id === id && e.kind !== 'normal'))) || !validTotals(r.tot, c) || !Array.isArray(r.log) || r.log.length > 36 || r.log.some(x => typeof x !== 'string') || ![1, 2].includes(r.speed) || r.speed === 2 && !c.speed || typeof r.auto !== 'boolean' || !num(r.time))
            return false;
        if (r.checkpoints !== undefined && (!plain(r.checkpoints) || Object.entries(r.checkpoints).some(([id, cp]) => !D[id] || r.cleared.includes(id) || r.visit?.id === id || !plain(cp) || !integer(cp.index, 1) || cp.index >= D[id].count || !validTotals(cp.tot, c) || cp.tot.kills !== cp.index || cp.tot.items.some(id => !r.tot.items.includes(id)))))
            return false;
        for (let k of ['damage', 'def', 'agi', 'luck', 'dodge', 'crit', 'dr', 'dps', 'power', 'baseInterval', 'red'])
            if (!num(p[k]))
                return false;
        const current = stats(s, c, p.gear), raw = add(add(add(add(p.base, p.eq), p.col), p.global), p.art);
        const derived = derive(raw, p.baseInterval, p.effect, c.c);
        if (p.effect !== current.effect || !close(p.baseInterval, current.baseInterval) || !p.base.every((v, i) => close(v, current.base[i]) && close(p.eq[i], current.eq[i]) && close(p.art[i], current.art[i]) && p.col[i] <= current.col[i] + 1e-8 && p.global[i] <= current.global[i] + 1e-8 && close(raw[i], p.raw[i])) || !['hp', 'damage', 'def', 'agi', 'luck', 'lootLuck', 'red', 'dr', 'dodge', 'crit', 'interval', 'dps', 'power'].every(k => close(p[k], derived[k])) || !vec(p.effectiveRaw) || !p.effectiveRaw.every((v,i)=>close(v,derived.effectiveRaw[i])))
            return false;
        if (r.visit) {
            let d = D[r.visit.id];
            if (!d || !integer(r.visit.index) || r.visit.index >= d.count || !validTotals(r.visit.tot, c) || !r.enemy || !num(r.enemy.hp) || !num(r.enemy.maxHP, 1) || r.enemy.hp > r.enemy.maxHP || !num(r.pt) || !num(r.et) || !integer(r.counter) || !num(r.delay))
                return false;
            let e = d.encounters[r.visit.index], m = 1 + B.prestige * p.rank;
            if (r.enemy.id !== e.id || r.enemy.source !== e.source || r.enemy.kind !== e.kind || !close(r.enemy.maxHP, e.hp * m) || !close(r.enemy.damage, e.damage * m) || !close(r.enemy.def, e.def) || !close(r.enemy.interval, e.interval) || r.enemy.xp !== e.xp || r.enemy.crit !== e.crit || r.enemy.dodge !== e.dodge || r.pt > p.interval + 1e-7 || r.et > e.interval + 1e-7)
                return false;
            if (r.phase === 'fight' && (r.hp <= 0 || r.enemy.hp <= 0) || r.phase === 'between' && (r.hp <= 0 || r.enemy.hp !== 0) || r.visit.tot.kills > r.visit.index + 1 || r.visit.tot.items.some(id => !r.tot.items.includes(id)))
                return false;
        }
        else if (['fight', 'between'].includes(r.phase))
            return false;
        if (r.phase === 'summary' && (!num(r.lockUntil) || !['cleared', 'fled', 'death', 'ended'].includes(r.summary) || r.summary === 'death' && r.hp !== 0 || r.summary === 'cleared' && (!r.visit || !r.cleared.includes(r.visit.id))))
            return false;
        return true;
    }
    catch {
        return false;
    }
}
const GAME = { B, SLOTS, STAT, D, ITEMS, TABLE, REGIONS, CATALOG, MAXIMA, STAT_CAPS, LIMITS, derive, starter, validateCatalog, fresh, xpNeed, gainXP, globalStats, collection, fits, legal, candidate, newGear, reviewGear, equip, stats, dr, effective, chance, roll, start, available, enter, dungeonProgress, advance, next, flee, end, navigate, eligible, prestige, validateSave, clone, rand, attack, heal, summary, reward };
if (typeof module !== 'undefined')
    module.exports = GAME;
