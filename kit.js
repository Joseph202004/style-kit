/* UI Lab — Style kits: one component catalog × twelve style systems */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- icons ---------- */
const P = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', plus: '<path d="M5 12h14M12 5v14"/>', minus: '<path d="M5 12h14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
  down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', left: '<path d="m15 18-6-6 6-6"/>', updown: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>', up: '<path d="M12 19V5M5 12l7-7 7 7"/>', arrowdown: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
  star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  credit: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>', logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>', lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
  thumb: '<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/>',
  refresh: '<path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M3 21v-5h5"/>',
  bold: '<path d="M6 12h9a4 4 0 0 1 0 8H6zM6 4h7a4 4 0 0 1 0 8H6z"/>', italic: '<path d="M19 4h-9M14 20H5M15 4 9 20"/>', underline: '<path d="M6 4v6a6 6 0 0 0 12 0V4M4 20h16"/>',
  aleft: '<path d="M21 6H3M15 12H3M17 18H3"/>', acenter: '<path d="M21 6H3M17 12H7M19 18H5"/>', aright: '<path d="M21 6H3M21 12H9M21 18H7"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  okc: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  play: '<path d="m6 3 14 9-14 9z"/>', pause: '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>', back: '<path d="m19 20-10-8 10-8zM5 19V5"/>', fwd: '<path d="m5 4 10 8-10 8zM19 5v14"/>',
  terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>', layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>', image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>', cols: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>', zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15zM20 17v5H6.5A2.5 2.5 0 0 1 4 19.5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', bot: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 8V4M8 14h.01M16 14h.01"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>', target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>', plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  ne: '<path d="M7 17 17 7M7 7h10v10"/>', leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  lotus: '<path d="M12 20c-4 0-8-2.5-9-7 3 0 6 1.5 9 5 3-3.5 6-5 9-5-1 4.5-5 7-9 7z"/><path d="M12 18c-2-2-3-4.5-3-7.5C9 8 10.5 5.5 12 4c1.5 1.5 3 4 3 6.5 0 3-1 5.5-3 7.5z"/>',
  dumbbell: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>', calcheck: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>', moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>', eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  repeat: '<path d="m17 1 4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3"/>', coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
};
const I = (n, c = '') => `<svg class="ki ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || P.info}</svg>`;

/* ---------- styles ---------- */
const STYLES = [
  { id: 'midnight', name: 'Midnight', desc: 'Near-black, one-pixel borders, almost no colour.', font: 'Geist', radius: '12 / 8', sw: ['#0a0a0a', '#242424', '#ededed'] },
  { id: 'atelier', name: 'Atelier', desc: 'A dotted page, hairlines, light display type, one vermilion mark and print crop marks.', font: 'Geist + Geist Mono', radius: '12 / 8', sw: ['#fafaf9', '#0c0c0c', '#ff4f1f'] },
  { id: 'hairline', name: 'Hairline', desc: 'One-pixel borders, black buttons, one blue for focus and links.', font: 'Geist', radius: '12 / 8', sw: ['#ffffff', '#0a0a0a', '#2563eb'] },
  { id: 'habit', name: 'Habit', desc: 'White cards on a grey-lilac page, heavy headings, progress as rings.', font: 'Plus Jakarta Sans', radius: '30 / 16', sw: ['#e9eaf2', '#5079f2', '#33c98f'] },
  { id: 'widget', name: 'Widget', desc: 'Black and white tiles. Orange marks what needs attention, lime marks progress.', font: 'Geist', radius: '26 / 14', sw: ['#ffffff', '#1c1c1c', '#ff4d1a', '#d4fc2c'] },
  { id: 'analytics', name: 'Analytics', desc: 'Dashboard cards with a header row, small tool buttons and four series colours.', font: 'Plus Jakarta Sans', radius: '18 / 10', sw: ['#ffffff', '#5b4fe0', '#2ec5d8', '#f5a524'] },
  { id: 'soft', name: 'Soft', desc: 'No borders. Cards sit on a slightly darker page, separated by shadow.', font: 'Geist', radius: '20 / 12', sw: ['#f2f2f5', '#ffffff', '#2f6b55'] },
  { id: 'mono', name: 'Mono', desc: 'Monospace throughout, dashed rules, uppercase labels, square corners.', font: 'Geist Mono', radius: '0', sw: ['#ffffff', '#c9c9c9', '#0a0a0a'] },
  { id: 'brutal', name: 'Neo-brutal', desc: 'Two-pixel outlines, hard offset shadows, yellow highlights.', font: 'Bricolage Grotesque', radius: '10 / 8', sw: ['#f4efe3', '#111111', '#ffd23f'] },
  { id: 'pastel', name: 'Pastel', desc: 'Rounded, warm tinted fills and a chunky grotesk.', font: 'Bricolage Grotesque', radius: '24 / 14', sw: ['#fbf7f2', '#ffe6dc', '#e4572e'] },
  { id: 'paper', name: 'Paper', desc: 'Warm neutrals, brown text, an amber accent.', font: 'Geist', radius: '14 / 10', sw: ['#efe9df', '#faf6ef', '#b45309'] },
  { id: 'glow', name: 'Glow', desc: 'Frosted glass panels on near-black, faint colour behind, mono labels.', font: 'Geist + Geist Mono', radius: '16 / 8', sw: ['#050507', '#1d1d25', '#a78bfa'] },
];

/* ---------- components ---------- */
const CATS = { actions: 'Actions', forms: 'Forms', display: 'Display', data: 'Data & media', nav: 'Navigation', overlay: 'Overlays', chat: 'Chat & AI', patterns: 'Patterns', widgets: 'Widgets' };
const av = (t, h, cls = '') => `<span class="k-av ${cls}" style="--h:${h}">${t}</span>`;
const C = [];
const add = (id, cat, name, html, wide) => C.push({ id, cat, name, html, wide });
const SHEETS = ['Checkout fails on saved cards', 'Invite email lands in spam', 'Chart legend overlaps axis', 'SSO redirect loops on Safari', 'CSV export drops time zone', 'Slow dashboard on 90-day range', 'Webhook retries never stop', 'Dark mode contrast on badges', 'Seat count off by one', 'Trial banner shows after upgrade', 'Search ignores archived issues', 'API key copy button silent', 'Mobile nav hides billing', 'Rate limit error is vague', 'Coupon field rejects lowercase', 'Usage graph gaps at midnight', 'Audit log missing IP', 'Funnel step reorder breaks', 'Locale dates in reports', 'Onboarding checklist resets', 'Finishes', 'External works', 'Drainage', 'Site plan'];

/* ===== Actions ===== */
add('button', 'actions', 'Button', `<div class="k-card k-pad k-stack">
  <div class="k-row k-wrap"><button class="k-btn k-primary">Primary</button><button class="k-btn">Secondary</button><button class="k-btn k-ghost">Ghost</button><button class="k-btn k-link k-ghost">Link</button></div>
  <div class="k-row k-wrap"><button class="k-btn k-accent">${I('file')}Export PDF</button><button class="k-btn k-soft">${I('plus')}Add</button><button class="k-btn k-danger">${I('trash')}Delete</button></div>
  <div class="k-row k-wrap"><button class="k-btn k-primary k-sm">Small</button><button class="k-btn k-icon" aria-label="Settings">${I('settings')}</button><button class="k-btn k-pill k-primary">Continue ${I('arrow')}</button><button class="k-btn" data-loading><span class="k-spin" hidden></span><span>Save</span></button></div>
</div>`);
add('button-group', 'actions', 'Button Group', `<div class="k-card k-pad k-stack">
  <div class="k-bgroup"><button class="k-btn">Archive</button><button class="k-btn">Report</button><button class="k-btn">Snooze</button><button class="k-btn k-icon" aria-label="More">${I('more')}</button></div>
  <div class="k-row k-wrap"><div class="k-bgroup" data-counter><button class="k-btn k-icon" data-d="-1" aria-label="Decrease">${I('minus')}</button><span class="k-bg-val">12</span><button class="k-btn k-icon" data-d="1" aria-label="Increase">${I('plus')}</button></div>
  <div class="k-bgroup"><button class="k-btn k-primary">Send</button><button class="k-btn k-primary k-icon" aria-label="Options">${I('down')}</button></div></div>
</div>`);
add('toggle', 'actions', 'Toggle', `<div class="k-card k-pad k-stack">
  <div class="k-row"><button class="k-toggle" aria-pressed="true" aria-label="Bold">${I('bold')}</button><button class="k-toggle" aria-pressed="false" aria-label="Italic">${I('italic')}</button><button class="k-toggle outline" aria-pressed="false" aria-label="Underline">${I('underline')}</button></div>
  <div class="k-row"><button class="k-toggle outline" aria-pressed="false">${I('star')}Star</button><button class="k-toggle outline" aria-pressed="true">${I('bell')}Watching</button></div>
</div>`);
add('toggle-group', 'actions', 'Toggle Group', `<div class="k-card k-pad k-stack">
  <span class="k-label">Alignment · single</span>
  <div class="k-tgroup" data-seg><button class="k-toggle on" aria-label="Left">${I('aleft')}</button><button class="k-toggle" aria-label="Center">${I('acenter')}</button><button class="k-toggle" aria-label="Right">${I('aright')}</button></div>
  <span class="k-label">Format · multiple</span>
  <div class="k-tgroup" data-multi><button class="k-toggle on" aria-label="Bold">${I('bold')}</button><button class="k-toggle on" aria-label="Italic">${I('italic')}</button><button class="k-toggle" aria-label="Underline">${I('underline')}</button></div>
</div>`);
add('kbd', 'actions', 'Kbd', `<div class="k-card k-pad k-stack">
  <div class="k-row"><kbd class="k-kbd">⌘</kbd><kbd class="k-kbd">⇧</kbd><kbd class="k-kbd">K</kbd></div>
  <p class="k-hint">Press <kbd class="k-kbd">Shift</kbd> + <kbd class="k-kbd">Enter</kbd> for a new line.</p>
  <div class="k-sep"></div>
  <div class="k-between"><span>Search</span><span class="k-row"><kbd class="k-kbd">⌘</kbd><kbd class="k-kbd">K</kbd></span></div>
  <div class="k-between"><span>New file</span><span class="k-row"><kbd class="k-kbd">⌘</kbd><kbd class="k-kbd">N</kbd></span></div>
  <div class="k-between"><span>Toggle sidebar</span><span class="k-row"><kbd class="k-kbd">⌘</kbd><kbd class="k-kbd">B</kbd></span></div>
</div>`);
add('tooltip', 'actions', 'Tooltip', `<div class="k-card k-pad"><div class="k-row k-wrap" style="justify-content:center;padding:34px 0 30px;gap:12px">
  <span class="k-tipwrap show"><button class="k-btn">Hover</button><span class="k-tip">Add to dashboard</span></span>
  <span class="k-tipwrap"><button class="k-btn k-icon" aria-label="Copy">${I('copy')}</button><span class="k-tip">Copy link</span></span>
  <span class="k-tipwrap"><button class="k-btn k-icon" aria-label="Info">${I('info')}</button><span class="k-tip b">Below, too</span></span>
</div></div>`);
add('dropdown-menu', 'actions', 'Dropdown Menu', `<div class="k-openable open k-stack" style="gap:6px;align-items:flex-start">
  <button class="k-btn" data-trig>${av('AM', 260, 'sm')}Ava Moreno${I('down')}</button>
  <div class="k-pop" style="width:240px">
    <div class="k-ml">My account</div>
    <button class="k-mi">${I('user')}Profile<span class="sc">⇧⌘P</span></button>
    <button class="k-mi">${I('credit')}Billing<span class="sc">⌘B</span></button>
    <button class="k-mi">${I('settings')}Settings<span class="sc">⌘,</span></button>
    <div class="k-ms"></div>
    <button class="k-mi">${I('user')}Invite users<span class="sc">${I('right')}</span></button>
    <button class="k-mi" disabled>${I('globe')}API<span class="sc">soon</span></button>
    <div class="k-ms"></div>
    <button class="k-mi bad">${I('logout')}Log out<span class="sc">⇧⌘Q</span></button>
  </div></div>`);
add('context-menu', 'actions', 'Context Menu', `<div class="k-stack k-openable open" data-ctx style="gap:8px">
  <div class="k-area" data-ctx-area>Right-click the board</div>
  <div class="k-pop" style="width:230px">
    <button class="k-mi">Duplicate issue<span class="sc">⌘D</span></button><button class="k-mi">Rename<span class="sc">F2</span></button><button class="k-mi" disabled>Move to project…</button>
    <div class="k-ms"></div>
    <button class="k-mi" data-checkitem><span class="ck">${I('check')}</span>Show sub-issues</button>
    <button class="k-mi" data-checkitem><span class="ck"></span>Show estimates</button>
    <div class="k-ms"></div><div class="k-ml">Assigned to</div>
    <button class="k-mi"><span class="ck">•</span>Mira Castell</button><button class="k-mi"><span class="ck"></span>Tomás Reyes</button>
  </div></div>`);
add('menubar', 'actions', 'Menubar', `<div class="k-stack" data-menubar style="gap:6px;align-items:flex-start">
  <div class="k-menubar"><button class="on" data-mb="file">File</button><button data-mb="edit">Edit</button><button data-mb="view">View</button><button data-mb="profiles">Team</button></div>
  <div class="k-pop" style="width:230px" data-mb-menu></div></div>`);
add('popover', 'actions', 'Popover', `<div class="k-openable open k-stack" style="gap:6px;align-items:flex-start">
  <button class="k-btn" data-trig>${I('settings')}Dimensions</button>
  <div class="k-pop k-stack" style="width:270px;padding:14px;gap:10px">
    <div><b class="k-title" style="font-size:15px">Dimensions</b><div class="k-hint">Applies to this API key.</div></div>
    ${['Requests|600 / min', 'Burst|120', 'Daily cap|250,000', 'Timeout|30 s'].map(r => { const [a, b] = r.split('|'); return `<label class="k-row" style="gap:10px"><span class="k-hint" style="width:84px">${a}</span><input class="k-input" style="--ctl-h:30px" value="${b}"></label>`; }).join('')}
  </div></div>`);
add('hover-card', 'actions', 'Hover Card', `<div class="k-stack" style="gap:8px">
  <span class="k-hint">Assigned to <a class="k-link">Mira Castell</a></span>
  <div class="k-pop k-stack" style="padding:14px;gap:10px;width:290px">
    <div class="k-row" style="gap:12px">${av('MC', 30, 'lg img')}<div class="k-grow"><b>Mira Castell</b><span class="k-hint">Product manager</span></div><button class="k-btn k-sm">Message</button></div>
    <p style="font-size:13.5px">Leading the v4.2 billing release until March. Slow to reply on Fridays.</p>
    <div class="k-row k-hint">${I('clock')}Lisbon, 4:12 pm · <b style="color:var(--fg)">31</b> open issues</div>
  </div></div>`);

/* ===== Forms ===== */
add('field', 'forms', 'Field & Label', `<div class="k-card k-pad k-stack" style="gap:16px">
  <div><b class="k-title">Payment method</b><div class="k-hint">All transactions are secure and encrypted.</div></div>
  <label class="k-field"><span class="k-label fg">Name on card</span><input class="k-input" placeholder="Ava Moreno"></label>
  <div class="k-row" style="gap:10px;align-items:flex-start"><label class="k-field" style="flex:2"><span class="k-label fg">Card number</span><input class="k-input" placeholder="1234 5678 9012 3456"><span class="k-hint">16 digits on the front.</span></label><label class="k-field" style="flex:1"><span class="k-label fg">CVV</span><input class="k-input" placeholder="123"></label></div>
  <label class="k-opt-row"><input type="checkbox" class="k-check" checked><span class="k-grow"><b style="font-weight:500">Same as shipping address</b><span>Use the address you entered above.</span></span></label>
</div>`);
add('input', 'forms', 'Input', `<div class="k-card k-pad k-stack">
  <input class="k-input" type="email" placeholder="Email">
  <input class="k-input" placeholder="Disabled" disabled>
  <label class="k-field"><span class="k-label fg">Username</span><input class="k-input bad" value="ava moreno"><span class="k-err">Usernames can't contain spaces.</span></label>
  <label class="k-field"><span class="k-label fg">Picture</span><input class="k-input" type="file" style="padding-top:7px;font-size:13px"></label>
</div>`);
add('input-group', 'forms', 'Input Group', `<div class="k-card k-pad k-stack">
  <div class="k-igroup"><span class="k-addon">${I('search')}</span><input placeholder="Search…"><span class="k-addon">12 results</span></div>
  <div class="k-igroup"><span class="k-addon box">https://</span><input placeholder="example"><span class="k-addon box">.com</span></div>
  <div class="k-igroup"><input value="stw_8f3a••••••••91c2"><button class="k-btn k-sm k-ghost" data-copy>${I('copy')}Copy</button></div>
  <div class="k-igroup tall"><textarea placeholder="Leave a note on LUM-201…"></textarea><div class="k-ig-bar"><button class="k-btn k-xs k-icon k-ghost" aria-label="Attach">${I('clip')}</button><button class="k-btn k-xs k-ghost">@ Mention</button><span class="k-hint" style="margin-left:auto">Team only</span><button class="k-btn k-xs k-primary">Post</button></div></div>
</div>`);
add('input-otp', 'forms', 'Input OTP', `<div class="k-card k-pad k-stack" style="align-items:center">
  <div class="k-otp" data-otp><div class="k-otp-g"><input maxlength="1" inputmode="numeric" aria-label="1"><input maxlength="1" inputmode="numeric" aria-label="2"><input maxlength="1" inputmode="numeric" aria-label="3"></div><span class="k-otp-dash"></span><div class="k-otp-g"><input maxlength="1" inputmode="numeric" aria-label="4"><input maxlength="1" inputmode="numeric" aria-label="5"><input maxlength="1" inputmode="numeric" aria-label="6"></div></div>
  <span class="k-hint" data-otp-msg>Enter the code sent to your phone.</span>
</div>`);
add('textarea', 'forms', 'Textarea', `<div class="k-card k-pad k-stack">
  <label class="k-field"><span class="k-label fg">Your message</span><textarea class="k-input k-ta" maxlength="200" placeholder="Type your message here." data-count></textarea><span class="k-between k-hint"><span>We reply within a working day.</span><span data-count-out>0/200</span></span></label>
  <button class="k-btn k-primary">Send message</button>
</div>`);
add('checkbox', 'forms', 'Checkbox', `<div class="k-card k-pad k-stack" style="gap:14px">
  <label class="k-opt-row"><input type="checkbox" class="k-check"><span>Accept terms and conditions</span></label>
  <label class="k-opt-row"><input type="checkbox" class="k-check" checked><span class="k-grow"><b style="font-weight:500">Enable notifications</b><span>You can enable or disable notifications at any time.</span></span></label>
  <label class="k-opt-row" style="opacity:.6"><input type="checkbox" class="k-check" disabled><span>Disabled option</span></label>
  <label class="k-choice"><input type="checkbox" class="k-check" checked><span class="k-grow"><b style="font-weight:500">Weekly digest</b><span class="k-hint">A summary every Monday.</span></span></label>
</div>`);
add('radio-group', 'forms', 'Radio Group', `<div class="k-card k-pad k-stack" style="gap:14px">
  <label class="k-opt-row"><input type="radio" class="k-radio" name="dens" checked>Default</label>
  <label class="k-opt-row"><input type="radio" class="k-radio" name="dens">Comfortable</label>
  <label class="k-opt-row"><input type="radio" class="k-radio" name="dens">Compact</label>
  <div class="k-sep"></div>
  <label class="k-choice"><input type="radio" class="k-radio" name="plan" checked><span class="k-grow"><b style="font-weight:500">Starter</b><span class="k-hint">For individuals</span></span><b>Free</b></label>
  <label class="k-choice"><input type="radio" class="k-radio" name="plan"><span class="k-grow"><b style="font-weight:500">Team</b><span class="k-hint">Unlimited projects</span></span><b>$12</b></label>
</div>`);
add('switch', 'forms', 'Switch', `<div class="k-card k-pad k-stack" style="gap:14px">
  <label class="k-row" style="gap:10px"><button class="k-switch on" role="switch" aria-checked="true"></button>Email alerts</label>
  <label class="k-row" style="gap:10px"><button class="k-switch" role="switch" aria-checked="false"></button>Slack alerts</label>
  <div class="k-choice" style="cursor:default"><span class="k-grow"><b style="font-weight:500">Sync across workspaces</b><span class="k-hint">Your alert settings follow you into every workspace you join.</span></span><button class="k-switch on" role="switch" aria-checked="true"></button></div>
</div>`);
add('slider', 'forms', 'Slider', `<div class="k-card k-pad k-stack" style="gap:18px">
  <div class="k-field"><span class="k-between"><span class="k-label fg">Sampling rate</span><span class="k-mono k-hint" data-slider-out>60%</span></span><div class="k-slider" data-v="60" data-fmt="dec"></div></div>
  <div class="k-field"><span class="k-between"><span class="k-label fg">Budget</span><span class="k-mono k-hint" data-slider-out>$200 – $700</span></span><div class="k-slider" data-v="20,70" data-fmt="price"></div></div>
</div>`);
add('select', 'forms', 'Select', `<div class="k-openable open k-stack" data-select style="gap:6px">
  <button class="k-selbtn" data-trig><span data-select-label>Last 30 days</span>${I('updown')}</button>
  <div class="k-pop">
    <div class="k-ml">Scale</div>
    ${['Last 24 hours', 'Last 7 days', 'Last 30 days', 'Last 90 days', 'All time'].map(f => `<button class="k-opt ${f === 'Last 30 days' ? 'sel' : ''}">${f}${I('check', 'ck')}</button>`).join('')}
  </div></div>`);
add('native-select', 'forms', 'Native Select', `<div class="k-card k-pad k-stack">
  <label class="k-field"><span class="k-label fg">Timezone</span><select class="k-native"><option>Europe/Lisbon (GMT+0)</option><option>America/New_York (GMT−5)</option><option selected>Asia/Kolkata (GMT+5:30)</option><option>Asia/Tokyo (GMT+9)</option></select></label>
  <label class="k-field"><span class="k-label fg">Language</span><select class="k-native"><option>English</option><option>Português</option><option>हिन्दी</option></select></label>
</div>`);
add('combobox', 'forms', 'Combobox', `<div class="k-openable open k-stack" data-select style="gap:6px">
  <button class="k-selbtn" data-trig><span data-select-label class="ph">Assign to…</span>${I('updown')}</button>
  <div class="k-pop" style="padding:0">
    <div class="k-igroup" style="border:0;box-shadow:none;background:none;border-bottom:1px var(--line-style) var(--line-in);border-radius:0"><span class="k-addon">${I('search')}</span><input placeholder="Search people…" data-filter></div>
    <div style="padding:4px">${['Mira Castell', 'Tomás Reyes', 'Ade Okafor', 'Hana Ishida', 'Jon Park'].map(f => `<button class="k-opt">${f}${I('check', 'ck')}</button>`).join('')}<div class="k-hint" data-noresults style="display:none;padding:12px;text-align:center">Nobody by that name.</div></div>
  </div></div>`);
add('date-picker', 'forms', 'Date Picker', `<div class="k-card k-pad k-stack">
  <button class="k-selbtn">${I('calendar')}<span style="flex:1" data-range-label>Dec 8 – Dec 12, 2026</span></button>
  <div class="k-presets"><button class="k-btn k-xs" data-preset="0">Today</button><button class="k-btn k-xs" data-preset="7">Next 7 days</button><button class="k-btn k-xs" data-preset="30">Next 30 days</button></div>
  <div class="k-cal" data-cal data-mode="range" data-y="2026" data-m="11" data-a="2026-11-8" data-b="2026-11-12"></div>
</div>`);
add('calendar', 'forms', 'Calendar', `<div class="k-card k-pad"><div class="k-cal" data-cal data-mode="single" data-y="2026" data-m="11" data-a="2026-11-18"></div></div>`);
add('questionnaire', 'forms', 'Questionnaire', `<div class="k-card k-pad"><div class="k-q" data-quiz></div></div>`);

/* ===== Display ===== */
add('card', 'display', 'Card', `<div class="k-card">
  <div class="k-pad" style="padding-bottom:0"><b class="k-title">New project</b><div class="k-hint">Name it after the product area. Add members later.</div></div>
  <div class="k-pad k-stack"><label class="k-field"><span class="k-label fg">Name</span><input class="k-input" placeholder="Mobile onboarding"></label><label class="k-field"><span class="k-label fg">Template</span><select class="k-native"><option>Blank</option><option>Kanban</option><option>Roadmap</option></select></label></div>
  <div class="k-pad k-between" style="padding-top:0"><button class="k-btn">Cancel</button><button class="k-btn k-primary">Create</button></div>
</div>`);
add('badge', 'display', 'Badge', `<div class="k-card k-pad k-stack">
  <div class="k-row k-wrap"><span class="k-badge">Badge</span><span class="k-badge sec">Secondary</span><span class="k-badge out">Outline</span><span class="k-badge bad">Destructive</span></div>
  <div class="k-row k-wrap"><span class="k-badge acc">${I('check')}Verified</span><span class="k-badge num">8</span><span class="k-badge num bad">99+</span><span class="k-badge out">${I('zap')}Beta</span></div>
  <div class="k-row k-wrap"><span class="k-tag ok">Active</span><span class="k-tag warn">Pending</span><span class="k-tag bad">Failed</span><span class="k-tag">Draft</span><span class="k-tag acc">New</span></div>
</div>`);
add('avatar', 'display', 'Avatar', `<div class="k-card k-pad k-stack">
  <div class="k-row" style="gap:12px">${av('AM', 260, 'lg img')}${av('JP', 200, 'lg')}<span class="k-av lg" style="--h:30">LO<span class="st"></span></span>${av('SR', 140, 'lg sq')}</div>
  <div class="k-avs">${av('AM', 260, 'img')}${av('JP', 200, 'img')}${av('LO', 30, 'img')}${av('SR', 140, 'img')}<span class="k-av more">+5</span></div>
  <div class="k-row">${av('KT', 330, 'sm')}${av('RB', 170, 'sm')}${av('MC', 50, 'sm')}<span class="k-hint">and 12 others reviewed this</span></div>
</div>`);
add('item', 'display', 'Item', `<div class="k-stack" style="gap:8px">
  <div class="k-item out"><span class="k-media acc">${I('shield')}</span><div class="k-grow"><b>Two-factor authentication</b><span>Verify via email or phone.</span></div><button class="k-btn k-sm">Enable</button></div>
  <div class="k-item out"><span class="k-media">${I('okc')}</span><div class="k-grow"><b>Your profile has been verified</b></div>${I('right')}</div>
  <div class="k-item muted">${av('AM', 260, 'img')}<div class="k-grow"><b>Ava Moreno</b><span>ava@lumen.app</span></div><button class="k-btn k-icon k-sm k-ghost" aria-label="Message">${I('msg')}</button></div>
</div>`);
add('separator', 'display', 'Separator', `<div class="k-card k-pad k-stack">
  <div><b style="font-weight:500">Lumen Analytics</b><div class="k-hint">Product workspace · 14 projects</div></div>
  <div class="k-sep"></div>
  <div class="k-row" style="gap:8px 12px;font-size:13.5px;flex-wrap:wrap"><span>Issues</span><span class="k-sep v"></span><span>Releases</span><span class="k-sep v"></span><span>Docs</span><span class="k-sep v"></span><span>Invoices</span></div>
</div>`);
add('typography', 'display', 'Typography', `<div class="k-card k-pad k-stack k-type">
  <h1>Release review, v4.2</h1>
  <p class="lead">Thursday 14 November. Mira, Tomás and the support lead.</p>
  <h3>Checkout</h3>
  <p>The coupon field rejects codes typed in lowercase. Tomás will fix it before <code>v4.2.1</code> goes out.</p>
  <blockquote>“If the migration runs long again, we roll back.”</blockquote>
  <ul><li>Logs in /incidents/2026-11-14</li><li>Next review after the beta</li><li>Bugs: 7 open, 3 closed</li></ul>
</div>`);
add('alert', 'display', 'Alert', `<div class="k-stack" style="gap:10px">
  <div class="k-alert">${I('info')}<div><b>v4.2 is live</b><p>Three dashboards changed since you last opened this project.</p></div></div>
  <div class="k-alert">${I('okc')}<div><b>Sent to Fernwood</b><p>The link expires on 30 December.</p></div></div>
  <div class="k-alert bad">${I('alert')}<div><b>Unable to process your payment.</b><p>The card ending 4417 was declined. Update it by 15 December to keep access.</p></div></div>
</div>`);
add('empty', 'display', 'Empty', `<div class="k-empty">
  <span class="k-eic">${I('folder')}</span><b class="k-title">No dashboards yet</b>
  <span class="k-hint" style="max-width:260px">Connect a data source, or import a dashboard from another project.</span>
  <div class="k-row" style="margin-top:6px"><button class="k-btn k-primary k-sm">Upload</button><button class="k-btn k-sm">Import</button></div>
  <a class="k-link k-hint" style="margin-top:4px">Which sources work?</a>
</div>`);
add('skeleton', 'display', 'Skeleton', `<div class="k-card k-pad k-stack">
  <div class="k-row" style="gap:12px"><span class="k-sk c"></span><div class="k-grow" style="gap:8px"><span class="k-sk" style="width:70%"></span><span class="k-sk" style="width:45%"></span></div></div>
  <span class="k-sk img"></span><span class="k-sk"></span><span class="k-sk" style="width:80%"></span>
</div>`);
add('spinner', 'display', 'Spinner', `<div class="k-card k-pad k-stack" style="align-items:flex-start">
  <div class="k-row" style="gap:20px"><span class="k-spin lg"></span><span class="k-dots3" style="color:var(--fg)"><i></i><i></i><i></i></span><span class="k-bars3"><i></i><i></i><i></i><i></i></span></div>
  <button class="k-btn k-primary" disabled><span class="k-spin"></span>Please wait</button>
  <span class="k-badge sec"><span class="k-spin" style="width:10px;height:10px;border-width:1.5px"></span>Syncing</span>
</div>`);
add('progress', 'display', 'Progress', `<div class="k-card k-pad k-stack" style="gap:16px">
  <div class="k-field"><span class="k-between k-hint"><span>Uploading</span><span data-prog-out>0%</span></span><div class="k-prog" data-prog-anim><span></span></div></div>
  <div class="k-field"><span class="k-between k-hint"><span>Storage</span><span>7.2 of 10 GB</span></span><div class="k-prog" style="--p:72%"><span></span></div></div>
  <div class="k-field"><span class="k-between k-hint"><span>Profile</span><span>3 of 5</span></span><div class="k-prog thin" style="--p:60%"><span></span></div></div>
</div>`);
add('accordion', 'display', 'Accordion', `<div class="k-card k-pad k-acc" style="padding-top:4px;padding-bottom:4px">
  <details open><summary>Who can see a shared dashboard?${I('down')}</summary><div>Only people with the link. Links expire after 30 days unless you pin them.</div></details>
  <details><summary>Can guests leave comments?${I('down')}</summary><div>Yes, on any chart. They do not need an account, just a name and email the first time.</div></details>
  <details><summary>How long is event data kept?${I('down')}</summary><div>90 days on Studio. Forever on Practice.</div></details>
</div>`);
add('collapsible', 'display', 'Collapsible', `<div class="k-coll"><details open>
  <summary class="k-between" style="padding:4px 0 8px"><b style="font-size:14px;font-weight:600">v4.2 changed 3 endpoints</b><span class="k-btn k-icon k-sm k-ghost">${I('updown')}</span></summary>
  <div class="k-stack" style="gap:6px"><div class="k-row-box">POST /v2/invoices</div><div class="k-row-box">GET /v2/events</div><div class="k-row-box">POST /v2/sso/callback</div></div>
</details></div>`);

/* ===== Data & media ===== */
add('table', 'data', 'Table', `<div class="k-card k-tscroll"><table class="k-table">
  <thead><tr><th>Invoice</th><th>Status</th><th>Account</th><th class="r">Amount</th></tr></thead>
  <tbody>
    <tr><td class="mono">INV-1041</td><td><span class="k-tag ok">Paid</span></td><td>Fernwood</td><td class="r">$4,250.00</td></tr>
    <tr><td class="mono">INV-1042</td><td><span class="k-tag warn">Sent</span></td><td>Northwind Labs</td><td class="r">$1,180.00</td></tr>
    <tr><td class="mono">INV-1043</td><td><span class="k-tag bad">Overdue</span></td><td>Kite &amp; Co</td><td class="r">$2,640.00</td></tr>
    <tr><td class="mono">INV-1044</td><td><span class="k-tag ok">Paid</span></td><td>Basalt Inc.</td><td class="r">$915.50</td></tr>
  </tbody>
  <tfoot><tr><td colspan="3">Total</td><td class="r">$8,985.50</td></tr></tfoot>
</table></div>`);
add('data-table', 'data', 'Data Table', `<div class="k-stack" data-dtable style="gap:10px">
  <div class="k-row"><div class="k-igroup" style="flex:1;--ctl-h:32px"><span class="k-addon">${I('filter')}</span><input placeholder="Filter emails…" data-dt-filter></div><button class="k-btn k-sm">${I('cols')}Columns</button></div>
  <div class="k-card k-tscroll"><table class="k-table"><thead><tr><th style="width:1%"><input type="checkbox" class="k-check" data-dt-all aria-label="Select all"></th><th>Status</th><th><button class="k-sort" data-dt-sort="email">Email${I('updown')}</button></th><th class="r"><button class="k-sort" data-dt-sort="amt">Amount${I('updown')}</button></th></tr></thead><tbody></tbody></table></div>
  <div class="k-between"><span class="k-hint" data-dt-count></span><div class="k-row"><button class="k-btn k-xs" disabled>Previous</button><button class="k-btn k-xs">Next</button></div></div>
</div>`);
add('chart', 'data', 'Chart', `<div class="k-card k-pad k-stack">
  <div class="k-between"><div><b class="k-title" style="font-size:15px">Active users</b><div class="k-hint">July to December 2026 · in thousands</div></div><div class="k-legend"><span><i></i>Paid</span><span><i class="b"></i>Trial</span></div></div>
  <div class="k-chart">${[[212, 64, 'Jul'], [148, 92, 'Aug'], [261, 58, 'Sep'], [283, 71, 'Oct'], [244, 103, 'Nov'], [131, 40, 'Dec']].map(([a, b, m]) => `<div class="g" data-tip="${m}\nPaid ${a}k\nTrial ${b}k"><span style="--h:${a / 3.2}%"></span><span class="b" style="--h:${b / 3.2}%"></span></div>`).join('')}</div>
  <div class="k-axis"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
  <div class="k-hint">December so far: 12 of 31 days</div>
</div>`);
add('code-block', 'data', 'Code Block', `<div class="k-stack" style="gap:10px">
  <div class="k-code"><div class="k-code-h">${I('file')}theme.config.ts<button class="k-btn k-xs k-ghost" data-copy>${I('copy')}Copy</button></div><pre>${[
    ['<span class="kw">export const</span> <span class="fn">theme</span> = {', ''],
    ['  radius: <span class="st">"12px"</span>,', 'del'],
    ['  radius: <span class="st">"var(--r)"</span>,', 'add'],
    ['  font: <span class="st">"Geist"</span>,', ''],
    ['  <span class="cm">// one accent, used sparingly</span>', ''],
    ['  accent: <span class="st">"#2563eb"</span>,', ''],
    ['}', ''],
  ].map(([l, c], i) => `<span class="ln ${c}" data-n="${i + 1}">${l}</span>`).join('')}</pre></div>
  <div class="k-code"><div class="k-code-h">${I('terminal')}<div class="tabs" data-seg><button class="on" data-cmd="pnpm dlx kit@latest add button">pnpm</button><button data-cmd="npx kit@latest add button">npm</button><button data-cmd="bunx kit@latest add button">bun</button></div><button class="k-btn k-xs k-ghost" data-copy>${I('copy')}</button></div><div class="term"><span class="p">$ </span><span data-cmd-out>pnpm dlx kit@latest add button</span></div></div>
</div>`);
add('aspect-ratio', 'data', 'Aspect Ratio', `<div class="k-stack" style="gap:10px">
  <div class="k-ratio"><span class="sun"></span><span class="hill"></span><span class="hill b"></span><span class="cap">16 : 9</span></div>
  <div class="k-row" style="gap:10px"><div class="k-ratio" style="--ar:1"><span class="sun"></span><span class="hill"></span><span class="cap">1 : 1</span></div><div class="k-ratio" style="--ar:3/4"><span class="sun"></span><span class="hill b"></span><span class="cap">3 : 4</span></div></div>
</div>`);
add('carousel', 'data', 'Carousel', `<div data-carousel><div class="k-carousel"><div class="k-track">${[1, 2, 3, 4, 5].map(n => `<div class="k-slide">${n}</div>`).join('')}</div></div>
  <div class="k-car-nav"><button class="k-btn k-icon k-sm k-pill" data-car="-1" aria-label="Previous">${I('left')}</button><div class="k-dots">${[1, 2, 3, 4, 5].map((n, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><button class="k-btn k-icon k-sm k-pill" data-car="1" aria-label="Next">${I('right')}</button></div></div>`);
add('scroll-area', 'data', 'Scroll Area', `<div class="k-stack" style="gap:10px">
  <div class="k-scroll"><div class="in"><b class="k-label fg" style="display:block;margin-bottom:4px">Open issues</b>${SHEETS.map((n, i) => `<div>LUM-${201 + i * 3} &nbsp;${n}</div>`).join('')}</div></div>
  <div class="k-hscroll">${[30, 200, 280, 140, 330].map(h => `<div class="k-ratio" style="--accent:hsl(${h} 70% 55%)"><span class="sun"></span><span class="hill"></span></div>`).join('')}</div>
</div>`);
add('resizable', 'data', 'Resizable', `<div class="k-resz" data-resz>
  <div class="k-pane" style="flex:0 0 40%">Sidebar</div><div class="k-handle"></div>
  <div class="k-pane" style="flex:1"><div class="k-resz v" data-resz><div class="k-pane" style="flex:0 0 45%">Header</div><div class="k-handle"></div><div class="k-pane" style="flex:1">Content</div></div></div>
</div>`);

/* ===== Navigation ===== */
add('breadcrumb', 'nav', 'Breadcrumb', `<div class="k-card k-pad k-stack">
  <nav class="k-crumbs"><a>${I('home')}</a>${I('right')}<span class="ell">${I('more')}</span>${I('right')}<a>Lumen Analytics</a>${I('right')}<span class="cur">LUM-310 Coupon field</span></nav>
  <nav class="k-crumbs"><a>Settings</a><span>/</span><a>Team</a><span>/</span><span class="cur">Roles</span></nav>
</div>`);
add('pagination', 'nav', 'Pagination', `<div class="k-card k-pad"><div class="k-pager" data-pager data-cur="2" data-total="10"></div></div>`);
add('tabs', 'nav', 'Tabs', `<div class="k-stack" data-tabs style="gap:10px">
  <div class="k-seg" data-seg><button class="on" data-t="acc">Account</button><button data-t="pw">Password</button></div>
  <div class="k-card k-pad k-stack k-pane-t on" data-pane="acc" style="flex-direction:column"><div><b class="k-title">Account</b><div class="k-hint">Shown on invoices and receipts.</div></div><label class="k-field"><span class="k-label fg">Name</span><input class="k-input" value="Ava Moreno"></label><button class="k-btn k-primary" style="align-self:flex-start">Save changes</button></div>
  <div class="k-card k-pad k-stack k-pane-t" data-pane="pw" style="flex-direction:column"><div><b class="k-title">Password</b><div class="k-hint">At least 12 characters.</div></div><label class="k-field"><span class="k-label fg">Current</span><input class="k-input" type="password" value="hunter22"></label><label class="k-field"><span class="k-label fg">New</span><input class="k-input" type="password"></label><button class="k-btn k-primary" style="align-self:flex-start">Save password</button></div>
  <div class="k-tabs" data-seg><button class="on">Issues</button><button>Releases</button><button>Docs</button></div>
</div>`);
add('navigation-menu', 'nav', 'Navigation Menu', `<div>
  <div class="k-nav" data-seg><button class="on">Product ${I('down')}</button><button>Who it is for ${I('down')}</button><button>Pricing</button></div>
  <div class="k-pop k-navpanel">
    <div class="k-feat"><span class="k-eic" style="width:34px;height:34px;margin-bottom:auto">${I('layers')}</span><b>Lumen</b><span>Product analytics, issues and releases for small software teams.</span></div>
    <div class="k-navlink"><b>Dashboards</b><span>Every metric, every team, one place.</span></div>
    <div class="k-navlink"><b>Releases</b><span>Ship a version and see who adopted it.</span></div>
    <div class="k-navlink"><b>Guest comments</b><span>Pinned to the chart, no account needed.</span></div>
  </div></div>`);
add('sidebar', 'nav', 'Sidebar', `<div class="k-app" data-app>
  <aside class="k-sb">
    <div class="ws"><span class="logo-k">L</span><div><b>Lumen</b><span>Pro plan</span></div></div>
    <div class="grp">Platform</div>
    <button class="on" data-sbi>${I('inbox')}Inbox</button><button data-sbi>${I('folder')}Projects</button><button data-sbi>${I('chart')}Dashboards</button><button data-sbi>${I('settings')}Settings</button>
    <div class="grp">Projects</div>
    <button data-sbi>${I('box')}Checkout v2</button><button data-sbi>${I('home')}Mobile onboarding</button>
  </aside>
  <div class="k-appmain"><div class="k-appbar"><button class="k-btn k-icon k-xs k-ghost" data-sb-toggle aria-label="Toggle sidebar">${I('panel')}</button><span class="k-sep v"></span>Projects <span style="opacity:.5">/</span> <span style="color:var(--fg)">Checkout v2</span></div><div class="k-appbody"><i></i><i></i><i></i></div></div>
</div>`);

/* ===== Overlays ===== */
const ghost = `<div class="ghost"><i></i><i></i><i></i></div>`;
add('dialog', 'overlay', 'Dialog', `<div class="k-screen open">${ghost}<button class="k-btn k-sm opener" data-screen-open>Edit profile</button><div class="k-scrim" data-close></div>
  <div class="k-dlg"><button class="k-btn k-icon k-xs k-ghost x" data-close aria-label="Close">${I('x')}</button><div><b class="k-title">Edit profile</b><div class="k-hint">Shown to guests on shared dashboards.</div></div>
  <label class="k-field"><span class="k-label fg">Name</span><input class="k-input" value="Ava Moreno"></label><label class="k-field"><span class="k-label fg">Role</span><input class="k-input" value="Associate"></label>
  <div class="k-dlg-f"><button class="k-btn" data-close>Cancel</button><button class="k-btn k-primary" data-close>Save changes</button></div></div></div>`);
add('alert-dialog', 'overlay', 'Alert Dialog', `<div class="k-screen open">${ghost}<button class="k-btn k-sm k-danger opener" data-screen-open>Delete project</button><div class="k-scrim"></div>
  <div class="k-dlg"><div><b class="k-title">Delete Checkout v2?</b><div class="k-hint" style="margin-top:4px">214 issues and every release note go with it. Guests lose their shared links straight away. This cannot be undone.</div></div>
  <div class="k-dlg-f"><button class="k-btn" data-close>Cancel</button><button class="k-btn k-danger" data-close>Delete</button></div></div></div>`);
add('sheet', 'overlay', 'Sheet', `<div class="k-screen open">${ghost}<button class="k-btn k-sm opener" data-screen-open>Open sheet</button><div class="k-scrim" data-close></div>
  <div class="k-sheet"><div class="k-between"><b class="k-title">Edit profile</b><button class="k-btn k-icon k-xs k-ghost" data-close aria-label="Close">${I('x')}</button></div><div class="k-hint">Guests see this on shared dashboards.</div>
  <label class="k-field"><span class="k-label fg">Name</span><input class="k-input" value="Ava Moreno"></label><label class="k-row" style="gap:10px;font-size:13px"><button class="k-switch on" role="switch" aria-checked="true"></button>Public profile</label>
  <div class="k-dlg-f"><button class="k-btn k-primary k-block" data-close>Save changes</button></div></div></div>`);
add('drawer', 'overlay', 'Drawer', `<div class="k-screen open">${ghost}<button class="k-btn k-sm opener" data-screen-open>Open drawer</button><div class="k-scrim" data-close></div>
  <div class="k-drawer"><span class="handle"></span><b class="k-title">Weekly target</b><span class="k-hint" style="margin-top:-8px">Story points your team plans to ship this sprint.</span>
  <div class="k-goal" data-goal><button class="k-btn k-icon k-pill" data-g="-1" aria-label="Decrease">${I('minus')}</button><div style="text-align:center"><div class="k-num" data-goal-v>32</div><span class="k-label">Points / sprint</span></div><button class="k-btn k-icon k-pill" data-g="1" aria-label="Increase">${I('plus')}</button></div>
  <div class="k-minibars">${[40, 30, 55, 45, 70, 60, 80, 65, 50, 75, 90, 60].map(h => `<i style="--h:${h}%"></i>`).join('')}</div>
  <button class="k-btn k-primary k-block" data-close>Submit</button></div></div>`);
add('toast', 'overlay', 'Toast', `<div class="k-stack" style="gap:12px">
  <div class="k-toaststack" data-toasts></div>
  <div class="k-row"><button class="k-btn k-sm" data-toast-add>Show toast</button><span class="k-hint">Hover the stack to expand.</span></div>
</div>`);
add('command', 'overlay', 'Command', `<div class="k-pop k-cmd" data-cmd style="width:100%">
  <div class="k-igroup"><span class="k-addon">${I('search')}</span><input placeholder="Type a command or search…" data-filter></div>
  <div class="grp">Suggestions</div>
  <button class="k-mi k-opt">${I('plus')}New issue</button><button class="k-mi k-opt">${I('folder')}Open project…</button><button class="k-mi k-opt" disabled>${I('upload')}Import CSV</button>
  <div class="grp">Settings</div>
  <button class="k-mi k-opt">${I('user')}Profile<span class="sc">⌘P</span></button><button class="k-mi k-opt">${I('credit')}Billing<span class="sc">⌘B</span></button><button class="k-mi k-opt">${I('settings')}Settings<span class="sc">⌘S</span></button>
  <div class="k-hint" data-noresults style="display:none;padding:18px;text-align:center">No results found.</div>
</div>`);

/* ===== Chat & AI ===== */
add('bubble', 'chat', 'Bubble', `<div class="k-card k-pad k-stack" style="gap:14px">
  <div class="k-bub-col"><div class="k-bub">Still on for standup at 9?</div><div class="k-bub">Staging is back up on the east cluster now.</div><span class="k-react" data-react>${I('heart')}<span>2</span></span></div>
  <div class="k-bub-col me"><div class="k-bub">Yes, see you in the call.</div><div class="k-bub">Bringing the new pricing page.</div><span class="k-bub-meta">Read 10:42</span></div>
  <div class="k-bub-col"><div class="k-bub out"><div class="more">Also the database migration is due Friday. If it runs long like last time I would rather roll back at the cutover than argue about missing rows later, so could you be online from 7:30?</div><button class="tgl" data-more>Show more</button></div></div>
</div>`);
add('message', 'chat', 'Message', `<div class="k-card k-pad k-stack" style="gap:18px">
  <div class="k-msg me">${av('AM', 260, 'sm img')}<div class="k-grow"><div class="k-msg-h"><b>You</b><span>10:41</span></div><div class="k-msg-b">What changed between v4.1 and v4.2?</div></div></div>
  <div class="k-msg"><span class="k-av sm sq" style="--h:0;background:var(--fill-2);color:var(--fg)">S</span><div class="k-grow"><div class="k-msg-h"><b>Assistant</b><span>10:41</span></div>
  <div class="k-msg-b">Billing: invoices support net-60 terms<br>API: rate limit raised to 1,000 req/min<br>Auth: SSO is now on every plan</div>
  <div class="k-msg-f"><button class="k-btn k-icon k-xs k-ghost" data-copy aria-label="Copy">${I('copy')}</button><button class="k-btn k-icon k-xs k-ghost" aria-label="Good" data-thumb>${I('thumb')}</button><button class="k-btn k-icon k-xs k-ghost" aria-label="Retry">${I('refresh')}</button></div></div></div>
</div>`);
add('message-scroller', 'chat', 'Message Scroller', `<div class="k-stack" style="gap:8px">
  <div class="k-scroller" data-scroller><div class="in"></div><button class="k-btn k-xs k-pill k-jump" data-jump>${I('arrowdown')}Jump to latest</button></div>
  <div class="k-row"><button class="k-btn k-sm k-primary" data-stream>Send a message</button><span class="k-hint">Scroll up to see the jump button.</span></div>
</div>`);
add('marker', 'chat', 'Marker', `<div class="k-card k-pad k-stack" style="gap:14px">
  <div class="k-marker-sep">Today</div>
  <div class="k-marker-note">${I('user')}Sam from Fernwood joined</div>
  <div class="k-marker-row">${I('layers')}<span><b>v4.2 published</b> · 3 areas changed</span></div>
  <div class="k-marker-st"><span class="k-dots3"><i></i><i></i><i></i></span><span class="k-shimmer">Checking 14 endpoints…</span></div>
  <div class="k-marker-sep">Unread</div>
</div>`);
add('attachment', 'chat', 'Attachment', `<div class="k-stack" style="gap:8px">
  <div class="k-att"><div class="thumb"><div class="k-ratio"><span class="sun"></span><span class="hill"></span></div></div><div class="k-grow"><b>pricing-page-02.png</b><span>PNG · 1.8 MB · 2400×1350</span></div><button class="k-btn k-icon k-xs k-ghost" data-remove aria-label="Remove">${I('x')}</button></div>
  <div class="k-att"><span class="fi">PDF</span><div class="k-grow"><b>release-notes-4.2.pdf</b><span>Uploading · 64%</span><div class="k-prog thin" data-prog-anim><span></span></div></div><button class="k-btn k-icon k-xs k-ghost" data-remove aria-label="Cancel">${I('x')}</button></div>
  <div class="k-att err"><span class="fi">DWG</span><div class="k-grow"><b>events-export.csv</b><span>212 MB, the limit is 200 MB</span></div><button class="k-btn k-xs" >Retry</button></div>
  <div class="k-att-grid">${[260, 30, 180].map(h => `<div class="k-ratio" style="--accent:hsl(${h} 70% 55%)"><span class="sun"></span><span class="hill"></span></div>`).join('')}</div>
</div>`);
add('trace', 'chat', 'Trace', `<div class="k-card k-pad k-trace">
  <details open><summary>${I('clock')}Worked for 4 seconds${I('down', 'chev')}</summary><div class="body">Comparing v4.2 with v4.1 endpoint by endpoint. Docs-only changes are ignored.</div></details>
  <details open><summary>${I('tool')}Ran <span class="k-mono" style="color:var(--fg)">diff_releases</span>${I('down', 'chev')}</summary><div class="body"><div class="k-tool"><div class="h">${I('terminal')}diff_releases<span class="k-tag ok">0.3 s</span></div><pre>set: api  B → C
3 changed · 11 unchanged</pre></div></div></details>
  <details><summary>${I('file')}Opened 3 endpoints${I('down', 'chev')}</summary><div class="body"><div class="k-src"><a><i>1</i>/v2/invoices</a><a><i>2</i>/v2/events</a><a><i>3</i>/v2/sso</a></div></div></details>
  <div class="k-marker-st" style="padding:6px 4px">${I('okc')}<span>3 endpoints changed. The largest is the rate limit on /v2/events.</span></div>
</div>`);
add('direction', 'chat', 'Direction', `<div class="k-card k-pad k-stack k-dir" data-dir-root dir="ltr">
  <div class="k-seg" data-seg data-dir><button class="on" data-d="ltr">LTR</button><button data-d="rtl">RTL</button></div>
  <div class="k-igroup"><span class="k-addon">${I('search')}</span><input placeholder="Search · بحث"></div>
  <div class="k-row"><span class="k-badge sec">مرحباً</span><span class="k-badge out">Hello</span></div>
  <div class="k-between"><span>Notifications</span><button class="k-switch on" role="switch" aria-checked="true"></button></div>
  <div class="k-row"><button class="k-btn k-primary">${I('arrow')}Continue</button><button class="k-btn">Back</button></div>
</div>`);

/* ===== Patterns ===== */
add('stat', 'patterns', 'Stat', `<div class="k-card k-pad k-stack" style="gap:8px">
  <div class="k-between"><span class="k-label">MRR in November</span><span class="k-delta">↑ 12.4%</span></div>
  <b class="k-num">$48,215</b>
  <svg class="k-spark" viewBox="0 0 120 36" preserveAspectRatio="none"><path class="a" d="M0,28 L15,24 L30,26 L45,17 L60,20 L75,11 L90,14 L105,6 L120,8 L120,36 L0,36Z"/><path class="l" d="M0,28 L15,24 L30,26 L45,17 L60,20 L75,11 L90,14 L105,6 L120,8"/></svg>
  <span class="k-hint">vs. October</span>
</div>`);
add('pricing', 'patterns', 'Pricing', `<div class="k-card k-pad k-stack" data-price>
  <div class="k-between"><span class="k-label">Studio</span><div class="k-seg" data-seg style="--ctl-h:28px"><button class="on" data-p="24">Monthly</button><button data-p="19">Yearly</button></div></div>
  <div class="k-row" style="align-items:baseline;gap:6px"><b class="k-num" data-price-out>$24</b><span class="k-hint">per seat / month</span></div>
  <ul class="k-checks"><li>${I('check')}Unlimited dashboards</li><li>${I('check')}Guest share links</li><li>${I('check')}90 days of event history</li></ul>
  <button class="k-btn k-primary k-block">Switch to Studio</button>
</div>`);
add('settings-list', 'patterns', 'Settings List', `<div class="k-card k-list">
  <div class="k-li head"><b>Notifications</b></div>
  <div class="k-li"><div class="k-grow"><b>Push</b><span>Mentions and replies</span></div><button class="k-switch on" role="switch" aria-checked="true"></button></div>
  <div class="k-li"><div class="k-grow"><b>Weekly digest</b><span>Every Monday at 9:00</span></div><button class="k-switch on" role="switch" aria-checked="true"></button></div>
  <div class="k-li"><div class="k-grow"><b>Product news</b><span>Launches and tips</span></div><button class="k-switch" role="switch" aria-checked="false"></button></div>
</div>`);
add('onboarding', 'patterns', 'Onboarding', `<div class="k-card k-pad k-stack" data-steps>
  <div class="k-between"><b class="k-title">Get started</b><span class="k-hint" data-steps-out>2 of 4</span></div>
  <div class="k-prog" style="--p:50%" data-steps-bar><span></span></div>
  <div class="k-stack" style="gap:2px">
    <div class="k-step done"><span class="k-sdot">${I('check')}</span>Create a project</div>
    <div class="k-step done"><span class="k-sdot">${I('check')}</span>Invite your team</div>
    <div class="k-step"><span class="k-sdot">${I('check')}</span>Connect a data source</div>
    <div class="k-step"><span class="k-sdot">${I('check')}</span>Share a dashboard</div>
  </div></div>`);
add('player', 'patterns', 'Now Playing', `<div class="k-card k-pad k-stack k-player" data-player>
  <div class="k-row" style="gap:14px"><span class="art"></span><div class="k-grow"><b class="k-title" style="font-size:16px">Release walkthrough</b><span class="k-hint">Product demo · Episode 4</span></div><button class="k-btn k-icon k-sm k-ghost" data-react aria-label="Like">${I('heart')}</button></div>
  <div><div class="k-prog thin" style="--p:38%" data-player-bar><span></span></div><div class="k-between k-hint k-mono" style="margin-top:6px;font-size:11px"><span data-player-t>1:24</span><span>3:41</span></div></div>
  <div class="ctrls"><button class="k-btn k-icon k-ghost" aria-label="Previous">${I('back')}</button><button class="k-btn k-icon k-primary k-pill" data-play aria-label="Play">${I('play')}</button><button class="k-btn k-icon k-ghost" aria-label="Next">${I('fwd')}</button></div>
</div>`);
add('members', 'patterns', 'Members', `<div class="k-card k-list">
  <div class="k-li head"><div class="k-grow"><b>Members</b></div><button class="k-btn k-sm k-primary">${I('plus')}Invite</button></div>
  ${[['AM', 'Ava Moreno', 'ava@lumen.app', 260, 'Owner'], ['JP', 'Jon Park', 'jon@lumen.app', 200, 'Admin'], ['LO', 'Lena Ortiz', 'lena@lumen.app', 30, 'Editor']].map(([a, n, e, h, r]) => `<div class="k-li">${av(a, h, 'img')}<div class="k-grow"><b>${n}</b><span>${e}</span></div><button class="k-btn k-xs" data-role>${r}${I('down')}</button></div>`).join('')}
</div>`);

/* ===== Widgets (habit · bento · analytics · ai) ===== */
const ring = (p, lbl, s = 44, cls = '', rc = '') => `<span class="w-ring ${cls}" style="--s:${s}px;--p:${p}${rc ? `;--rc:${rc}` : ''}"><svg viewBox="0 0 36 36"><circle class="tr" cx="18" cy="18" r="16" pathLength="100"/><circle class="pr" cx="18" cy="18" r="16" pathLength="100"/></svg><span class="lbl">${lbl}</span></span>`;
const tools = `<span class="w-tools"><button aria-label="Expand">${I('expand')}</button><button aria-label="Edit">${I('edit')}</button><button aria-label="More">${I('more')}</button></span>`;
const DOW = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const WAVE = [22, 38, 30, 64, 48, 81, 56, 34, 72, 93, 61, 44, 27, 52, 70, 47, 33, 58, 86, 66, 40, 25, 36, 62, 77, 50, 31, 45, 68, 54, 29, 19, 34, 24];
const VIS = [41, 55, 38, 62, 70, 48, 52, 66, 58, 44, 39, 61, 73, 57, 50, 46, 64, 69, 55, 42, 37, 58, 71, 63, 88, 60, 47, 53, 66, 49, 40, 57, 62, 45];
const HR = [34, 52, 41, 63, 38, 57, 72, 45, 30, 49, 66, 54, 39, 61, 47, 70, 58, 94, 62, 44, 36, 53, 68, 50, 41, 59, 75, 48, 33, 46, 64, 57, 38, 52, 71, 43, 31, 49, 60, 40];

add('memory-card', 'widgets', 'Saved preference', `<div class="k-card w w-mem" data-mem>
  <div class="k-between"><b style="font-weight:600;font-size:15px">Saved to preferences</b><span class="w-ic ghost" style="width:28px;height:28px">${I('check')}</span></div>
  <span class="k-label" data-mem-k>Currency:</span>
  <div class="w-memtxt" data-mem-v><span>Show revenue in EUR, not USD</span></div>
</div>`);
add('habit-week', 'widgets', 'Streak · Week', `<div class="k-card k-pad w" data-habit data-total="90" data-base="33" data-st="d,h,f,f,f,f,f" style="--rc:var(--c1)">
  <div class="w-hab-h"><span class="w-ic lg">${I('user')}</span><div><b>Daily standup</b><span>Weekdays · Attended <b style="display:inline;font-size:13px" data-habit-n>34</b><i>/90</i></span></div><button class="k-btn k-icon k-ghost k-sm" aria-label="Calendar">${I('calcheck')}</button></div>
  <div class="w-week" data-week></div>
</div>`);
add('habit-swipe', 'widgets', 'Streak · Swipe actions', `<div class="w-swipe open" data-swipe>
  <div class="w-swipe-rail"><button aria-label="Edit">${I('edit')}</button><i></i><button aria-label="Delete" data-swipe-del>${I('trash')}</button></div>
  <div class="k-card k-pad w" data-habit data-total="90" data-base="72" data-st="d,x,f,f,f,f,f" style="--rc:var(--accent-2)">
    <div class="w-hab-h"><span class="w-ic ok lg" style="background:var(--accent-2)">${I('upload')}</span><div><b>Deploys</b><span>4 a week · <b style="display:inline;font-size:13px" data-habit-n>73</b><i>/90</i></span></div><button class="k-btn k-icon k-ghost k-sm" aria-label="Calendar">${I('calcheck')}</button></div>
    <div class="w-week" data-week></div>
  </div></div>`);
add('habit-month', 'widgets', 'Streak · Month', `<div class="k-card k-pad w" data-hmonth style="gap:16px">
  <div class="w-hab-h"><span class="w-ic lg">${I('user')}</span><div><b>Daily standup</b><span class="k-hint">Weekdays</span></div><button class="k-btn k-icon k-ghost k-sm" aria-label="Calendar">${I('calendar')}</button></div>
  <div class="k-between"><button class="k-btn k-icon k-ghost k-xs" aria-label="Previous">${I('left')}</button><span class="k-label fg" style="letter-spacing:.06em;text-transform:uppercase">December</span></div>
  <div class="w-mcal" data-mcal></div>
  <div class="w-pbar" data-mcal-bar><span></span><em>Completed <b data-mcal-n>0</b>/31</em></div>
</div>`);
add('progress-rings', 'widgets', 'Progress Rings', `<div class="k-card k-pad"><div class="w-cluster" data-cluster style="--rc:var(--accent-2)">
  <button class="w-bub" data-n="1" style="left:4%;top:58px">${ring(25, '1<i>/4</i>', 58, '', 'var(--accent-2)')}</button>
  <button class="w-checkbig" data-pop style="left:36%;top:12px;border:0;cursor:pointer;--rc:var(--accent-2)">${I('check')}</button>
  <button class="w-bub" data-n="2" style="left:58%;top:94px">${ring(50, '2<i>/4</i>', 62, '', 'var(--accent-2)')}</button>
  <button class="w-bub" data-n="3" style="left:80%;top:56px">${ring(75, '3<i>/4</i>', 46, 'thin', 'var(--accent-2)')}</button>
</div><div class="k-hint" style="text-align:center">Tap a ring to log a deploy.</div></div>`);
add('wifi-tile', 'widgets', 'Tile · Toggle', `<div class="k-card w-tile" data-wifi>
  <div class="top"><span class="w-ic" style="background:var(--c1)">${I('wifi')}</span><button class="w-arrow" aria-label="Open">${I('ne')}</button></div>
  <div style="margin-top:auto"><div class="ttl">Realtime</div><div class="sub" data-wifi-s>Connected · eu-west-1</div></div>
  <div class="w-glowsw" style="align-self:flex-end;margin-top:6px"><button class="k-switch on" role="switch" aria-checked="true" aria-label="Wi-Fi"></button></div>
</div>`);
add('flight-tile', 'widgets', 'Tile · Deploy', `<div class="k-card inv w-tile">
  <span class="sub">Arrival in</span><span class="w-mid" data-eta>53<small>min</small></span>
  <div class="w-flight"><div><span>14:30</span><b>STG</b><span>Staging</span></div><div class="pl">${I('upload')}</div><div style="text-align:right"><span>16:30</span><b>PRD</b><span>Production</span></div></div>
  <div class="w-track"><span style="--p:58%" data-eta-bar></span></div>
</div>`);
add('distance-tile', 'widgets', 'Tile · Seats', `<div class="k-card k-pad w">
  <div class="k-between"><span class="w-big">42<small>seats</small></span>${ring(84, '84<br><i>%</i>', 56, 'thin')}</div>
  <div class="w-hr"></div>
  <div class="w-stats"><div><span>Plan</span><b>50 seats</b></div><div><span>Invited</span><b>6 pending</b></div><div><span>Renews</span><b>12 Jan</b></div></div>
</div>`);
add('battery-tile', 'widgets', 'Tile · Quota', `<div class="k-card w-tile" data-batt>
  <span class="w-mid" style="font-size:32px;display:flex;align-items:center;gap:4px"><span style="color:var(--accent)">${I('zap')}</span><span data-batt-v>57</span>%</span>
  <div class="w-batt" style="margin-top:auto">${[100, 100, 40, 0, 0].map(f => `<i style="--f:${f}%"></i>`).join('')}</div>
  <span class="sub" style="text-align:center">Quota · ~ <span data-batt-h>5</span> days left</span>
</div>`);
add('recorder-tile', 'widgets', 'Tile · Session replay', `<div class="k-card inv w-tile" data-rec>
  <div class="top"><div><div class="ttl">Session replay 3</div><div class="sub">12 · 12 · 26</div></div><button class="w-arrow" aria-label="Settings">${I('sliders')}</button></div>
  <div class="w-wave">${Array.from({ length: 34 }, (_, i) => `<i class="${i < 19 ? 'p' : ''}" style="--h:${WAVE[i]}%"></i>`).join('')}<span class="head"></span></div>
  <div class="k-between"><span class="k-mono" style="font-size:15px" data-rec-t>01:12:25</span><button class="w-rec" data-rec-btn aria-label="Pause">${I('pause')}</button></div>
</div>`);
add('clock-tile', 'widgets', 'Tile · Clock', `<div class="k-card w-tile sq" style="padding:10px"><svg viewBox="0 0 100 100" data-clock style="width:100%;height:100%">
  ${Array.from({ length: 60 }, (_, i) => { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 45 : 43; return `<line x1="${50 + Math.sin(a) * r1}" y1="${50 - Math.cos(a) * r1}" x2="${50 + Math.sin(a) * 47}" y2="${50 - Math.cos(a) * 47}" stroke="currentColor" stroke-width="${i % 5 ? .4 : .8}" opacity="${i % 5 ? .3 : .6}"/>`; }).join('')}
  ${[['XII', 50, 16], ['III', 85, 52], ['VI', 50, 88], ['IX', 15, 52]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="7" font-weight="500" fill="currentColor">${t}</text>`).join('')}
  <line data-h x1="50" y1="50" x2="50" y2="28" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
  <line data-m x1="50" y1="50" x2="50" y2="17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  <line data-s x1="50" y1="58" x2="50" y2="12" stroke="var(--accent)" stroke-width=".8" stroke-linecap="round"/>
  <circle cx="50" cy="50" r="2" fill="var(--accent)"/></svg></div>`);
add('gate-tile', 'widgets', 'Tile · Rollout', `<div class="k-card w-tile w-gate" style="--h:calc(100% - 26px)">
  <div class="top" style="padding:10px 4px 0"><span></span><span style="color:var(--fg)">${I('ne')}</span></div>
  <div style="margin-top:auto;padding:0 4px 6px"><div class="w-big" style="font-size:38px">v4.2</div><div class="ttl" style="margin-top:8px">Rollout gate open</div><div class="sub">Next wave in 26 min</div></div>
</div>`);
add('timezone-tile', 'widgets', 'Tile · Time zone', `<div class="k-row" style="gap:12px;align-items:stretch">
  <div class="k-card w-tile" data-tz="Asia/Tokyo" style="flex:1"><div class="ttl">Shibuya, Tokyo</div><div class="sub" data-tz-d></div><div class="w-tz"><span></span><i></i></div><span class="sub" data-tz-ap></span><div class="k-between"><span class="w-mid" data-tz-t></span><span class="w-chip" data-tz-diff></span></div></div>
  <div class="k-card inv w-tile" data-tz="America/New_York" style="flex:1"><div class="ttl">Brooklyn, NY</div><div class="sub" data-tz-d></div><div class="w-tz" style="--accent:var(--inv-fg)"><span></span><i></i></div><span class="sub" data-tz-ap></span><div class="k-between"><span class="w-mid" data-tz-t></span><span class="w-chip bad" data-tz-diff></span></div></div>
</div>`);
add('charging-tile', 'widgets', 'Tile · Sync', `<div class="k-card inv w-tile wide" style="aspect-ratio:1.6" data-charge>
  <span class="sub" style="display:flex;align-items:center;gap:6px;color:var(--fg)"><span style="color:var(--accent-2)">${I('zap')}</span>Syncing…</span>
  <span class="ttl" style="font-size:17px"><span data-charge-v>68</span>% · <span data-charge-m>37</span> min left</span>
  <div class="w-scale"><span>0</span><span>50</span><span>100</span></div>
  <div class="w-charge" style="margin-top:0"><span data-charge-bar></span></div>
</div>`);
add('activity-calendar', 'widgets', 'Deploy activity', `<div class="k-card inv k-pad w">
  <div class="k-between" style="align-items:flex-start"><b class="k-title" style="font-size:21px;font-weight:500">Daily<br>Activity</b><div class="k-row"><button class="w-arrow" style="background:none;border:1px solid var(--line)" aria-label="Pick date">${I('calendar')}</button><span class="w-pillsel"><span>December</span><span>2026</span></span></div></div>
  <div class="w-acal" data-acal style="margin-top:14px">${(() => { let h = ''; const st = { 1: 'r', 2: 'l', 3: 'l', 4: 'r', 5: 'l', 6: 'l', 7: 'l', 8: 'r', 9: 'l', 10: 'l', 11: 'r' }; for (let i = 0; i < 35; i++) { const d = i - 1; if (d < 1 || d > 31) h += `<button class="o">${d < 1 ? 30 + d : d - 31}</button>`; else h += `<button class="${d === 12 ? 't' : st[d] || ''}" ${d === 12 ? 'data-lbl="Today"' : ''} data-ad>${d}</button>`; } return h; })()}</div>
</div>`);
add('an-activity', 'widgets', 'Analytics · API usage', `<div class="k-card k-pad w">
  <div class="w-h">${I('activity')}API usage${I('info', 'inf')}${tools}</div>
  <div class="k-row" style="gap:26px;align-items:flex-end"><div><span class="w-mid">1,162<small>k</small></span><div class="k-hint">API calls</div></div><div><span class="w-mid">6.4<small>h</small></span><div class="k-hint">Build time</div></div><div><span class="w-mid">9,812</span><div class="k-hint">Events / min</div></div></div>
  <div class="w-stack" data-stack><span style="flex-grow:10;background:var(--c3)"></span><span style="flex-grow:70;background:var(--c2)"></span><span style="flex-grow:20;background:var(--c1)"></span></div>
  <div class="w-legend"><span><i style="background:var(--c3)"></i>Webhooks 10%</span><span><i style="background:var(--c2)"></i>REST 70%</span><span><i style="background:var(--c1)"></i>GraphQL 20%</span></div>
  <div class="w-stats"><div><b class="w-mid" style="font-size:22px">112<small>k</small></b></div><div><b class="w-mid" style="font-size:22px">818<small>k</small></b></div><div><b class="w-mid" style="font-size:22px">232<small>k</small></b></div></div>
</div>`);
add('an-visitor', 'widgets', 'Analytics · Visitors', `<div class="k-card k-pad w" style="gap:8px">
  <div class="w-h" style="font-size:13px">${I('eye')}Visitors<span class="w-up" style="margin-left:auto">↑ 8.3%</span></div>
  <span class="w-mid">118,406</span>
  <div class="w-vis">${Array.from({ length: 34 }, (_, i) => `<i class="${i === 24 ? 'on' : ''}" style="--h:${VIS[i]}%"></i>`).join('')}<span class="tag" style="left:68%">948</span></div>
  <div class="w-axis"><span>03–07</span><span>10–14</span><span>17–21</span><span>24–28</span></div>
</div>`);
add('an-heart', 'widgets', 'Analytics · Latency', `<div class="k-card k-pad w">
  <div class="w-h">${I('activity')}Latency${I('info', 'inf')}${tools}</div>
  <div class="k-row" style="gap:28px"><div><div class="k-hint">p95 today</div><span class="w-mid">94–127<small>ms</small></span></div><div><div class="k-hint">7-day baseline</div><span class="w-mid">80–124<small>ms</small></span></div></div>
  <div class="w-hr-bars">${Array.from({ length: 40 }, (_, i) => `<i style="--h:${HR[i]}%"></i>`).join('')}<span class="pk" style="left:44%">175 ms</span></div>
  <div class="w-axis"><span>6 AM</span><span>9 AM</span><span>12 PM</span><span>3 PM</span><span>6 PM</span></div>
</div>`);
add('an-income', 'widgets', 'Analytics · Revenue', `<div class="k-card k-pad w" style="text-align:center">
  <div class="w-h" style="text-align:left">${I('wallet')}Revenue${I('info', 'inf')}<span class="w-tools"><button aria-label="More">${I('more')}</button></span></div>
  <div class="w-donut" data-donut><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="50" pathLength="100"/><circle class="pr" cx="60" cy="60" r="50" pathLength="100" style="--p:28"/></svg><span class="pct">28%</span><div class="mid"><span>Total</span><b class="w-mid">$102,000</b></div></div>
  <b style="font-weight:600;font-size:13px">Up 12% from last month</b><span class="k-hint" style="margin-top:-8px">Mostly from two enterprise accounts this month</span>
</div>`);
add('an-balance', 'widgets', 'Analytics · Cash', `<div class="k-card k-pad w" data-bal>
  <div class="w-h">${I('coins')}Cash${I('info', 'inf')}${tools}</div>
  <div><span class="w-mid" style="font-size:30px" data-bal-v>$72,800</span><div class="k-row" style="margin-top:6px"><span class="k-delta">↑ 12%</span><span class="k-hint">vs last year</span></div></div>
  <div class="w-bal">${[['Jan', 23, '$4,120'], ['Feb', 63, '$11,340'], ['Mar', 35, '$6,200'], ['Apr', 84, '$15,010'], ['May', 70, '$12,480'], ['Jun', 88, '$15,750'], ['Jul', 44, '$7,900']].map(([m, h, v]) => `<button style="--h:${h}%" data-v="${v}" data-m="${m}" class="${m === 'Jun' ? 'on' : ''}" aria-label="${m} ${v}"></button>`).join('')}<span class="avg" style="bottom:58%"><span>Avg $10.4k</span></span></div>
  <div class="w-balx">${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => `<span class="${m === 'Jun' ? 'on' : ''}">${m}</span>`).join('')}</div>
</div>`);
add('an-sleep', 'widgets', 'Analytics · Off-peak', `<div class="k-card k-pad w">
  <div class="w-h">${I('moon')}Off-peak${I('info', 'inf')}${tools}</div>
  <div class="w-stats"><div><b class="w-mid" style="color:var(--c2)">+7%</b><span>Than yesterday</span></div><div><b class="w-mid">7:18</b><span>Off-peak</span></div><div><b class="w-mid">83%</b><span>Cache hits</span></div></div>
  <div class="w-sleep">${[[8, .35], [3, .9], [6, .55], [2, 1], [10, .35], [4, .7], [2, 1], [9, .45], [3, .8], [7, .35], [2, 1], [6, .5]].map(([w, o]) => `<i style="--w:${w};background:color-mix(in srgb, var(--c2) ${o * 100}%, var(--fill))"></i>`).join('')}</div>
  <div class="w-axis"><span>${I('moon')} 23:34</span><span>06:52</span></div>
  <div class="w-stats"><div><b class="w-mid" style="font-size:20px">1:12<small>h</small></b><span>Idle</span></div><div><b class="w-mid" style="font-size:20px">4:22<small>h</small></b><span>Steady</span></div><div><b class="w-mid" style="font-size:20px">0:34<small>h</small></b><span>Awake</span></div></div>
</div>`);
add('an-conversion', 'widgets', 'Analytics · Conversion', `<div class="k-card k-pad w">
  <div class="w-h">${I('repeat')}Conversion${I('info', 'inf')}<span class="w-tools"><button aria-label="More">${I('more')}</button></span></div>
  <div class="w-bubbles"><span class="ring" style="left:50%;top:50%;width:168px;height:168px;margin:-84px 0 0 -84px"></span>
    <span style="left:22%;top:44px;width:74px;height:74px;background:var(--c1)">109</span><span style="left:40%;top:14px;width:118px;height:118px;background:var(--c2);font-size:22px">320</span><span style="left:36%;top:104px;width:46px;height:46px;background:var(--c4);font-size:12px">45</span></div>
  <div class="w-legend" style="justify-content:center"><span><i style="background:var(--c1);border-radius:50%"></i>Organic</span><span><i style="background:var(--c4);border-radius:50%"></i>Paid</span><span><i style="background:var(--c2);border-radius:50%"></i>Old town</span></div>
</div>`);

/* widget behaviour */
const MEM = [['Currency', 'Show revenue in EUR, not USD'], ['Exports', 'CSV, one row per event'], ['Release day', 'Ships on Thursdays'], ['Billing contact', 'Sam at Fernwood']];
function renderWeek(card) {
  const st = card.dataset.st.split(','), w = $('[data-week]', card);
  w.innerHTML = DOW.map((d, i) => `<span class="dn ${i === 1 ? 't' : ''}">${d}</span>`).join('') + st.map((s, i) => s === 'h'
    ? `<button class="w-day ring" data-wd="${i}" aria-label="${DOW[i]} half done">${ring(50, `1<i>/2</i>`, 38)}</button>`
    : `<button class="w-day ${s === 'd' ? 'done' : s === 'x' ? 'full' : ''}" data-wd="${i}" aria-label="${DOW[i]}">${I('check')}</button>`).join('');
  const n = +card.dataset.base + st.filter(s => s === 'x' || s === 'd').length;
  $('[data-habit-n]', card).textContent = Math.min(+card.dataset.total, n);
}
function renderMcal(el) {
  const g = $('[data-mcal]', el); el._done = el._done || new Set([1, 2, 3, 5, 6, 8, 9, 10]);
  let h = DOW.map(d => `<span class="dn">${d}</span>`).join('') + `<button class="prev">30</button>`;
  for (let d = 1; d <= 31; d++) h += `<button data-md="${d}" class="${el._done.has(d) ? 'sel' : d === 12 ? 'now' : d < 12 ? 'done' : ''}">${d === 12 && !el._done.has(d) ? '<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" pathLength="100"/></svg>' : ''}${d}</button>`;
  g.innerHTML = h;
  $('[data-mcal-n]', el).textContent = el._done.size;
  $('[data-mcal-bar] > span', el).style.setProperty('--p', Math.max(14, el._done.size / 31 * 100) + '%');
}
function initWidgets(root) {
  $$('[data-habit]', root).forEach(renderWeek);
  $$('[data-hmonth]', root).forEach(renderMcal);
}
document.addEventListener('click', e => {
  const t = e.target;
  const wd = t.closest('[data-wd]');
  if (wd) { const c = wd.closest('[data-habit]'), st = c.dataset.st.split(','), i = +wd.dataset.wd; st[i] = st[i] === 'x' ? 'f' : 'x'; c.dataset.st = st.join(','); renderWeek(c); return; }
  const md = t.closest('[data-md]');
  if (md) { const el = md.closest('[data-hmonth]'), d = +md.dataset.md; el._done.has(d) ? el._done.delete(d) : el._done.add(d); renderMcal(el); }
  const sw = t.closest('[data-swipe] > .k-card');
  if (sw && !t.closest('button') && !sw._dragged) sw.parentElement.classList.toggle('open');
  if (t.closest('[data-swipe-del]')) { const s = t.closest('[data-swipe]'); s.style.transition = 'opacity .3s, transform .3s'; s.style.opacity = .2; setTimeout(() => { s.style.opacity = ''; s.classList.remove('open'); }, 900); }
  const bub = t.closest('[data-cluster] [data-n]');
  if (bub) { const n = (+bub.dataset.n + 1) % 5; bub.dataset.n = n; const r = $('.w-ring', bub); r.style.setProperty('--p', n * 25); $('.lbl', r).innerHTML = `${n}<i>/4</i>`; if (n === 4) { const big = $('[data-pop]', bub.parentElement); big.classList.add('pop'); setTimeout(() => big.classList.remove('pop'), 300); } }
  const pop = t.closest('[data-pop]'); if (pop) { pop.classList.add('pop'); setTimeout(() => pop.classList.remove('pop'), 300); }
  const wf = t.closest('[data-wifi] .k-switch'); if (wf) $('[data-wifi-s]', wf.closest('[data-wifi]')).textContent = wf.classList.contains('on') ? 'Connected · eu-west-1' : 'Off';
  const rb = t.closest('[data-rec-btn]'); if (rb) { const r = rb.closest('[data-rec]'); r._off = !r._off; rb.innerHTML = I(r._off ? 'play' : 'pause'); }
  const ad = t.closest('[data-ad]'); if (ad && !ad.classList.contains('t')) { const o = ['', 'r', 'l']; const cur = o.find(c => c && ad.classList.contains(c)) || ''; ad.classList.remove('r', 'l'); const nx = o[(o.indexOf(cur) + 1) % 3]; if (nx) ad.classList.add(nx); }
  const bb = t.closest('[data-bal] .w-bal > button');
  if (bb) { const r = bb.closest('[data-bal]'); $$('.w-bal > button', r).forEach(b => b.classList.toggle('on', b === bb)); $$('.w-balx span', r).forEach(s => s.classList.toggle('on', s.textContent === bb.dataset.m)); $('[data-bal-v]', r).textContent = bb.dataset.v; }
});
/* swipe drag */
document.addEventListener('pointerdown', e => {
  const card = e.target.closest('[data-swipe] > .k-card'); if (!card || e.target.closest('button')) return;
  const sw = card.parentElement, x0 = e.clientX, base = sw.classList.contains('open') ? -76 : 0; card._dragged = false;
  const mv = ev => { const dx = ev.clientX - x0; if (Math.abs(dx) > 4) card._dragged = true; card.style.transition = 'none'; card.style.transform = `translateX(${Math.max(-96, Math.min(0, base + dx))}px)`; };
  const up = ev => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); card.style.transition = ''; card.style.transform = ''; if (card._dragged) sw.classList.toggle('open', base + ev.clientX - x0 < -38); setTimeout(() => card._dragged = false, 0); };
  document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
});
/* live widgets */
function tickWidgets() {
  const now = new Date();
  $$('[data-clock]').forEach(c => {
    const s = now.getSeconds(), m = now.getMinutes() + s / 60, h = (now.getHours() % 12) + m / 60;
    $('[data-h]', c).setAttribute('transform', `rotate(${h * 30} 50 50)`); $('[data-m]', c).setAttribute('transform', `rotate(${m * 6} 50 50)`); $('[data-s]', c).setAttribute('transform', `rotate(${s * 6} 50 50)`);
  });
  $$('[data-tz]').forEach(el => {
    const tz = el.dataset.tz, f = o => new Intl.DateTimeFormat('en-US', { timeZone: tz, ...o }).format(now);
    const hh = +f({ hour: 'numeric', hourCycle: 'h23' }), mm = +f({ minute: 'numeric' });
    const there = new Date(now.toLocaleString('en-US', { timeZone: tz })), here = new Date(now.toLocaleString('en-US'));
    const diff = Math.round((there - here) / 36e5);
    $('[data-tz-t]', el).textContent = f({ hour: '2-digit', minute: '2-digit', hour12: true }).replace(/\s?[AP]M/, '');
    $('[data-tz-ap]', el).textContent = hh < 12 ? 'AM' : 'PM';
    $('[data-tz-d]', el).textContent = `GMT ${f({ timeZoneName: 'shortOffset' }).split(' ').pop().replace('GMT', '') || '+0'} · ${f({ month: 'short', day: 'numeric' })}`;
    const d = $('[data-tz-diff]', el); d.textContent = (diff >= 0 ? '+' : '−') + Math.abs(diff) + 'H'; d.classList.toggle('bad', diff < 0);
    const p = (hh * 60 + mm) / 1440 * 100; $('.w-tz > span', el).style.width = p + '%'; $('.w-tz > i', el).style.left = p + '%';
  });
  $$('[data-rec]').forEach(r => { if (r._off) return; r._s = (r._s || 4345) + 1; const s = r._s; $('[data-rec-t]', r).textContent = [s / 3600 | 0, (s / 60 | 0) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':'); $('.head', r).style.setProperty('--x', (s % 60) / 60 * 100 + '%'); $$('.w-wave i', r).forEach((b, i, a) => b.classList.toggle('p', i / a.length < (s % 60) / 60)); });
  $$('[data-charge]').forEach(c => { c._v = c._v >= 100 ? 20 : (c._v || 67) + 1; $('[data-charge-v]', c).textContent = c._v; $('[data-charge-m]', c).textContent = Math.round((100 - c._v) * 1.15); $('[data-charge-bar]', c).style.setProperty('--p', c._v + '%'); });
}
setInterval(tickWidgets, 1000);
setInterval(() => $$('[data-mem]').forEach(m => {
  m._i = ((m._i || 0) + 1) % MEM.length; const [k, v] = MEM[m._i];
  $('[data-mem-k]', m).textContent = k + ':';
  $('[data-mem-v]', m).innerHTML = v.split(' ').map((w, i) => `<span style="animation-delay:${i * 70}ms">${w}&nbsp;</span>`).join('');
}), 2800);

/* =========================================================
   INIT per rendered root (called after every render)
   ========================================================= */
/* extensions (kit-ops.js etc.) register styles, categories and components here */
const EXT_INIT = [];
(window.KIT_EXT || []).forEach(f => f({
  add, I, P, av, ring, $, $$, STYLES,
  addCat(key, label, first) { if (!first) { CATS[key] = label; return; } const rest = { ...CATS }; Object.keys(CATS).forEach(k => delete CATS[k]); CATS[key] = label; Object.assign(CATS, rest); },
  onInit: fn => EXT_INIT.push(fn),
}));
function initRoot(root) {
  EXT_INIT.forEach(fn => fn(root));
  initWidgets(root); setTimeout(tickWidgets);
  $$('[data-cal]', root).forEach(renderCal);
  $$('.k-slider', root).forEach(initSlider);
  $$('[data-quiz]', root).forEach(renderQuiz);
  $$('[data-dtable]', root).forEach(initDT);
  $$('[data-pager]', root).forEach(renderPager);
  $$('[data-menubar]', root).forEach(m => renderMenubar(m, 'file'));
  $$('[data-toasts]', root).forEach(initToasts);
  $$('[data-scroller]', root).forEach(initScroller);
}

/* calendar */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const kd = d => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m, d); };
const TODAY = new Date(2026, 11, 12);
function renderCal(el) {
  const y = +el.dataset.y, m = +el.dataset.m, mode = el.dataset.mode;
  const a = el.dataset.a ? pd(el.dataset.a) : null, b = el.dataset.b ? pd(el.dataset.b) : null;
  const first = new Date(y, m, 1), start = new Date(first); start.setDate(1 - first.getDay());
  let g = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => `<span class="dw">${d}</span>`).join('');
  for (let i = 0; i < 42; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const c = [];
    if (d.getMonth() !== m) c.push('out');
    if (kd(d) === kd(TODAY)) c.push('today');
    if (mode === 'single' && a && kd(d) === kd(a)) c.push('sel');
    if (mode === 'range' && a) {
      if (kd(d) === kd(a)) c.push(b ? 's' : 'sel');
      else if (b && kd(d) === kd(b)) c.push('e');
      else if (b && d > a && d < b) c.push('in');
    }
    g += `<button class="${c.join(' ')}" data-day="${kd(d)}">${d.getDate()}</button>`;
  }
  el.innerHTML = `<div class="k-cal-h"><button class="k-btn k-icon k-xs" data-calnav="-1" aria-label="Previous month">${I('left')}</button><b>${MONTHS[m]} ${y}</b><button class="k-btn k-icon k-xs" data-calnav="1" aria-label="Next month">${I('right')}</button></div><div class="k-cal-g">${g}</div>`;
  const lbl = el.closest('.k')?.querySelector('[data-range-label]');
  if (lbl && a) { const f = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); lbl.textContent = b ? `${f(a)} – ${f(b)}, ${b.getFullYear()}` : `${f(a)}, ${a.getFullYear()}`; }
}

/* slider */
function initSlider(el) {
  let vals = el.dataset.v.split(',').map(Number);
  el.innerHTML = `<span class="trk"></span><span class="rng"></span>${vals.map(() => '<span class="th"></span>').join('')}`;
  const out = el.closest('.k-field')?.querySelector('[data-slider-out]');
  const paint = () => {
    const ths = $$('.th', el), rng = $('.rng', el);
    vals.forEach((v, i) => ths[i].style.left = v + '%');
    const lo = vals.length > 1 ? vals[0] : 0, hi = vals.length > 1 ? vals[1] : vals[0];
    rng.style.left = lo + '%'; rng.style.width = (hi - lo) + '%';
    if (out) out.textContent = el.dataset.fmt === 'price' ? `$${vals[0] * 10} – $${vals[1] * 10}` : vals[0] + '%';
  };
  paint();
  el.onpointerdown = e => {
    const r = el.getBoundingClientRect();
    const at = x => Math.max(0, Math.min(100, Math.round((x - r.left) / r.width * 100)));
    const v0 = at(e.clientX);
    let idx = vals.length > 1 ? (Math.abs(vals[0] - v0) <= Math.abs(vals[1] - v0) ? 0 : 1) : 0;
    const set = v => { vals[idx] = v; if (vals.length > 1) { if (idx === 0) vals[0] = Math.min(v, vals[1]); else vals[1] = Math.max(v, vals[0]); } paint(); };
    set(v0); el.classList.add('drag'); el.setPointerCapture(e.pointerId);
    el.onpointermove = ev => set(at(ev.clientX));
    el.onpointerup = () => { el.classList.remove('drag'); el.onpointermove = null; };
  };
}

/* questionnaire */
const QUIZ = [
  { q: 'How big is your team?', t: 'single', o: ['Just me', '2 to 10 people', 'More than 10'] },
  { q: 'What will you track first?', t: 'multi', o: ['Signups', 'Feature usage', 'Revenue', 'Errors'] },
  { q: 'Anything else we should know?', t: 'text' },
  { done: true },
];
function renderQuiz(el) {
  const s = +(el.dataset.s || 0), q = QUIZ[s], n = QUIZ.length - 1;
  if (q.done) { el.innerHTML = `<div class="k-empty" style="border:0;padding:18px 0"><span class="k-eic">${I('check')}</span><b class="k-title">Thanks, that is everything</b><span class="k-hint">We will set up your first project with these.</span><button class="k-btn k-sm" data-quiz-restart>Start over</button></div>`; return; }
  el.innerHTML = `<div class="k-between"><span class="k-label">Question ${s + 1} of ${n}</span><span class="k-hint">${q.t === 'multi' ? 'Choose any' : q.t === 'text' ? 'Optional' : 'Choose one'}</span></div>
    <div class="k-prog thin" style="--p:${(s / n) * 100}%"><span></span></div>
    <b class="k-title">${q.q}</b>
    ${q.t === 'text' ? '<textarea class="k-input k-ta" placeholder="Type your answer…"></textarea>' : `<div class="k-q-opts" ${q.t === 'single' ? 'data-seg' : 'data-multi'}>${q.o.map((o, i) => `<button class="k-q-opt"><span class="key">${String.fromCharCode(65 + i)}</span>${o}</button>`).join('')}</div>`}
    <div class="k-between"><button class="k-btn k-ghost k-sm" data-quiz-next>Skip</button><div class="k-row">${s ? '<button class="k-btn k-sm" data-quiz-prev>Back</button>' : ''}<button class="k-btn k-primary k-sm" data-quiz-next>${s === n - 1 ? 'Finish' : 'Next'}</button></div></div>`;
}

/* data table */
const DT = [
  { st: ['ok', 'Opened'], email: 'billing@fernwood.io', amt: 4250 }, { st: ['ok', 'Opened'], email: 'ap@northwindlabs.com', amt: 1180 },
  { st: ['warn', 'Sent'], email: 'finance@kite.co', amt: 2640 }, { st: ['ok', 'Opened'], email: 'ops@basalt.dev', amt: 915.5 },
  { st: ['bad', 'Bounced'], email: 'admin@orchard.health', amt: 380 },
];
function initDT(el) {
  el._sort = null; el._dir = 1; el._sel = new Set();
  renderDT(el);
}
function renderDT(el) {
  const q = ($('[data-dt-filter]', el).value || '').toLowerCase();
  let rows = DT.filter(r => r.email.includes(q));
  if (el._sort) rows = [...rows].sort((a, b) => (el._sort === 'amt' ? a.amt - b.amt : a.email.localeCompare(b.email)) * el._dir);
  $('tbody', el).innerHTML = rows.map(r => `<tr class="${el._sel.has(r.email) ? 'sel' : ''}"><td><input type="checkbox" class="k-check" data-dt-row="${r.email}" ${el._sel.has(r.email) ? 'checked' : ''} aria-label="Select row"></td><td><span class="k-tag ${r.st[0]}">${r.st[1]}</span></td><td>${r.email}</td><td class="r" style="font-variant-numeric:tabular-nums">$${r.amt.toFixed(2)}</td></tr>`).join('') || `<tr><td colspan="4" style="text-align:center;color:var(--muted)">No results.</td></tr>`;
  const all = $('[data-dt-all]', el); all.checked = rows.length && rows.every(r => el._sel.has(r.email)); all.indeterminate = !all.checked && rows.some(r => el._sel.has(r.email));
  $('[data-dt-count]', el).textContent = `${el._sel.size} of ${DT.length} row(s) selected.`;
}

/* pagination */
function renderPager(el) {
  const cur = +el.dataset.cur, total = +el.dataset.total;
  const pages = cur <= 3 ? [1, 2, 3, 4, '…', total] : cur >= total - 2 ? [1, '…', total - 3, total - 2, total - 1, total] : [1, '…', cur - 1, cur, cur + 1, '…', total];
  el.innerHTML = `<button data-pg="${cur - 1}" ${cur === 1 ? 'disabled' : ''}>${I('left')}Previous</button>` + pages.map(p => p === '…' ? '<span class="gap">…</span>' : `<button data-pg="${p}" class="${p === cur ? 'on' : ''}">${p}</button>`).join('') + `<button data-pg="${cur + 1}" ${cur === total ? 'disabled' : ''}>Next${I('right')}</button>`;
}

/* menubar */
const MB = {
  file: [['New issue', '⌘N'], ['Duplicate', '⌘D'], ['Import CSV…', '', 1], '-', ['Share', '›'], '-', ['Export…', '⌘P']],
  edit: [['Undo', '⌘Z'], ['Redo', '⇧⌘Z'], '-', ['Find', '›'], '-', ['Cut'], ['Copy'], ['Paste']],
  view: [['✓ Gridlines'], ['Dimensions'], '-', ['Zoom to fit', '⇧1'], ['Actual size', '⌘0', 1], '-', ['Full screen']],
  profiles: [['• Mira Castell'], ['Tomás Reyes'], ['Ade Okafor'], '-', ['Manage team…'], '-', ['Invite someone…']],
};
function renderMenubar(el, key) {
  $$('.k-menubar button', el).forEach(b => b.classList.toggle('on', b.dataset.mb === key));
  $('[data-mb-menu]', el).innerHTML = MB[key].map(it => it === '-' ? '<div class="k-ms"></div>' : `<button class="k-mi" ${it[2] ? 'disabled' : ''}>${it[0]}${it[1] ? `<span class="sc">${it[1]}</span>` : ''}</button>`).join('');
}

/* toasts */
const TOASTS = [['okc', 'Report sent', 'Fernwood · 12 charts'], ['bell', 'New comment', 'Tomás on LUM-310'], ['upload', 'Upload complete', 'events-nov.csv · 2.4 MB'], ['layers', 'v4.2 published', '3 areas changed']];
function initToasts(el) { el._n = 0; for (let i = 0; i < 3; i++) pushToast(el, true); }
function pushToast(el, instant) {
  const [ic, t, d] = TOASTS[el._n++ % TOASTS.length];
  const n = document.createElement('div'); n.className = 'k-toast' + (instant ? '' : ' enter');
  n.innerHTML = `<span class="k-dot ${ic === 'okc' ? 'ok' : ''}">${I(ic)}</span><div class="k-grow"><b>${t}</b><span>${d}</span></div><button class="k-btn k-xs">Undo</button>`;
  el.append(n);
  const list = $$('.k-toast', el).reverse();
  list.forEach((x, i) => { x.dataset.i = i; if (i > 3) x.remove(); });
  if (!instant) requestAnimationFrame(() => requestAnimationFrame(() => n.classList.remove('enter')));
}

/* message scroller */
const CONVO = [['me', 'Can you put the release notes together for Thursday?'], ['ai', 'The full changelog, or only what changed in 4.2?'], ['me', 'Only the changes, plus the new screenshots.'], ['ai', 'That is billing, the API, auth and two screenshots. Five sections.'], ['me', 'Screenshots first.'], ['ai', 'Done. Want a cover note?'], ['me', 'A short one.'], ['ai', '“v4.2 is out. The main change is SSO on every plan.”']];
const msgHTML = (who, text) => who === 'me'
  ? `<div class="k-bub-col me"><div class="k-bub">${text}</div></div>`
  : `<div class="k-msg"><span class="k-av sm sq" style="--h:0;background:var(--fill-2);color:var(--fg)">S</span><div class="k-msg-b" style="padding-top:3px">${text}</div></div>`;
function initScroller(el) {
  const inr = $('.in', el);
  inr.innerHTML = CONVO.map(([w, t]) => msgHTML(w, t)).join('');
  inr.scrollTop = inr.scrollHeight;
  inr.onscroll = () => el.classList.toggle('away', inr.scrollHeight - inr.scrollTop - inr.clientHeight > 40);
}

/* =========================================================
   DELEGATED INTERACTIONS
   ========================================================= */
document.addEventListener('click', e => {
  const t = e.target;
  const k = t.closest('.k');

  // segmented / single-select groups
  const segBtn = t.closest('[data-seg] > button');
  if (segBtn) {
    const g = segBtn.parentElement;
    [...g.children].forEach(b => b.classList.toggle('on', b === segBtn));
    if (segBtn.dataset.t) { const root = segBtn.closest('[data-tabs]'); $$('[data-pane]', root).forEach(p => p.classList.toggle('on', p.dataset.pane === segBtn.dataset.t)); }
    if (segBtn.dataset.p) { const out = segBtn.closest('[data-price]')?.querySelector('[data-price-out]'); if (out) out.textContent = '$' + segBtn.dataset.p; }
    if (segBtn.dataset.cmd) { const o = segBtn.closest('.k-code').querySelector('[data-cmd-out]'); o.textContent = segBtn.dataset.cmd; }
    if (segBtn.dataset.d && g.hasAttribute('data-dir')) segBtn.closest('[data-dir-root]').setAttribute('dir', segBtn.dataset.d);
  }
  const multi = t.closest('[data-multi] > button'); if (multi) multi.classList.toggle('on');
  const tog = t.closest('.k-toggle[aria-pressed]'); if (tog && !tog.closest('[data-seg],[data-multi]')) tog.setAttribute('aria-pressed', tog.getAttribute('aria-pressed') !== 'true');

  // switches (incl. clicking a label row)
  const sw = t.closest('.k-switch') || (t.closest('label') && !t.closest('input,select,textarea') ? t.closest('label').querySelector('.k-switch') : null);
  if (sw) { e.preventDefault(); sw.classList.toggle('on'); sw.setAttribute('aria-checked', sw.classList.contains('on')); }

  // openables
  const trig = t.closest('[data-trig]'); if (trig) trig.closest('.k-openable').classList.toggle('open');
  const opt = t.closest('[data-select] .k-opt');
  if (opt) { const r = opt.closest('[data-select]'); $$('.k-opt', r).forEach(o => o.classList.toggle('sel', o === opt)); const l = $('[data-select-label]', r); l.textContent = opt.textContent.trim(); l.classList.remove('ph'); }
  const ci = t.closest('[data-checkitem]'); if (ci) { const c = $('.ck', ci); c.innerHTML = c.innerHTML ? '' : I('check'); }
  const mb = t.closest('[data-mb]'); if (mb) renderMenubar(mb.closest('[data-menubar]'), mb.dataset.mb);

  // loading button
  const lb = t.closest('[data-loading]');
  if (lb && !lb.disabled) { const sp = $('.k-spin', lb), lab = lb.lastElementChild; sp.hidden = false; lb.disabled = true; lab.textContent = 'Saving'; setTimeout(() => { sp.hidden = true; lb.disabled = false; lab.textContent = 'Saved'; setTimeout(() => lab.textContent = 'Save', 1200); }, 1300); }
  const cb = t.closest('[data-counter] [data-d]'); if (cb) { const v = cb.parentElement.querySelector('.k-bg-val'); v.textContent = Math.max(0, +v.textContent + +cb.dataset.d); }
  const cp = t.closest('[data-copy]'); if (cp) { const old = cp.innerHTML; cp.innerHTML = I('check') + (cp.textContent.trim() ? 'Copied' : ''); setTimeout(() => cp.innerHTML = old, 1200); }

  // calendar
  const cn = t.closest('[data-calnav]');
  if (cn) { const c = cn.closest('[data-cal]'); let m = +c.dataset.m + +cn.dataset.calnav, y = +c.dataset.y; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } c.dataset.m = m; c.dataset.y = y; renderCal(c); }
  const day = t.closest('[data-cal] [data-day]');
  if (day) {
    const c = day.closest('[data-cal]');
    if (c.dataset.mode === 'single') c.dataset.a = day.dataset.day;
    else if (!c.dataset.a || c.dataset.b) { c.dataset.a = day.dataset.day; delete c.dataset.b; }
    else if (pd(day.dataset.day) < pd(c.dataset.a)) { c.dataset.b = c.dataset.a; c.dataset.a = day.dataset.day; }
    else c.dataset.b = day.dataset.day;
    renderCal(c);
  }
  const pre = t.closest('[data-preset]');
  if (pre) { const c = k.querySelector('[data-cal]'); const a = new Date(TODAY), b = new Date(TODAY); b.setDate(b.getDate() + +pre.dataset.preset); c.dataset.a = kd(a); if (+pre.dataset.preset) c.dataset.b = kd(b); else delete c.dataset.b; c.dataset.y = a.getFullYear(); c.dataset.m = a.getMonth(); renderCal(c); }

  // quiz
  if (t.closest('[data-quiz-next]')) { const q = t.closest('[data-quiz]'); q.dataset.s = +(q.dataset.s || 0) + 1; renderQuiz(q); }
  if (t.closest('[data-quiz-prev]')) { const q = t.closest('[data-quiz]'); q.dataset.s = Math.max(0, +(q.dataset.s || 0) - 1); renderQuiz(q); }
  if (t.closest('[data-quiz-restart]')) { const q = t.closest('[data-quiz]'); q.dataset.s = 0; renderQuiz(q); }

  // data table
  const so = t.closest('[data-dt-sort]'); if (so) { const d = so.closest('[data-dtable]'); if (d._sort === so.dataset.dtSort) d._dir *= -1; else { d._sort = so.dataset.dtSort; d._dir = 1; } renderDT(d); }

  // pager
  const pg = t.closest('[data-pg]'); if (pg && !pg.disabled) { const p = pg.closest('[data-pager]'); p.dataset.cur = pg.dataset.pg; renderPager(p); }

  // carousel
  const car = t.closest('[data-car]');
  if (car) { const c = car.closest('[data-carousel]'), n = $$('.k-slide', c).length; c._i = ((c._i || 0) + +car.dataset.car + n) % n; $('.k-track', c).style.transform = `translateX(-${c._i * 100}%)`; $$('.k-dots i', c).forEach((d, i) => d.classList.toggle('on', i === c._i)); }

  // sidebar
  const sbi = t.closest('[data-sbi]'); if (sbi) $$('[data-sbi]', sbi.parentElement).forEach(b => b.classList.toggle('on', b === sbi));
  const sbt = t.closest('[data-sb-toggle]'); if (sbt) sbt.closest('[data-app]').classList.toggle('collapsed');

  // overlays
  if (t.closest('[data-screen-open]')) t.closest('.k-screen').classList.add('open');
  if (t.closest('[data-close]')) t.closest('.k-screen').classList.remove('open');
  const gb = t.closest('[data-g]'); if (gb) { const v = gb.closest('[data-goal]').querySelector('[data-goal-v]'); v.textContent = Math.max(4, Math.min(60, +v.textContent + +gb.dataset.g)); }
  if (t.closest('[data-toast-add]')) pushToast(k.querySelector('[data-toasts]'));

  // chat
  const re = t.closest('[data-react]'); if (re) { re.classList.toggle('on'); const n = $('span', re); if (n) n.textContent = +n.textContent + (re.classList.contains('on') ? 1 : -1); const s = $('svg', re); if (s) s.style.fill = re.classList.contains('on') ? 'currentColor' : ''; if (s && re.classList.contains('k-btn')) s.style.color = re.classList.contains('on') ? 'var(--bad)' : ''; }
  const mo = t.closest('[data-more]'); if (mo) { const b = mo.closest('.k-bub'); b.classList.toggle('exp'); mo.textContent = b.classList.contains('exp') ? 'Show less' : 'Show more'; }
  const th = t.closest('[data-thumb]'); if (th) th.classList.toggle('k-soft');
  if (t.closest('[data-jump]')) { const inr = t.closest('[data-scroller]').querySelector('.in'); inr.scrollTo({ top: inr.scrollHeight, behavior: 'smooth' }); }
  if (t.closest('[data-stream]')) streamReply(k.querySelector('[data-scroller]'));
  const rm = t.closest('[data-remove]'); if (rm) { const a = rm.closest('.k-att'); a.style.transition = 'opacity .2s'; a.style.opacity = 0; setTimeout(() => a.remove(), 200); }

  // patterns
  const step = t.closest('[data-steps] .k-step');
  if (step) { step.classList.toggle('done'); const r = step.closest('[data-steps]'), all = $$('.k-step', r), d = all.filter(s => s.classList.contains('done')).length; $('[data-steps-out]', r).textContent = `${d} of ${all.length}`; $('[data-steps-bar]', r).style.setProperty('--p', d / all.length * 100 + '%'); }
  const role = t.closest('[data-role]'); if (role) { const R = ['Owner', 'Admin', 'Editor', 'Viewer']; const cur = role.textContent.trim(); role.innerHTML = R[(R.indexOf(cur) + 1) % R.length] + I('down'); }
  const play = t.closest('[data-play]'); if (play) { const p = play.closest('[data-player]'); p._on = !p._on; play.innerHTML = I(p._on ? 'pause' : 'play'); clearInterval(p._t); if (p._on) { p._s = p._s || 84; p._t = setInterval(() => { p._s = (p._s + 1) % 221; $('[data-player-bar]', p).style.setProperty('--p', p._s / 221 * 100 + '%'); $('[data-player-t]', p).textContent = `${Math.floor(p._s / 60)}:${String(p._s % 60).padStart(2, '0')}`; }, 1000); } }
});

document.addEventListener('change', e => {
  const t = e.target;
  if (t.matches('[data-dt-row]')) { const d = t.closest('[data-dtable]'); t.checked ? d._sel.add(t.dataset.dtRow) : d._sel.delete(t.dataset.dtRow); renderDT(d); }
  if (t.matches('[data-dt-all]')) { const d = t.closest('[data-dtable]'); $$('[data-dt-row]', d).forEach(c => t.checked ? d._sel.add(c.dataset.dtRow) : d._sel.delete(c.dataset.dtRow)); renderDT(d); }
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.matches('[data-count]')) t.closest('.k-field').querySelector('[data-count-out]').textContent = `${t.value.length}/${t.maxLength}`;
  if (t.matches('[data-dt-filter]')) renderDT(t.closest('[data-dtable]'));
  if (t.matches('[data-filter]')) {
    const r = t.closest('[data-select], [data-cmd]'), q = t.value.toLowerCase(); let n = 0;
    $$('.k-opt', r).forEach(o => { const hit = o.textContent.toLowerCase().includes(q); o.classList.toggle('hide', !hit); o.style.display = hit ? '' : 'none'; n += hit; });
    $$('.grp', r).forEach(g => g.style.display = q ? 'none' : '');
    const nr = $('[data-noresults]', r); if (nr) nr.style.display = n ? 'none' : 'block';
  }
  if (t.closest('[data-otp]')) {
    const ins = $$('input', t.closest('[data-otp]')), i = ins.indexOf(t);
    t.value = t.value.replace(/\D/g, '').slice(-1);
    if (t.value && ins[i + 1]) ins[i + 1].focus();
    const code = ins.map(x => x.value).join(''), msg = t.closest('.k').querySelector('[data-otp-msg]');
    msg.textContent = code.length === 6 ? `Code ${code} verified.` : 'Enter the code sent to your phone.';
    msg.style.color = code.length === 6 ? 'var(--ok)' : '';
  }
});
document.addEventListener('keydown', e => {
  const t = e.target;
  if (t.closest && t.closest('[data-otp]') && e.key === 'Backspace' && !t.value) { const ins = $$('input', t.closest('[data-otp]')), i = ins.indexOf(t); if (ins[i - 1]) ins[i - 1].focus(); }
});
document.addEventListener('contextmenu', e => {
  const a = e.target.closest('[data-ctx-area]'); if (!a) return;
  e.preventDefault(); const r = a.closest('[data-ctx]'); r.classList.remove('open'); requestAnimationFrame(() => r.classList.add('open'));
});

/* resizable */
document.addEventListener('pointerdown', e => {
  const h = e.target.closest('.k-handle'); if (!h) return;
  const box = h.parentElement, prev = h.previousElementSibling, vert = box.classList.contains('v');
  const r = box.getBoundingClientRect(); h.classList.add('drag'); h.setPointerCapture(e.pointerId);
  h.onpointermove = ev => { const p = vert ? (ev.clientY - r.top) / r.height : (ev.clientX - r.left) / r.width; prev.style.flexBasis = Math.max(15, Math.min(85, p * 100)) + '%'; };
  h.onpointerup = () => { h.classList.remove('drag'); h.onpointermove = null; };
});

/* stream reply in the scroller */
function streamReply(el) {
  const inr = $('.in', el);
  const text = 'Draft: “Hi Sam, v4.2 is live on your workspace. SSO now works on every plan; the other two changes are small. Happy to walk through it on Thursday.”';
  inr.insertAdjacentHTML('beforeend', msgHTML('me', 'Can you write the email to Sam?'));
  inr.insertAdjacentHTML('beforeend', msgHTML('ai', '<span data-s></span><span class="k-caret"></span>'));
  const out = $$('[data-s]', inr).at(-1); let i = 0;
  const stick = () => { if (!el.classList.contains('away')) inr.scrollTop = inr.scrollHeight; };
  stick();
  const tm = setInterval(() => { out.textContent = text.slice(0, i += 2); stick(); if (i >= text.length) { clearInterval(tm); out.nextElementSibling?.remove(); } }, 30);
}

/* animated progress demos */
setInterval(() => $$('[data-prog-anim]').forEach(p => {
  let v = (p._v || 0) + Math.random() * 9; if (v > 110) v = 0; p._v = v;
  p.style.setProperty('--p', Math.min(100, v) + '%');
  const o = p.closest('.k-field')?.querySelector('[data-prog-out]'); if (o) o.textContent = Math.round(Math.min(100, v)) + '%';
}), 600);

/* =========================================================
   PAGE: picker, kit view, compare view
   ========================================================= */
const state = { style: localStorage.getItem('kit-style') || 'midnight', view: localStorage.getItem('kit-view') || 'glance', comp: localStorage.getItem('kit-comp') || 'button' };
if (!['glance', 'kit', 'compare', 'tokens'].includes(state.view)) state.view = 'glance';
const picker = $('#picker'), main = $('#main');
if (!STYLES.some(x => x.id === state.style)) state.style = STYLES[0].id;

picker.innerHTML = STYLES.map(s => `<button class="schip" data-style-pick="${s.id}" title="${s.name}"><span class="sw3">${s.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>${STYLES.indexOf(s) + 1}</button>`).join('') + '<span class="hint">← → to switch style</span>';

function renderKit() {
  const s = STYLES.find(x => x.id === state.style);
  const byCat = Object.entries(CATS).map(([k, label]) => [k, label, C.filter(c => c.cat === k)]);
  main.innerHTML = `<div class="kit-canvas" data-style="${s.id}" id="canvas">
    <div class="kit-head"><div><h1>Style ${STYLES.indexOf(s) + 1}</h1><p>${s.desc}</p></div>
      <div class="kit-specs"><div><b>${s.font}</b>Typeface</div><div><b>${s.radius}</b>Radius</div><div><b>${C.length}</b>Components</div><div><span class="sw3">${s.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>Palette</div></div></div>
    <nav class="cat-nav">${byCat.map(([k, l, list]) => `<a href="#cat-${k}">${l} · ${list.length}</a>`).join('')}</nav>
    ${byCat.map(([k, l, list]) => `<section class="cat" id="cat-${k}"><div class="cat-h"><h2>${l}</h2><span>${list.length}</span></div><div class="masonry">${list.map(c => `<div class="slot ${c.wide ? 'wide' : ''}"><div class="slot-h"><span>${c.name}</span><button data-compare="${c.id}">compare styles →</button></div><div class="k" data-comp="${c.id}">${c.html}</div></div>`).join('')}</div></section>`).join('')}
  </div>`;
  initRoot(main);
  applyOv($('#canvas'), s.id);
}
function applyOv(el, id) { el.removeAttribute('style'); Object.entries(overrides[id] || {}).forEach(([k, v]) => el.style.setProperty(k, v)); }
function setStyle(id) {
  state.style = id; localStorage.setItem('kit-style', id);
  $$('[data-style-pick]').forEach(b => b.classList.toggle('on', b.dataset.stylePick === id));
  if (state.view === 'tokens') { if (main.dataset.tokStyle !== id || !$('#canvas')) { main.dataset.tokStyle = id; renderTokens(); } }
  else if (state.view === 'kit' || state.view === 'glance') {
    const cv = $('#canvas');
    if (cv) { const s = STYLES.find(x => x.id === id); cv.dataset.style = id; applyOv(cv, id); $('.kit-head', cv).outerHTML = `<div class="kit-head"><div><h1>Style ${STYLES.indexOf(s) + 1}</h1><p>${s.desc}</p></div><div class="kit-specs"><div><b>${s.font}</b>Typeface</div><div><b>${s.radius}</b>Radius</div><div><b>${C.length}</b>Components</div><div><span class="sw3">${s.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>Palette</div></div></div>`; }
    else state.view === 'glance' ? renderGlance() : renderKit();
  } else {
    $$('.frame').forEach(f => f.style.outline = f.dataset.f === id ? '2px solid #0a0a0a' : '');
  }
}
function renderCompare() {
  const c = C.find(x => x.id === state.comp) || C[0];
  main.innerHTML = `<div class="cmp"><aside class="cmp-list"><input placeholder="Find a component…" id="cmpFind">${Object.entries(CATS).map(([k, l]) => `<div class="grp">${l}</div>${C.filter(x => x.cat === k).map(x => `<button data-pick-comp="${x.id}" class="${x.id === c.id ? 'on' : ''}">${x.name}</button>`).join('')}`).join('')}</aside>
    <div><div class="cmp-title"><h2>${c.name}</h2><span>in ${STYLES.length} styles</span></div>
    <div class="cmp-grid ${c.wide ? 'wide' : ''}">${STYLES.map(s => `<div class="frame" data-f="${s.id}"><div class="frame-h"><b>${STYLES.indexOf(s) + 1}</b><span>${s.desc}</span><button data-open-style="${s.id}">Open kit</button></div><div class="frame-stage" data-style="${s.id}"><div class="k" data-comp="${c.id}">${c.html}</div></div></div>`).join('')}</div></div></div>`;
  initRoot(main);
  $$('.frame-stage').forEach(f => applyOv(f, f.dataset.style));
  $('#cmpFind').oninput = e => { const q = e.target.value.toLowerCase(); $$('[data-pick-comp]').forEach(b => b.style.display = b.textContent.toLowerCase().includes(q) ? '' : 'none'); };
  setStyle(state.style);
}
/* GLANCE — a cropped slice of every component, so a style's tokens can be judged in one view */
function glanceSheet() {
  return Object.entries(CATS).map(([k, l]) => { const cs = C.filter(c => c.cat === k); return cs.length ? `<div class="gl-cat"><div class="gl-ch">${l}<span>${cs.length}</span></div><div class="gl-grid">${cs.map(c => `<div class="gl-tile ${c.wide ? 'w' : ''}" data-gl="${c.id}" title="Open ${c.name}"><div class="gl-in"><div class="k" data-comp="${c.id}">${c.html}</div></div><span class="gl-n">${c.name}</span></div>`).join('')}</div></div>` : ''; }).join('');
}
function renderGlance() {
  const s = STYLES.find(x => x.id === state.style);
  main.innerHTML = `<div class="kit-canvas" data-style="${s.id}" id="canvas">
    <div class="kit-head"><div><h1>Style ${STYLES.indexOf(s) + 1}</h1><p>${s.desc}</p></div>
      <div class="kit-specs"><div><b>${s.font}</b>Typeface</div><div><b>${s.radius}</b>Radius</div><div><b>${C.length}</b>Components</div><div><span class="sw3">${s.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>Palette</div></div></div>
    <p class="gl-hint">A slice of all ${C.length} components in this style. Click any slice to open it full size.</p>
    <div class="gl-sheet">${glanceSheet()}</div>
  </div>`;
  initRoot(main);
  applyOv($('#canvas'), s.id);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-gl]'); if (!t) return;
  const id = t.dataset.gl; setView('kit');
  requestAnimationFrame(() => { const el = $(`#canvas .slot [data-comp="${id}"]`)?.closest('.slot'); if (!el) return; el.scrollIntoView({ block: 'center' }); el.classList.add('gl-flash'); setTimeout(() => el.classList.remove('gl-flash'), 1400); });
});
function setView(v) {
  state.view = v; localStorage.setItem('kit-view', v);
  $$('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === v));
  v === 'glance' ? renderGlance() : v === 'kit' ? renderKit() : v === 'tokens' ? renderTokens() : renderCompare();
  setStyle(state.style);
}

/* =========================================================
   TOKENS — documentation, live editor, matrix, export
   ========================================================= */
const TOKENS = [
  { g: 'Color · Surface', type: 'color', t: [['--bg', 'color.bg.canvas', 'Page background'], ['--surface', 'color.bg.surface', 'Cards, panels'], ['--fill', 'color.bg.subtle', 'Hover, wells'], ['--fill-2', 'color.bg.muted', 'Tracks, chips'], ['--line', 'color.border.default', 'Outer borders'], ['--line-in', 'color.border.subtle', 'Dividers inside']] },
  { g: 'Color · Content', type: 'color', t: [['--fg', 'color.fg.default', 'Primary text'], ['--muted', 'color.fg.muted', 'Secondary text']] },
  { g: 'Color · Brand', type: 'color', t: [['--primary', 'color.primary.default', 'Primary actions'], ['--primary-fg', 'color.primary.fg', 'Text on primary'], ['--accent', 'color.accent.default', 'Focus, selection, links'], ['--accent-fg', 'color.accent.fg', 'Text on accent'], ['--accent-soft', 'color.accent.subtle', 'Tinted backgrounds'], ['--accent-2', 'color.accent.secondary', 'Progress, completion']] },
  { g: 'Color · Status', type: 'color', t: [['--ok', 'color.status.success', 'Success'], ['--warn', 'color.status.warning', 'Warning'], ['--bad', 'color.status.danger', 'Danger']] },
  { g: 'Color · Data viz', type: 'color', t: [['--c1', 'color.data.1', 'Series 1'], ['--c2', 'color.data.2', 'Series 2'], ['--c3', 'color.data.3', 'Series 3'], ['--c4', 'color.data.4', 'Series 4']] },
  { g: 'Color · Inverse', type: 'color', t: [['--inv-bg', 'color.inverse.bg', 'Dark tiles'], ['--inv-fg', 'color.inverse.fg', 'Text on dark tiles']] },
  { g: 'Radius', type: 'radius', t: [['--r', 'radius.lg', 'Cards, dialogs'], ['--r-sm', 'radius.md', 'Controls, menus'], ['--r-pill', 'radius.full', 'Pills, badges']] },
  { g: 'Border', type: 'text', t: [['--line-w', 'border.width', 'Stroke width'], ['--line-style', 'border.style', 'Stroke style']] },
  { g: 'Elevation', type: 'shadow', t: [['--shadow-sm', 'shadow.sm', 'Toggles, thumbs'], ['--shadow', 'shadow.md', 'Cards'], ['--shadow-pop', 'shadow.lg', 'Popovers, dialogs'], ['--btn-shadow', 'shadow.control', 'Buttons'], ['--field-shadow', 'shadow.field', 'Inputs (inset)']] },
  { g: 'Typography', type: 'font', t: [['--font', 'font.family.body', 'Body'], ['--font-display', 'font.family.display', 'Headings, numbers'], ['--mono', 'font.family.mono', 'Code, data'], ['--display-weight', 'font.weight.display', 'Heading weight'], ['--display-tracking', 'font.tracking.display', 'Heading tracking'], ['--label-case', 'font.label.case', 'Label case'], ['--label-tracking', 'font.label.tracking', 'Label tracking'], ['--label-size', 'font.label.size', 'Label size']] },
  { g: 'Size & space', type: 'size', t: [['--ctl-h', 'size.control', 'Control height'], ['--pad', 'space.card', 'Card padding']] },
  { g: 'Effects', type: 'text', t: [['--blur', 'effect.backdrop', 'Backdrop filter']] },
];
const ALL_T = TOKENS.flatMap(g => g.t.map(([v, n, d]) => ({ v, n, d, type: g.type, g: g.g })));
const overrides = JSON.parse(localStorage.getItem('kit-overrides') || '{}');
const saveOv = () => localStorage.setItem('kit-overrides', JSON.stringify(overrides));
const readTokens = id => {
  const probe = document.createElement('div'); probe.dataset.style = id; probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none';
  document.body.append(probe);
  Object.entries(overrides[id] || {}).forEach(([k, v]) => probe.style.setProperty(k, v));
  const cs = getComputedStyle(probe), out = {};
  ALL_T.forEach(t => out[t.v] = cs.getPropertyValue(t.v).trim().replace(/\s+/g, ' '));
  probe.remove(); return out;
};
const toHex = v => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = '#000'; c.fillStyle = v; return /^#[0-9a-f]{6}$/i.test(c.fillStyle) ? c.fillStyle : null; };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const fontName = v => (v.match(/'([^']+)'/) || [, v.split(',')[0]])[1];

function tokenPreview(t, val) {
  if (t.type === 'color') return `<span class="tk-sw" style="background:${val}"></span>`;
  if (t.type === 'radius') return `<span class="tk-rad" style="border-radius:${val}"></span>`;
  if (t.type === 'shadow') return `<span class="tk-sh" style="box-shadow:${val}"></span>`;
  if (t.type === 'font' && t.v.startsWith('--font') || t.v === '--mono') return `<span class="tk-font" style="font-family:${esc(val)}">Ag</span>`;
  if (t.type === 'size') return `<span class="tk-size"><i style="width:${val}"></i></span>`;
  return `<span class="tk-txt">Aa</span>`;
}
function renderTokens() {
  const s = STYLES.find(x => x.id === state.style), tk = readTokens(s.id), ov = overrides[s.id] || {};
  main.innerHTML = `<div class="kit-canvas" data-style="${s.id}" id="canvas">
    <div class="kit-head"><div><h1>Style ${STYLES.indexOf(s) + 1} tokens</h1><p>${ALL_T.length} semantic tokens drive every component. Edit any value to restyle the preview live; export when you're happy.</p></div>
      <div class="k-row"><button class="k-btn k-sm" data-tk-reset ${Object.keys(ov).length ? '' : 'disabled'}>${I('refresh')}Reset ${Object.keys(ov).length || ''} edits</button></div></div>
    <div class="tk-layout">
      <div class="tk-groups">${TOKENS.map(g => `<section class="tk-group"><div class="cat-h"><h2 style="font-size:19px">${g.g}</h2><span>${g.t.length}</span></div>
        <div class="k-card tk-table">${g.t.map(([v, n, d]) => { const t = ALL_T.find(x => x.v === v), val = tk[v], hex = t.type === 'color' && toHex(val); return `<div class="tk-row ${ov[v] ? 'edited' : ''}">
          <div class="tk-prev">${tokenPreview(t, val)}</div>
          <div class="tk-name"><b>${n}</b><span>${d} · <code>${v}</code></span></div>
          <div class="tk-val">${hex ? `<label class="tk-pick" style="background:${val}"><input type="color" value="${hex}" data-tk-color="${v}" aria-label="${n} colour"></label>` : ''}<input class="k-input tk-in" value="${esc(val)}" data-tk="${v}" spellcheck="false" aria-label="${n}"></div>
        </div>`; }).join('')}</div></section>`).join('')}</div>
      <aside class="tk-side">
        <div class="slot-h"><span>Live preview · every component</span></div>
        <div class="tk-glance gl-sheet">${glanceSheet()}</div>
        <div class="slot-h" style="margin-top:18px"><span>Export</span></div>
        <div class="k-code tk-export"><div class="k-code-h"><div class="tabs" data-seg>${['CSS', 'JSON', 'Tailwind', 'SCSS'].map((f, i) => `<button class="${i ? '' : 'on'}" data-tk-fmt="${f}">${f}</button>`).join('')}</div><button class="k-btn k-xs k-ghost" data-tk-copy>${I('copy')}Copy</button><button class="k-btn k-xs k-ghost" data-tk-dl aria-label="Download">${I('upload')}</button></div><pre class="term" data-tk-out></pre></div>
      </aside>
    </div>
    <section class="cat" style="margin-top:40px"><div class="cat-h"><h2>Token matrix</h2><span>${STYLES.length} styles × key tokens · click a row to open</span></div>
      <div class="k-card k-tscroll"><table class="k-table tk-matrix"><thead><tr><th>Style</th><th>Canvas</th><th>Surface</th><th>Text</th><th>Primary</th><th>Accent</th><th>Accent 2</th><th>Data</th><th>Radius</th><th>Elevation</th><th>Display font</th></tr></thead><tbody>
      ${STYLES.map(x => { const v = readTokens(x.id); return `<tr data-open-style-tok="${x.id}" class="${x.id === s.id ? 'sel' : ''}"><td><b style="font-weight:600">${STYLES.indexOf(x) + 1}</b></td>${['--bg', '--surface', '--fg', '--primary', '--accent', '--accent-2'].map(k => `<td><span class="tk-sw sm" style="background:${v[k]}" title="${esc(v[k])}"></span></td>`).join('')}<td><span class="tk-data">${['--c1', '--c2', '--c3', '--c4'].map(k => `<i style="background:${v[k]}"></i>`).join('')}</span></td><td class="mono">${v['--r']} / ${v['--r-sm']}</td><td><span class="tk-sh sm" style="box-shadow:${v['--shadow'] === 'none' ? 'inset 0 0 0 1px #ddd' : v['--shadow']}"></span></td><td><span style="font-family:${esc(v['--font-display'])};font-weight:${v['--display-weight']};font-size:17px;letter-spacing:${v['--display-tracking']}">${fontName(v['--font-display'])}</span></td></tr>`; }).join('')}
      </tbody></table></div></section>
  </div>`;
  Object.entries(ov).forEach(([k, v]) => $('#canvas').style.setProperty(k, v));
  state.fmt = state.fmt || 'CSS';
  $$('[data-tk-fmt]').forEach(b => b.classList.toggle('on', b.dataset.tkFmt === state.fmt));
  writeExport();
  initRoot(main);
}
function exportTokens(fmt) {
  const s = STYLES.find(x => x.id === state.style), tk = readTokens(s.id);
  const kebab = n => n.replace(/\./g, '-');
  if (fmt === 'CSS') return `/* ${s.name} — generated by UI Lab */\n[data-theme="${s.id}"] {\n${ALL_T.map(t => `  --${kebab(t.n)}: ${tk[t.v]};`).join('\n')}\n}`;
  if (fmt === 'SCSS') return `// ${s.name}\n${ALL_T.map(t => `$${kebab(t.n)}: ${tk[t.v]};`).join('\n')}`;
  const typeOf = t => ({ color: 'color', radius: 'dimension', shadow: 'shadow', size: 'dimension', font: t.v.includes('weight') ? 'fontWeight' : t.v.startsWith('--font') || t.v === '--mono' ? 'fontFamily' : 'string' })[t.type] || 'string';
  if (fmt === 'JSON') {
    const root = { $description: `${s.name} — ${s.desc}` };
    ALL_T.forEach(t => { const p = t.n.split('.'); let o = root; p.slice(0, -1).forEach(k => o = o[k] = o[k] || {}); o[p.at(-1)] = { $value: tk[t.v], $type: typeOf(t), $description: t.d }; });
    return JSON.stringify(root, null, 2);
  }
  const pick = pre => Object.fromEntries(ALL_T.filter(t => t.n.startsWith(pre)).map(t => [t.n.slice(pre.length).replace(/\./g, '-') || 'DEFAULT', `var(--${kebab(t.n)})`]));
  return `// tailwind.config.js — pair with the CSS export\nexport default {\n  theme: { extend: ${JSON.stringify({ colors: pick('color.'), borderRadius: pick('radius.'), boxShadow: pick('shadow.'), fontFamily: { body: [`var(--font-family-body)`], display: [`var(--font-family-display)`], mono: [`var(--font-family-mono)`] } }, null, 2).replace(/\n/g, '\n  ')} },\n};`;
}
function writeExport() { const o = $('[data-tk-out]'); if (o) o.textContent = exportTokens(state.fmt); }
const applyToken = (name, val) => {
  const ov = overrides[state.style] = overrides[state.style] || {};
  ov[name] = val; saveOv();
  $('#canvas').style.setProperty(name, val);
  const row = $(`[data-tk="${name}"]`).closest('.tk-row'); row.classList.add('edited');
  const t = ALL_T.find(x => x.v === name); $('.tk-prev', row).innerHTML = tokenPreview(t, val);
  const rs = $('[data-tk-reset]'); rs.disabled = false; rs.innerHTML = `${I('refresh')}Reset ${Object.keys(ov).length} edits`;
  writeExport();
};
document.addEventListener('input', e => {
  const c = e.target.closest('[data-tk-color]');
  if (c) { const v = c.dataset.tkColor; $(`[data-tk="${v}"]`).value = c.value; c.parentElement.style.background = c.value; applyToken(v, c.value); }
});
document.addEventListener('change', e => { const i = e.target.closest('[data-tk]'); if (i && i.value.trim()) applyToken(i.dataset.tk, i.value.trim()); });
document.addEventListener('click', e => {
  const f = e.target.closest('[data-tk-fmt]'); if (f) { state.fmt = f.dataset.tkFmt; writeExport(); }
  const cp = e.target.closest('[data-tk-copy]'); if (cp) navigator.clipboard?.writeText(exportTokens(state.fmt)).catch(() => {});
  if (e.target.closest('[data-tk-dl]')) { const ext = { CSS: 'css', JSON: 'tokens.json', Tailwind: 'tailwind.config.js', SCSS: 'scss' }[state.fmt]; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([exportTokens(state.fmt)], { type: 'text/plain' })); a.download = `${state.style}.${ext}`; a.click(); URL.revokeObjectURL(a.href); }
  if (e.target.closest('[data-tk-reset]')) { delete overrides[state.style]; saveOv(); renderTokens(); }
  const r = e.target.closest('[data-open-style-tok]'); if (r) { setStyle(r.dataset.openStyleTok); scrollTo({ top: 0, behavior: 'smooth' }); }
});

document.addEventListener('click', e => {
  const sp = e.target.closest('[data-style-pick]'); if (sp) setStyle(sp.dataset.stylePick);
  const vw = e.target.closest('[data-view]'); if (vw) setView(vw.dataset.view);
  const cmp = e.target.closest('[data-compare]'); if (cmp) { state.comp = cmp.dataset.compare; localStorage.setItem('kit-comp', state.comp); setView('compare'); scrollTo({ top: 0 }); }
  const pc = e.target.closest('[data-pick-comp]'); if (pc) { state.comp = pc.dataset.pickComp; localStorage.setItem('kit-comp', state.comp); renderCompare(); }
  const os = e.target.closest('[data-open-style]'); if (os) { state.style = os.dataset.openStyle; setView('kit'); scrollTo({ top: 0 }); }
});
document.addEventListener('keydown', e => {
  if (e.target.closest('input, textarea, select')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const i = STYLES.findIndex(s => s.id === state.style), n = STYLES.length;
    setStyle(STYLES[(i + (e.key === 'ArrowRight' ? 1 : -1) + n) % n].id);
    $(`[data-style-pick="${state.style}"]`).scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }
});

setView(state.view);
})();
