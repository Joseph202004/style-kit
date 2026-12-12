/* Style kits — Ops style: enterprise operations app with named agents (extension for kit.js) */
(window.KIT_EXT = window.KIT_EXT || []).push(({ add, I, P, STYLES, addCat, onInit, $, $$ }) => {

Object.assign(P, {
  updown: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>', zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>', left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', up: '<path d="m5 12 7-7 7 7M12 19V5"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 8.38A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
  send: '<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.03.94l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
  grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
  pip: '<rect x="2" y="4" width="20" height="16" rx="2"/><rect x="12" y="12" width="7" height="5" rx="1"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
  branch: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6M18 15V9a3 3 0 0 0-3-3H9"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>', cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>', gauge: '<path d="m12 14 4-4M3.34 19a10 10 0 1 1 17.32 0"/>',
  store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4M2 7h20M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  pin: '<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
  zoomin: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>', zoomout: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M8 11h6"/>',
  dish: '<path d="M3 11h18M5 11a7 7 0 0 0 14 0M12 4v3"/>', receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11"/>',
  shieldc: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>', bars: '<path d="M3 3v18h18"/><path d="M8 17v-3M13 17V9M18 17v-6"/>',
  alertc: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
});
const SP = I('sparkles', 'o-spark');
const orb = (a, s) => `<span class="o-orb ${a}"${s ? ` style="--s:${s}px"` : ''}></span>`;
const mascot = (m = 72, a = '') => `<span class="o-mascot" style="--m:${m}px${a ? `;--oc:${a}` : ''}"><span class="arm l"></span><span class="arm r"></span><span class="o-orb"></span><span class="eyes"><i></i><i></i></span><span class="ft l"></span><span class="ft r"></span></span>`;
const inf = I('info', 'o-inf');
const sel = t => `<span class="o-sel"><span>${t}</span>${I('down')}</span>`;

STYLES.push({ id: 'ops', name: 'Ops', desc: 'Operations software with named agents: grey page, white cards, lavender agent panels, violet insight text.', font: 'Inter', radius: '12 / 8', sw: ['#ebebed', '#f3effd', '#6b4fd6', '#2a2624'] });
addCat('ops', 'Operations');

/* ---------- app shell: three action centres ---------- */
const lnk = (id, sub) => `<a class="o-link">${id}</a><span class="o-sub">${sub}</span>`;
const units = n => `${n.toLocaleString('en-US')}<span class="o-sub">seats</span>`;
const when = (d, s, w = '') => `${d}<span class="o-sub ${w}">${s}</span>`;
const linked = (id, dir) => `<a class="o-link" style="display:inline-flex;align-items:center;gap:3px">${id}${I('external')}</a>${dir ? `<span class="o-sub">${dir}</span>` : ''}`;
const dots = (d, l) => `<span class="o-dots">${d.split('').map(c => `<i class="${c === 'g' ? 'g' : c === 'r' ? 'r' : ''}"></i>`).join('')}</span><span class="o-sub" style="color:var(--fg);font-size:12px">${l}</span>`;
const chip = (ic, t, cls = '') => `<span class="o-chip ${cls}">${I(ic)}${t}</span>`;
const act = (t, ic) => `<button class="o-btn" data-o-act>${ic ? I(ic) : ''}${t}</button>`;
const ins = t => `<span class="o-insight">${t}</span>`;
const VIEWS = {
  logistics: {
    icon: 'truck', crumb: 'Renewals', agent: 'tova', name: 'Tova', me: 'TB', title: 'Renewals action center',
    persona: 'Terrence · Account Manager — Trial → Renewal · Mid-market · United States · All plans',
    kpis: [['ARR at risk ' + inf, '<sup>$</sup>612K', '6 open · 2 saved'], ['Usage drop', '3', '$311K exposed · seats idle 30 days'], ['Discount drift ' + inf, '2', '$296K exposed · below the approved floor']],
    panel: 'Renewal review', search: 'Search by account or plan', tabs: [['Action center', 6], ['Renewed &amp; churned', 2]],
    head: ['#', `Renewal ${I('down')}`, `Plan / Term ${I('updown')}`, 'Seats', 'Renews', 'Linked deal', 'Health', `${SP} Tova Insight`, 'Cost to serve', `${SP} Action`],
    rows: [
      ['RN-70398', [lnk('RN-70398', '$88,400'), chip('layers', 'Pro · Annual'), units(1536), when('6 Sep', 'in 25 days'), linked('D-4463', 'Expansion'), dots('ggr_', 'At risk'), ins('Champion left last month · confirm the new owner'), '—', act('Confirm owner', 'phone')], 0],
      ['RN-70455', [lnk('RN-70455', '$198,200'), chip('globe', 'Scale · Multi-year', 'blue'), units(2016), when('13 Aug', 'tomorrow'), linked('D-4488', 'New'), dots('ggg_', 'Healthy'), ins('Annual beats monthly by $2K on real cost · send quote'), '—', act('Send quote')], 0],
      ['RN-70412', [lnk('RN-70412', '$118,600'), chip('layers', 'Pro · Annual'), units(2304), when('12 Aug', 'today', 'warn'), linked('D-4390', 'Expansion'), dots('ggr_', 'At risk'), ins('3 admins disagree on seat count · reconcile seats'), '—', act('Reconcile seats')], 0],
      ['RN-70460', [lnk('RN-70460', '$104,200'), chip('layers', 'Pro · Monthly'), units(2112), when('12 Aug', 'today', 'warn'), linked('D-4436', 'Expansion'), dots('ggr_', 'At risk'), ins('Usage fell 40% · customer warned early, offer success plan'), '—', act('Offer success plan')], 0],
      ['RN-70471', [lnk('RN-70471', '$97,580'), chip('layers', 'Pro · Monthly'), units(1968), when('12 Aug', 'today', 'warn'), linked('D-4402', 'Expansion'), dots('gggg', 'Renewed'), ins('Co-terming the sister workspace saves $4K · merge terms'), '—', act('Merge terms')], 0],
      ['RN-70402', [lnk('RN-70402', '$4,740'), chip('layers', 'Pro · Annual'), units(48), when('8 Aug', '4 days ago', 'warn'), linked('D-4463', 'Expansion'), dots('gggg', 'Renewed'), ins('48 seats idle for 90 days · right-size before renewal'), '—', act('Right-size')], 0],
      ['RN-70388', [lnk('RN-70388', '$61,900'), chip('layers', 'Pro · Annual'), units(1200), when('9 Aug', 'on time'), linked('D-4381', 'Expansion'), dots('gggg', 'Renewed'), ins('Renewed by admin · no action'), '—', act('Close')], 1],
      ['RN-70391', [lnk('RN-70391', '$73,050'), chip('globe', 'Scale · Multi-year', 'blue'), units(1440), when('14 Aug', 'in 2 days'), linked('D-4479', 'New'), dots('ggg_', 'In review'), ins('On track · security review passed'), '—', act('Track')], 1],
    ],
  },
  service: {
    icon: 'grid', crumb: 'Support', agent: 'christy', name: 'Christy', me: 'DO', title: 'Support action center',
    persona: 'Daniela · Support Lead — Ticket → Resolved · All plans · United States',
    kpis: [['ARR at risk ' + inf, '<sup>$</sup>297K', '5 open · 2 settled'], ['Escalations', '3', '$292K exposed · an SLA date moved'], ['Refunds &amp; credits', '2', '$5K exposed · a credit to settle']],
    panel: 'Action center', search: 'Search by ticket, credit or account', tabs: [['Tickets', 3], ['Credits', 2]],
    head: ['#', `Ticket ${I('down')}`, `Account ${I('updown')}`, 'Seats', 'SLA due', 'Linked invoice', 'Status', `${SP} Christy Insight`, 'Cost to serve', `${SP} Action`],
    rows: [
      ['T-4463', [lnk('T-4463', '$88,400'), chip('store', 'Fernwood', 'blue'), units(1536), when('6 Sep', 'was 15 Aug', 'warn'), linked('INV-4463'), dots('gr__', 'Open'), ins('Confirm workaround for LUM-310 to save 4 days'), '—', act('Confirm workaround', 'phone')], 0],
      ['T-4471', [lnk('T-4471', '$142,800'), chip('store', 'Kite &amp; Co', 'blue'), units(2880), when('19 Aug', 'was 9 Aug', 'warn'), linked('INV-4471'), dots('gr__', 'Open'), ins('Fix slipped 10 days · account chose to wait, re-promise'), '—', act('Re-promise 29 Aug')], 0],
      ['T-4488', [lnk('T-4488', '$61,200'), chip('store', 'Northwind Labs', 'blue'), units(1008), when('22 Aug', 'in 10 days'), linked('INV-4488'), dots('gr__', 'Open'), ins('Workaround accepted · go-live date holds, confirm it'), '—', act('Confirm workaround', 'phone')], 0],
      ['CR-2207', [lnk('CR-2207', '$4,120'), chip('store', 'Kite &amp; Co', 'blue'), units(12), when('2 Aug', 'reported'), linked('INV-4402'), dots('gg__', 'Open'), ins('12 seats billed twice · refund the difference'), '—', act('Issue credit')], 1],
      ['CR-2211', [lnk('CR-2211', '$880'), chip('store', 'Fernwood', 'blue'), units(4), when('7 Aug', 'reported'), linked('INV-4436'), dots('ggg_', 'Credit sent'), ins('Credit note issued · confirm with account'), '—', act('Settle')], 1],
    ],
  },
  buying: {
    icon: 'bars', crumb: 'Billing', agent: 'mercer', name: 'Mercer', me: 'MW', title: 'Billing action center',
    persona: 'Marcus · Billing Manager — quotes, invoices and plan changes · All regions',
    kpis: [['Pending your review ' + inf, '2', '$147K on flagged lines · 6 open quotes'], ['Mercer pre-cleared', '4', '23 of 25 lines within policy and cap · 92%'], ['Approved', '<span data-o-appr>3</span>', '0 this session · $784K booked']],
    panel: 'Billing review', search: 'Search by quote, invoice or account', tabs: [['Action center', 6], ['Approved quotes', 3]],
    head: ['#', 'Quote', 'Account', 'Region', 'Invoices', `Term ${I('updown')}`, `Total ${I('down')}`, `Mercer Insight ${I('updown')}`, 'Action'],
    rows: [
      ['Q-4463', [`<a class="o-link">Q-4463</a>`, chip('building', 'Basalt Inc.', 'blue'), chip('globe', 'EU-West'), when('INV-8247, INV-7203', '+11 more'), '36 months', when('$412,000', '4,800 seats'), ins('Seats 13 · add-ons 4'), act('Approve')], 0],
      ['Q-4471', [`<a class="o-link">Q-4471</a>`, chip('building', 'Basalt Inc.', 'blue'), chip('globe', 'EU-West'), when('INV-6367, INV-8035', '+5 more'), '24 months', when('$286,400', '2,880 seats'), ins('Seats 7 · add-ons 3'), act('Approve')], 0],
      ['Q-4529', [`<a class="o-link">Q-4529</a>`, chip('building', 'Basalt Inc.', 'blue'), chip('globe', 'EU-West'), when('INV-6367, INV-8035', '+8 more'), '12 months', when('$286,400', '2,880 seats'), ins('Seats 10 · add-ons 3'), act('Approve')], 0],
      ['Q-4488', [`<a class="o-link">Q-4488</a>`, chip('building', 'Orchard Health', 'blue'), chip('globe', 'EU-West'), when('INV-5367, INV-6367', '+5 more'), '36 months', when('$198,200', '2,016 seats'), ins('Seats 7 · add-ons 2'), act('Approve')], 0],
      ['Q-4547', [`<a class="o-link">Q-4547</a>`, chip('building', 'Orchard Health', 'blue'), chip('globe', 'EU-West'), when('INV-6367, INV-5802', '+6 more'), '12 months', when('$118,400', '1,440 seats'), ins('Seats 8 · add-ons 1'), act('Approve')], 0],
      ['Q-4515', [`<a class="o-link">Q-4515</a>`, chip('building', 'Orchard Health', 'blue'), chip('globe', 'EU-West'), when('INV-3746, INV-6761', '+5 more'), '12 months', when('$96,500', '1,152 seats'), ins('Seats 7 · add-ons 1'), act('Approve')], 0],
      ['Q-4402', [`<a class="o-link">Q-4402</a>`, chip('building', 'Basalt Inc.', 'blue'), chip('globe', 'EU-West'), when('INV-4402', ''), '24 months', when('$264,000', '2,400 seats'), ins('Booked · signed by customer'), act('View')], 1],
      ['Q-4410', [`<a class="o-link">Q-4410</a>`, chip('building', 'Orchard Health', 'blue'), chip('globe', 'EU-West'), when('INV-4436', '+2 more'), '12 months', when('$310,600', '3,100 seats'), ins('Booked · awaiting signature'), act('View')], 1],
      ['Q-4418', [`<a class="o-link">Q-4418</a>`, chip('building', 'Basalt Inc.', 'blue'), chip('globe', 'EU-West'), when('INV-4463', ''), '36 months', when('$209,400', '1,860 seats'), ins('Booked · signed by customer'), act('View')], 1],
    ],
  },
};
function renderShell(el) {
  const v = VIEWS[el.dataset.ov || 'logistics'], tab = +(el.dataset.tab || 0), q = (el.dataset.q || '').toLowerCase();
  const rows = v.rows.filter(r => r[2] === tab && r[0].toLowerCase().includes(q));
  el.innerHTML = `
  <nav class="o-rail"><button aria-label="Actions" class="${''}">${I('zap')}<span class="bdg">${v.rows.filter(r => !r[2]).length}</span></button>${Object.entries(VIEWS).map(([k, x]) => `<button data-o-view="${k}" class="${x === v ? 'on' : ''}" aria-label="${x.crumb}">${I(x.icon)}</button>`).join('')}<button aria-label="Reports">${I('trend')}</button><span class="me">${v.me}</span></nav>
  <div class="o-body">
    <div class="o-top">${I('panel')}<span class="o-wm">LUMEN</span><span class="crumb">${v.crumb}</span><div class="flt">${sel(`${I('layers')} All plans`)}${sel('🇺🇸 United States')}${sel(`${I('pin')} All regions · 5`)}</div></div>
    <div class="o-main">
      <div class="o-ph">${SP}<div><b>${v.title}</b><span>${v.persona}</span></div></div>
      <div class="o-kpis">${v.kpis.map(([l, n, s]) => `<div class="k-card o-kpi"><span>${l}</span><b>${n}</b><small>${s}</small></div>`).join('')}</div>
      <div class="k-card o-panel">
        <div class="o-panel-h">${v.panel}<button class="o-btn" style="border:0">${I('settings')}Customize</button></div>
        <div class="o-panel-bar"><label class="o-search"><input placeholder="${v.search}" value="${el.dataset.q || ''}" data-o-q>${I('search')}</label><span class="o-sel" style="min-width:0">All statuses ${I('down')}</span></div>
        <div class="o-tabs">${v.tabs.map(([t, n], i) => `<button class="${i === tab ? 'on' : ''}" data-o-tab="${i}">${t}<span class="o-count">${n}</span></button>`).join('')}</div>
        <div class="o-scrollx"><table class="o-tbl"><thead><tr>${v.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>
          ${rows.map((r, i) => `<tr><td class="n">${i + 1}</td>${r[1].map(c => `<td>${c}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${v.head.length}" style="text-align:center;color:var(--muted);padding:28px">Nothing matches “${q}”.</td></tr>`}
        </tbody></table></div>
        <div class="o-tfoot"><span>1–${rows.length} of ${rows.length}</span><span class="k-row">Show per Page ${sel('10')}</span></div>
      </div>
    </div>
  </div>
  <aside class="o-arail">${orb(v.agent, 22)}<span class="nm">${v.name}</span>${I('msg')}${I('pin')}</aside>`;
}
add('ops-shell', 'ops', 'Action center · app shell', `<div class="o-shell" data-o-shell data-ov="logistics"></div>`, true);

/* ---------- agent cards + efficiency ---------- */
const AG = [['Atlas', 'atlas', '85.6%', '4,125 of 4,820'], ['Mercer', 'mercer', '88.5%', '1,174 of 1,327'], ['Iris', 'iris', '80.9%', '1,062 of 1,312'], ['Christy', 'christy', '86.1%', '908 of 1,054'], ['Tova', 'tova', '87.0%', '981 of 1,127']];
add('ops-agents', 'ops', 'Agent scorecards', `<div class="k-stack" style="gap:14px">
  <div class="o-ph">${SP}<div><b>Operations overview</b><span>How much of the agents’ work the business takes, and what it is worth</span></div></div>
  <div class="o-agents">${AG.map(([n, c, p, a]) => `<div class="k-card o-agent" data-o-agent="${c}"><div class="k-between"><span>${n} ${inf}</span>${I('ne')}</div><div class="val">${orb(c)}${p}</div><small>${a} accepted</small></div>`).join('')}</div>
</div>`, true);
add('ops-efficiency', 'ops', 'Agent efficiency popover', `<div class="o-modal o-eff" data-o-eff>
  <div class="o-mh">${orb('atlas', 30)}<div><b>Atlas</b><span>Control Tower Agent</span></div><button class="o-ibtn" style="margin-left:auto" aria-label="Close">${I('x')}</button></div>
  <div class="o-mb" style="gap:14px">
    <div class="k-between" style="font-size:13.5px"><b style="font-weight:500">Atlas efficiency</b><span class="k-hint">4,820 of 5,320 actions decided</span></div>
    <div class="o-bar" data-o-bar><span class="a" style="flex:85.6"></span><span class="b" style="flex:14.4"></span><span class="c" style="flex:.6"></span></div>
    <div class="o-legs"><button class="o-leg" data-o-leg="a"><i style="background:repeating-linear-gradient(135deg,var(--c1) 0 2px,color-mix(in srgb,var(--c1) 55%,#fff) 2px 4px)"></i>Accepted 85.6%<small>4,125</small></button><button class="o-leg on" data-o-leg="b"><i style="background:color-mix(in srgb,var(--c1) 80%,#1b1060)"></i>Overridden 14.4%<small>692</small></button><button class="o-leg" data-o-leg="c"><i style="background:#1b1060"></i>Rejected 0.1%<small>3</small></button></div>
    <div class="o-mtab"><div class="hd"><span>Measure</span><span>Value</span><span></span></div>
      ${[['hash', 'Active frames', '34'], ['cpu', 'Autonomous', '58%'], ['target', 'Outcome success', '100%']].map(([ic, m, v]) => `<div class="rw"><span>${I(ic)}${m}</span><span>${v}</span><button class="o-btn" style="justify-self:end">${SP}Review</button></div>`).join('')}</div>
    <b style="font-weight:500;font-size:14px">Ask Atlas</b>
    <div class="o-askgrid"><button>How does a recommendation from Atlas become a decision?</button><button>What can Atlas do on its own?</button><button>What can Atlas never do?</button><button>Why were 692 overridden?</button></div>
  </div></div>`);

/* ---------- record modals ---------- */
add('ops-sku', 'ops', 'Record modal · Account', `<div class="o-modal" data-o-rec>
  <div class="o-mh"><span class="o-thumb">${I('building')}</span><b>Account ACC-5605</b><span class="o-chip">Fernwood</span><span class="o-chip">Pro · 2,000 seats</span>
    <div class="o-pg"><button class="o-ibtn" data-o-pg="-1" aria-label="Previous">${I('left')}</button><span data-o-pgn>1</span>&nbsp;of 4<button class="o-ibtn" data-o-pg="1" aria-label="Next">${I('right')}</button><span class="sep"></span><button class="o-ibtn" aria-label="Close">${I('x')}</button></div></div>
  <div class="o-mb">
    <div class="o-sum"><div class="o-sum-b"><div class="o-sum-h">${SP}Iris Summary</div>
      <p>Fernwood asked for 42-day payment terms, up from 32. Iris has recomputed their exposure against the longer window and drafted the change inside your limits. What is left is the seat cap.</p>
      <div class="o-mets">${[['calendar', 'Days to renewal', '6 days'], ['users', 'Seats in use', '1,963'], ['bars', 'Events / quota', '8.3M / 10M'], ['receipt', 'Unpaid', '$912'], ['calendar', 'Payment terms', '32 days → <em>42 days</em>']].map(([ic, l, v]) => `<div class="o-met"><span>${I(ic)}${l}</span><b>${v}</b></div>`).join('')}</div></div>
      <div class="o-rec"><div><small>Recommended action · Confidence 86%</small><b>Raise the seat cap to <span data-o-qty>2567</span> seats</b></div><div class="k-row"><span data-o-ovr-box hidden><input class="k-input" type="number" value="2567" style="--ctl-h:30px;width:96px" data-o-ovr-in></span><button class="o-btn" data-o-ovr>${I('edit')}Override cap</button><button class="o-btn dis" data-o-confirm>${I('check')}Confirm · <span data-o-qty>2567</span> seats</button></div></div></div>
    <div class="o-tabs" data-o-tabs><button class="on" data-p="0">${I('layers')}Account details</button><button data-p="1">${I('shieldc')}Billing policy</button><button data-p="2">${I('building')}Plan details</button><button data-p="3">${I('history')}Activity history<span class="o-count">5</span></button></div>
    <div data-o-pane="0" class="o-hpane on">
      <div class="o-fc"><div class="o-fc-h">${I('building')}Account</div><div class="o-fields"><div class="o-f"><span>Account ${inf}</span><b><span class="o-thumb" style="width:22px;height:22px">${I('building')}</span>Fernwood · Pro annual</b></div><div class="o-f"><span>Account ID ${inf}</span><b>ACC-5605</b></div><div class="o-f"><span>Segment ${inf}</span><b>Mid-market</b></div></div></div>
      <div class="o-fc"><div class="o-fc-h">${I('bars')}Usage</div><div class="o-fields"><div class="o-f"><span>Region ${inf}</span><b>EU-West</b></div><div class="o-f"><span>Seats in use ${inf}</span><b>1,963</b></div><div class="o-f"><span>Days to renewal ${inf}</span><b>6 days</b></div><div class="o-f"><span>Exposure ${inf}</span><b>$286K</b></div></div></div>
    </div>
    <div data-o-pane="1" class="o-hpane"><div class="o-fc"><div class="o-fc-h">${I('shieldc')}Policy</div><div class="o-fields"><div class="o-f"><span>Uptime SLA</span><b>99.9%</b></div><div class="o-f"><span>Review cycle</span><b>Weekly</b></div><div class="o-f"><span>Max terms</span><b>60 days</b></div></div></div></div>
    <div data-o-pane="2" class="o-hpane"><div class="o-fc"><div class="o-fc-h">${I('building')}Plan</div><div class="o-fields"><div class="o-f"><span>Plan</span><b>Pro annual</b></div><div class="o-f"><span>Payment terms</span><b>42 days</b></div><div class="o-f"><span>Minimum</span><b>25 seats</b></div></div></div></div>
    <div data-o-pane="3" class="o-hpane"><div class="o-list">${[['Iris drafted the change', 'Today 09:12'], ['Payment terms changed 32 → 42 days', 'Today 08:55'], ['Marcus accepted the terms', 'Yesterday'], ['Renewal now inside 7 days', '2 days ago'], ['Seat cap reviewed', 'Last week']].map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div></div>
  </div></div>`, true);
add('ops-order', 'ops', 'Record modal · Ticket', `<div class="o-modal" data-o-rec>
  <div class="o-mh">${I('box')}<b>T-4463</b><span class="o-chip blue">Fernwood</span><a class="o-link" style="font-size:12.5px;font-weight:400">Open full record</a>
    <div class="o-pg"><button class="o-ibtn" data-o-pg="-1" aria-label="Previous">${I('left')}</button><span data-o-pgn>1</span>&nbsp;of 3<button class="o-ibtn" data-o-pg="1" aria-label="Next">${I('right')}</button><span class="sep"></span><button class="o-ibtn" aria-label="Close">${I('x')}</button></div></div>
  <div class="o-mb">
    <div class="o-sum"><div class="o-sum-b"><div class="o-sum-h">${SP}Christy Summary</div>
      <p>Confirm the workaround for LUM-310 to save 4 days. Christy has done the checks — the reply below is ready to send.</p>
      <div class="o-stepper" data-o-stepper><span class="o-st done">${I('check')}<span>Ticket opened<small>18 Jul</small></span></span><span class="o-lnk done"></span><span class="o-st cur">1,536<span>In process</span></span><span class="o-lnk"></span><span class="o-st"><span>Fix in review</span></span><span class="o-lnk"></span><span class="o-st"><span>Resolved</span></span></div>
      <div class="o-mets">${[['calendar', 'SLA due', '6 Sep'], ['wrench', 'Fix ETA', '15 Aug → <em>6 Sep</em>'], ['users', 'Seats affected', '1,536'], ['bars', 'Exposure', '$88K'], ['alertc', 'Risk', 'Upstream bug']].map(([ic, l, v]) => `<div class="o-met"><span>${I(ic)}${l}</span><b>${v}</b></div>`).join('')}</div></div>
      <div class="o-rec"><div><small>Recommended action · Confidence 86%</small><b>Confirm the workaround on T-4463 with Fernwood</b></div><button class="o-btn navy" data-o-alt>${I('check')}Confirm workaround</button></div></div>
    <div class="o-tabs" data-o-tabs><button class="on" data-p="0">${I('receipt')}Ticket details</button><button data-p="1">${I('users')}Affected users<span class="o-count">5</span></button><button data-p="2">${I('store')}Account details</button><button data-p="3">${I('msg')}Email &amp; call thread<span class="o-count">5</span></button><button data-p="4">${I('history')}Activity history<span class="o-count">6</span></button></div>
    <div data-o-pane="0" class="o-hpane on"><div class="o-fc"><div class="o-fc-h cap">The ticket</div><div class="o-fields" style="--cols:4">${[['Ticket', 'T-4463'], ['Invoice', 'INV-4463'], ['Seats', '1,536'], ['Exposure', '$88K'], ['Workspaces', '5'], ['Area', 'Checkout · coupons'], ['SLA due', '6 Sep'], ['Account', '<a>Fernwood</a>']].map(([l, v]) => `<div class="o-f"><span>${l} ${inf}</span><b>${v}</b></div>`).join('')}</div></div></div>
    <div data-o-pane="1" class="o-hpane"><div class="o-list">${['admin@fernwood.io · Owner · 512', 'ops@fernwood.io · Admin · 384', 'eu@fernwood.io · Member · 256', 'billing@fernwood.io · Billing · 256', 'sam@fernwood.io · Member · 128'].map(x => { const [a, b, c] = x.split(' · '); return `<div><span>${a} · ${b}</span><b>${c} events</b></div>`; }).join('')}</div></div>
    <div data-o-pane="2" class="o-hpane"><div class="o-fc"><div class="o-fields"><div class="o-f"><span>Account</span><b>Fernwood</b></div><div class="o-f"><span>Tier</span><b>Key account</b></div><div class="o-f"><span>Owner</span><b>Daniela</b></div></div></div></div>
    <div data-o-pane="3" class="o-hpane"><div class="o-list"><div><span>Email · Fernwood admin asked for a date</span><b>Mon</b></div><div><span>Call · 6 min, agreed to use the workaround</span><b>Tue</b></div></div></div>
    <div data-o-pane="4" class="o-hpane"><div class="o-list"><div><span>Christy proposed a workaround</span><b>Today</b></div><div><span>Fix slipped 22 days</span><b>Mon</b></div></div></div>
  </div></div>`, true);
add('ops-health', 'ops', 'Record modal · Service', `<div class="o-modal" style="max-width:640px">
  <div style="padding:20px 22px 16px;border-bottom:1px solid var(--line-in);position:relative"><b style="font-size:21px;font-weight:600;letter-spacing:-.015em;display:block">Service running hotter than usual</b><span style="font-size:17px;color:var(--link)">api-gateway-2</span> <span class="k-hint" style="font-size:13.5px">Rowan · 06:41</span><button class="o-ibtn" style="position:absolute;right:14px;top:14px" aria-label="Close">${I('x')}</button></div>
  <div class="o-mb">
    <div class="o-sum"><div class="o-sum-b" style="padding:16px 18px"><div class="o-sum-h" style="font-size:16px">${SP}Rowan’s read</div><p style="font-size:15px;color:var(--muted)">Error rate is twice its normal, with a scaling review already due in 3 days. Held at the limit set for this cluster.</p>
      <div class="o-mets">${[['Apdex', '0.78', 'satisfied and tolerating requests', 1], ['Headroom', '~36 h', 'before it needs to scale', 1], ['Next review', 'in 3 days', 'already scheduled'], ['Downtime', '48m', 'this week']].map(([l, v, s, b]) => `<div class="o-met" style="padding:12px"><span style="font-size:13px;color:var(--fg)">${l}</span><b class="${b ? 'bad' : ''}" style="font-size:16px;font-weight:400">${v}</b><small>${s}</small></div>`).join('')}</div></div>
      <div class="o-rec" style="padding:14px 18px"><div><small>Rowan’s recommendation · ahead of the review in 3 days</small><b style="font-size:16px">Open the scaling ticket now</b></div><button class="o-btn dark" style="height:36px;font-size:14px" data-o-act>${I('wrench')}Open the ticket</button></div></div>
    <div class="o-segt" data-o-tabs><button data-p="0">What gets sent</button><button class="on" data-p="1">Service health</button><button data-p="2">Incidents</button></div>
    <div data-o-pane="0" class="o-hpane"><div class="o-group"><b>Ticket OPS-8812</b><div class="o-list"><div><span>Service</span><b>api-gateway-2</b></div><div><span>Priority</span><b>High</b></div><div><span>Assign to</span><b>Platform · on-call</b></div></div></div></div>
    <div data-o-pane="1" class="o-hpane on">
      <div class="o-group"><b>Apdex 0.78 — the busiest service</b><div class="o-list"><div><span>Availability</span><b>99.2%</b></div><div><span>p95 latency</span><b>410 ms</b></div><div><span>Error rate</span><b>1.8%</b></div></div></div>
      <div class="o-group"><b>Downtime this week · 48 min</b><div class="o-list"><div><span>Database failover</span><b>19 min · ties to INC-4471</b></div><div><span>Deploys</span><b>12 min</b></div><div><span>Rate limiting</span><b>9 min · ties to INC-4471</b></div><div><span>Cache warm-up</span><b>5 min</b></div><div><span>Health-check flaps</span><b>3 min</b></div></div></div>
    </div>
    <div data-o-pane="2" class="o-hpane"><div class="o-group"><b>Last 3 incidents</b><div class="o-list"><div><span>Node pool resized</span><b>12 Jul</b></div><div><span>Postmortem · full review</span><b>2 Jun</b></div><div><span>Connection pool tuned</span><b>18 Apr</b></div></div></div></div>
  </div></div>`, true);

/* ---------- ask bar + chat ---------- */
add('ops-askbar', 'ops', 'Ask bar', `<div class="o-askwrap" style="display:grid;gap:44px">
  <div class="o-ask">${mascot(62)}<input placeholder="Ask Atlas anything" data-o-ask aria-label="Ask Atlas"><button class="o-ibtn" aria-label="Voice">${I('mic')}</button><button class="o-ibtn send" data-o-send aria-label="Send">${I('send')}</button><span class="div"></span><button class="o-ibtn" aria-label="Expand">${I('expand')}</button><button class="o-ibtn" aria-label="Move">${I('grip')}</button></div>
  <div class="k-row" style="gap:14px;flex-wrap:wrap"><span style="font-size:15px">$88K</span><span class="o-neg">−$24K · 9.4%</span><button class="o-btn" style="height:36px;font-size:15px;border-radius:9px">Review</button><span style="margin-left:auto" class="k-row"><span class="k-av" style="--h:215;width:40px;height:40px;font-size:13px;background:#dbe8ff;color:#1d4ea8">FW</span><span><b style="font-weight:400;font-size:16px;display:block">Fernwood</b><span class="k-hint">🇺🇸 Portland, United States · Pro annual</span></span></span></div>
</div>`, true);
const SUGG = [['compass', 'Where is revenue against plan?'], ['compass', 'Is CAC beating plan?'], ['alert', 'Is net retention inside target?'], ['compass', 'Where is forecast accuracy weakest?'], ['trend', 'What is holding activation back?'], ['history', 'Recent activity']];
const hello = () => `<div class="o-hello">${mascot(96)}<b>Hi, Dana. I’m here to help.</b><span>The month across the whole book. Ask me:</span>${SUGG.map(([ic, q]) => `<button class="o-sugg" data-o-sugg>${I(ic)}${q}</button>`).join('')}</div>`;
add('ops-chat', 'ops', 'Agent chat panel', `<div class="o-chat" data-o-chat>
  <div class="o-chat-h"><b>Atlas</b><button class="o-ibtn" aria-label="Pop out">${I('pip')}</button><button class="o-ibtn" data-o-new aria-label="History">${I('history')}</button><button class="o-ibtn" aria-label="Close">${I('x')}</button></div>
  <div class="o-chat-body">${hello()}</div>
  <div class="o-comp"><textarea placeholder="Ask any question..." data-o-in></textarea><div class="k-between"><button class="o-ibtn" aria-label="Attach">${I('clip')}</button><button class="up" data-o-up aria-label="Send">${I('up')}</button></div></div>
  <div class="o-disc">Atlas is AI and can make mistakes. Please double-check responses.</div></div>`);
const answer = q => `<div class="o-q">${q}</div><div class="o-a"><span class="who">${SP}Atlas</span>
  <span>Churn-risk pattern. Falling logins, unpaid invoices. 7 frames on the Usage drop route sit under it, across 3 regions.</span>
  <div class="o-checks">${['Read the signal', 'Gathered the frames under it', 'Traced where it lands', 'Priced what is still running'].map((t, i) => `<div style="animation-delay:${.25 + i * .35}s"><i>${I('check')}</i>${I('right', 'r')}${t}</div>`).join('')}</div>
  <div class="o-sig" style="opacity:0;animation:oIn .3s 1.7s forwards"><div class="o-sig-h"><span class="no">1</span><div><b>Signal</b><span>Churn-risk pattern</span></div><span class="q">?</span></div><div class="o-sig-b"><span>NA · 4 accounts. Falling logins, unpaid invoices. It is active — a pattern the business is carrying, not a single frame to work.</span><u>Strategy records</u></div></div>
  <div class="o-sig" style="opacity:0;animation:oIn .3s 2s forwards"><div class="o-sig-h"><span class="no">2</span><div><b>The frames behind it</b><span>7 frames on the Usage drop route</span></div><span class="q">?</span></div><div class="o-sig-b"><span>Each one was worked on its own and closed or is still open on its own. Counted together they are the reason this is a signal rather than a run of bad luck — 1 is still open.</span><span>· <b>FR-4472-058-00</b> — Weekly logins fell from 180 to 31 (Kite &amp; Co), still open</span><span>· <b>FR-4398-025-00</b> — Card on file expired, closed 14 Aug</span><span>· <b>FR-4344-010-00</b> — INV-9141 extended to protect the renewal date</span></div></div></div>`;
add('ops-trace', 'ops', 'Agent answer · trace', `<div class="k-card k-pad" style="display:flex;flex-direction:column;gap:10px"><div class="k-between"><span class="k-row" style="font-weight:500">${orb('atlas', 18)}Atlas</span><button class="o-btn" style="border:0;height:26px" data-o-replay>${I('refresh')}New</button></div><div class="o-chat-body" style="padding:0;overflow:visible" data-o-trace>${answer('What is STR-0001-001-00 telling us?')}</div></div>`);

/* ---------- workflow canvas ---------- */
const N = {
  start: [252, 108, 'start', `${I('flag')}Start`],
  assign: [180, 190, 'atlas', 'Atlas assigns', '+11', 'Names the route, opens the frame.', 220],
  together: [180, 345, 'team', 'Agents work together', '+9', 'Atlas leads it; Mercer owns the call.', 220],
  recommend: [370, 545, 'branch', 'It recommends, to Finance', '+3', 'Only what crosses the ceiling reaches the finance lead.', 220],
  acts: [36, 710, 'mercer', 'Mercer acts', '+4', 'Writes it — its own call, or the finance lead’s.', 220],
  verify: [180, 860, 'atlas', 'Verify', '+4', 'Checks the write actually landed.', 220],
};
const EDGES = [
  ['M 290 141 L 290 188'],
  ['M 290 252 L 290 343', 'Route named, frame open', 290, 300],
  ['M 290 440 C 290 520, 140 560, 146 708', 'Inside the ceiling — Mercer automates', 190, 580],
  ['M 290 440 C 300 490, 470 480, 480 543', 'Above it — that part goes up', 420, 495],
  ['M 480 625 C 470 680, 180 670, 150 708', 'Finance accepts', 330, 665],
  ['M 480 625 C 480 760, 380 800, 330 858', 'Finance declines', 440, 785],
  ['M 120 772 C 120 820, 260 810, 290 858', 'The change is written', 250, 812],
  ['M 200 880 C 120 880, 90 820, 104 772', 'The system refused it', 120, 860, 'd'],
];
const AGENT_INFO = {
  mercer: ['Mercer', 'Billing Agent', 'Billing specialist: plans, quotes, invoices, seat changes, payment terms, discounts, credits and billing-data actions.', 'Finance lead', 'Update plans and invoices up to $100K per change', 'Billing moves — revised terms, credits and costed discounts',
    ['Re-date an invoice when the customer confirms', 'Apply a pre-approved discount', 'Update seat counts from usage data'], ['Create a new plan', 'Change payment terms', 'Approve anything above $100K']],
  atlas: ['Atlas', 'Control Tower Agent', 'Watches the whole book, names each route, opens frames and hands work to the right agent.', 'Every team lead', 'Assign and route; no writes to source systems', 'Which agent owns a frame, and why',
    ['Open and route frames', 'Merge duplicate signals', 'Verify that a write landed'], ['Write to billing directly', 'Close a frame another agent owns']],
};
const sideBody = (k, tab) => { const a = AGENT_INFO[k]; if (tab === 1) return `<ul>${a[6].map(t => `<li>${I('check')}${t}</li>`).join('')}</ul>`; if (tab === 2) return `<ul>${a[7].map(t => `<li>${I('x', 'x')}${t}</li>`).join('')}</ul>`; return `<b>Function</b><p>${a[2]}</p><b>Decides with</b><p>${a[3]}</p><b>Authority ceiling</b><p>${a[4]}</p><b>Recommends</b><p>${a[5]}</p>`; };
const side = (k, tab = 0) => { const a = AGENT_INFO[k]; return `<div class="o-side-h">${orb(k, 28)}<div><b>${a[0]}</b><span>${a[1]}</span></div><button class="o-ibtn" aria-label="Collapse">${I('panel')}</button></div><div class="o-tabs" data-o-side-tabs>${['General', 'Can Automate', 'Can never do'].map((t, i) => `<button class="${i === tab ? 'on' : ''}" data-st="${i}">${t}</button>`).join('')}</div><div class="o-side-b">${sideBody(k, tab)}</div>`; };
add('ops-workflow', 'ops', 'Agent workflow canvas', `<div class="o-flow" data-o-flow data-agent="mercer">
  <div class="o-canvas"><div class="o-tool">${I('branch')}AI workflow<span class="sep"></span><span class="o-sel">${orb('mercer', 18)}<span style="margin-right:auto;margin-left:6px">Mercer</span>${I('down')}</span><span class="sep"></span><button class="o-ibtn" data-o-z="-1" aria-label="Zoom out">${I('zoomout')}</button><span class="z" data-o-zv>80%</span><button class="o-ibtn" data-o-z="1" aria-label="Zoom in">${I('zoomin')}</button><span class="sep"></span><button class="o-ibtn" data-o-z="0" aria-label="Fit">${I('expand')}</button></div>
    <div class="o-plane" data-o-plane style="transform:translate(10px,-60px) scale(.8)">
      <svg class="o-edges" width="640" height="960" aria-hidden="true">${EDGES.map(([d, , , , c]) => `<path d="${d}" class="${c || ''}" marker-end="url(#oArr)"/>`).join('')}<defs><marker id="oArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" style="color:#666"/></marker></defs></svg>
      ${EDGES.filter(e => e[1]).map(([, t, x, y]) => `<span class="o-elbl" style="left:${x}px;top:${y}px">↪ ${t}</span>`).join('')}
      ${Object.entries(N).map(([k, [x, y, kind, t, pl, d, w]]) => kind === 'start' ? `<div class="o-node start" style="left:${x}px;top:${y}px">${t}</div>` :
        `<div class="o-node ${kind === 'mercer' ? 'on' : ''}" data-o-node="${kind === 'atlas' || kind === 'mercer' ? kind : 'mercer'}" style="left:${x}px;top:${y}px;width:${w}px">${kind === 'team' ? `<div class="orbs">${['atlas', 'mercer', 'iris', 'christy', 'tova'].map(o => orb(o)).join('')}<span class="pl" style="margin-left:auto;font:500 10px var(--font);padding:1px 6px;border-radius:999px;background:var(--fill-2)">${pl}</span></div>` : ''}<div class="t">${kind === 'atlas' || kind === 'mercer' ? orb(kind) : kind === 'branch' ? I('branch') : ''}${t}${kind !== 'team' ? `<span class="pl">${pl}</span>` : ''}</div>${d}${kind === 'team' ? `<div><span class="loop">${I('refresh')}Back and forth until it holds</span></div>` : ''}</div>`).join('')}
    </div></div>
  <aside class="o-side" data-o-side>${side('mercer')}</aside>
</div>`, true);

/* ---------- classification matrix ---------- */
const ABC = [
  ['A', 'Top 80%', [['AX', 273, '97%', '$492.1k'], ['AY', 398, '94%', '$12435.0k', 86, 69, 'amb'], ['AZ', 389, '91%', '$16715.2k', 153, 98, 'red']]],
  ['B', 'Next 15%', [['BX', 119, '96%', '$430.9k'], ['BY', 172, '95%', '$1737.2k'], ['BZ', 184, '92%', '$2914.1k', 82, 9, 'amb']]],
  ['C', 'Bottom 5%', [['CX', 93, '96%', '$170.9k'], ['CY', 136, '94%', '$738.4k', 45, 0, 'amb'], ['CZ', 161, '92%', '$1516.1k', 79, 1, 'amb']]],
];
add('ops-matrix', 'ops', 'Revenue × usage classification', `<div class="k-card k-pad k-stack">
  <div class="k-between" style="align-items:flex-start"><div><b style="font-size:15px;font-weight:600">Revenue × usage classification</b><div class="k-hint">2,130 accounts — each classified by revenue tier and usage pattern</div></div>${I('info', 'o-inf')}</div>
  <div class="o-abc"><span></span><span class="ch"><b>X</b>Steady · daily use</span><span class="ch"><b>Y</b>spiky</span><span class="ch"><b>Z</b>dormant · intermittent</span>
  ${ABC.map(([r, l, cells]) => `<span class="rh"><b>${r}</b>${l}<br>Revenue</span>${cells.map(([k, n, f, risk, w, x, c]) => `<button class="o-cell ${c || ''}"><div class="k-between"><span><b style="font-weight:500">${k}</b> · ${n} accounts</span>${w ? `<span class="o-flags"><span class="w">${I('alert')}${w}</span>${x ? `<span class="x">${I('alertc')}${x}</span>` : ''}</span>` : ''}</div><div class="k-between"><span class="fl"><b>${f}</b>retention</span><span class="k-hint" style="font-size:11px">${risk} at risk</span></div></button>`).join('')}`).join('')}</div>
</div>`, true);

/* ---------- AP / floor plan action center ---------- */
const AP = [
  ['11225364', 2, 'Fernwood', 'Aug 20', 'Sep 19', '$174,000.00', 'Card failed', 'crit', 'Sep 19', '2d overdue', 'bad', 'Past terms — charge the card or send a reminder now · Fernwood may dispute before the retry runs — confirm'],
  ['11363100', 28, 'Kite &amp; Co', 'Aug 21', 'Sep 20', '$1,904,000.00', 'Terms closing', 'crit', 'Sep 20', '1d overdue', 'bad', 'Past terms — charge the card or send a reminder now'],
  ['11348802', 4, 'Fernwood', 'Aug 5', 'Sep 21', '$336,000.00', 'Card failed', 'crit', 'Sep 21', 'Due today', '', 'Terms close today — charge or remind · a card retry runs tonight — confirm'],
  ['11321010', 6, 'Fernwood', 'Aug 23', 'Sep 22', '$522,000.00', 'Early-pay discount', 'crit', 'Sep 22', '1d left', '', 'Fernwood qualifies for a $200.00 early-pay discount closing in 1 day. Charge the card before the due date'],
  ['11351940', 2, 'Fernwood', 'Jul 30', 'Sep 23', '$142,000.00', 'Card failed', 'crit', 'Sep 23', '2d left', '', 'Terms close in 2 days — charge or remind · a card retry is scheduled — confirm'],
  ['11374659', 12, 'Kite &amp; Co', 'Aug 25', 'Sep 24', '$1,248,000.00', 'Terms closing', 'crit', 'Sep 24', '3d left', '', 'Terms close in 3 days — charge or remind'],
  ['11294580', 2, 'Basalt Inc.', 'Sep 1', 'Sep 28', '$108,000.00', 'Paid pre-terms', 'high', 'Sep 28', 'Paid — reconcile', '', 'Paid before terms — reconcile the payment (no AR exposure).'],
];
add('ops-ap', 'ops', 'Collections action center', `<div class="k-stack" data-o-ap style="gap:12px">
  <div class="o-kpis" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${[['Outstanding AR ' + inf, '$2.2M', 'Across 48 open invoices'], ['Invoices overdue', '30', 'Past terms &amp; accruing late fees'], ['Late fees / Day ' + inf, '$423.04', 'At 6.77% p.a. on the overdue balance <a>Adjust →</a>'], [SP + 'Due for follow-up · 7d ' + inf, '4', '4 critical or in breach'], ['Credit headroom ' + inf, '<span style="color:var(--ok)">$57.7M</span>', 'Across all approved accounts']].map(([l, n, s]) => `<div class="k-card o-kpi"><span style="font-size:12px">${l}</span><b style="font-size:19px">${n}</b><small style="margin-top:4px">${s}</small></div>`).join('')}</div>
  <div class="o-banner">${I('info')}The late-fee rate for September 2026 hasn’t been set — fees are accruing at last month’s rate.<button class="o-btn" style="height:26px;font-size:11.5px">Set this month’s rate</button></div>
  <div class="k-card o-panel">
    <div class="o-panel-h"><span>${I('receipt')}Action Center</span><span class="k-row"><button class="o-btn" style="border:0">${I('upload')}Export</button><button class="o-btn" style="border:0">${I('settings')}Customize</button></span></div>
    <div class="o-panel-bar" style="border:0;padding-bottom:6px"><label class="o-search"><input placeholder="Search by invoice">${I('search')}</label><span class="k-row" style="gap:6px">${['All priorities', 'All statuses', 'All accounts', 'Due Date'].map(t => `<span class="o-sel" style="min-width:0">${t} ${I('down')}</span>`).join('')}</span></div>
    <div class="k-between" style="padding:0 14px;border-bottom:1px solid var(--line-in)"><div class="o-tabs" style="border:0;padding:6px 0 0"><button class="on">Overdue<span class="o-count">18</span></button><button>Upcoming<span class="o-count">30</span></button></div><button class="o-btn dark" style="height:26px;font-size:11.5px">${I('mail')}Send reminders</button></div>
    <div class="o-selbar"><span class="first" data-o-apn>1 item selected</span><button class="o-btn" style="border:0" data-o-apclear>Clear</button><button class="o-btn">${I('okc')}Charge card</button><button class="o-btn">${I('mail')}Add to dunning</button></div>
    <div class="o-scrollx"><table class="o-tbl"><thead><tr><th style="width:1%"></th><th>Invoice</th><th>Account ${I('filter')}</th><th>Invoice date</th><th>Due date</th><th>Invoice amount</th><th>Status ${I('filter')}</th><th>Priority ${I('filter')}</th><th>Deadline ${I('filter')}</th><th>${SP} Iris Insight</th></tr></thead><tbody>
      ${AP.map(([inv, u, v, d1, d2, amt, st, pr, dl, dls, dlc, insight], i) => `<tr class="${i === 2 ? 'sel' : ''}"><td><input type="checkbox" class="k-check" data-o-apc ${i === 2 ? 'checked' : ''} aria-label="Select ${inv}"></td><td>${inv} ${I('copy', 'o-inf')}<span class="o-sub">${u} seats</span></td><td><span class="o-chip blue">${v}</span></td><td>${d1}</td><td>${d2}</td><td style="font-variant-numeric:tabular-nums">${amt}</td><td><span class="o-chip">${st}</span></td><td><span class="o-prio ${pr}">${I(pr === 'crit' ? 'alertc' : 'alert')}${pr === 'crit' ? 'Critical' : 'High'}</span></td><td>${dl}<span class="o-sub ${dlc}">${dls}</span></td><td><span class="o-insight">${insight}</span></td></tr>`).join('')}
    </tbody></table></div>
  </div>
</div>`, true);

/* ---------- behaviour ---------- */
onInit(root => {
  $$('[data-o-shell]', root).forEach(renderShell);
});
document.addEventListener('click', e => {
  const t = e.target;
  const v = t.closest('[data-o-view]'); if (v) { const s = v.closest('[data-o-shell]'); s.dataset.ov = v.dataset.oView; s.dataset.tab = 0; s.dataset.q = ''; renderShell(s); return; }
  const tb = t.closest('[data-o-tab]'); if (tb) { const s = tb.closest('[data-o-shell]'); s.dataset.tab = tb.dataset.oTab; renderShell(s); return; }
  const a = t.closest('[data-o-act]');
  if (a && !a.classList.contains('done')) {
    a.classList.add('done'); a.innerHTML = I('check') + (a.textContent.trim() === 'Approve' ? 'Approved' : 'Done');
    const ap = a.closest('[data-o-shell]')?.querySelector('[data-o-appr]'); if (ap) ap.textContent = +ap.textContent + 1;
  }
  const pt = t.closest('[data-o-tabs] > button');
  if (pt) { const g = pt.parentElement, m = g.parentElement; [...g.children].forEach(b => b.classList.toggle('on', b === pt)); $$(':scope > [data-o-pane]', m).forEach(p => p.classList.toggle('on', p.dataset.oPane === pt.dataset.p)); }
  const pg = t.closest('[data-o-pg]'); if (pg) { const r = pg.closest('.o-pg'), n = $('[data-o-pgn]', r), max = +r.textContent.match(/of (\d)/)[1]; n.textContent = ((+n.textContent - 1 + +pg.dataset.oPg + max) % max) + 1; }
  const ov = t.closest('[data-o-ovr]'); if (ov) { const rec = ov.closest('.o-rec'); const box = $('[data-o-ovr-box]', rec); box.hidden = !box.hidden; $('[data-o-confirm]', rec).classList.toggle('dis', box.hidden); if (!box.hidden) $('input', box).focus(); }
  const cf = t.closest('[data-o-confirm]'); if (cf) { cf.classList.add('done'); cf.innerHTML = `${I('check')}Confirmed · ${$('[data-o-ovr-in]', cf.closest('.o-rec')).value} seats`; $('[data-o-ovr-box]', cf.closest('.o-rec')).hidden = true; }
  const alt = t.closest('[data-o-alt]'); if (alt && !alt.classList.contains('done')) { alt.className = 'o-btn done'; alt.innerHTML = `${I('check')}Workaround confirmed`; const st = $$('.o-st', alt.closest('.o-sum')), ln = $$('.o-lnk', alt.closest('.o-sum')); st[1].className = 'o-st done'; st[1].innerHTML = `${I('check')}<span>In process</span>`; ln[1].classList.add('done'); st[2].classList.add('cur'); st[2].firstChild.before('1,536'); }
  const lg = t.closest('[data-o-leg]'); if (lg) { const eff = lg.closest('[data-o-eff]'); $$('[data-o-leg]', eff).forEach(b => b.classList.toggle('on', b === lg)); const bar = $('[data-o-bar]', eff); bar.classList.add('focus'); $$('span', bar).forEach(s => s.classList.toggle('hl', s.classList.contains(lg.dataset.oLeg))); }
  const ag = t.closest('[data-o-agent]'); if (ag) { $$('[data-o-agent]', ag.parentElement).forEach(x => x.style.boxShadow = x === ag ? '0 0 0 1.5px var(--accent)' : ''); }
  const sg = t.closest('[data-o-sugg]'); if (sg) { const body = sg.closest('[data-o-chat]').querySelector('.o-chat-body'); body.innerHTML = answer(sg.textContent.trim()); }
  if (t.closest('[data-o-new]')) { t.closest('[data-o-chat]').querySelector('.o-chat-body').innerHTML = hello(); }
  const up = t.closest('[data-o-up]'); if (up) { const c = up.closest('[data-o-chat]'), i = $('[data-o-in]', c); if (i.value.trim()) { $('.o-chat-body', c).innerHTML = answer(i.value.trim()); i.value = ''; up.classList.remove('on'); } }
  if (t.closest('[data-o-replay]')) { const tr = t.closest('.k-card').querySelector('[data-o-trace]'); tr.innerHTML = ''; requestAnimationFrame(() => tr.innerHTML = answer('What is STR-0001-001-00 telling us?')); }
  const sd = t.closest('[data-o-send]'); if (sd) { const i = sd.closest('.o-ask').querySelector('input'); i.value = ''; sd.classList.remove('on'); i.placeholder = 'Sent to Atlas — opening the panel…'; setTimeout(() => i.placeholder = 'Ask Atlas anything', 1600); }
  const nd = t.closest('[data-o-node]'); if (nd) { const f = nd.closest('[data-o-flow]'); $$('.o-node', f).forEach(n => n.classList.toggle('on', n === nd)); f.dataset.agent = nd.dataset.oNode; $('[data-o-side]', f).innerHTML = side(nd.dataset.oNode); }
  const stb = t.closest('[data-o-side-tabs] > button'); if (stb) { const f = stb.closest('[data-o-flow]'); $('[data-o-side]', f).innerHTML = side(f.dataset.agent || 'mercer', +stb.dataset.st); }
  const z = t.closest('[data-o-z]'); if (z) { const f = z.closest('[data-o-flow]'), pl = $('[data-o-plane]', f); f._z = f._z || { s: .8, x: 10, y: -60 }; const d = +z.dataset.oZ; if (d === 0) Object.assign(f._z, { s: .8, x: 10, y: -60 }); else f._z.s = Math.max(.4, Math.min(1.4, +(f._z.s + d * .1).toFixed(2))); pl.classList.add('anim'); pl.style.transform = `translate(${f._z.x}px,${f._z.y}px) scale(${f._z.s})`; $('[data-o-zv]', f).textContent = Math.round(f._z.s * 100) + '%'; setTimeout(() => pl.classList.remove('anim'), 220); }
  if (t.closest('[data-o-apclear]')) { const ap = t.closest('[data-o-ap]'); $$('[data-o-apc]', ap).forEach(c => { c.checked = false; c.closest('tr').classList.remove('sel'); }); $('[data-o-apn]', ap).textContent = 'No items selected'; }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.matches('[data-o-q]')) { const s = t.closest('[data-o-shell]'); s.dataset.q = t.value; renderShell(s); const n = $('[data-o-q]', s); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }
  if (t.matches('[data-o-ovr-in]')) $$('[data-o-qty]', t.closest('.o-sum')).forEach(q => q.textContent = t.value || 0);
  if (t.matches('[data-o-in]')) t.closest('[data-o-chat]').querySelector('[data-o-up]').classList.toggle('on', !!t.value.trim());
  if (t.matches('[data-o-ask]')) t.closest('.o-ask').querySelector('[data-o-send]').classList.toggle('on', !!t.value.trim());
});
document.addEventListener('change', e => {
  const t = e.target; if (!t.matches('[data-o-apc]')) return;
  t.closest('tr').classList.toggle('sel', t.checked); const ap = t.closest('[data-o-ap]'), n = $$('[data-o-apc]:checked', ap).length;
  $('[data-o-apn]', ap).textContent = n ? `${n} item${n > 1 ? 's' : ''} selected` : 'No items selected';
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('[data-o-ask]')) e.target.closest('.o-ask').querySelector('[data-o-send]').click();
  if (e.key === 'Enter' && !e.shiftKey && e.target.matches('[data-o-in]')) { e.preventDefault(); e.target.closest('[data-o-chat]').querySelector('[data-o-up]').click(); }
});
/* drag to pan the workflow */
document.addEventListener('pointerdown', e => {
  const cv = e.target.closest('.o-canvas'); if (!cv || e.target.closest('.o-tool, .o-node')) return;
  const f = cv.closest('[data-o-flow]'), pl = $('[data-o-plane]', f); f._z = f._z || { s: .8, x: 10, y: -60 };
  const x0 = e.clientX - f._z.x, y0 = e.clientY - f._z.y; cv.classList.add('drag');
  const mv = ev => { f._z.x = ev.clientX - x0; f._z.y = ev.clientY - y0; pl.style.transform = `translate(${f._z.x}px,${f._z.y}px) scale(${f._z.s})`; };
  const up = () => { cv.classList.remove('drag'); document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); };
  document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
});
});
