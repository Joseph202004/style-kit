/* Style kits — Health (tracker cards) and Float (soft-shadow studio kit) styles. Extension for kit.js */
(window.KIT_EXT = window.KIT_EXT || []).push(({ add, I, P, av, STYLES, addCat, onInit, $, $$ }) => {

Object.assign(P, {
  chevup: '<path d="m18 15-6-6-6 6"/>',
  fcursor: '<path d="M4.04 4.65a.5.5 0 0 1 .61-.61l15.04 5.8a.5.5 0 0 1-.04.95l-6.4 1.85a1 1 0 0 0-.68.68l-1.85 6.4a.5.5 0 0 1-.95.04z"/>',
  fframe: '<path d="M22 6H2M22 18H2M6 2v20M18 2v20"/>', fsq: '<rect x="4" y="4" width="16" height="16" rx="3"/>', fcircle: '<circle cx="12" cy="12" r="9"/>',
  fpen: '<path d="M15.71 21.29a1 1 0 0 1-1.42 0l-1.58-1.58a1 1 0 0 1 0-1.42l5.58-5.58a1 1 0 0 1 1.42 0l1.58 1.58a1 1 0 0 1 0 1.42z"/><path d="m18 13-1.38-6.88a1 1 0 0 0-.73-.79L3.24 2.04a1 1 0 0 0-1.2 1.2l3.3 12.65a1 1 0 0 0 .78.73L13 18M2.3 2.3l7.29 7.29"/><circle cx="11" cy="11" r="2"/>',
  ftype: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>', fimg: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  falc: '<path d="M21 6H3M17 12H7M19 18H5"/>', falr: '<path d="M21 6H3M21 12H9M21 18H7"/>', fall: '<path d="M21 6H3M15 12H3M17 18H3"/>',
  fmenu: '<path d="M4 7h16M4 12h16M4 17h10"/>', fplus: '<path d="M5 12h14M12 5v14"/>', fminus: '<path d="M5 12h14"/>',
  feye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
  fhash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>', fpara: '<path d="M13 4v16M17 4v16M19 4H9.5a4.5 4.5 0 0 0 0 9H13"/>',
  fchat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>', fmove: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
});

STYLES.push(
  { id: 'health', name: 'Health', desc: 'Tracker cards: white 28px cards around grey panels, lavender, pink, sky and lime marks, black chart cards.', font: 'Plus Jakarta Sans', radius: '28 / 16', sw: ['#e9e9eb', '#a993f7', '#f4a6c8', '#d3f26a'] },
  { id: 'float', name: 'Float', desc: 'Soft white objects on pale grey with very large diffuse shadows, black controls, round everything.', font: 'Geist', radius: '26 / 14', sw: ['#eeeef1', '#ffffff', '#121214', '#ff7a45'] },
);
addCat('health', 'Tracker cards');
addCat('studio', 'Studio');

/* ===================== HEALTH ===================== */
const DL = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const card = (emoji, title, sub, inner) => `<div class="h-card"><div class="h-head"><span class="h-ico">${emoji}</span><div><b>${title}</b><span>${sub}</span></div><button class="h-fold" data-h-fold aria-label="Collapse">${I('chevup')}</button></div><div class="h-in">${inner}</div></div>`;
const GOALS = [100, 100, 55, 100, 30, 100, 0];
const goalsInner = g => { const n = g.filter(v => v >= 100).length; return `<div class="h-row"><span>Shipped</span><b>${n}/7</b></div><div class="h-bar"><i style="--w:${n / 7 * 100}%"></i></div><div class="h-days">${g.map((p, i) => `<button class="h-day" data-h-goal="${i}" aria-label="Day ${i + 1}: ${p}%"><span class="h-o" style="--p:${p}"></span>${DL[i]}</button>`).join('')}</div>`; };
add('h-goals', 'health', 'Release goals', `<div data-h-goals>${card('🎯', 'Release Goals', 'Last 7 days', goalsInner(GOALS))}</div>`);
add('h-period', 'health', 'Trial cycle', card('⏳', 'Trial Cycle', 'Fernwood · last 7 days', `
  <div class="h-row"><span>Trial day</span><b>3 of 14</b></div><div class="h-bar"><i style="--w:${3 / 14 * 100}%;--hc:var(--c2)"></i></div>
  <div class="h-days">${['on', 'on', 'on', 'lt', '', '', ''].map((c, i) => `<span class="h-day"><span class="h-pd ${c}"></span>${DL[i]}</span>`).join('')}</div>
  <div class="h-legend"><span><i style="background:var(--c2)"></i>Active</span><span><i style="background:color-mix(in srgb,var(--c2) 45%,transparent)"></i>Light use</span><span>Converts in 11 days</span></div>`));
const HYD = [80, 100, 64, 92, 100, 48, 72];
add('h-hydration', 'health', 'Error budget', card('🧯', 'Error Budget', 'Last 7 days', `
  <div class="h-row"><span>Budget used</span><b data-h-hyd-avg>79%</b></div>
  <div class="h-days" data-h-hyd>${HYD.map((p, i) => `<button class="h-day" data-h-water><span class="h-o" style="--p:${p};--hc:var(--c3)"></span>${DL[i]}</button>`).join('')}</div>
  <span class="k-hint" style="font-size:12px">Tap a day to log an incident.</span>`));
add('h-sleep', 'health', 'Maintenance window', card('🌙', 'Maintenance Window', 'Last night', `
  <div class="h-row"><span>Window length</span><b>7h 48m</b></div>
  <div class="h-sleep">${[[4, 9], [22, 14], [47, 8], [63, 11], [84, 6]].map(([l, w]) => `<span class="dp" style="left:${l}%;width:${w}%"></span>`).join('')}${[18, 39, 58, 79].map(l => `<span class="tk" style="left:${l}%"></span>`).join('')}</div>
  <div class="h-row" style="font-size:12px;margin-top:-6px"><span>10.00pm</span><span>6.30am</span></div>
  <div class="h-legend"><span><i style="background:var(--c1)"></i>Migrations · 2h 06m</span><span><i style="background:var(--c3)"></i>Idle</span><span><i style="background:var(--fg)"></i>Alerts · 4</span></div>`));
const HR = [62, 70, 78, 74, 40, 36, 66, 82, 88, 76, 70, 44, 38, 60, 74, 90, 84, 72, 46, 42, 64, 80, 86, 78, 68, 50, 44, 70];
add('h-heart', 'health', 'API latency', card('⚡', 'API Latency', 'Today', `
  <div class="h-row"><span>p95 range</span><b data-h-bpm>72–90 ms</b></div>
  <div class="h-hr">${HR.map(v => `<i class="${v < 50 ? 'lo' : ''}" style="--h:${v}%" data-h-hr="${Math.round(52 + v * .42)}"></i>`).join('')}</div>
  <div class="h-legend"><span><i style="background:var(--c2)"></i>Peak traffic</span><span><i style="background:var(--c4)"></i>Quiet periods</span></div>`));
add('h-target', 'health', 'Weekly target', card('📈', 'Your weekly target', 'Mon – Sun', `
  <div class="h-row"><span>Activated accounts</span><b>112 / 150</b></div><div class="h-bar"><i style="--w:74.6%;--hc:var(--c4)"></i></div>
  <div class="h-callout" style="--ax:72%">Accounts that finish onboarding in week one renew twice as often. 38 to go.</div>`));

const STEPS = [40, 30, 22, 18, 20, 60, 180, 420, 520, 380, 300, 340, 460, 380, 300, 360, 520, 640, 480, 360, 240, 160, 90, 50];
const WO = {
  Day: [[0, 0, 0, 0, 0, 0, 12, 34, 20, 4, 0, 0, 8, 0, 0, 0, 22, 40, 18, 6, 0, 0, 0, 0], '48', 'MIN', h => `${String(h % 12 || 12).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`],
  Week: [[44, 62, 30, 75, 50, 88, 22], '5h 12m', '', i => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i]],
  Month: [[38, 52, 44, 60, 48, 70, 66, 40, 58, 74, 62, 80, 56, 50, 64, 72, 46, 60, 78, 84, 58, 62, 70, 52, 66, 76, 60, 54, 68, 72], '21h', '', i => `Nov ${i + 1}`],
  Year: [[180, 210, 240, 200, 260, 300, 280, 310, 270, 290, 320, 250], '248h', '', i => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]],
};
const hourLbl = h => `${String(h % 12 || 12).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
const pts = d => { const mx = Math.max(...d) || 1; return d.map((v, i) => [i * 300 / (d.length - 1), 104 - (v / mx) * 92]); };
const smooth = p => p.reduce((s, [x, y], i) => { if (!i) return `M${x},${y}`; const [px, py] = p[i - 1], cx = (px + x) / 2; return s + ` C${cx},${py} ${cx},${y} ${x},${y}`; }, '');
const chart = (d, at) => { const p = pts(d), ln = smooth(p), x = at / (d.length - 1) * 100; return `
  <svg class="a" viewBox="0 0 300 112" preserveAspectRatio="none" aria-hidden="true"><path class="fill" d="${ln} L300,112 L0,112 Z"/><path class="ln" d="${ln}"/></svg>
  <svg class="b" viewBox="0 0 300 112" preserveAspectRatio="none" aria-hidden="true"><path class="ln2" d="${ln}"/></svg>
  <span class="cur" style="--y:${p[at][1] / 112 * 100}%"></span><span class="pill"></span><span class="h-ruler"></span>`; };
const chartEl = (d, at, lbl) => `<div class="h-chart" data-h-chart data-v="${d.join(',')}" data-l="${lbl}" style="--x:${at / (d.length - 1) * 100}%">${chart(d, at)}</div>`;
add('h-steps', 'health', 'Daily average · dark', `<div class="h-dark">
  <div class="h-head"><span class="h-ico">📊</span><div><b>Daily Average</b><span class="lbl">Drag across the chart</span></div></div>
  <div class="num">5,093<small>REQUESTS / MIN</small></div>
  ${chartEl(STEPS, 7, 'hour')}</div>`);
add('h-workout', 'health', 'Build stats · dark', `<div class="h-dark" data-h-wo>
  <div class="h-head"><span class="h-ico">🛠️</span><div><b>Build Stats</b><span class="lbl">CI minutes</span></div></div>
  <div class="h-pills">${Object.keys(WO).map((k, i) => `<button class="${i ? '' : 'on'}" data-h-wo-t="${k}">${k}</button>`).join('')}</div>
  <div class="num" data-h-wo-n>${WO.Day[1]}<small>${WO.Day[2]}</small></div>
  <div data-h-wo-c>${chartEl(WO.Day[0], 17, 'Day')}</div></div>`);

function setChart(el, x) {
  const v = el.dataset.v.split(',').map(Number), n = v.length - 1, i = Math.max(0, Math.min(n, Math.round(x * n)));
  const p = pts(v)[i], l = el.dataset.l;
  el.style.setProperty('--x', (i / n * 100) + '%');
  $('.cur', el).style.setProperty('--y', (p[1] / 112 * 100) + '%');
  $('.pill', el).textContent = l === 'hour' ? `${hourLbl(i)} · ${v[i]}` : l === 'Day' ? `${hourLbl(i)} · ${v[i]}m` : `${WO[l][3](i)} · ${v[i]}m`;
}

/* ===================== FLOAT / STUDIO ===================== */
const TOOLS = [['move', 'fcursor', 'Move'], ['frame', 'fframe', 'Frame'], ['square', 'fsq', 'Rectangle'], ['circle', 'fcircle', 'Ellipse'], ['pen', 'fpen', 'Pen'], ['text', 'ftype', 'Text'], ['image', 'fimg', 'Image']];
add('f-rail', 'studio', 'Tool rail', `<div class="f-railwrap" data-f-rail>
  <div class="f-obj f-rail"><span class="f-logo">lu.</span>${TOOLS.map(([k, ic, t], i) => `<button class="f-tool ${i === 3 ? 'on' : ''}" data-f-tool="${k}" title="${t}" aria-label="${t}">${I(ic)}</button>`).join('')}</div>
  <div class="f-obj f-board"><span class="hint">Tool · <b data-f-tn>Ellipse</b></span><span class="f-shape" data-k="circle">${''}</span><span class="hint">Press 1–7 to switch</span></div></div>`);
add('f-post', 'studio', 'Post card', `<div class="f-obj f-post">
  <div class="f-art"><i class="ln"></i><i class="sun"></i><i class="arch"></i><i class="blk"></i></div>
  <div style="padding:2px 8px 0"><b style="font-size:17px;font-weight:600;letter-spacing:-.02em">Pricing page — hero study</b><div class="k-hint" style="margin-top:3px">Three layouts for the new plan picker, round three.</div></div>
  <div class="k-between" style="padding:0 4px 4px"><span class="k-row" style="gap:6px"><span class="f-chip">${I('calendar')}12 Dec</span><button class="f-chip" data-f-cm>${I('fchat')}<span>8</span> comments</button></span><span class="f-stack">${av('MC', 28)}${av('TR', 200)}${av('AO', 140)}</span></div></div>`);
add('f-invite', 'studio', 'Invite popover · dark', `<div class="f-dark" data-f-inv style="max-width:320px">
  <div class="k-row" style="gap:10px;align-items:flex-start">${av('HI', 330)}<div><b style="font-weight:600;font-size:14px">Hana invited you</b><div class="mut">to edit “Lumen · Pricing page”</div></div></div>
  <div class="k-row" style="margin-top:14px;gap:8px" data-f-inv-a><button class="f-wbtn" data-f-acc>Accept</button><button class="f-wbtn gh" data-f-dec>Decline</button></div></div>`);
const ITEMS = [['H', 'Heading', 'Large section title', '⌘1'], ['¶', 'Paragraph', 'Body text', '⌘2'], ['Aa', 'Typography', 'Text styles and scale', '⌘3'], ['img', 'Images', 'Upload or embed', '⌘4'], ['—', 'Divider', 'Thin rule between blocks', '⌘5']];
add('f-search-list', 'studio', 'Insert list', `<div class="f-obj f-list" data-f-list>
  <label class="f-sin">${I('search')}<input placeholder="Search blocks" data-f-q></label>
  ${ITEMS.map(([g, t, s, k], i) => `<button class="f-it ${i ? '' : 'on'}" data-f-it="${t.toLowerCase()}"><span class="g">${g === 'img' ? I('fimg') : g}</span><span>${t}<small>${s}</small></span><kbd>${k}</kbd></button>`).join('')}
  <div class="k-hint" data-f-none hidden style="padding:12px">No block by that name.</div></div>`);
const SW = [['Primary', 'var(--c1)', '#121214'], ['Secondary', 'var(--c2)', '#FF7A45'], ['Tertiary', 'var(--c3)', '#7F8CFF']];
add('f-styles', 'studio', 'Styles', `<div class="f-obj" style="padding:10px" data-f-styles>
  <div class="k-between" style="padding:6px 8px 8px"><b style="font-size:16px;font-weight:600">Styles</b><button class="f-chip">${I('fplus')}New</button></div>
  ${SW.map(([n, c, h], i) => `<button class="f-sw ${i ? '' : 'on'}" style="--sw:${c}"><span class="f-ring"></span><span>${n}<small>${h}</small></span>${I('check')}</button>`).join('')}</div>`);
add('f-stock', 'studio', 'Colour token', `<div class="f-obj" style="padding:10px;display:flex;flex-direction:column;gap:12px" data-f-stock>
  <div class="f-swatch" style="--sw:#000000" data-f-sw></div>
  <div class="k-between" style="padding:0 6px 4px"><span><b style="font-weight:600;font-size:15px">Stock</b> <span class="k-hint" style="font-family:var(--mono)" data-f-hex>#000</span></span><span class="k-row" style="gap:6px"><input class="f-num" value="100" data-f-op aria-label="Opacity">%<button class="f-ib" data-f-eye aria-label="Toggle visibility">${I('feye')}</button></span></div></div>`);
const CG = ['#121214', '#ff7a45', '#7f8cff', '#ffd166', '#2fbf71', '#ff5d8f', '#f4f4f6', '#8d8d95', '#3a3a40', '#b3e5ff', '#ffe3d6', '#d9d2ff'];
add('f-colors', 'studio', 'Colour styles · dark', `<div class="f-dark" style="max-width:300px;display:flex;flex-direction:column;gap:12px" data-f-colors>
  <div class="k-between"><b style="font-weight:600;font-size:14px">Color Styles</b><span class="f-dots"><i></i><i></i><i></i></span></div>
  <div class="f-cgrid">${CG.map((c, i) => `<button style="--sw:${c}" data-c="${c}" class="${i === 1 ? 'on' : ''}" aria-label="${c}"></button>`).join('')}</div>
  <div class="k-between mut"><span data-f-cv>#FF7A45</span><span>12 styles</span></div></div>`);
const ROLES = ['Can edit', 'Can comment', 'Can view'];
add('f-team', 'studio', 'Team invite pill', `<div data-f-team style="min-height:230px">
  <button class="f-pill" data-f-tp><span class="f-stack">${av('MC', 28)}${av('JP', 60)}${av('AO', 140)}</span><span>Team Invite · <span data-f-role>Can edit</span></span><span class="tail">${I('down')}</span></button>
  <div class="f-dark f-menu" data-f-menu>${ROLES.map((r, i) => `<button class="${i ? '' : 'on'}" data-f-r>${r}${I('check')}</button>`).join('')}<hr><button data-f-r="copy">Copy invite link</button></div></div>`);
add('f-searchbar', 'studio', 'Search bar', `<div class="f-obj f-search" data-f-sb>${I('search')}<input placeholder="Search files, issues, people" value="pricing" aria-label="Search"><button class="f-bbtn" data-f-go>Search</button></div><div class="k-hint" style="margin:12px 0 0 20px" data-f-res></div>`);
const FONTS = ['Geist', 'Inter', 'Bricolage Grotesque', 'Plus Jakarta Sans'];
add('f-type', 'studio', 'Typography toolbar', `<div class="k-stack" style="gap:12px" data-f-type>
  <div class="f-obj f-bar"><button class="f-seg" data-f-font>${I('ftype')}<span>Geist</span>${I('down')}</button><span class="sep"></span><button class="f-ib" data-f-sz="-2" aria-label="Smaller">${I('fminus')}</button><span class="f-seg" style="cursor:default;min-width:58px;justify-content:center" data-f-szv>28px</span><button class="f-ib" data-f-sz="2" aria-label="Larger">${I('fplus')}</button><span class="sep"></span>${[['left', 'fall'], ['center', 'falc'], ['right', 'falr']].map(([a, ic], i) => `<button class="f-ib ${i ? '' : 'on'}" data-f-al="${a}" aria-label="Align ${a}">${I(ic)}</button>`).join('')}</div>
  <div class="f-obj f-sample" contenteditable="true" spellcheck="false">Ship the new plan picker by Friday.</div></div>`);
const PEOPLE = [['Mira Castell', 'mira@lumen.app', 'MC', 28, 'Owner'], ['Tomás Reyes', 'tomas@lumen.app', 'TR', 200, 'Can edit'], ['Ade Okafor', 'ade@lumen.app', 'AO', 140, 'Can view'], ['Hana Ishida', 'hana@lumen.app', 'HI', 330, 'Can edit']];
add('f-share', 'studio', 'Share with teams', `<div class="f-obj" style="padding:14px 14px 10px" data-f-share>
  <div class="k-between" style="padding:2px 4px 8px"><b style="font-size:16px;font-weight:600">Share with teams</b><span class="f-stack">${PEOPLE.map(p => av(p[2], p[3])).join('')}</span></div>
  ${PEOPLE.map(([n, m, i, h, r]) => `<div class="f-person">${av(i, h)}<div><b>${n}</b><span>${m}</span></div><button class="f-chip ${r === 'Owner' ? 'on' : ''}" ${r === 'Owner' ? 'disabled' : 'data-f-cycle'}>${r}</button></div>`).join('')}
  <div class="f-sin" style="margin:8px 0 0">${I('link')}<input value="lumen.app/s/pricing" readonly aria-label="Share link"><button class="f-bbtn" style="height:32px;padding:0 14px;font-size:12.5px" data-f-copy>Copy</button></div></div>`);
add('f-bell', 'studio', 'Bell + menu', `<div data-f-bellw style="min-height:250px">
  <div class="k-row" style="gap:12px"><button class="f-bell" data-f-bell aria-label="Notifications">${I('bell')}<b></b></button><button class="f-round" aria-label="Menu">${I('fmenu')}</button><button class="f-pill" style="padding:0 20px">Saved · 2m ago</button></div>
  <div class="f-dark f-menu" data-f-notes style="width:290px;padding:8px">
    ${[['TR', 200, 'Tomás commented on LUM-201', '“Can the CTA sit above the fold?”'], ['HI', 330, 'Hana shared Pricing page', 'Lumen · version 3'], ['AO', 140, 'Ade resolved 3 comments', 'Hero study']].map(([i, h, a, b]) => `<div class="f-note">${av(i, h)}<div><b style="font-weight:600">${a}</b><div class="mut">${b}</div></div></div>`).join('')}</div></div>`);

/* ===================== behaviour ===================== */
onInit(root => {
  $$('[data-h-chart]', root).forEach(el => setChart(el, parseFloat(el.style.getPropertyValue('--x')) / 100));
});
document.addEventListener('click', e => {
  const t = e.target;
  const fold = t.closest('[data-h-fold]'); if (fold) fold.closest('.h-card').classList.toggle('shut');
  const g = t.closest('[data-h-goal]'); if (g) { const w = g.closest('[data-h-goals]'), vals = $$('[data-h-goal] .h-o', w).map(o => +o.style.getPropertyValue('--p')); vals[+g.dataset.hGoal] = vals[+g.dataset.hGoal] >= 100 ? 0 : 100; $('.h-in', w).innerHTML = goalsInner(vals); }
  const wa = t.closest('[data-h-water]'); if (wa) { const o = $('.h-o', wa); o.style.setProperty('--p', Math.min(100, +o.style.getPropertyValue('--p') + 10)); const all = $$('.h-o', wa.parentElement).map(x => +x.style.getPropertyValue('--p')); $('[data-h-hyd-avg]', wa.closest('.h-in')).textContent = `${Math.round(all.reduce((a, b) => a + b, 0) / 7)}%`; }
  const wt = t.closest('[data-h-wo-t]'); if (wt) { const w = wt.closest('[data-h-wo]'), k = wt.dataset.hWoT, [d, n, u] = WO[k]; $$('[data-h-wo-t]', w).forEach(b => b.classList.toggle('on', b === wt)); $('[data-h-wo-n]', w).innerHTML = `${n}<small>${u}</small>`; $('[data-h-wo-c]', w).innerHTML = chartEl(d, Math.round(d.length * .6), k); setChart($('[data-h-chart]', w), .6); }
  const tl = t.closest('[data-f-tool]'); if (tl) pickTool(tl);
  const inv = t.closest('[data-f-acc], [data-f-dec]'); if (inv) $('[data-f-inv-a]', inv.closest('[data-f-inv]')).innerHTML = `<span class="mut">${inv.matches('[data-f-acc]') ? '✓ You can now edit the sheets.' : 'Declined. Hana will be told.'}</span>`;
  const cm = t.closest('[data-f-cm]'); if (cm) { cm.classList.toggle('on'); const s = $('span', cm); s.textContent = +s.textContent + (cm.classList.contains('on') ? 1 : -1); }
  const it = t.closest('[data-f-it]'); if (it) $$('[data-f-it]', it.parentElement).forEach(b => b.classList.toggle('on', b === it));
  const sw = t.closest('.f-sw'); if (sw) $$('.f-sw', sw.parentElement).forEach(b => b.classList.toggle('on', b === sw));
  const eye = t.closest('[data-f-eye]'); if (eye) { const s = $('[data-f-sw]', eye.closest('[data-f-stock]')); s.style.opacity = s.style.opacity === '0.15' ? '' : '0.15'; eye.classList.toggle('on'); }
  const cg = t.closest('.f-cgrid button'); if (cg) { const w = cg.closest('[data-f-colors]'); $$('.f-cgrid button', w).forEach(b => b.classList.toggle('on', b === cg)); $('[data-f-cv]', w).textContent = cg.dataset.c.toUpperCase(); }
  const tp = t.closest('[data-f-tp]'); if (tp) { tp.classList.toggle('open'); $('[data-f-menu]', tp.parentElement).classList.toggle('open'); }
  const r = t.closest('[data-f-r]'); if (r) { const w = r.closest('[data-f-team]'); if (r.dataset.fR !== 'copy') { $$('[data-f-r]', w).forEach(b => b.classList.toggle('on', b === r)); $('[data-f-role]', w).textContent = r.textContent; } else r.firstChild.textContent = 'Link copied'; $('[data-f-tp]', w).classList.remove('open'); $('[data-f-menu]', w).classList.remove('open'); }
  const go = t.closest('[data-f-go]'); if (go && !go.disabled) { const res = go.parentElement.nextElementSibling; go.disabled = true; go.innerHTML = '<span class="f-spin"></span>Searching'; res.textContent = ''; setTimeout(() => { go.disabled = false; go.textContent = 'Search'; res.textContent = '3 results · LUM-310, pricing.fig and the hero study'; }, 1300); }
  const fz = t.closest('[data-f-sz]'); if (fz) { const w = fz.closest('[data-f-type]'), sm = $('.f-sample', w), cur = parseInt(getComputedStyle(sm).getPropertyValue('--fs')) || 28, nx = Math.max(14, Math.min(48, cur + +fz.dataset.fSz)); sm.style.setProperty('--fs', nx + 'px'); $('[data-f-szv]', w).textContent = nx + 'px'; }
  const fa = t.closest('[data-f-al]'); if (fa) { const w = fa.closest('[data-f-type]'); $$('[data-f-al]', w).forEach(b => b.classList.toggle('on', b === fa)); $('.f-sample', w).style.setProperty('--fa', fa.dataset.fAl); }
  const ff = t.closest('[data-f-font]'); if (ff) { const s = $('span', ff), nx = FONTS[(FONTS.indexOf(s.textContent) + 1) % FONTS.length]; s.textContent = nx; $('.f-sample', ff.closest('[data-f-type]')).style.setProperty('--fs-font', `'${nx}'`); }
  const cy = t.closest('[data-f-cycle]'); if (cy) cy.textContent = ROLES[(ROLES.indexOf(cy.textContent) + 1) % ROLES.length];
  const cp = t.closest('[data-f-copy]'); if (cp) { cp.textContent = 'Copied'; setTimeout(() => cp.textContent = 'Copy', 1400); }
  const bl = t.closest('[data-f-bell]'); if (bl) { bl.classList.remove('ring'); void bl.offsetWidth; bl.classList.add('ring'); const b = $('b', bl); if (b) b.remove(); $('[data-f-notes]', bl.closest('[data-f-bellw]')).classList.toggle('open'); }
});
function pickTool(tl) { const w = tl.closest('[data-f-rail]'); $$('[data-f-tool]', w).forEach(b => b.classList.toggle('on', b === tl)); $('[data-f-tn]', w).textContent = tl.title; const s = $('.f-shape', w); s.dataset.k = tl.dataset.fTool; s.textContent = tl.dataset.fTool === 'text' ? 'Aa' : ''; }
document.addEventListener('keydown', e => {
  const w = e.target.closest?.('[data-f-rail]') || null; if (!w || !/^[1-7]$/.test(e.key)) return;
  pickTool($$('[data-f-tool]', w)[+e.key - 1]);
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.matches('[data-f-q]')) { const w = t.closest('[data-f-list]'), q = t.value.trim().toLowerCase(); let n = 0; $$('[data-f-it]', w).forEach(b => { const ok = b.dataset.fIt.includes(q); b.hidden = !ok; n += ok; }); $('[data-f-none]', w).hidden = !!n; }
  if (t.matches('[data-f-op]')) { const v = Math.max(0, Math.min(100, +t.value || 0)); $('[data-f-sw]', t.closest('[data-f-stock]')).style.opacity = v / 100; }
});
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('[data-h-chart]'); if (!el) return;
  const move = ev => { const r = el.getBoundingClientRect(); setChart(el, (ev.clientX - r.left) / r.width); };
  move(e); el.setPointerCapture(e.pointerId);
  const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', up);
});
document.addEventListener('pointermove', e => { if (e.buttons) return; const el = e.target.closest?.('[data-h-chart]'); if (el) { const r = el.getBoundingClientRect(); setChart(el, (e.clientX - r.left) / r.width); } });
});
