/* Style kits — Round style + Bento components (rounded white cards, pill controls, greyscale data). Extension for kit.js */
(window.KIT_EXT = window.KIT_EXT || []).push(({ add, I, P, STYLES, addCat, $, $$ }) => {

Object.assign(P, {
  rswap: '<path d="M4 8h16M4 8l4-4M4 8l4 4M20 16H4M20 16l-4-4M20 16l-4 4"/>',
  rbank: '<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-6 10 6z"/>',
  rpie: '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  rinv: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m7 15 3-3 2 2 5-5"/>',
  rbudget: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v4h-4a2 2 0 0 0 0 4h4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/>',
  rgoal: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7M16 5h3v3"/>',
  rhelp: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  rbook: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  rmsg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  rpalette: '<path d="M12 22a10 10 0 1 1 10-10c0 2.5-2 4-4.5 4H15a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="10.5" cy="6.5" r="1"/><circle cx="15.5" cy="7.5" r="1"/>',
  rplus: '<path d="M5 12h14M12 5v14"/>', rup: '<path d="m5 12 7-7 7 7M12 19V5"/>', rx: '<path d="M18 6 6 18M6 6l12 12"/>', rchev: '<path d="m9 18 6-6-6-6"/>', rdown: '<path d="m6 9 6 6 6-6"/>',
  rcursor: '<path d="M4.04 4.65a.5.5 0 0 1 .61-.61l15.04 5.8a.5.5 0 0 1-.04.95l-6.4 1.85a1 1 0 0 0-.68.68l-1.85 6.4a.5.5 0 0 1-.95.04z"/>',
  rpen: '<path d="M21.17 6.81a1 1 0 0 0-3.98-3.98L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/>',
  rsq: '<rect x="3" y="3" width="18" height="18" rx="2"/>', rtype: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  rbubble: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" stroke-dasharray="3 3"/>', rdots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  rgear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  rrefresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  rstatus: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>', rcard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
});

STYLES.push({ id: 'round', name: 'Round', desc: 'White 28px cards with a hairline, black pill buttons, grey filled fields, greyscale charts.', font: 'Inter', radius: '28 / 16', sw: ['#f5f5f5', '#ffffff', '#171717', '#d4d4d4'] });
addCat('bento', 'Bento');

/* kitchen-sink card */
add('r-sink', 'bento', 'Controls card', `<div class="r-card" data-r-sink>
  <div class="k-row" style="gap:8px;flex-wrap:wrap"><button class="r-btn">Button ${I('arrow')}</button><button class="r-btn sec">Secondary</button><button class="r-btn out">Outline</button></div>
  <label class="r-in"><input placeholder="Name" aria-label="Name">${I('search')}</label>
  <textarea class="r-ta" placeholder="Message" aria-label="Message"></textarea>
  <div class="k-between" style="flex-wrap:wrap;gap:10px"><span class="k-row" style="gap:6px"><span class="r-badge">Badge</span><span class="r-badge sec">Secondary</span></span>
    <span class="r-ctrls"><button class="r-radio on" data-r-radio aria-label="Option one"></button><button class="r-radio" data-r-radio aria-label="Option two"></button><button class="r-chk on" data-r-chk aria-label="Check">${I('check')}</button><button class="r-sw on" data-r-sw aria-label="Toggle"><i></i></button></span></div>
  <div class="k-between" style="flex-wrap:wrap;gap:10px"><button class="r-btn out" data-r-alert>Alert Dialog</button><span class="r-grp" data-r-grp><button>Button Group</button><button aria-label="More">${I('rdown')}</button></span></div>
  <div class="r-sub r-alertbox" data-r-alert-box hidden><b style="font-weight:500">Delete this report?</b><span class="r-note" style="margin-top:-6px">It will be gone for everyone on the account.</span><span class="k-row" style="justify-content:flex-end;gap:8px"><button class="r-btn out" data-r-alert-x>Cancel</button><button class="r-btn" data-r-alert-x>Delete</button></span></div>
</div>`);

/* nav cards */
const NAVS = [
  ['Overview', [['chart', 'Analytics'], ['user', 'Customers'], ['rinv', 'Revenue'], ['rbank', 'Accounts'], ['rpie', 'Usage']], 0],
  ['Planning', [['file', 'Documents'], ['rbudget', 'Budget'], ['rbank', 'Reports'], ['rgoal', 'Goals'], ['calendar', 'Calendar']], -1],
  ['Support', [['rhelp', 'Help Center'], ['rbook', 'Docs'], ['rmsg', 'Contact Us'], ['rstatus', 'Status'], ['globe', 'Community']], -1],
  ['Account', [['user', 'Profile'], ['rcard', 'Billing'], ['bell', 'Notifications'], ['shield', 'Security'], ['rpalette', 'Appearance']], 1],
];
add('r-nav', 'bento', 'Navigation cards', `<div class="r-navs" data-r-navs>${NAVS.map(([l, items, on]) => `<div class="r-card tight r-nav"><div class="lbl">${l}</div>${items.map(([ic, t], i) => `<button class="${i === on ? 'on' : ''}">${I(ic)}${t}</button>`).join('')}</div>`).join('')}</div>`, true);

/* contribution history */
const CONTRIB = [['Dec', 52, 14, '1.84M'], ['Jan', 78, 52, '2.76M'], ['Feb', 64, 64, '2.26M'], ['Mar', 81, 74, '2.87M'], ['Apr', 54, 86, '1.91M']];
add('r-contrib', 'bento', 'Usage history', `<div class="r-card">
  <div class="r-h"><b>Usage History</b><span>API requests, last 5 months</span></div>
  <div class="r-bars">${CONTRIB.map(([m, h, o, v]) => `<button class="r-bar" data-r-bar><i style="--h:${h}%;--o:${o}%" data-v="${v}"></i><span>${m}</span></button>`).join('')}</div>
  <div class="r-sub"><div class="r-cap">Next invoice</div><b style="display:block;font-weight:600;font-size:16px;margin:6px 0 8px">May 2026</b><span style="color:var(--muted);font-size:14px" data-r-sched>Scheduled · $2,000 · Pro, 40 seats</span></div>
  <button class="r-btn wide">View Full Report</button></div>`);

/* claimable balance */
add('r-balance', 'bento', 'Partner payout', `<div class="r-card">
  <div><div style="font-size:14px;color:var(--muted);margin-bottom:6px">Partner Payout</div><div class="r-big">$1,211.29</div><span class="r-badge out" style="margin-top:10px"><span class="dot"></span>Pending Setup</span></div>
  <div class="r-sub r-lines"><div class="r-line"><span>Referral commission</span><b>$1,248.75</b></div><div class="r-line"><span>Processing Fee</span><b>-$37.46</b></div><div class="r-line tot"><span>Total Ready to Claim</span><b>$1,211.29 USD</b></div></div>
  <p class="r-note">Once your bank is connected, partner balances over $10.00 are paid out automatically on the 15th of each month.</p></div>`);

/* savings targets */
const TARGETS = [['Enterprise', 420000, 273000], ['Mid-market', 90000, 61200], ['Self-serve', 12000, 3480]];
const money = n => '$' + n.toLocaleString('en-US');
const targetInner = i => { const [n, goal, now] = TARGETS[i], p = Math.round(now / goal * 100); return `<div class="r-cap">${n}</div><div class="r-big" style="font-size:32px;margin:8px 0 14px">${money(goal)}</div><div class="r-prog"><i style="--w:${p}%"></i></div><div class="r-line" style="margin-top:12px"><span>${p}% achieved</span><b>${money(now)}</b></div>`; };
add('r-savings', 'bento', 'ARR targets', `<div class="r-card" data-r-sav>
  <div class="r-h"><b>ARR Targets</b><span>2026 milestones by segment. See how close each team is to its goal.</span></div>
  <div class="r-seg">${TARGETS.map(([n], i) => `<button class="r-btn ${i ? 'sec' : ''}" style="height:28px;font-size:13px" data-r-t="${i}">${n}</button>`).join('')}</div>
  <div class="r-sub" data-r-tbox>${targetInner(0)}</div></div>`);

/* dividend income */
const HOLD = [['Extra seats', '450 seats sold', [14, 16, 15, 26]], ['Data retention+', '210 workspaces', [18, 17, 20, 24]], ['Priority support', '96 accounts', [10, 13, 12, 18]]];
const dividend = () => `<div class="r-hx"><div class="r-h"><b>Q2 Add-on Revenue</b><span>Quarterly revenue from add-ons across all plans.</span></div><button class="r-x" data-r-close aria-label="Dismiss">${I('rx')}</button></div>
  ${HOLD.map(([n, s, b]) => `<div class="r-hold"><div><b>${n}</b><span>${s}</span></div><span class="r-mini">${b.map(h => `<i style="--h:${h + 6}px"></i>`).join('')}</span></div>`).join('')}`;
add('r-dividend', 'bento', 'Add-on revenue', `<div class="r-card" data-r-div>${dividend()}</div>`);

/* QR card — deterministic pattern with three finder squares */
const qr = (() => {
  const N = 25, cells = [];
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const finder = (x, y) => { cells.push(`<rect x="${x}" y="${y}" width="7" height="7" rx="1.2" fill="none" stroke="currentColor" stroke-width="1"/>`, `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".5"/>`); };
  const inF = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inF(x, y) && rnd() > .52) cells.push(`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`);
  finder(.5, .5); finder(N - 7.5, .5); finder(.5, N - 7.5);
  return `<svg viewBox="0 0 ${N} ${N}" fill="currentColor" shape-rendering="crispEdges" aria-label="Pairing code">${cells.join('')}</svg>`;
})();
add('r-qr', 'bento', 'Pair device', `<div class="r-card" style="gap:22px;padding:28px 22px">
  <div class="r-qr">${qr}</div>
  <div class="r-center"><b>Scan to connect your mobile device</b><span>Open the mobile app and scan this code to link your device.</span></div></div>`);

/* new chat */
const empty = `<div class="r-empty"><span class="ic">${I('rbubble')}</span><b>Morning, Mira!</b><span>What are we working on today? Press send to start a new conversation.</span></div>`;
add('r-chat', 'bento', 'New chat', `<div class="r-card r-chat" data-r-chat>
  <div class="r-chat-h"><div class="r-h"><b>New Chat</b><span>How can I help you today?</span></div><button class="r-rnd" data-r-reset aria-label="New conversation">${I('rrefresh')}</button></div>
  <div class="r-chat-body">${empty}</div>
  <div class="r-comp"><textarea data-r-in aria-label="Message">I'm building a chat for our app and the scroll keeps jumping to the top whenever a new message arrives.</textarea><div class="k-between"><button class="r-rnd" aria-label="Attach">${I('rplus')}</button><button class="r-rnd dark" data-r-send aria-label="Send">${I('rup')}</button></div></div></div>`);

/* breadcrumb + setting row */
add('r-crumb', 'bento', 'Breadcrumb + setting', `<div class="r-card" style="gap:18px">
  <div class="r-crumb"><button>Home</button>${I('rchev')}<button aria-label="More">${I('rdots')}</button>${I('rchev')}<b>Payments</b></div>
  <button class="r-set">${I('rgear')}<span><b>Change transfer limit</b><span>Adjust how much you can send from your balance.</span></span>${I('rchev', 'go')}</button>
  <button class="r-set">${I('rcard')}<span><b>Payment methods</b><span>Two cards on file for the workspace.</span></span>${I('rchev', 'go')}</button></div>`);

/* floating toolbar */
add('r-tools', 'bento', 'Floating toolbar', `<div style="display:grid;place-items:center;padding:24px 0"><div class="r-tools" data-r-tools>${[['rcursor', 'Select'], ['rpen', 'Draw'], ['rsq', 'Shape'], ['rtype', 'Text'], ['rx', 'Close']].map(([ic, t], i) => `<button class="${i ? '' : 'on'}" aria-label="${t}" title="${t}">${I(ic)}</button>`).join('')}</div></div>`);

/* behaviour */
const replies = ['That jump usually means the list re-renders from scratch. Keep stable keys on each message and only auto-scroll when the reader is already near the bottom.', 'Try pinning scroll with an anchor element at the end of the list and scrolling it into view after the new message paints.'];
document.addEventListener('click', e => {
  const t = e.target;
  const rd = t.closest('[data-r-radio]'); if (rd) $$('[data-r-radio]', rd.parentElement).forEach(b => b.classList.toggle('on', b === rd));
  const ck = t.closest('[data-r-chk], [data-r-sw]'); if (ck) ck.classList.toggle('on');
  const gp = t.closest('[data-r-grp]'); if (gp) gp.classList.toggle('open');
  const al = t.closest('[data-r-alert]'); if (al) { const b = $('[data-r-alert-box]', al.closest('[data-r-sink]')); b.hidden = !b.hidden; }
  if (t.closest('[data-r-alert-x]')) t.closest('[data-r-alert-box]').hidden = true;
  const nv = t.closest('.r-nav button'); if (nv) $$('.r-nav button', nv.closest('[data-r-navs]')).forEach(b => b.classList.toggle('on', b === nv));
  const br = t.closest('[data-r-bar]'); if (br) $$('[data-r-bar]', br.parentElement).forEach(b => b.classList.toggle('on', b === br && !b.classList.contains('on')));
  const tg = t.closest('[data-r-t]'); if (tg) { const w = tg.closest('[data-r-sav]'); $$('[data-r-t]', w).forEach(b => b.classList.toggle('sec', b !== tg)); $('[data-r-tbox]', w).innerHTML = targetInner(+tg.dataset.rT); }
  const cl = t.closest('[data-r-close]'); if (cl) { const c = cl.closest('[data-r-div]'); c.innerHTML = `<div class="r-hx"><div class="r-h"><b>Dismissed</b><span>Q2 add-on summary hidden.</span></div><button class="r-btn sec" data-r-undo>Undo</button></div>`; }
  if (t.closest('[data-r-undo]')) t.closest('[data-r-div]').innerHTML = dividend();
  const sd = t.closest('[data-r-send]'); if (sd) { const c = sd.closest('[data-r-chat]'), i = $('[data-r-in]', c), body = $('.r-chat-body', c); if (!i.value.trim()) return; $('.r-empty', body)?.remove(); body.insertAdjacentHTML('beforeend', `<div class="r-msg">${i.value.trim().replace(/</g, '&lt;')}</div>`); i.value = ''; sd.disabled = true; const n = $$('.r-msg.ai', body).length; setTimeout(() => { body.insertAdjacentHTML('beforeend', `<div class="r-msg ai">${replies[n % replies.length]}</div>`); body.scrollTop = body.scrollHeight; }, 600); body.scrollTop = body.scrollHeight; }
  const rs = t.closest('[data-r-reset]'); if (rs) { rs.classList.remove('spin'); void rs.offsetWidth; rs.classList.add('spin'); $('.r-chat-body', rs.closest('[data-r-chat]')).innerHTML = empty; }
  const tl = t.closest('[data-r-tools] button'); if (tl) $$('button', tl.parentElement).forEach(b => b.classList.toggle('on', b === tl));
});
document.addEventListener('input', e => { if (e.target.matches('[data-r-in]')) $('[data-r-send]', e.target.closest('[data-r-chat]')).disabled = !e.target.value.trim(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && e.target.matches('[data-r-in]')) { e.preventDefault(); $('[data-r-send]', e.target.closest('[data-r-chat]')).click(); } });
});
