/* Copyright (c) 2026 ProjectSource VOF. All rights reserved. Proprietary source code, see /LICENSE.txt.
   Not to be copied, adapted or used for AI training without written permission. */
{
// A small working copy of the workspace design. All content is fixed sample data; nothing is fetched or stored.
const ICON = {
  "grid": "M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z",
  "work": "M5 7.5h14a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2zM8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5c5.5 3 12.5 3 18 0M12 13.5v2",
  "home": "M3.5 10.5L12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4.5v-6h-5v6H5A1.5 1.5 0 0 1 3.500 19z",
  "support": "M4 16v-4a8 8 0 0 1 16 0v4M4 13h3v6H5.500A1.500 1.500 0 0 1 4 17.500zM20 13h-3v6h1.500a1.500 1.500 0 0 0 1.500-1.500z",
  "mail": "M5 5.500h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM3.500 7.500L12 13.500l8.500-6",
  "calendar": "M5.500 5.500h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM3.500 10h17M8 3.500v4M16 3.500v4",
  "search": "M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM16.200 16.200L20.500 20.500",
  "inbox": "M3.500 13.500L6.500 5h11l3 8.500V18a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 18zM3.500 13.500H8.500l1.500 2.500h4l1.500-2.500h5",
  "draft": "M5 19l1-4L16.500 4.500a2.100 2.100 0 0 1 3 3L9 18zM14.500 6.500l3 3",
  "archive": "M4 4.500h16v4.500H4zM5.500 9v9A1.500 1.500 0 0 0 7 19.500h10a1.500 1.500 0 0 0 1.500-1.500V9M10 13h4",
  "flag": "M6 20.500V4M6 5c4-2.500 7 2 12 0v8.500c-5 2-8-2.500-12 0",
  "unread": "M20 12v4.500a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h8.500M3.500 8.500l8 5.500 3.500-2.300M19 4.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
  "reply": "M9.500 6L4 11l5.500 5v-3c5 0 8 1.500 10.500 5 0-6-3.500-10-10.500-10z",
  "plus": "M12 5v14M5 12h14",
  "left": "M14.500 5.500L8 12l6.500 6.500"
}
const SRC = {
  alex: ['Alex', 'alex@alpha.test', 'indigo'],
  home: ['Personal', 'alex@beta.test', 'lilac'],
  support: ['Support', 'support@alpha.test', 'peach'],
  planning: ['Planning', 'planning@alpha.test', 'sky']
}
const VIEWS = [
  ['All', 'grid', 'mint', ['alex', 'home', 'support', 'planning']],
  ['Work', 'work', 'indigo', ['alex', 'planning']],
  ['Personal', 'home', 'lilac', ['home']],
  ['Support', 'support', 'peach', ['support']]
]
const mail = [
  { src: 'alex', from: 'Maya Chen', time: '09:42', day: 'Today', subject: 'Workspace review', invite: true, body: 'Hi Alex,\n\nThe new calendar layout is ready for our team review. I would like to start with shared schedules and check how easily we can move from a message to the right team calendar.\n\nCould you bring the latest mockups?\n\nThanks,\nMaya' },
  { src: 'support', from: 'Jon Bell', time: '09:18', day: 'Today', subject: 'Shared inbox access', unread: true, body: 'Hi Support,\n\nCould you give our new colleague read access to the project inbox? They only need to follow the current discussion.\n\nThank you,\nJon' },
  { src: 'home', from: 'Emma Vos', time: '08:56', day: 'Today', subject: 'Dinner on Friday', unread: true, body: 'Hey Alex,\n\nI booked a table for four at seven. See you there!\n\nEmma' },
  { src: 'alex', from: 'Noor Jansen', time: '08:32', day: 'Today', subject: 'Design notes', flagged: true, body: 'Hi Alex,\n\nI have added a few notes about keyboard shortcuts and colour contrast to the design review. Have a look before the sync this afternoon if you can.\n\nNoor' },
  { src: 'planning', from: 'Sam Okafor', time: '08:10', day: 'Today', subject: 'Room changes for next week', unread: true, body: 'Hello all,\n\nMeeting room 3 is closed on Tuesday. Bookings for that day have moved to room 5.\n\nSam' },
  { src: 'support', from: 'Luca Moretti', time: '16:20', day: 'Yesterday', subject: 'Calendar permissions', body: 'Hello,\n\nThanks for sorting out the team calendar. I can now edit the rota.\n\nLuca' },
  { src: 'alex', from: 'Priya Nair', time: '14:05', day: 'Yesterday', subject: 'Release checklist', body: 'Hi Alex,\n\nThe checklist is up to date. Two items are still open: the restore test and the keyboard pass on the calendar.\n\nPriya' },
  { src: 'home', from: 'Finn Jacobs', time: '11:47', day: 'Yesterday', subject: 'Weekend plans', body: 'The weather looks good for a walk on Saturday. Shall we take the early train?\n\nFinn' }
].map((m, id) => ({ id, folder: 'inbox', ...m }))
// [calendar, day index from Monday 11 January 2027, start, end, title, place, state]
const EVENTS = [
  ['alex', 0, 9.5, 10.5, 'Week start', 'Meeting room 3'], ['support', 0, 13, 15, 'Inbox duty', 'Support'],
  ['planning', 1, 9, 12, 'Busy', 'Planning', 'busy'], ['alex', 1, 14, 15.5, 'Restore test', 'Studio'],
  ['alex', 2, 10, 11, 'Keyboard pass', 'Studio'], ['support', 2, 10.5, 12, 'Rota planning', 'Team call'], ['planning', 2, 15, 16.5, 'Busy', 'Planning', 'busy'],
  ['support', 3, 9, 9.5, 'Shift handover', 'Team call'], ['alex', 3, 10.5, 11.25, 'Workspace review', 'Meeting room 3', 'pending'], ['alex', 3, 14, 15, 'Design sync', 'Studio'], ['home', 3, 18.5, 19.5, 'Evening walk', 'City park'],
  ['support', 4, 9, 9.5, 'Shift handover', 'Team call'], ['alex', 4, 11, 12, 'Demo', 'Meeting room 5'], ['home', 4, 19, 20, 'Dinner', 'Table for four']
]
const INVITE = EVENTS.find(e => e[6] === 'pending')
const LAYOUTS = {
  balanced: { density: 'comfortable', pane: 'right', labels: 'off', side: true, day: true, faces: true, lines: 1 },
  focus: { density: 'comfortable', pane: 'full', labels: 'off', side: false, day: false, faces: true, lines: 2 },
  triage: { density: 'compact', pane: 'below', labels: 'on', side: true, day: false, faces: false, lines: 1 }
}
const app = document.getElementById('app')
const s = { view: 0, tool: 'mail', box: '', folder: 'inbox', msg: 0, open: false, only: 'all', q: '', layout: 'balanced', theme: document.documentElement.dataset.theme, toast: '' }

const places = {} // each view keeps its own folder, message and search

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const icon = (k, cls = '') => `<svg class="dv-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`
const initials = n => n.split(' ').map(w => w[0]).join('')
const clock = h => String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.round(h % 1 * 60)).padStart(2, '0')
const act = (a, v = '') => `type="button" data-act="${a}" data-v="${v}"`
const sources = () => VIEWS[s.view][3]

function week(cals, hour) {
  const from = 8, to = 20, names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const early = i => i < 2 ? ' cal-early' : ''
  const head = names.map((n, i) => `<div class="${early(i)}" style="flex:1;min-width:0;display:flex;align-items:center;gap:6px;padding:8px"><span class="dv-small dv-muted">${n}</span><span style="display:grid;place-items:center;min-width:1.75rem;height:1.75rem;border-radius:999px;font-weight:600;${i === 3 ? 'background:var(--accent);color:var(--on-accent)' : ''}">${11 + i}</span></div>`).join('')
  const hours = Array.from({ length: to - from - 1 }, (_, i) => `<span class="dv-muted" style="position:absolute;right:10px;top:${(i + 1) * hour - 8}px;font-size:var(--fs-caption);font-variant-numeric:tabular-nums">${clock(from + i + 1)}</span>`).join('')
  const columns = names.map((_, i) => {
    const list = EVENTS.filter(e => e[1] === i && cals.includes(e[0]))
    return `<div class="${early(i)}" style="flex:1;min-width:0;position:relative;border-inline-start:1px solid var(--border);background-image:linear-gradient(var(--border) 1px,transparent 1px);background-size:100% ${hour}px">${list.map(e => {
      const clash = list.filter(o => o[2] < e[3] && e[2] < o[3]), w = 100 / clash.length, tall = (e[3] - e[2]) * hour
      return `<div class="dv-event" data-view="${SRC[e[0]][2]}" data-state="${e[6] || ''}" style="position:absolute;top:${(e[2] - from) * hour}px;height:${tall - 2}px;left:${clash.indexOf(e) * w}%;width:calc(${w}% - 4px)${tall < 30 ? ';padding-block:0' : ''}"><strong${tall < 48 ? ' style="white-space:nowrap"' : ''}>${e[4]}</strong>${tall > 48 ? `<span>${clock(e[2])}</span>` : ''}</div>`
    }).join('')}</div>`
  }).join('')
  return `<div style="display:flex;position:sticky;top:0;z-index:3;background:var(--surface);border-bottom:1px solid var(--border)"><div style="width:3.5rem;flex:none"></div>${head}</div><div style="display:flex;position:relative;height:${(to - from) * hour}px"><div style="width:3.5rem;flex:none;position:relative">${hours}</div>${columns}</div>`
}

const rows = () => mail.filter(m => (s.box ? m.src === s.box : sources().includes(m.src)) && m.folder === s.folder && (s.only === 'all' || m.unread || m.id === s.msg) && (m.from + m.subject + m.body).toLowerCase().includes(s.q.toLowerCase()))
const unread = list => mail.filter(m => list.includes(m.src) && m.unread && m.folder === 'inbox').length

function rail() {
  return `<nav class="dv-rail" aria-label="Views and tools"><img src="assets/icon-${s.theme === 'dark' ? 'dark' : 'light'}.svg" alt=""><div class="dv-rail-group" data-kind="views">${VIEWS.map((v, i) => `<button ${act('view', i)} class="dv-rail-item" data-kind="view" data-view="${v[2]}" aria-pressed="${i === s.view}" aria-label="${v[0]} view" title="${v[0]}">${icon(v[1])}<span class="dv-rail-label">${v[0]}</span>${unread(v[3]) ? '<span class="dv-rail-unread"></span>' : ''}</button>`).join('')}</div><div class="dv-rail-group">${[['mail', 'Mail'], ['calendar', 'Calendar']].map(t => `<button ${act('tool', t[0])} class="dv-rail-item" data-kind="tool" aria-pressed="${s.tool === t[0]}" aria-label="${t[1]}" title="${t[1]}">${icon(t[0])}<span class="dv-rail-label">${t[1]}</span></button>`).join('')}</div></nav>`
}
function sidebar(isMail) {
  const item = (box, folder, name, k, depth) => { const n = folder === 'inbox' ? unread(box ? [box] : sources()) : 0; return `<button ${act('folder', box + ':' + folder)} class="dv-nav-item" data-depth="${depth}" aria-current="${s.box === box && s.folder === folder}">${icon(k)}<span>${name}</span><span class="dv-nav-count">${n || ''}</span></button>` }
  const head = k => `<div class="dv-tree-head" style="padding-left:10px"><span class="dv-tree-name"><strong class="dv-truncate">${SRC[k][0]}</strong><span class="dv-truncate">${SRC[k][1]}</span></span></div>`
  const body = isMail
    ? (sources().length > 1 ? `<div class="dv-nav">${item('', 'inbox', 'All inboxes', 'inbox', 0)}</div>` : '') + sources().map(k => `<div>${head(k)}<div class="dv-nav">${item(k, 'inbox', 'Inbox', 'inbox', 1)}${item(k, 'archive', 'Archive', 'archive', 1)}</div></div>`).join('')
    : `<div style="padding:0 10px;display:grid;gap:10px"><h3 class="dv-label">Calendars</h3>${sources().map(k => `<span data-view="${SRC[k][2]}" style="display:flex;align-items:center;gap:10px"><i class="dv-dot"></i>${SRC[k][0]}${k === 'planning' ? '<span class="dv-small dv-muted">Busy times only</span>' : ''}</span>`).join('')}</div>`
  return `<aside class="dv-sidebar" aria-label="Folders"><div class="dv-lead"><button ${act('soon', isMail ? 'Writing messages' : 'Creating events')} class="dv-button">${icon(isMail ? 'draft' : 'plus')}${isMail ? 'New message' : 'New event'}</button></div><div class="dv-sidebar-scroll">${body}</div></aside>`
}
function list(L) {
  const all = rows(), mixed = !s.box && sources().length > 1
  const groups = [...new Set(all.map(m => m.day))]
  const row = m => `<button ${act('msg', m.id)} class="dv-message" data-unread="${!!m.unread}" aria-current="${m.id === s.msg}">${L.faces ? `<span class="dv-avatar" aria-hidden="true">${initials(m.from)}</span>` : ''}<span class="dv-message-body"><span class="dv-message-from">${m.from}${m.unread ? '<span class="dv-sr">, unread</span>' : ''}</span><span class="dv-message-time">${m.time}</span><span class="dv-message-subject">${m.subject}</span><span class="dv-message-marks">${m.flagged ? `<span style="display:flex;color:var(--warning)">${icon('flag', 'dv-icon-sm')}<span class="dv-sr">Flagged</span></span>` : ''}${mixed ? `<span class="dv-source" data-view="${SRC[m.src][2]}">${SRC[m.src][0]}</span>` : ''}</span><span class="dv-message-preview" data-lines="${L.lines}">${m.body.replace(/\s+/g, ' ')}</span></span></button>`
  const title = (s.box ? SRC[s.box][0] + ', ' : sources().length > 1 ? 'All ' : SRC[sources()[0]][0] + ', ') + (s.folder === 'archive' ? 'archive' : s.box || sources().length === 1 ? 'inbox' : 'inboxes')
  return `<section class="dv-list dv-card" aria-label="Messages"><header><h3 class="dv-heading dv-truncate" style="flex:1">${title}</h3><div class="dv-segment" style="width:9.5rem">${[['all', 'All'], ['unread', 'Unread']].map(o => `<label><input type="radio" name="only" data-act="only" data-v="${o[0]}" ${s.only === o[0] ? 'checked' : ''}><span>${o[1]}</span></label>`).join('')}</div></header><div class="dv-messages">${groups.map(g => `<h4 class="dv-group" style="margin:0">${g}</h4>${all.filter(m => m.day === g).map(row).join('')}`).join('') || `<p class="dv-muted" style="padding:24px">${s.q ? 'No messages match your search.' : s.folder === 'archive' ? 'Nothing archived here.' : 'No messages here.'}</p>`}</div></section>`
}
function reader(m) {
  if (!m) return '<section class="dv-reader dv-card" aria-label="Message"><p class="dv-muted" style="padding:24px">Choose a message to read it here.</p></section>'
  const answer = INVITE[6] === 'pending' ? '' : INVITE[6] === 'declined' ? 'Declined' : 'Accepted'
  const invite = m.invite ? `<div class="dv-invite"><div><strong style="font-weight:600">Workspace review</strong><div class="dv-muted">Thursday 14 January, 10:30 to 11:15, Meeting room 3</div></div><div style="display:flex;flex-wrap:wrap;gap:8px">${['Accept', 'Decline'].map(b => `<button ${act('answer', b)} class="dv-button" data-variant="secondary" aria-pressed="${answer.startsWith(b)}">${answer.startsWith(b) ? answer : b}</button>`).join('')}</div></div>` : ''
  return `<section class="dv-reader dv-card" aria-label="Message"><div class="dv-letter"><button ${act('back')} class="dv-button dv-reader-back" data-variant="quiet" style="margin:0 0 8px -8px">${icon('left')}Messages</button><div style="display:flex;align-items:flex-start;gap:8px"><h3 class="dv-letter-subject" style="flex:1;min-width:0">${m.subject}</h3><button ${act('soon', 'Replying')} class="dv-button" data-variant="secondary">${icon('reply')}Reply</button></div><div style="display:flex;align-items:center;gap:12px;margin:14px 0 20px"><span class="dv-avatar" aria-hidden="true">${initials(m.from)}</span><div style="flex:1;min-width:0"><div style="font-weight:600">${m.from}</div><div class="dv-small dv-muted dv-truncate">To ${SRC[m.src][1]}</div></div><span class="dv-small dv-muted">${m.time}</span></div>${invite}<div class="dv-letter-body" style="max-width:66ch">${m.body}</div></div></section>`
}
function dayPanel() {
  const today = EVENTS.filter(e => e[1] === 3 && sources().includes(e[0]))
  return `<aside class="dv-day dv-card" aria-label="Your day"><h3 class="dv-heading" style="padding:.875rem 1rem">Your day</h3><div class="dv-day-scroll"><h3>Today, Thursday 14 January</h3>${today.map(e => `<div class="dv-agenda" data-view="${SRC[e[0]][2]}" data-state="${e[6] || ''}" style="cursor:default;box-sizing:border-box"><span>${clock(e[2])}<small>${clock(e[3])}</small></span><i></i><span><strong>${e[4]}</strong><small>${e[6] === 'pending' ? 'Not answered' : e[5]}</small></span></div>`).join('') || '<p class="dv-muted" style="padding:16px">Nothing planned.</p>'}</div></aside>`
}
function render(focus) {
  const L = LAYOUTS[s.layout], v = VIEWS[s.view], isMail = s.tool === 'mail', m = rows().find(x => x.id === s.msg)
  const top = app.querySelector('.dv-messages')?.scrollTop || 0
  Object.assign(app.dataset, { theme: s.theme, density: L.density, pane: L.pane, labels: L.labels, view: v[2], frame: 'plain' })
  const tool = (a, k, label, on) => `<button ${act(a)} class="dv-button" data-variant="quiet" aria-label="${label}" ${on == null ? '' : `aria-pressed="${on}"`}>${icon(k)}<span>${label}</span></button>`
  const main = isMail
    ? `<div class="dv-toolbar"><div class="dv-toolbar-actions">${m ? tool('archive', 'archive', m.folder === 'inbox' ? 'Archive' : 'Move to inbox') + tool('flag', 'flag', 'Flag', !!m.flagged) + tool('unread', 'unread', 'Mark as unread', !!m.unread) : ''}</div></div><div class="dv-panes"><div class="dv-mail" data-open="${s.open && !!m}">${list(L)}${reader(m)}</div>${L.day ? dayPanel() : ''}</div>`
    : `<div class="dv-toolbar"><h3 class="dv-title" style="padding-left:4px">11 to 15 January 2027</h3></div><div class="dv-card" style="flex:1;min-height:0;overflow:auto">${week(sources(), 46)}</div>`
  app.innerHTML = rail() + `<div class="dv-window"><header class="dv-topbar"><h2 class="dv-heading dv-truncate">${v[0]}</h2>${isMail ? `<label class="dv-search">${icon('search')}<span class="dv-sr">Search messages</span><input type="search" id="q" placeholder="Search ${v[0] === 'All' ? 'all messages' : v[0]}" value="${esc(s.q)}"></label>` : '<span></span>'}<div><span class="dv-avatar" role="img" aria-label="Signed in as Alex" style="width:2rem;height:2rem;background:var(--surface);box-shadow:0 0 0 1px var(--border)">AL</span></div></header><div class="dv-body">${L.side ? sidebar(isMail) : ''}<div class="dv-main">${main}</div></div></div>${s.toast ? `<div class="dv-toast" role="status">${s.toast}</div>` : ''}`
  const box = app.querySelector('.dv-messages')
  if (box) box.scrollTop = top
  if (focus) app.querySelector(focus)?.focus({ preventScroll: true })
}
function select() { const first = rows()[0]; s.msg = first ? first.id : -1; s.open = false }
let timer
function toast(text) { s.toast = text; clearTimeout(timer); timer = setTimeout(() => { s.toast = ''; app.querySelector('.dv-toast')?.remove() }, 4000) }

const actions = {
  view(v) {
    const { box, folder, msg, open, q } = s
    places[s.view] = { box, folder, msg, open, q }
    s.view = +v
    if (places[v]) return Object.assign(s, places[v])
    Object.assign(s, { box: sources().length === 1 ? sources()[0] : '', folder: 'inbox', q: '' })
    select()
  },
  tool(v) { s.tool = v },
  folder(v) { [s.box, s.folder] = v.split(':'); s.q = ''; select() },
  msg(v) { s.msg = +v; s.open = true; mail[s.msg].unread = false },
  only(v) { s.only = v },
  back() { s.open = false },
  answer(v) { INVITE[6] = v === 'Accept' ? '' : 'declined'; toast(v === 'Accept' ? 'Accepted. It is in your calendar.' : 'Declined.') },
  archive() { const m = mail[s.msg]; const out = m.folder === 'inbox'; m.folder = out ? 'archive' : 'inbox'; select(); toast(out ? 'Archived' : 'Moved to inbox') },
  flag() { mail[s.msg].flagged = !mail[s.msg].flagged },
  unread() { mail[s.msg].unread = !mail[s.msg].unread },
  soon(v) { toast(v + ' is not part of this preview.') }
}
const run = el => { actions[el.dataset.act](el.dataset.v); render(`[data-act="${el.dataset.act}"][data-v="${el.dataset.v}"]`) }
app.addEventListener('click', e => { const b = e.target.closest('button[data-act]'); if (b) run(b) })
app.addEventListener('change', e => { if (e.target.dataset.act) run(e.target) })
app.addEventListener('input', e => {
  if (e.target.id !== 'q') return
  const at = e.target.selectionStart
  s.q = e.target.value
  render('#q')
  document.getElementById('q').setSelectionRange(at, at)
})

const controls = document.getElementById('controls')
const segment = (key, label, options) => `<fieldset><legend>${label}</legend><div class="dv-segment">${options.map(([v, n]) => `<label><input type="radio" name="${key}" value="${v}" ${s[key] === v ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>`
controls.innerHTML = segment('layout', 'Layout', [['balanced', 'Balanced'], ['focus', 'Focus'], ['triage', 'Triage']]) + segment('theme', 'Theme', [['light', 'Day'], ['paper', 'Paper'], ['dark', 'Ink']])
controls.addEventListener('change', e => { s[e.target.name] = e.target.value; s.open = false; render() })
render()
document.getElementById('week').innerHTML = week(['alex', 'support', 'planning'], 42)
}
