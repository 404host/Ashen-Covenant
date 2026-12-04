// Original procedural vector illustrations, no external artwork.
const colors = ['#8c8162', '#587753', '#6c6388', '#b38b51', '#84a4b3', '#ae6244', '#496d80', '#9a705b', '#9c8cbd', '#728f75'];
function landscape(r) {
    let c = colors[r], shapes = Array.from({ length: 9 }, (_, i) => `<path d="M${i * 45 - 45} 150 L${i * 45 + 5} ${40 + (i * 37 + r * 19) % 72} L${i * 45 + 70} 150Z" fill="${i % 2 ? '#222b29' : c}" opacity="${.35 + i * .035}"/>`).join('');
    let motif = r === 1 ? Array.from({ length: 7 }, (_, i) => `<path d="M${i * 57 + 15} 145l-20-20 13 3-10-25 16 15 1-58 5 41 13-9-9 24 12-4z" fill="#182a20"/>`).join('') : r === 3 ? '<path d="M80 140l80-85 80 85z M235 140l40-55 55 55z" fill="#655637"/>' : r === 5 ? '<path d="M145 145l65-120 60 120z" fill="#41332b"/><path d="M210 25l-8 43 15 30-7 47 20-40-13-34z" fill="#db7946"/>' : r === 8 ? '<path d="M165 145V62h20V40h15v22h20v83M140 145v-48h18v48m70 0V82h15v63" fill="#a99abb"/>' : '<path d="M130 145V77h20V60h13v17h14v-25h20v25h13v-17h13v17h19v68 M177 145v-34q10-20 20 0v34" fill="#333a32" stroke="#aaa08b" stroke-width="1"/>';
    return `<svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="360" height="150" fill="#202a27"/><circle cx="${255 - r * 9}" cy="39" r="24" fill="${c}" opacity=".8"/>${shapes}${motif}<path d="M0 130q70-16 150 3t210-4v21H0" fill="#141c17"/></svg>`;
}
function portrait(c, enemy = false, r = 0, variant = 0) {
    let color = enemy ? colors[r] : ['#89949b', '#6d8261', '#bda774', '#827c59', '#8e78a5'][c], id = `${enemy ? 'e' : 'p'}${c}${r}${variant}`;
    let hood = enemy || c === 1 || c === 3 || c === 4;
    let head = hood ? `<path d="M103 106q-4-48 57-76 61 28 57 76l-20 25-74 0z" fill="${color}" stroke="#111916" stroke-width="3"/><path d="M129 80q31-26 62 0l-7 35-24 13-25-13z" fill="#242723"/><path d="M137 93l15 3m16 0 15-3" stroke="${enemy ? '#d28969' : '#bcb59d'}" stroke-width="3"/>` : `<path d="M123 71q37-42 74 0l-5 41-15 17h-34l-15-17z" fill="#a8a398" stroke="#191e1a" stroke-width="3"/><path d="M121 82h78l-6-25-33-14-33 14zM155 80h10v45h-10z" fill="${color}" stroke="#454941" stroke-width="2"/><path d="M131 94h21m16 0h21" stroke="#252b27" stroke-width="5"/>`;
    let weapon = enemy ? `<path d="M245 190l-4-124 9-27 8 27-4 124z" fill="#857f70" stroke="#292c27" stroke-width="2"/>` : c === 3 ? '<path d="M233 50q70 55 0 150l14-75z" fill="none" stroke="#c6a779" stroke-width="6"/><path d="M233 50v150" stroke="#b4b1a2"/>' : c === 4 ? '<path d="M245 200L232 50" stroke="#9b8261" stroke-width="8"/><circle cx="232" cy="44" r="17" fill="#af99c1" stroke="#ded5c7" stroke-width="3"/>' : c === 2 ? '<path d="M234 195l9-130" stroke="#9b8261" stroke-width="8"/><rect x="220" y="46" width="55" height="32" rx="4" fill="#a8a59a" stroke="#5d6259" stroke-width="3"/>' : '<path d="M239 193l8-127 8-20 7 20-7 127z" fill="#b3b6ad" stroke="#555b54" stroke-width="2"/><path d="M231 166h37" stroke="#bd9b61" stroke-width="7"/>';
    return `<svg viewBox="0 0 320 240" role="img" aria-label="${enemy ? 'Enemy illustration' : 'Character portrait'}"><defs><radialGradient id="g${id}"><stop stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="#131914"/></radialGradient><pattern id="h${id}" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#000" stroke-opacity=".11"/></pattern></defs><rect width="320" height="240" fill="url(#g${id})"/><circle cx="160" cy="115" r="83" fill="none" stroke="${color}" stroke-width="1" opacity=".45"/><path d="M15 228V82q30-65 60 0v146m170 0V82q30-65 60 0v146" fill="none" stroke="#555d4d" stroke-width="4" opacity=".5"/><path d="M80 240l8-73 29-34 43-16 43 16 29 34 8 73z" fill="#323a31" stroke="#0d130e" stroke-width="3"/><path d="M90 164l34-29 36 10 36-10 34 29-19 34-51 26-51-26z" fill="${color}" stroke="#222b23" stroke-width="3"/><path d="M125 144l35 49 35-49m-35 49v44" stroke="#242b25" fill="none" stroke-width="5"/><path d="M84 178l-11 60h50l-5-42m118-18 11 60h-50l5-42" fill="#4d5446" stroke="#252c24" stroke-width="3"/>${head}${weapon}<rect width="320" height="240" fill="url(#h${id})"/><path d="M9 34V9h25m252 0h25v25M9 206v25h25m252 0h25v-25" fill="none" stroke="#b3a17a" stroke-width="2" opacity=".7"/></svg>`;
}
const rarityColors = ['#b8b8ac', '#83bc76', '#b28ad6', '#e99958', '#e8c66b'];
function itemIcon(i) {
    if (!i)
        return `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="5" fill="#141914" stroke="#4c5144"/><path d="M17 24h14m-7-7v14" stroke="#666d5e"/></svg>`;
    let c = rarityColors[i.r], t = i.type, shape = t === 'Helmet' ? '<path d="M11 36V20q0-12 13-12t13 12v16l-10-3V21h-6v12z"/>' : t === 'Chestplate' ? '<path d="M9 12l10-4 5 8 5-8 10 4-5 13-3 15H17l-3-15z"/>' : t === 'Gloves' ? '<path d="M12 37l-3-17 4-2 5 7V9h5v12l3-12 5 1-2 13 5-9 4 2-3 15-8 8z"/>' : t === 'Pants' ? '<path d="M12 9h24l-3 30H24l-2-18-2 18h-9z"/>' : t === 'Shoes' ? '<path d="M13 8h15l-1 19 13 5v8H8v-9z"/>' : t === 'Ring' ? '<circle cx="24" cy="27" r="11" fill="none" stroke-width="6"/><path d="M18 15l6-8 6 8-6 7z"/>' : t === 'Shield' ? '<path d="M10 10l14-4 14 4v17q-3 10-14 16Q13 37 10 27z"/><path d="M24 13v23m-8-16h16" fill="none" stroke="#252e26" stroke-width="3"/>' : t === 'Bow' ? '<path d="M12 6q35 18 0 36l8-18z" fill="none" stroke-width="3"/><path d="M12 6v36" fill="none"/>' : t === 'Hammer' ? '<path d="M21 19h6v24h-6zM9 8h30v13H9z"/>' : t === 'Staff' || t === 'Wand' ? '<path d="M11 41L32 10l4 3-21 31z"/><circle cx="34" cy="10" r="6"/>' : t === 'Quiver' ? '<path d="M12 19h22l-5 23H17zM17 19l-2-12m9 12V5m7 14 5-12"/>' : t === 'Prayer beads' ? '<circle cx="24" cy="24" r="14" fill="none" stroke-width="5" stroke-dasharray="3 3"/>' : t === 'Crucifix' ? '<path d="M20 6h8v12h11v8H28v16h-8V26H9v-8h11z"/>' : t === 'Artifact' ? '<path d="M24 4l8 13 12 7-12 7-8 13-8-13-12-7 12-7z"/><circle cx="24" cy="24" r="8" fill="#252d25"/>' : '<path d="M21 33V14L32 5l-3 14-7 14m-8-2 19 0v5H14zM21 36h5v8h-5z"/>';
    return `<svg class="item-icon" viewBox="0 0 48 48" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="5" fill="#171e19" stroke="${c}"/><path d="M4 13V4h9m22 0h9v9M4 35v9h9m22 0h9v-9" fill="none" stroke="${c}" opacity=".5"/><g fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round">${shape}</g></svg>`;
}
'use strict';
const G = GAME, app = document.getElementById('app'), overlay = document.getElementById('overlay'), KEY = 'ashen-covenant-v1';
const configErrors = G.validateCatalog();
if (configErrors.length) {
    app.innerHTML = '<section class="panel"><h2>Invalid balance configuration</h2><p>Fix balance-config.js before playing. Existing saves have not been touched.</p><pre id="config-errors"></pre></section>';
    document.getElementById('config-errors').textContent = configErrors.slice(0, 30).join('\n');
    document.querySelector('.top .tools').inert = true;
    throw Error('Invalid balance configuration: ' + configErrors.slice(0, 4).join(', '));
}
let state, saveMessage = '', recovery = false, modal = null, region = 0, dungeon = 'r1d1', lastPhase = '', lastEncounter = '', lastLog = '', lastBeat = performance.now(), lastSave = 0, lastPaint = 0, lastLock = false, lootClassOnly = false;
const esc = x => String(x ?? '').replace(/[&<>"']/g, k => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k])), fmt = (n, d = 1) => Number(n).toLocaleString('en-US', { maximumFractionDigits: d }), pct = n => fmt(n * 100, 4) + '%', time = n => `${Math.floor(n / 60)}m ${Math.floor(n % 60)}s`, ch = () => state.chars[state.selected], st = () => state.run?.snap || G.stats(state, ch()), item = id => G.ITEMS[id], dng = id => G.D[id], action = (a, label, cls = '', disabled = false, extra = '') => `<button data-act="${a}" class="${cls}" ${disabled ? 'disabled' : ''} ${extra}>${label}</button>`, bar = (a, b, cls = '') => `<div class="bar ${cls}" role="progressbar" aria-valuenow="${Math.round(a)}" aria-valuemax="${Math.round(b)}"><i style="width:${100 * clamp(a / b, 0, 1)}%"></i></div>`;
function normalize(s) {
    if (typeof s.settings.guideSeen !== 'boolean')
        s.settings.guideSeen = false;
    if (!s.settings.pickerFilters || typeof s.settings.pickerFilters !== 'object')
        s.settings.pickerFilters = null;
    for (let c of s.chars)
        if (!c.reviewed)
            c.reviewed = Object.fromEntries(G.SLOTS.map(slot => [slot, c.owned.filter(id => G.fits(c.c, slot, G.ITEMS[id]))]));
    if (s.run)
        s.run.checkpoints ??= {};
    return s;
}
function load() {
    let primary = null, backup = null;
    try {
        primary = localStorage.getItem(KEY);
        backup = localStorage.getItem(KEY + '-backup');
        for (let [raw, label] of [[primary, 'Saved locally'], [backup, 'Recovered previous valid save']])
            if (raw) {
                try {
                    let s = JSON.parse(raw);
                    if (G.validateSave(s)) {
                        saveMessage = label;
                        normalize(s);
                        if (s.run?.phase === 'summary')
                            s.run.lockUntil = Date.now() + G.B.summaryMs;
                        return s;
                    }
                }
                catch {
                }
            }
        if (primary || backup) {
            recovery = true;
            saveMessage = 'Invalid save preserved; export or import before replacing.';
        }
        else
            saveMessage = 'New local save';
    }
    catch {
        saveMessage = 'Storage unavailable — export manually';
    }
    return G.fresh();
}
state = load();
if (state.run?.visit) {
    dungeon = state.run.visit.id;
    region = dng(dungeon).region;
}
function save() {
    try {
        if (recovery) {
            document.getElementById('save-status').textContent = saveMessage;
            return;
        }
        let raw = JSON.stringify(state), old = localStorage.getItem(KEY);
        if (old && old !== raw) {
            try {
                if (G.validateSave(JSON.parse(old)))
                    localStorage.setItem(KEY + '-backup', old);
            }
            catch {
            }
        }
        localStorage.setItem(KEY, raw);
        saveMessage = 'Saved locally';
    }
    catch (e) {
        saveMessage = 'Save unavailable — export manually';
    }
    document.getElementById('save-status').textContent = saveMessage;
}
function header() {
    document.querySelector('[data-act=import]').disabled = !!state.run;
    document.getElementById('save-status').textContent = saveMessage;
}
function itemStats(i) {
    return i.raw.map((n, k) => n ? `+${fmt(n, 2)} ${G.STAT[k]}` : '').filter(Boolean).join(' · ') || 'Unique effect';
}
function rarity(i) {
    return `<span class="r${i.r}">${G.B.rarities[i.r]}</span>`;
}
function sourceName(i) {
    let d = dng(i.dungeon);
    return i.source === d.id + 'n' ? 'Normal enemies' : d.encounters.find(e => e.source === i.source)?.name || 'Unknown';
}
function itemRow(i, { picker = false, loot = false, summary = false } = {}) {
    let owned = ch().owned.includes(i.id), prob = owned ? 0 : i.p * G.effective(i.source, st().lootLuck), gear = { ...ch().gear };
    let compare = '', can = false, equipped = Object.entries(ch().gear).find(([slot, id]) => id === i.id)?.[0];
    if (picker) {
        gear = G.candidate(ch(), modal.slot, i.id);
        can = !!gear && !equipped;
        if (can) {
            let a = G.stats(state, ch(), gear), b = st();
            compare = `<div class="statsline">Projected Δ ${G.STAT.map((k, n) => `${k} ${a.effectiveRaw[n] - b.effectiveRaw[n] >= 0 ? '+' : ''}${fmt(a.effectiveRaw[n] - b.effectiveRaw[n], 2)}`).join(' · ')} · DPS ${a.dps - b.dps >= 0 ? '+' : ''}${fmt(a.dps - b.dps, 2)} · Power ${a.power - b.power >= 0 ? '+' : ''}${fmt(a.power - b.power, 1)}</div>`;
        }
    }
    return `<div class="item ${owned || summary ? '' : 'missing'}">${itemIcon(i)}<div class="text"><b class="r${i.r}">${esc(i.name)}</b> <small>${rarity(i)} · ${G.B.classes[i.c].name} · ${esc(i.type)}</small><div class="statsline">${itemStats(i)}${i.interval ? ` · ${fmt(i.interval, 2)}s · weapon DPS ${fmt(i.raw[1] / i.interval, 2)}` : ''}</div><div class="desc">${esc(i.description)} ${summary ? '' : `· ${esc(dng(i.dungeon).name)} / ${esc(sourceName(i))} · Base ${pct(i.p)} · New ${pct(prob)} · ${owned ? 'Discovered' : 'Missing'}`}</div>${compare}</div>${picker ? (equipped ? `<span class="equipped-tag">Equipped${equipped !== modal.slot ? ' · ' + esc(equipped) : ''}</span>` : action('equip', can ? 'Equip' : 'Unavailable', '', !can, `data-id="${i.id}"`)) : ''}</div>`;
}
function statsPanel(s) {
    return `<p class="muted">Class affinity: ${affinityLabel(ch().c)}</p><div class="stats">${s.effectiveRaw.map((n, i) => `<div class="stat" title="Raw ${fmt(s.raw[i],2)} · effective cap ${fmt(G.STAT_CAPS[i],2)}"><small>${G.STAT[i]}</small><b>${fmt(n, 2)}</b><small>${s.raw[i] > n + 1e-8 ? `Capped (raw ${fmt(s.raw[i],2)})` : `Cap ${fmt(G.STAT_CAPS[i],2)}`}</small></div>`).join('')}</div><div class="row"><span class="chip" title="HP + DPS + DEF + AGI; Luck excluded">Power ${fmt(s.power)}</span><span class="chip" title="Damage / final attack interval">DPS ${fmt(s.dps, 2)}</span><span class="chip" title="Crit-adjusted DPS excludes enemy mitigation">Crit DPS ${fmt(s.dps * (1 + s.crit * (G.B.critMult - 1)), 2)}</span><span class="chip" title="DEF/(DEF+${G.B.defK}), Warrior affinity applies; maximum ${pct(G.LIMITS.dr)}">DR ${pct(s.dr)}</span><span class="chip" title="AGI/(AGI+${G.B.agiK}), Rogue affinity applies; natural maximum ${pct(G.LIMITS.dodge)}">Dodge ${pct(s.dodge)}</span><span class="chip" title="Luck/(Luck+${G.B.critK}), Archer affinity applies, maximum ${pct(G.LIMITS.crit)}">Crit ${pct(s.crit)}</span><span class="chip" title="Base interval × (1 − AGI/(AGI+${G.B.intervalK})); reduction capped at ${pct(G.LIMITS.red)}; minimum ${G.B.minInterval}s">Interval ${fmt(s.interval, 3)}s</span><span class="chip">Loot ×${fmt(1 + s.lootLuck / G.B.tuning.luckScale, 2)} (source cap applies)</span></div><table class="statgrid"><thead><tr><th>Breakdown</th>${G.STAT.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${[['Base', s.base], ['Equipment', s.eq], ['Collection (' + pct(G.B.collection) + ')', s.col], ['Global levels', s.global], ['Artifact raw', s.art]].map(([k, a]) => `<tr><td>${k}</td>${a.map(n => `<td>${fmt(n, 2)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function menu() {
    let c = ch(), s = st();
    return `<div class="layout"><section class="panel stack"><div class="eyebrow">Choose your champion</div><h2>The Covenant</h2><div class="characters">${state.chars.map((a, i) => `<button class="char ${i === state.selected ? 'selected' : ''}" data-act="character" data-i="${i}">${portrait(i)}<div class="meta">${G.SLOTS.some(slot => G.newGear(a, slot).length) ? '<span class="new-gear-dot" title="New equippable gear" aria-label="New equippable gear"></span>' : ''}<strong>${G.B.classes[i].name} <small>Lv ${a.level}${a.rank ? ' · P' + a.rank : ''}</small></strong>${bar(a.level === G.B.levelCap ? 1 : a.xp, a.level === G.B.levelCap ? 1 : G.xpNeed(a.level))}<small>${a.level === G.B.levelCap ? 'MAX' : fmt(a.xp, 0) + ' / ' + fmt(G.xpNeed(a.level), 0) + ' EXP'} · ${a.owned.length}/3015</small></div></button>`).join('')}</div>${action('collection', 'Open personal collection')}${action('account', 'Account overview · global buffs')}${action('records', 'Lifetime dungeon records')}${action('start', 'Start Run', 'primary full')}<p class="muted">A new expedition begins at full health. Choose any regular dungeon on the world map.</p></section><section class="panel"><div class="row spread"><div><div class="eyebrow">Equipped build</div><h2>${G.B.classes[c.c].name} · Level ${c.level}</h2></div><span class="chip">Prestige ${c.rank} · Enemy ×${fmt(1 + G.B.prestige * c.rank, 2)}</span></div><div class="build"><div class="portrait">${portrait(c.c)}</div><div class="slots">${G.SLOTS.map(slot => {
        let i = item(c.gear[slot]), locked = slot === 'Artifact' && !c.owned.some(id => item(id).type === 'Artifact' && item(id).c === c.c), off = slot === 'Offhand' && item(c.gear['Main hand']).type === 'Staff';
        let fresh = G.newGear(c, slot).length;
        return `<button class="slot" data-act="picker" data-slot="${slot}" ${locked || off ? 'disabled' : ''}>${fresh ? `<span class="new-gear-dot" title="${fresh} new equippable item(s)" aria-label="${fresh} new equippable item(s)"></span>` : ''}${itemIcon(i)}<span><b>${slot}</b><span class="${i ? 'r' + i.r : 'muted'}">${i ? esc(i.name) : locked ? 'Locked · find class Artifact' : off ? 'Disabled by staff' : 'Empty'}</span></span></button>`;
    }).join('')}</div></div>${s.effect ? `<p class="notice">${esc(item(c.gear.Artifact).name)} — ${esc(item(c.gear.Artifact).description)}</p>` : ''}${statsPanel(s)}<hr class="divider"><h3>Equipment presets</h3><div class="presets">${c.presets.map((p, i) => {
        let a = G.stats(state, c, p.gear);
        return `<div class="preset"><input aria-label="Preset ${i + 1} name" data-preset="${i}" value="${esc(p.name)}" maxlength="40"><small>P ${fmt(a.power)} · Luck ${fmt(a.luck)}</small>${action('presetload', 'Load', '', false, `data-i="${i}"`)}${action('presetsave', 'Save current', '', false, `data-i="${i}"`)}</div>`;
    }).join('')}</div><hr class="divider"><h3>Prestige</h3><p class="muted">Reach level ${G.B.levelCap}, clear Sanctum of Eternity in this cycle, and discover your class’s final Artifact. Retain Artifacts and levels; reset ordinary collection and equipment.</p>${action('prestige', 'Prestige character', 'danger', !G.eligible(c))}</section></div>`;
}
function progressView(r, id) {
    let d = dng(id), n = G.dungeonProgress(r, id), ratio = n / d.count;
    return `<div class="dungeon-progress ${n === d.count ? 'complete' : ''}">${bar(n, d.count)}<small>${n === d.count ? '100% · Completed' : n === 0 ? '0% · Not started' : fmt(ratio * 100, 1) + '% · ' + n + '/' + d.count}</small></div>`;
}
function map() {
    let r = state.run, c = ch(), d = dng(dungeon), s = r.snap;
    return `<div class="panel row spread" style="margin-bottom:13px"><div><div class="eyebrow">Expedition · ${G.B.classes[r.c].name}</div><b>Power ${fmt(s.power)} · HP ${fmt(r.hp)}/${fmt(s.hp)} · Prestige ${s.rank}</b>${bar(r.hp, s.hp, 'hp')}</div><div>${r.tot.kills} kills · ${r.tot.items.length} discoveries · ${fmt(r.tot.xp, 0)} EXP</div>${action('end', 'End Expedition', 'danger')}</div><div class="layout"><section class="panel"><h2>World atlas</h2><div class="region-grid">${G.REGIONS.map((a, i) => `<button data-act="region" data-i="${i}" class="region-btn ${region === i ? 'selected' : ''}">${landscape(i)}<span class="eyebrow">Region ${i + 1}</span><span>${esc(a.name)}</span></button>`).join('')}</div></section><section class="panel"><div class="eyebrow">Region ${region + 1}</div><h2>${G.REGIONS[region].name}</h2><div class="dungeons">${G.REGIONS[region].dungeons.map(id => {
        let a = dng(id);
        return `<button data-act="dungeon" data-id="${id}" class="${id === dungeon ? 'selected' : ''}">${a.number}. ${esc(a.name)}<small>${r.cleared.includes(id) ? 'CLEARED' : a.special && !c.unlocks.includes(id) ? 'LOCKED' : a.special ? 'Artifact dungeon' : 'Available'} · ${a.count} encounters</small>${progressView(r, id)}</button>`;
    }).join('')}</div><hr class="divider"><h3>${esc(d.name)}</h3><div class="row"><span class="chip">Recommended power ${d.recommended}</span><span class="chip">Your power ${fmt(s.power)}</span><span class="chip">${s.power < d.recommended * .7 ? 'Extreme danger' : s.power < d.recommended ? 'Dangerous' : 'Within guidance'}</span></div>${progressView(r, d.id)}<div class="map-health"><div class="row spread"><b>Current expedition HP</b><strong>${fmt(r.hp)}/${fmt(s.hp)} (${pct(r.hp / s.hp)})</strong></div>${bar(r.hp, s.hp, 'hp')}<small>HP carries between dungeons.</small></div><p>${d.count} encounters · ${d.bossPositions.length} minibosses · final boss at ${d.count}</p>${d.special && !c.unlocks.includes(d.id) ? `<p class="notice">Unlock by clearing ${esc(dng('r' + (d.region + 1) + 'd7').name)} with this character.</p>` : ''}${r.cleared.includes(d.id) ? '<p class="notice">Cleared for this expedition. Return in a new expedition.</p>' : ''}<p class="muted">Lifetime clears ${c.records[d.id]?.clears || 0} · Farthest ${c.records[d.id]?.farthest || 0} · Fastest ${c.records[d.id]?.best != null ? time(c.records[d.id].best) : '—'} · Cycle clears ${c.cycle[d.id] || 0}</p>${action('enter', G.dungeonProgress(r, d.id) > 0 && !r.cleared.includes(d.id) ? 'Resume at encounter ' + (G.dungeonProgress(r, d.id) + 1) : 'Enter Dungeon', 'primary full', !G.available(state, d.id))}<hr class="divider"><h3>Encounter & loot ledger</h3>${lootTable(d, r)}<div class="row" style="margin-top:9px">${action('lootfilter', lootClassOnly ? 'Show all classes' : 'Show only ' + G.B.classes[r.c].name + ' equipment', lootClassOnly ? 'selected' : '', false, `aria-pressed="${lootClassOnly}"`)}<small>${lootClassOnly ? 'Class filter on; probabilities unchanged.' : 'Includes cross-class collection drops.'}</small></div></section></div>`;
}
function lootTable(d, r) {
    let sources = [{ source: d.id + 'n', name: 'Normal enemies', kind: 'normal' }, ...d.encounters.filter(e => e.kind !== 'normal')], all = sources.flatMap(e => G.TABLE[e.source] || []), visible = lootClassOnly ? all.filter(i => i.c === r.c) : all;
    return `<p class="muted">${visible.filter(i => ch().owned.includes(i.id)).length}/${visible.length} discovered${lootClassOnly ? ' · class-compatible only' : ''}. Luck-adjusted chance uses original table cap.</p><div class="loot">${sources.map(e => {
        let full = G.TABLE[e.source] || [], t = lootClassOnly ? full.filter(i => i.c === r.c) : full, n = t.filter(i => ch().owned.includes(i.id)).length;
        return `<details data-loot-source="${e.source}"><summary>${e.kind === 'normal' ? 'Normal enemies' : `${e.id.split('e').pop()}. ${esc(e.name)} (${e.kind === 'boss' ? 'Final boss' : 'Miniboss'})`} · ${n}/${t.length} · New ${pct(t.filter(i => !ch().owned.includes(i.id)).reduce((sum, i) => sum + i.p * G.effective(e.source, st().lootLuck), 0))}${e.kind !== 'normal' ? ` · Heal ${r.heals.includes(e.id) ? 'used' : 'available'}` : ''}</summary>${t.length ? t.map(i => itemRow(i, { loot: true })).join('') : '<p class="muted">No matching equipment from this source.</p>'}</details>`;
    }).join('')}</div>`;
}
function combat() {
    let r = state.run, d = dng(r.visit.id), e = r.enemy;
    return `<section class="panel"><div class="fighthead"><div><div class="eyebrow">${esc(G.REGIONS[d.region].name)} · Expedition</div><h2>${esc(d.name)}</h2><p>Encounter ${r.visit.index + 1} / ${d.count} · ${e.kind === 'boss' ? 'FINAL BOSS' : e.kind === 'mini' ? 'MINIBOSS' : 'Normal enemy'}</p>${progressView(r, d.id)}</div><div class="row">${action('auto', `Auto-progress ${r.auto ? 'ON' : 'OFF'}`, r.auto ? 'selected' : '')}${action('speed1', '1×', r.speed === 1 ? 'selected' : '')}${action('speed2', ch().speed ? '2×' : '2× locked', r.speed === 2 ? 'selected' : '', !ch().speed)}</div></div><div class="arena"><div class="fighter"><div class="portrait" id="player-art">${portrait(r.c)}</div><h3>${G.B.classes[r.c].name}</h3><div id="player-hp"></div><small>Attack timer · ${fmt(r.snap.interval, 2)}s</small><div id="player-timer"></div></div><div class="versus">VS</div><div class="fighter"><div class="portrait" id="enemy-art">${portrait(0, true, d.region, r.visit.index % 3)}</div><h3>${esc(e.name)}</h3><div id="enemy-hp"></div><small>Attack timer · ${fmt(e.interval, 2)}s</small><div id="enemy-timer"></div></div></div><div class="row spread" style="margin:14px 0"><span id="combat-metrics"></span><span class="chip">${r.snap.effect ? esc(item(r.snap.gear.Artifact).name) + ' · counter ' + r.counter : 'No Artifact equipped'}</span></div><div id="combat-log" class="combatlog" aria-label="Combat log"></div><p class="muted">New discoveries and levels are saved now, but combat stats change only at the main menu.</p>${r.phase === 'between' ? `<div class="row">${action('continue', 'Continue', 'primary')}${action('flee', 'Flee to Map')}${action('end', 'End Expedition', 'danger')}</div>` : '<p class="notice">In combat — disable auto-progress to stop safely after victory.</p>'}</section>`;
}
function updateCombat() {
    let r = state.run;
    if (!r || !['fight', 'between'].includes(r.phase))
        return;
    let el = id => document.getElementById(id);
    if (!el('player-hp'))
        return;
    el('player-hp').innerHTML = `<b>${fmt(r.hp)}/${fmt(r.snap.hp)} HP</b>${bar(r.hp, r.snap.hp, 'hp')}`;
    el('enemy-hp').innerHTML = `<b>${fmt(r.enemy.hp)}/${fmt(r.enemy.maxHP)} HP</b>${bar(r.enemy.hp, r.enemy.maxHP, 'hp')}`;
    el('player-timer').innerHTML = bar(r.snap.interval - r.pt, r.snap.interval, 'timer');
    el('enemy-timer').innerHTML = bar(r.enemy.interval - r.et, r.enemy.interval, 'timer');
    el('combat-metrics').textContent = `${r.tot.kills} kills · ${r.tot.items.length} new items · ${fmt(r.tot.xp, 0)} EXP · ${time(r.tot.time)} simulated`;
    let text = r.log.join('\n');
    if (text !== lastLog) {
        let l = el('combat-log');
        l.innerHTML = r.log.map(x => `<div>${esc(x)}</div>`).join('');
        l.scrollTop = l.scrollHeight;
        let last = r.log.at(-1) || '', a = last.startsWith('Enemy hits') ? el('enemy-art') : last.startsWith('You hit') || last.startsWith('You crit') || last.startsWith('Bonus strike') || last.startsWith('Artifact') ? el('player-art') : null;
        if (a) {
            let cl = a.id === 'player-art' ? 'lunge-left' : 'lunge-right';
            a.classList.remove(cl);
            void a.offsetWidth;
            a.classList.add(cl);
        }
        lastLog = text;
    }
}
function metrics(t) {
    return `<div class="metrics">${[['Enemies', t.kills], ['EXP', t.xp], ['Levels', t.levels], ['Simulated time', time(t.time)], ['Damage dealt', fmt(t.dealt)], ['Damage taken', fmt(t.taken)], ['Criticals', t.crits], ['Dodges', t.dodges], ['Blocks', t.blocks], ['Healing', fmt(t.healed)], ['New items', t.items.length]].map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
}
function summaryView() {
    let r = state.run, d = r.visit && dng(r.visit.id), done = r.summary, all = ['death', 'ended'].includes(done), t = all ? r.tot : r.visit.tot, locked = Date.now() < r.lockUntil, pending = G.stats(state, ch());
    return `<section class="panel summary"><div class="eyebrow">${all ? 'Expedition' : 'Dungeon progress'} report</div><h2>${({ cleared: 'Dungeon cleared', fled: 'Retreated safely', death: 'Your champion has fallen', ended: 'Expedition ended' })[done]}</h2><p>${d ? esc(d.name) + ' · ' : ''}${all ? 'All rewards retained.' : `${t.kills}/${d.count} enemies defeated in this expedition.${done === 'fled' ? ' Resume at encounter ' + (r.visit.index + 2) + '.' : ''}`} HP ${fmt(r.hp)}/${fmt(r.snap.hp)}</p>${metrics(t)}${!all ? `<details><summary>Overall expedition totals</summary>${metrics(r.tot)}</details>` : ''}<h3>Pending permanent gains</h3><p class="muted">Collection: ${G.STAT.map((k, i) => `${k} +${fmt(pending.col[i] - r.snap.col[i], 2)}`).join(' · ')}<br>Global levels: ${G.STAT.map((k, i) => `${k} +${fmt(pending.global[i] - r.snap.global[i], 2)}`).join(' · ')}</p>${d ? `<p class="muted">Lifetime clears ${ch().records[d.id]?.clears || 0} · Fastest ${ch().records[d.id]?.best != null ? time(ch().records[d.id].best) : '—'}</p>` : ''}<h3>New discoveries</h3><div class="item-list">${t.items.length ? t.items.map(id => itemRow(item(id), { summary: true })).join('') : '<p class="muted">No new items.</p>'}</div><hr class="divider"><div class="row">${!all ? action('tomap', 'Return to World Map', 'primary') : ''}${action('tomenu', 'End Expedition / Main Menu', all ? 'primary' : '', locked)}</div><small id="lock-note">${locked ? 'End Expedition unlocks after 2 seconds.' : 'Ready to continue.'}</small></section>`;
}
function render() {
    header();
    let r = state.run;
    app.innerHTML = !r ? menu() : r.phase === 'map' ? map() : r.phase === 'summary' ? summaryView() : combat();
    lastPhase = r?.phase || 'menu';
    lastEncounter = r?.enemy?.id || '';
    lastLog = '';
    lastLock = !!(r && Date.now() < r.lockUntil);
    updateCombat();
}
const defaultFilters = kind => ({ q: '', type: '', class: '', rarity: '', region: '', dungeon: '', owned: kind === 'picker' ? 'yes' : '', sort: 'name', dir: 'asc' });
function rememberPicker() {
    if (modal?.kind === 'picker') {
        state.settings.pickerFilters = clone(modal.filters);
        save();
    }
}
function openModal(kind, slot) {
    let filters = defaultFilters(kind);
    if (kind === 'picker') {
        let saved = state.settings.pickerFilters;
        if (saved)
            for (let k of Object.keys(filters))
                if (typeof saved[k] === 'string')
                    filters[k] = saved[k];
        if (!['asc', 'desc'].includes(filters.dir))
            filters.dir = 'asc';
        if (!['name', 'rarity', 'dps', 'interval', ...G.STAT.map((_, i) => 'raw' + i)].includes(filters.sort))
            filters.sort = 'name'; // Slot-specific type and class filters cannot carry over if incompatible.
        if (filters.class !== '' && filters.class !== String(ch().c))
            filters.class = '';
        if (filters.type && !G.CATALOG.some(i => G.fits(ch().c, slot, i) && (filters.type === 'Weapon' ? i.interval : filters.type === 'Offhand' ? ['Shield', 'Dagger', 'Quiver', 'Prayer beads', 'Crucifix'].includes(i.type) : i.type === filters.type)))
            filters.type = '';
        G.reviewGear(ch(), slot);
        save();
        render();
    }
    modal = { kind, slot, page: 0, filters };
    renderModal();
}
const opts = (values, selected, all = 'All') => `<option value="">${all}</option>` + values.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(selected) ? 'selected' : ''}>${esc(t)}</option>`).join('');
function filterSelect(k, values, all) {
    return `<select aria-label="${k}" data-filter="${k}">${opts(values, modal.filters[k], all)}</select>`;
}
function collectionModal() {
    let f = modal.filters, c = ch(), picker = modal.kind === 'picker', types = [...new Set(G.CATALOG.map(i => i.type))].sort(), ds = Object.values(G.D).filter(d => f.region === '' || String(d.region) === f.region), s = st();
    return `<h2>${picker ? 'Equip ' + modal.slot : 'Personal collection · ' + G.B.classes[c.c].name}</h2><p>${c.owned.length}/3015 discoveries · ${G.STAT.map((k, i) => `${k} +${fmt(s.col[i], 2)}`).join(' · ')}</p>${picker && modal.slot !== 'Main hand' ? action('unequip', 'Leave slot empty') : ''}<div class="filters"><input aria-label="Search items" placeholder="Search item names" data-filter="q" value="${esc(f.q)}">${filterSelect('type', [['Weapon', 'All weapons'], ['Offhand', 'All offhand types'], ...types.map(t => [t, t])], 'All types')}${filterSelect('class', G.B.classes.map((a, i) => [i, a.name]), 'All classes')}${filterSelect('rarity', G.B.rarities.map((a, i) => [i, a]), 'All rarities')}${filterSelect('region', G.REGIONS.map((a, i) => [i, a.name]), 'All regions')}${filterSelect('dungeon', ds.map(d => [d.id, d.name]), 'All dungeons')}${filterSelect('owned', [['yes', 'Discovered'], ['no', 'Missing']], 'All statuses')}<select data-filter="sort" aria-label="Sort items">${[['name', 'Name'], ['rarity', 'Rarity'], ...G.STAT.map((x, i) => ['raw' + i, x]), ['dps', 'Weapon DPS'], ['interval', 'Attack interval']].map(([v, t]) => `<option value="${v}" ${f.sort === v ? 'selected' : ''}>${t}</option>`).join('')}</select><select data-filter="dir" aria-label="Sort direction"><option value="asc" ${f.dir === 'asc' ? 'selected' : ''}>Ascending</option><option value="desc" ${f.dir === 'desc' ? 'selected' : ''}>Descending</option></select>${action('clearfilters', 'Reset filters')}</div>${picker ? '<small class="muted">Filters are remembered between equipment slots. Incompatible class/type filters are cleared automatically.</small>' : ''}<div id="collection-results"></div>`;
}
function collectionResults() {
    let el = document.getElementById('collection-results');
    if (!el || !modal)
        return;
    let f = modal.filters, c = ch(), owned = new Set(c.owned), picker = modal.kind === 'picker', q = f.q.toLowerCase(), a = G.CATALOG.filter(i => (!picker || G.fits(c.c, modal.slot, i)) && (!q || i.name.toLowerCase().includes(q)) && (!f.type || (f.type === 'Weapon' ? i.interval : f.type === 'Offhand' ? ['Shield', 'Dagger', 'Quiver', 'Prayer beads', 'Crucifix'].includes(i.type) : i.type === f.type)) && (f.class === '' || String(i.c) === f.class) && (f.rarity === '' || String(i.r) === f.rarity) && (f.region === '' || String(dng(i.dungeon).region) === f.region) && (!f.dungeon || i.dungeon === f.dungeon) && (!f.owned || owned.has(i.id) === (f.owned === 'yes')));
    let key = i => f.sort === 'name' ? i.name : f.sort === 'rarity' ? i.r : f.sort === 'dps' ? (i.interval ? i.raw[1] / i.interval : 0) : f.sort === 'interval' ? i.interval : i.raw[+f.sort.slice(3)];
    a.sort((x, y) => {
        let l = key(x), r = key(y);
        return (typeof l === 'string' ? l.localeCompare(r) : l - r) * (f.dir === 'asc' ? 1 : -1) || x.id.localeCompare(y.id);
    });
    let pages = Math.max(1, Math.ceil(a.length / 24));
    modal.page = clamp(modal.page, 0, pages - 1);
    let pagination = `<div class="pagination">${action('prev', 'Previous', '', modal.page === 0)}<small>Page ${modal.page + 1}/${pages} · ${a.length} results</small>${action('nextpage', 'Next', '', modal.page >= pages - 1)}</div>`;
    el.innerHTML = pagination + `<div class="item-list">${a.slice(modal.page * 24, modal.page * 24 + 24).map(i => itemRow(i, { picker })).join('') || '<p class="muted">No matching items.</p>'}</div>` + pagination;
}
function affinityLabel(i) {
    const a=G.B.affinities[i], bonus=k=>pct((a[k]??1)-1);
    return [ `Defense conversion +${bonus('def')}`, `Dodge input +${bonus('dodge')}`, `Maximum HP +${bonus('hp')} before cap`, `Critical chance input +${bonus('crit')}`, `Loot Luck +${bonus('loot')}` ][i];
}
const GUIDE_PAGES = 6;
function helpModal() {
    const p = modal.page || 0, dots = `<div class="guide-dots" aria-label="Page ${p + 1} of ${GUIDE_PAGES}">${Array.from({ length: GUIDE_PAGES }, (_, i) => i).map(i => `<i class="${i === p ? 'on' : ''}"></i>`).join('')}</div>`, nav = `<div class="guide-nav"><div class="row spread"><div class="row">${action('prevHelp', 'Previous', '', p === 0)}${p < GUIDE_PAGES - 1 ? action('nextHelp', 'Next page', 'primary') : action('close', 'Finish guide', 'primary')}</div><small>Page ${p + 1}/${GUIDE_PAGES} · Reopen anytime from Help.</small></div>${dots}</div>`;
    if (p === 0)
        return `<section class="guide-panel"><div class="guide-hero"><div class="guide-panel"><div class="guide-sub">Welcome</div><h2>Welcome to Ashen Covenant</h2><p><strong>Ashen Covenant</strong> is an offline retro dark-fantasy roguelite RPG created with AI assistance and shaped for human playtesting. The core idea is simple: build a hero, enter dangerous finite dungeons, collect permanent gear discoveries, then return to the menu stronger for the next expedition.</p><div class="guide-note"><strong>Work in progress:</strong> this game is still under development. Balance, presentation and progression will continue to change as feedback comes in.</div><div class="guide-flow"><div><strong>Choose</strong><br><small>Character & gear</small></div><div><strong>Expedition</strong><br><small>Run dungeons</small></div><div><strong>Discover</strong><br><small>Keep your discoveries</small></div><div><strong>Return</strong><br><small>Rebuild stronger</small></div></div><div class="guide-cta"><small class="muted">Tip: this guide appears automatically once for a new save. Reopen Help anytime, including the release history on page 6.</small></div></div><div class="stack"><div class="guide-card"><div class="guide-badge">AI</div><div><b>Built with AI</b><p>The game content, systems and UI were assembled with AI assistance, then checked in browser for playability.</p></div></div><div class="guide-card"><div class="guide-badge">Loop</div><div><b>Roguelite foundation</b><p>No manual skills in combat: the strategy comes from class choice, loadouts, dungeon routing, healing and long-term collection growth.</p></div></div><div class="guide-card"><div class="guide-badge">Dev</div><div><b>Not final</b><p>Expect tuning changes, interface refinements and more polish. Export saves regularly while testing.</p></div></div></div></div>${nav}</section>`;
    if (p === 1)
        return `<section class="guide-panel"><div class="guide-sub">Your champions</div><h2>Five characters · one shared legacy</h2><p>Choose any character in the main menu. Each has a separate level, collection, equipment and dungeon records. <b>Levels earned by any character grant permanent stats to all five.</b></p><div class="guide-characters">${G.B.classes.map((c, i) => `<div class="guide-character">${portrait(i)}<strong>${esc(c.name)}</strong><small>${esc(c.weapon)}${i === 4 ? ' / Staff' : ''}</small><div class="guide-note"><b>${c.bonus.map((v, k) => v ? `+${fmt(v, 2)} ${G.STAT[k]}` : '').filter(Boolean).join(' · ')}</b><small>per level gained</small><p><b>Personal affinity</b><br>${affinityLabel(i)}</p></div><small>At level ${G.B.levelCap}: ${c.bonus.map((v, k) => v ? `+${fmt(v * (G.B.levelCap - 1), 2)} ${G.STAT[k]}` : '').filter(Boolean).join(' · ')}</small></div>`).join('')}</div><div class="guide-flow"><div><strong>Earn EXP</strong><br><small>Defeat enemies</small></div><div><strong>Level up</strong><br><small>Class-specific stat</small></div><div><strong>Return to menu</strong><br><small>Apply bonuses</small></div><div><strong>All 5 benefit</strong><br><small>Shared level buffs</small></div></div><div class="guide-note"><b>Example:</b> ${G.B.classes[0].name} reaches level 11 → all characters gain ${G.B.classes[0].bonus.map((v, k) => v ? `+${fmt(v * 10, 2)} ${G.STAT[k]}` : '').filter(Boolean).join(' · ')}. Level 1 grants no shared bonus. Personal affinities only affect the selected character; global bonuses apply to all five. Levels cap at ${G.B.levelCap}; prestige does not increase global buffs.</div>${nav}</section>`;
    if (p === 2) {
        let b = G.B;
        return `<section class="guide-panel"><div class="guide-sub">Build fundamentals</div><h2>What each stat does</h2><div class="guide-note">Effective stat limits are the highest legal total in the catalog, including maximum global levels and complete collection, minus ${b.statCapMargin} points. Raw equipment and discovery bonuses are retained; surplus above the cap has no additional combat benefit. Paladin HP is multiplied before its cap. Other affinities modify only the corresponding conversion input.</div><div class="stack"><div class="guide-stat-row"><div class="guide-badge">HP</div><div><b>Maximum health · cap ${fmt(G.STAT_CAPS[0],2)}</b><p>Paladin has a maximum HP affinity before the cap. Start every expedition at full HP. HP carries between enemies and dungeons. Healing cannot exceed maximum HP. At 0 HP you die, but keep loot and EXP.</p>${bar(65,100,'hp')}</div></div><div class="guide-stat-row"><div class="guide-badge">DMG</div><div><b>Damage per hit · cap ${fmt(G.STAT_CAPS[1],2)}</b><p>Raw attack damage before mitigation. DPS = effective DMG ÷ attack interval. Critical hits deal ×${fmt(b.critMult,2)} raw damage. Two daggers average weapon damage and attack intervals; other stats add normally.</p></div></div><div class="guide-stat-row"><div class="guide-badge">DEF</div><div><b>Damage reduction · cap ${fmt(G.STAT_CAPS[2],2)} DEF</b><p>DEF ÷ (DEF + ${b.defK}); Warrior has a Defense input affinity. Maximum ${pct(G.LIMITS.dr)}. 50 DEF gives ${pct(Math.min(G.LIMITS.dr,50/(50+b.defK)))} reduction before Warrior affinity.</p></div></div><div class="guide-stat-row"><div class="guide-badge">AGI</div><div><b>Dodge and attack speed · cap ${fmt(G.STAT_CAPS[3],2)} AGI</b><p>Agility no longer gives critical chance. Dodge = AGI ÷ (AGI + ${b.agiK}), natural specialist ceiling ${pct(G.LIMITS.dodge)}. Rogue has a dodge input affinity. Shadow Veil adds ${pct(b.artifact.shadow)} in percentage points, subject to the ${pct(b.dodgeCap)} hard dodge cap. Attack interval reduction = AGI ÷ (AGI + ${b.intervalK}), cap ${pct(G.LIMITS.red)}.</p><small>Final interval = base interval × (1 − reduction), never below ${b.minInterval}s. Attack speed bonus = (base interval ÷ final interval) − 1. Attack speed and interval reduction are different.</small></div></div><div class="guide-stat-row"><div class="guide-badge">Luck</div><div><b>Loot probability and critical chance · cap ${fmt(G.STAT_CAPS[4],2)} Luck</b><p>Crit = Luck ÷ (Luck + ${b.critK}); Archer has a crit input affinity. Natural specialist ceiling ${pct(G.LIMITS.crit)}. Loot multiplier = 1 + effective Luck ÷ ${b.tuning.luckScale}; Priest has a loot input affinity. Each source caps the multiplier at 1 ÷ the original total drop probability. A discovered item has zero new-drop chance; its probability is not redistributed.</p></div></div></div><div class="guide-note"><b>Power</b> = effective HP + base DPS + effective DEF + effective AGI. Luck is excluded. Power is a guide, not an entry requirement.</div>${nav}</section>`;
    }
    if (p === 3) {
        let b = G.B, example = G.ITEMS[G.starter(0)], v = b.collection;
        return `<section class="guide-panel"><div class="guide-sub">Loot and collections</div><h2>Every discovery makes you stronger</h2><p>All characters can discover all items. Gear is class-specific, so your character may not be able to equip a drop—but it still contributes to <b>that character’s</b> collection.</p><div class="guide-examples"><div class="guide-example">${itemIcon(example)}<b>Discover a weapon</b><p>Example: Warrior sword with +20 DMG.</p><small>Any class can find it.</small></div><div class="guide-example"><span class="guide-badge">${pct(v)}</span><b>Permanent collection bonus</b><p>+${fmt(20 * v, 3)} DMG for the character who found it, even when incompatible or unequipped.</p><small>Every unique item's five raw stats contribute ${pct(v)}.</small></div><div class="guide-example"><span class="guide-badge">+</span><b>Equip compatible gear</b><p>Warrior equips the sword for full +20 DMG plus its collection bonus. A Priest cannot equip it.</p><small>Other characters can independently discover it.</small></div></div><div class="guide-steps"><div class="guide-step"><div class="guide-badge">1H</div><div><b>Hand rules</b><p>One-handed weapon + compatible offhand. Priest staff disables offhand. Archer bow + quiver is allowed. No duplicate ring or dagger in a build.</p></div></div><div class="guide-step"><div class="guide-badge">●</div><div><b>New equipment</b><p>A yellow dot marks slots with newly discovered, legal equipment. Click a slot to review; filters remain between slots. Equipped items are tagged.</p></div></div><div class="guide-step"><div class="guide-badge">1</div><div><b>Unique discoveries</b><p>Items drop once per character per prestige cycle. Ordinary discoveries reset only if you choose prestige; Artifacts are retained.</p></div></div><div class="guide-step"><div class="guide-badge">↻</div><div><b>Return to the menu</b><p>Loot and EXP save immediately. New stats apply after ending the expedition. Your active combat snapshot never changes.</p></div></div></div>${nav}</section>`;
    }
    if (p === 4)
        return `<section class="guide-panel"><div class="guide-sub">Expeditions and the world atlas</div><h2>Choose your route</h2><div class="guide-flow"><div><strong>Choose hero</strong><br><small>Main menu</small></div><div><strong>Start Run</strong><br><small>Full health</small></div><div><strong>Pick region</strong><br><small>World atlas</small></div><div><strong>Enter dungeon</strong><br><small>Auto combat</small></div></div><div class="guide-map-preview"><div class="guide-example"><b>1 · Select a region</b><div class="region-btn">${landscape(0)}<span class="eyebrow">Region 1</span><span>${esc(G.REGIONS[0].name)}</span></div><small>All regular dungeons are open from level 1.</small></div><div class="guide-example"><b>2 · Select a dungeon</b><div class="dungeon-progress">${esc(G.D.r1d1.name)} · 8/${G.D.r1d1.count} enemies defeated${bar(8, G.D.r1d1.count)}<small>${fmt(8 / G.D.r1d1.count * 100, 1)}% complete · resume at encounter 9</small></div><div class="map-health"><b>Current expedition HP</b> · 65/100${bar(65, 100, 'hp')}</div><b>3 · Encounter & loot ledger</b><p>Under Enter Dungeon, expand Normal enemies, Minibosses or Final boss to see exact drops, rarity and odds. Use the class filter under the ledger to show only compatible items.</p></div></div><div class="guide-steps"><div class="guide-step"><div class="guide-badge">HP</div><div><b>Route and heal</b><p>Minibosses heal ${pct(G.B.miniHeal)} and final bosses ${pct(G.B.bossHeal)} of max HP once per expedition. Jump between dungeons to find new healing opportunities. Retreating keeps dungeon progress; cleared dungeons stay empty until the next run.</p></div></div><div class="guide-step"><div class="guide-badge">II</div><div><b>Manual round control</b><p>Turn Auto-progress OFF to stop after the current fight. Continue, Flee to Map or End Expedition at a safe victory boundary. You cannot flee mid-fight.</p></div></div><div class="guide-step"><div class="guide-badge">✦</div><div><b>Artifacts and speed</b><p>Clear dungeon 7 in Regions 3, 6 and 9 to unlock the respective Artifact dungeon. Each of these special dungeons has five class-specific Artifacts, with a ${pct(G.B.artifactChance)} base chance per Artifact on its assigned boss loot table before Luck. Find a compatible Artifact to unlock its slot; equip one at a time in the main menu. First regular clear unlocks 2× speed for that character.</p></div></div><div class="guide-step"><div class="guide-badge">↻</div><div><b>Return and improve</b><p>End Expedition to apply earned collection and level bonuses. A new run resets dungeon progress and boss heals. Export your save regularly during playtesting.</p></div></div></div>${nav}</section>`;

    // Historical release notes: these describe the shipped defaults, not custom config edits.
    return `<section class="guide-panel">
        <div class="guide-sub">Release history · current build v1.5.1</div>
        <h2>Changelog</h2>
        <p>Playtest updates, newest first. Historical numbers refer to the default balance at the time of each release.</p>
        <div class="stack">
            <div class="guide-panel">
                <h3>v1.5.1 — Field manual update</h3>
                <p>Updated the guide and added this release history. No gameplay or balance changes from the tested v1.5 build.</p>
            </div>
            <div class="guide-panel">
                <h3>v1.5 — Character and progression balance</h3>
                <div class="guide-steps">
                    <div class="guide-step"><div class="guide-badge">DEF</div><div><b>Weaker Defense</b><p>50 DEF now grants 10% base damage reduction instead of 50%.</p></div></div>
                    <div class="guide-step"><div class="guide-badge">AGI</div><div><b>Agility and Luck redesigned</b><p>AGI keeps dodge and attack speed, with separate scaling. Critical chance comes from Luck; crits deal 165% damage.</p></div></div>
                    <div class="guide-step"><div class="guide-badge">5</div><div><b>Five personal affinities</b><p>Warrior: defense; Rogue: dodge; Paladin: HP; Archer: crit; Priest: loot. Shared level buffs are unchanged.</p></div></div>
                    <div class="guide-step"><div class="guide-badge">75</div><div><b>Effective stat limits</b><p>Each cap is the theoretical catalog maximum minus 75 points. The personal 1% collection rule remains unchanged.</p></div></div>
                    <div class="guide-step"><div class="guide-badge">DMG</div><div><b>Slower progression</b><p>Increased enemy HP, moderated enemy damage, retuned weapons and starter stats to reduce early one-shotting and class imbalance.</p></div></div>
                    <div class="guide-step"><div class="guide-badge">✦</div><div><b>Artifact hunting</b><p>Base Artifact chance increased from 19% to 32%. Ordinary drop probabilities and all item identities are preserved.</p></div></div>
                </div>
                <div class="guide-note">40 seeded campaigns in the final balance cleared all 73 dungeons and acquired their own three Artifacts. This is a playtest balance pass, not a guarantee of human completion time. Archer progression, max-level and full-collection timing still need playtesting. See BALANCE-REPORT.md in the complete package for the results.</div>
            </div>
            <div class="guide-panel"><h3>v1.3 — Options and editable package</h3><p>Options → Reset game progress, with destructive confirmation and backup clearing. Readable source files and complete ZIP package.</p></div>
            <div class="guide-panel"><h3>v1.2 — Expedition checkpoints and interface</h3><p>Resume unfinished dungeons during the same expedition; immediate map return; progress and HP bars; new gear dots, equipped tags, remembered gear filters and compatible loot filter. Added editable balance configuration and expanded the guide to five pages.</p></div>
            <div class="guide-panel"><h3>v1.1 — Introduction</h3><p>Added a first-run welcome and gameplay tutorial, reopenable from Help.</p></div>
            <div class="guide-panel"><h3>v1.0 — Initial release</h3><p>Five classes, ten regions, 73 dungeons, 3,000 ordinary items, 15 Artifacts, automatic combat, independent collections, shared level buffs, prestige and local saves.</p></div>
        </div>
        <div class="guide-note"><b>Upgrading from an older balance:</b> End your expedition and export your JSON save before switching files. Import it at the main menu of the new version. Existing main-menu progression is supported with default settings; old combat snapshots may not be compatible.</div>
        ${nav}
    </section>`;
}
function renderModal() {
    app.inert = !!modal;
    document.querySelector('.top').inert = !!modal;
    if (!modal) {
        overlay.innerHTML = '';
        return;
    }
    let c = ch(), kind = modal.kind, body = '';
    if (kind === 'collection' || kind === 'picker')
        body = collectionModal();
    else if (kind === 'account')
        body = `<h2>Account overview</h2><p>Collections are independent. Only actual levels gained provide shared permanent stats.</p><div class="item-list">${state.chars.map(a => `<div class="item"><div style="width:75px">${portrait(a.c)}</div><div class="text"><b>${G.B.classes[a.c].name} · Level ${a.level}</b><div>${a.owned.length}/3015 · Prestige ${a.rank}</div><small>${G.STAT.map((k, i) => `${k} +${fmt(G.B.classes[a.c].bonus[i] * (a.level - 1), 2)}`).join(' · ')}</small></div></div>`).join('')}</div><p>Total ${state.chars.reduce((n, a) => n + a.owned.length, 0)}/15075 discoveries. Global: ${G.STAT.map((k, i) => `${k} +${fmt(G.globalStats(state)[i], 2)}`).join(' · ')}</p>`;
    else if (kind === 'records')
        body = `<h2>Lifetime records</h2><p>Personal kills, clears, fastest simulated time and farthest encounter.</p><table class="statgrid"><thead><tr><th>Dungeon</th><th>Kills</th><th>Clears</th><th>Fastest</th><th>Farthest</th></tr></thead><tbody>${Object.values(G.D).map(d => {
            let r = c.records[d.id] || {};
            return `<tr><td>${d.region + 1}.${d.number} ${esc(d.name)}</td><td>${r.kills || 0}</td><td>${r.clears || 0}</td><td>${r.best != null ? time(r.best) : '—'}</td><td>${r.farthest || 0}</td></tr>`;
        }).join('')}</tbody></table>`;
    else if (kind === 'help')
        body = helpModal();
    else if (kind === 'prestige')
        body = `<h2>Begin a new covenant?</h2><p>This resets ${G.B.classes[c.c].name} only. All ordinary discoveries, equipped ordinary gear and preset loadouts are lost, except the original starter weapon. Current-cycle clears reset. Keep level ${G.B.levelCap}, account bonuses, all Artifacts, equipped Artifact, speed, unlocks, lifetime records and prior prestige history. Enemies gain another 25 percentage points of base HP and damage.</p>${action('confirmPrestige', 'Confirm prestige', 'danger')}`;
    else if (kind === 'options')
        body = `<h2>Options</h2><h3>Save management</h3><p class="muted">Export a JSON backup using the top bar before resetting. The reset affects all five characters and the current browser's local save, not exported JSON files or the balance configuration.</p><hr class="divider"><h3>Reset game progress</h3><p>Start again with level 1 characters, starter equipment and no discoveries beyond their starting weapons.</p>${action('reset', 'Reset game progress', 'danger', !!state.run)}${state.run ? '<p class="notice">End your current expedition before resetting progress.</p>' : ''}`;
    else if (kind === 'reset')
        body = `<h2>Erase all game progress?</h2><p>This permanently resets all five characters: levels, EXP, collections, equipment, presets, Artifacts, unlocks, prestige, lifetime records and settings. The local backup will also be cleared. Your exported files and balance configuration are not changed.</p><p class="notice">This cannot be undone without an exported JSON backup.</p><div class="row">${action('options', 'Cancel')}${action('confirmReset', 'Yes, reset everything', 'danger')}</div>`;
    overlay.innerHTML = `<div class="modalback"><section role="dialog" aria-modal="true" class="modal"><div class="sticky row spread"><span class="eyebrow">Ashen Covenant</span>${action('close', 'Close')}</div>${body}</section></div>`;
    if (kind === 'collection' || kind === 'picker')
        collectionResults();
    overlay.querySelector('[data-act=close]')?.focus();
}
function closeModal() {
    let kind = modal?.kind, slot = modal?.slot;
    modal = null;
    renderModal();
    if (kind === 'options' || kind === 'reset')
        document.querySelector('[data-act=options]')?.focus();
    else if (kind === 'help')
        document.querySelector('[data-act=help]')?.focus();
    else if (kind === 'picker')
        document.querySelector(`[data-act=picker][data-slot="${slot}"]`)?.focus();
}
function exported() {
    let blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url;
    a.download = 'ashen-covenant-save.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
}
// Replace the entire save, including its rollback copy, rather than prestiging one character.
function resetProgress() {
    const fresh = G.fresh();
    fresh.settings.guideSeen = true;
    state = fresh;
    region = 0;
    dungeon = 'r1d1';
    lootClassOnly = false;
    lastBeat = performance.now();
    lastSave = 0;
    lastPaint = 0;
    recovery = false;
    try {
        localStorage.setItem(KEY, JSON.stringify(fresh));
        localStorage.removeItem(KEY + '-backup');
        saveMessage = 'Saved locally';
    }
    catch (error) {
        // Never claim an on-disk reset succeeded if browser storage refused it.
        recovery = true;
        saveMessage = 'Reset in memory only — storage reset incomplete';
        alert('The game was reset in memory, but browser storage could not be fully reset. Old progress may return on reopening. Export the fresh save or clear this game’s site storage.');
    }
    closeModal();
    render();
    openModal('help');
}
function mutate(ok = true) {
    if (ok) {
        save();
        render();
    }
}
document.addEventListener('click', ev => {
    let b = ev.target.closest('button[data-act]');
    if (!b || b.disabled)
        return;
    let a = b.dataset.act, r = state.run, c = ch(), i = +b.dataset.i, id = b.dataset.id;
    switch (a) {
        case 'help':
            openModal('help');
            break;
        case 'export':
            exported();
            break;
        case 'import':
            if (!r)
                document.getElementById('import-file').click();
            break;
        case 'options':
            openModal('options');
            break;
        case 'reset':
            if (!r && modal?.kind === 'options')
                openModal('reset');
            break;
        case 'close':
            closeModal();
            break;
        case 'character':
            if (!r) {
                state.selected = i;
                mutate();
            }
            break;
        case 'collection':
        case 'account':
        case 'records':
            if (!r)
                openModal(a);
            break;
        case 'picker':
            if (!r)
                openModal('picker', b.dataset.slot);
            break;
        case 'equip':
            if (modal?.kind === 'picker' && G.equip(state, modal.slot, id)) {
                closeModal();
                mutate();
            }
            break;
        case 'unequip':
            if (modal?.kind === 'picker' && G.equip(state, modal.slot, null)) {
                closeModal();
                mutate();
            }
            break;
        case 'prev':
            if (modal) {
                modal.page--;
                collectionResults();
            }
            break;
        case 'clearfilters':
            if (modal) {
                modal.filters = defaultFilters(modal.kind);
                modal.page = 0;
                rememberPicker();
                renderModal();
            }
            break;
        case 'nextpage':
            if (modal) {
                modal.page++;
                collectionResults();
            }
            break;
        case 'prevHelp':
            if (modal?.kind === 'help' && modal.page > 0) {
                modal.page--;
                renderModal();
            }
            break;
        case 'nextHelp':
            if (modal?.kind === 'help' && modal.page < GUIDE_PAGES - 1) {
                modal.page++;
                renderModal();
            }
            break;
        case 'presetload':
            if (!r && G.legal(c, c.presets[i].gear)) {
                c.gear = G.clone(c.presets[i].gear);
                for (let [slot, id] of Object.entries(c.gear)) {
                    c.reviewed[slot] ??= [];
                    if (!c.reviewed[slot].includes(id))
                        c.reviewed[slot].push(id);
                }
                mutate();
            }
            break;
        case 'presetsave':
            if (!r) {
                c.presets[i].gear = G.clone(c.gear);
                mutate();
            }
            break;
        case 'prestige':
            if (!r && G.eligible(c))
                openModal(a);
            break;
        case 'confirmPrestige':
            if (G.prestige(state)) {
                closeModal();
                mutate();
            }
            break;
        case 'confirmReset':
            if (!r && modal?.kind === 'reset')
                resetProgress();
            break;
        case 'start':
            if (G.start(state)) {
                region = 0;
                dungeon = 'r1d1';
                lastBeat = performance.now();
                mutate();
            }
            break;
        case 'region':
            if (r?.phase === 'map') {
                region = i;
                dungeon = G.REGIONS[i].dungeons[0];
                render();
            }
            break;
        case 'dungeon':
            if (r?.phase === 'map') {
                dungeon = id;
                render();
            }
            break;
        case 'lootfilter':
            if (r?.phase === 'map') {
                let expanded = [...document.querySelectorAll('details[data-loot-source][open]')].map(e => e.dataset.lootSource);
                lootClassOnly = !lootClassOnly;
                render();
                for (let el of document.querySelectorAll('details[data-loot-source]'))
                    if (expanded.includes(el.dataset.lootSource))
                        el.open = true;
            }
            break;
        case 'enter':
            if (G.enter(state, dungeon)) {
                lastBeat = performance.now();
                mutate();
            }
            break;
        case 'auto':
            if (r && ['fight', 'between'].includes(r.phase)) {
                r.auto = !r.auto;
                state.settings.auto = r.auto;
                mutate();
            }
            break;
        case 'speed1':
        case 'speed2':
            if (r && (a === 'speed1' || c.speed)) {
                r.speed = a === 'speed1' ? 1 : 2;
                state.settings.speed = r.speed;
                mutate();
            }
            break;
        case 'continue':
            mutate(G.next(state));
            break;
        case 'flee':
            mutate(G.flee(state));
            break;
        case 'end':
            mutate(G.end(state));
            break;
        case 'tomap':
            mutate(G.navigate(state, 'map'));
            break;
        case 'tomenu':
            mutate(G.navigate(state, 'menu'));
            break;
    }
});
document.addEventListener('input', ev => {
    let el = ev.target;
    if (el.dataset.filter === 'q' && modal) {
        modal.filters.q = el.value;
        modal.page = 0;
        rememberPicker();
        collectionResults();
    }
    if (el.dataset.preset !== undefined && !state.run) {
        ch().presets[+el.dataset.preset].name = el.value;
        save();
    }
});
document.addEventListener('change', ev => {
    let el = ev.target, k = el.dataset.filter;
    if (k && k !== 'q' && modal) {
        modal.filters[k] = el.value;
        modal.page = 0;
        if (k === 'region') {
            modal.filters.dungeon = '';
            rememberPicker();
            renderModal();
        }
        else {
            rememberPicker();
            collectionResults();
        }
    }
});
document.getElementById('import-file').addEventListener('change', async (ev) => {
    let file = ev.target.files[0];
    ev.target.value = '';
    if (!file || state.run)
        return;
    try {
        let s = JSON.parse(await file.text());
        if (!G.validateSave(s))
            throw Error('Invalid or incompatible save');
        state = normalize(s);
        recovery = false;
        if (s.run?.phase === 'summary')
            s.run.lockUntil = Date.now() + G.B.summaryMs;
        if (s.run?.visit) {
            dungeon = s.run.visit.id;
            region = dng(dungeon).region;
        }
        lastBeat = performance.now();
        closeModal();
        mutate();
    }
    catch (e) {
        alert('Import rejected. Existing progress preserved. ' + e.message);
    }
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal)
        closeModal();
});
function tick() {
    let now = performance.now(), dt = now - lastBeat;
    lastBeat = now;
    let r = state.run;
    if (r && dt > 0 && dt <= G.B.suspensionMs) {
        G.advance(state, dt / 1000 * r.speed, save);
    }
    if (r && now - lastSave > 1000) {
        save();
        lastSave = now;
    }
    let phase = r?.phase || 'menu', enc = r?.enemy?.id || '', lock = !!(r && Date.now() < r.lockUntil);
    if (phase !== lastPhase || enc !== lastEncounter || (phase === 'summary' && lock !== lastLock))
        render();
    else if (now - lastPaint > 100) {
        updateCombat();
        lastPaint = now;
    }
}
window.addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => {
    tick();
    save();
});
setInterval(tick, 80);
render();
save();
if (!state.settings.guideSeen) {
    state.settings.guideSeen = true;
    openModal('help');
    save();
}
