/* Copyright (c) 2026 ProjectSource. All rights reserved. Proprietary source code, see /LICENSE.txt.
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
  "left": "M14.500 5.500L8 12l6.500 6.500",
  "down": "M6 9.5l6 6 6-6",
  "right": "M9.500 5.500L16 12l-6.500 6.500",
  "check": "M5 12.500l4.500 4.500L19 7.500",
  "close": "M6 6l12 12M18 6L6 18",
  "signature": "M4 19.500h16M5 15.500c3-3 7-8 6.500-10.500-.4-1.800-2.600-.8-2.500 3 .1 3.500 1 7.500 2.800 7.500 1.500 0 1.700-3 3-3s.7 2.500 2 2.500c1 0 1.500-.8 2.200-1.500",
  "shield": "M12 3.500l7 2.500v5.500c0 4.300-2.900 7.600-7 9-4.100-1.400-7-4.700-7-9V6zM8.800 12l2.200 2.200 4.200-4.400",
  "line": "M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  "sliders": "M4 7.500h7M16 7.500h4M4 16.500h4M13 16.500h7M13.500 5a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM10.500 14a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z",
  "out": "M14 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l-4 4 4 4M6 12h9",
  "chat": "M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7.5L7 20.500V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  "note": "M7 3.500h7.500L19 8v11a1.500 1.500 0 0 1-1.500 1.500H7A1.500 1.500 0 0 1 5.500 19V5A1.500 1.500 0 0 1 7 3.500zM14.500 3.500V8H19M8.500 12.500h7M8.500 16h4.500",
  "task": "M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17zM8.300 12.300l2.500 2.500 4.900-5.300",
  "hash": "M9.500 4.500L8 19.500M16 4.500l-1.500 15M4.500 9.500h15.500M4 14.500h15.500",
  "person": "M12 4.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM5 19.500c0-3.300 3-5.500 7-5.500s7 2.200 7 5.500",
  "people": "M9 5.500a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM3.500 19c0-3 2.400-5 5.500-5s5.500 2 5.500 5M15.500 5.700a2.800 2.800 0 0 1 0 5.600M17 14.300c2.100.5 3.500 2.200 3.500 4.700",
  "book": "M7 4h10.500A1.500 1.500 0 0 1 19 5.500V20H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM5 18a2 2 0 0 1 2-2h12M9 8.500h6",
  "call": "M6.500 4h3l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4 1.500v3A1.500 1.500 0 0 1 18.500 19C10.800 19 5 13.200 5 5.500A1.500 1.500 0 0 1 6.500 4z",
  "send": "M4.500 12L20 4.500 14.500 20l-3-6.500zM11.500 13.500L20 4.500",
  "apps": "M5 5h3.500v3.500H5zM10.250 5h3.500v3.500h-3.500zM15.500 5H19v3.500h-3.500zM5 10.250h3.500v3.500H5zM10.250 10.250h3.500v3.500h-3.500zM15.500 10.250H19v3.500h-3.500zM5 15.500h3.500V19H5zM10.250 15.500h3.500V19h-3.500zM15.500 15.500H19V19h-3.500z"
}
const ME = 'Alex'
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
// [id, name, icon]. On a phone the first four of PINNED are in the bar, and Apps has them all.
const TOOLS = [['mail', 'Mail', 'mail'], ['calendar', 'Calendar', 'calendar'], ['chat', 'Chat', 'chat'], ['notes', 'Notes', 'note'], ['tasks', 'Tasks', 'task']]
const PINNED = ['mail', 'calendar', 'chat', 'tasks']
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
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
// [name, people]. A chat is a channel of a team, or with one person. A message is [who, time, text, reaction].
const TEAMS = [['Design', 4], ['Support', 6]]
const chats = [
  { team: 0, name: 'general', said: [
    ['Maya Chen', '09:02', 'Morning. The calendar layout is ready for the review on Thursday.'],
    ['Noor Jansen', '09:05', 'I added notes on keyboard shortcuts and colour contrast.', '👍 2'],
    ['Maya Chen', '09:06', 'Thanks. Alex, can you bring the latest mockups?'],
    [ME, '09:11', 'Yes. I will add them to the note for the review.']
  ] },
  { team: 0, name: 'workspace-review', unread: 2, said: [
    ['Priya Nair', '08:40', 'Two items are still open on the checklist: the restore test and the keyboard pass.'],
    ['Priya Nair', '08:41', 'I made a task for each.'],
    ['Noor Jansen', '08:52', 'The keyboard pass is planned for Wednesday at ten.']
  ] },
  { team: 1, name: 'rota', unread: 1, said: [
    ['Luca Moretti', '08:15', 'I can now edit the rota. Next week is filled in.'],
    ['Jon Bell', '08:31', 'Could somebody take my inbox duty on Monday afternoon?', '👀 1']
  ] },
  { person: 'Maya Chen', said: [
    ['Maya Chen', 'Yesterday', 'Do you have ten minutes before the design sync?'],
    [ME, 'Yesterday', 'Sure, I am in the studio from two.']
  ] },
  { person: 'Sam Okafor', unread: 1, said: [
    ['Sam Okafor', '08:12', 'Room 3 is closed on Tuesday. I moved your booking to room 5.']
  ] }
].map((c, id) => ({ id, ...c }))
// [name, who it is for]
const BOOKS = [['My notes', 'Only yours'], ['Design', 'Open to the team'], ['Support', 'Open to the team']]
const notes = [
  { book: 1, title: 'Workspace review', time: '09:14', by: ME, text: 'Points for Thursday.\n\nStart with shared schedules, then the move from a message to the right team calendar. Maya asked for the latest mockups.', todo: [['Bring the latest mockups', false], ['Check the colour contrast in Ink', true], ['Keyboard pass on the calendar', false]] },
  { book: 0, title: 'Ideas for the demo', time: 'Yesterday', by: ME, text: 'Show one day from start to end: an invitation in the inbox, the answer, the meeting in the calendar and the task that came out of it.\n\nKeep it under ten minutes.', todo: [] },
  { book: 2, title: 'Shift handover', time: 'Yesterday', by: 'Luca Moretti', text: 'Open questions for the next shift.', todo: [['Answer Jon about read access', false], ['Close the calendar permissions request', true]] },
  { book: 1, title: 'Release checklist', time: 'Monday', by: 'Priya Nair', text: 'What has to be true before the release.', todo: [['Restore test', false], ['Keyboard pass on the calendar', false], ['Upgrade and the way back rehearsed', true]] }
].map((n, id) => ({ id, ...n }))
const tasks = [
  { title: 'Bring the latest mockups to the review', day: 'Today', by: 'Maya Chen', to: ME, source: 'From a mail' },
  { title: 'Restore test', day: 'Yesterday', late: true, by: 'Priya Nair', to: ME, source: 'From a chat' },
  { title: 'Keyboard pass on the calendar', day: 'Tomorrow', by: 'Priya Nair', to: ME, source: 'From a chat' },
  { title: 'Book a room for the demo', day: 'Friday', by: ME, to: ME },
  { title: 'Give the new colleague read access', day: 'Today', by: ME, to: 'Luca Moretti', source: 'From a mail' },
  { title: 'Fill in the rota for next week', day: 'Monday', by: ME, to: 'Jon Bell' },
  { title: 'Send the design notes', day: 'Monday', by: 'Noor Jansen', to: ME, done: true }
].map((t, id) => ({ id, ...t }))
// The accounts that are signed in on this browser. Each is of another organisation, and they are never mixed.
const ACCTS = {
  alpha: { org: 'Alpha', mail: 'alex@alpha.test', color: 'indigo', job: 'Product lead' },
  beta: { org: 'Beta Studio', mail: 'alex@beta.test', color: 'mint', job: 'Adviser', unread: 3 },
  club: { org: 'Rowing club', mail: 'alex@rowing.test', color: 'peach', job: 'Treasurer', ended: true },
  shop: { org: 'Corner shop', mail: 'alex@shop.test', color: 'sun', job: 'Owner', unread: 12 }
}
const STATES = { ok: 'Available', busy: 'Busy', quiet: 'Do not disturb', away: 'Away' }
const UNTIL = [['today', 'Today'], ['week', 'This week'], ['stay', 'No end']]
const LAYOUTS = {
  balanced: { density: 'comfortable', pane: 'right', labels: 'off', side: true, day: true, faces: true, lines: 1 },
  focus: { density: 'comfortable', pane: 'full', labels: 'off', side: false, day: false, faces: true, lines: 2 },
  triage: { density: 'compact', pane: 'below', labels: 'on', side: true, day: false, faces: false, lines: 1 }
}
const PHONE = { density: 'comfortable', pane: 'right', labels: 'off', faces: true, lines: 1 }
const app = document.getElementById('app'), controls = document.getElementById('controls')
const narrow = matchMedia('(max-width: 720px)')
const s = { view: 0, tool: 'mail', box: '', folder: 'inbox', msg: 0, open: false, only: 'all', q: '', chat: 0, note: 0, book: '', given: '', show: 'open', searching: false, sheet: '', drafts: {}, menu: '', you: '', acct: 'alpha', accts: ['alpha', 'beta', 'club'], status: 'ok', line: null, until: 'today', screen: 'computer', layout: 'balanced', theme: document.documentElement.dataset.theme, toast: '' }

const places = {} // each view keeps its own folder, message and search

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const icon = (k, cls = '') => `<svg class="dv-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`
const initials = n => n === ME ? 'AS' : n.includes(' ') ? n.split(' ').map(w => w[0]).join('') : n.slice(0, 2).toUpperCase()
const clock = h => String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.round(h % 1 * 60)).padStart(2, '0')
const act = (a, v = '') => `type="button" data-act="${a}" data-v="${v}"`
const sources = () => VIEWS[s.view][3]
// The phone design takes over when the page is too narrow for the desktop one, or when somebody asks for it.
const phone = () => narrow.matches || s.screen === 'phone'
const inViews = () => s.tool === 'mail' || s.tool === 'calendar'

const nav = (a, v, k, name, on, count = '', depth = 0) => `<button ${act(a, v)} class="dv-nav-item" data-depth="${depth}" aria-current="${on}">${icon(k)}<span>${name}</span><span class="dv-nav-count">${count || ''}</span></button>`
const head = (name, sub) => `<div class="dv-tree-head" style="padding-left:10px"><span class="dv-tree-name"><strong class="dv-truncate">${name}</strong><span class="dv-truncate">${sub}</span></span></div>`
const label = text => `<h3 class="dv-label" style="padding:4px 10px 0">${text}</h3>`
const choice = (key, options) => `<div class="dv-segment">${options.map(([v, n]) => `<label><input type="radio" name="${key}" data-act="${key}" data-v="${v}" ${s[key] === v ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div>`
const side = (name, button, body, keep) => `<aside class="dv-sidebar${keep ? ' pv-keep' : ''}" aria-label="${name}"><div class="dv-lead">${button}</div><div class="dv-sidebar-scroll" data-keep="side">${body}</div></aside>`
const lead = (a, v, k, text) => `<button ${act(a, v)} class="dv-button">${icon(k)}${text}</button>`
const back = text => `<button ${act('back')} class="dv-button dv-reader-back" data-variant="quiet" style="margin:0 0 8px -8px">${icon('left')}${text}</button>`

function week(cals, hour) {
  const from = 8, to = 20, names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const early = i => i < 2 ? ' cal-early' : ''
  const top = names.map((n, i) => `<div class="${early(i)}" style="flex:1;min-width:0;display:flex;align-items:center;gap:6px;padding:8px"><span class="dv-small dv-muted">${n}</span><span style="display:grid;place-items:center;min-width:1.75rem;height:1.75rem;border-radius:999px;font-weight:600;${i === 3 ? 'background:var(--accent);color:var(--on-accent)' : ''}">${11 + i}</span></div>`).join('')
  const hours = Array.from({ length: to - from - 1 }, (_, i) => `<span class="dv-muted" style="position:absolute;right:10px;top:${(i + 1) * hour - 8}px;font-size:var(--fs-caption);font-variant-numeric:tabular-nums">${clock(from + i + 1)}</span>`).join('')
  const columns = names.map((_, i) => {
    const list = EVENTS.filter(e => e[1] === i && cals.includes(e[0]))
    return `<div class="${early(i)}" style="flex:1;min-width:0;position:relative;border-inline-start:1px solid var(--border);background-image:linear-gradient(var(--border) 1px,transparent 1px);background-size:100% ${hour}px">${list.map(e => {
      const clash = list.filter(o => o[2] < e[3] && e[2] < o[3]), w = 100 / clash.length, tall = (e[3] - e[2]) * hour
      return `<div class="dv-event" data-view="${SRC[e[0]][2]}" data-state="${e[6] || ''}" style="position:absolute;top:${(e[2] - from) * hour}px;height:${tall - 2}px;left:${clash.indexOf(e) * w}%;width:calc(${w}% - 4px)${tall < 30 ? ';padding-block:0' : ''}"><strong${tall < 48 ? ' style="white-space:nowrap"' : ''}>${e[4]}</strong>${tall > 48 ? `<span>${clock(e[2])}</span>` : ''}</div>`
    }).join('')}</div>`
  }).join('')
  return `<div style="display:flex;position:sticky;top:0;z-index:3;background:var(--surface);border-bottom:1px solid var(--border)"><div style="width:3.5rem;flex:none"></div>${top}</div><div style="display:flex;position:relative;height:${(to - from) * hour}px"><div style="width:3.5rem;flex:none;position:relative">${hours}</div>${columns}</div>`
}

// ---- Mail ----
const rows = () => mail.filter(m => (s.box ? m.src === s.box : sources().includes(m.src)) && m.folder === s.folder && (s.only === 'all' || m.unread || m.id === s.msg) && (m.from + m.subject + m.body).toLowerCase().includes(s.q.toLowerCase()))
const unread = list => mail.filter(m => list.includes(m.src) && m.unread && m.folder === 'inbox').length
const place = () => (s.box ? SRC[s.box][0] + ', ' : sources().length > 1 ? 'All ' : SRC[sources()[0]][0] + ', ') + (s.folder === 'archive' ? 'archive' : s.box || sources().length === 1 ? 'inbox' : 'inboxes')

function folders() {
  const item = (box, folder, name, k, depth) => nav('folder', box + ':' + folder, k, name, s.box === box && s.folder === folder, folder === 'inbox' ? unread(box ? [box] : sources()) : 0, depth)
  return (sources().length > 1 ? `<div class="dv-nav">${item('', 'inbox', 'All inboxes', 'inbox', 0)}</div>` : '') + sources().map(k => `<div>${head(SRC[k][0], SRC[k][1])}<div class="dv-nav">${item(k, 'inbox', 'Inbox', 'inbox', 1)}${item(k, 'archive', 'Archive', 'archive', 1)}</div></div>`).join('')
}
const calendars = () => `<div style="padding:0 10px;display:grid;gap:10px"><h3 class="dv-label">Calendars</h3>${sources().map(k => `<span data-view="${SRC[k][2]}" style="display:flex;align-items:center;gap:10px"><i class="dv-dot"></i>${SRC[k][0]}${k === 'planning' ? '<span class="dv-small dv-muted">Busy times only</span>' : ''}</span>`).join('')}</div>`
function messages(L) {
  const all = rows(), mixed = !s.box && sources().length > 1
  const row = m => `<button ${act('msg', m.id)} class="dv-message" data-unread="${!!m.unread}" aria-current="${m.id === s.msg}">${L.faces ? `<span class="dv-avatar" aria-hidden="true">${initials(m.from)}</span>` : ''}<span class="dv-message-body"><span class="dv-message-from">${m.from}${m.unread ? '<span class="dv-sr">, unread</span>' : ''}</span><span class="dv-message-time">${m.time}</span><span class="dv-message-subject">${m.subject}</span><span class="dv-message-marks">${m.flagged ? `<span style="display:flex;color:var(--warning)">${icon('flag', 'dv-icon-sm')}<span class="dv-sr">Flagged</span></span>` : ''}${mixed ? `<span class="dv-source" data-view="${SRC[m.src][2]}">${SRC[m.src][0]}</span>` : ''}</span><span class="dv-message-preview" data-lines="${L.lines}">${m.body.replace(/\s+/g, ' ')}</span></span></button>`
  return [...new Set(all.map(m => m.day))].map(g => `<h4 class="dv-group" style="margin:0">${g}</h4>${all.filter(m => m.day === g).map(row).join('')}`).join('') || `<p class="dv-muted" style="padding:24px">${s.q ? 'No messages match your search.' : s.folder === 'archive' ? 'Nothing archived here.' : 'No messages here.'}</p>`
}
const list = L => `<section class="dv-list dv-card" aria-label="Messages"><header><h3 class="dv-heading dv-truncate" style="flex:1">${place()}</h3><div style="width:9.5rem">${choice('only', [['all', 'All'], ['unread', 'Unread']])}</div></header><div class="dv-messages" data-keep="mail">${messages(L)}</div></section>`
function letter(m) {
  const answer = INVITE[6] === 'pending' ? '' : INVITE[6] === 'declined' ? 'Declined' : 'Accepted'
  const invite = m.invite ? `<div class="dv-invite"><div><strong style="font-weight:600">Workspace review</strong><div class="dv-muted">Thursday 14 January, 10:30 to 11:15, Meeting room 3</div></div><div style="display:flex;flex-wrap:wrap;gap:8px">${['Accept', 'Decline'].map(b => `<button ${act('answer', b)} class="dv-button" data-variant="secondary" aria-pressed="${answer.startsWith(b)}">${answer.startsWith(b) ? answer : b}</button>`).join('')}</div></div>` : ''
  return `<div style="display:flex;align-items:flex-start;gap:8px"><h3 class="dv-letter-subject" style="flex:1;min-width:0">${m.subject}</h3><button ${act('soon', 'Replying')} class="dv-button" data-variant="secondary">${icon('reply')}Reply</button></div><div style="display:flex;align-items:center;gap:12px;margin:14px 0 20px"><span class="dv-avatar" aria-hidden="true">${initials(m.from)}</span><div style="flex:1;min-width:0"><div style="font-weight:600">${m.from}</div><div class="dv-small dv-muted dv-truncate">To ${SRC[m.src][1]}</div></div><span class="dv-small dv-muted">${m.time}</span></div>${invite}<div class="dv-letter-body" style="max-width:66ch">${m.body}</div>`
}
const reader = m => m ? `<section class="dv-reader dv-card" aria-label="Message"><div class="dv-letter">${back('Messages')}${letter(m)}</div></section>` : '<section class="dv-reader dv-card" aria-label="Message"><p class="dv-muted" style="padding:24px">Choose a message to read it here.</p></section>'
const agenda = e => `<div class="dv-agenda" data-view="${SRC[e[0]][2]}" data-state="${e[6] || ''}" style="cursor:default;box-sizing:border-box"><span>${clock(e[2])}<small>${clock(e[3])}</small></span><i></i><span><strong>${e[4]}</strong><small>${e[6] === 'pending' ? 'Not answered' : e[5]}</small></span></div>`
const planned = day => EVENTS.filter(e => e[1] === day && sources().includes(e[0])).sort((a, b) => a[2] - b[2]).map(agenda).join('') || '<p class="dv-muted" style="padding:16px">Nothing planned.</p>'
const dayPanel = () => `<aside class="dv-day dv-card" aria-label="Your day"><h3 class="dv-heading" style="padding:.875rem 1rem">Your day</h3><div class="dv-day-scroll"><h3>Today, Thursday 14 January</h3>${planned(3)}</div></aside>`

// ---- Chat ----
const chatName = c => c.person || '# ' + c.name
const chatSub = c => c.person ? 'A chat between the two of you' : `${TEAMS[c.team][0]}, ${TEAMS[c.team][1]} people`
const news = () => chats.reduce((sum, c) => sum + (c.unread || 0), 0)
function chatSide() {
  const row = c => nav('chat', c.id, c.person ? 'person' : 'hash', c.person || c.name, c.id === s.chat, c.unread, c.person ? 0 : 1)
  return TEAMS.map((t, i) => `<div>${head(t[0], t[1] + ' people')}<div class="dv-nav">${chats.filter(c => c.team === i).map(row).join('')}</div></div>`).join('') + `<div>${label('People')}<div class="dv-nav" style="margin-top:6px">${chats.filter(c => c.person).map(row).join('')}</div></div>`
}
function stream(c) {
  let last
  const said = c.said.map(([who, time, text, mark]) => {
    const first = who !== last
    last = who
    return `<article class="pv-say${first ? ' lead' : ''}">${first ? `<span class="dv-avatar" aria-hidden="true">${initials(who)}</span>` : '<span></span>'}<div>${first ? `<div class="pv-who"><strong>${who}</strong><time>${time}</time></div>` : `<span class="dv-sr">${who}</span>`}<p>${esc(text)}</p>${mark ? `<span class="pv-react">${mark}</span>` : ''}</div></article>`
  }).join('')
  const to = esc(c.person || '#' + c.name)
  return `<div class="pv-log" role="log" aria-label="Messages" tabindex="0"><p class="pv-start">This is the start of the chat.</p>${said}</div><form class="pv-write" data-act="say" data-focus="#say"><input class="dv-input" id="say" name="text" data-draft="say" autocomplete="off" maxlength="300" aria-label="Write to ${to}" placeholder="Write to ${to}" value="${esc(s.drafts.say || '')}"><button class="dv-button" type="submit" aria-label="Send">${icon('send')}<span>Send</span></button></form>`
}
const chatRow = c => { const end = c.said[c.said.length - 1]; return `<button ${act('chat', c.id)} class="dv-message" data-unread="${!!c.unread}"><span class="dv-avatar" aria-hidden="true">${c.person ? initials(c.person) : icon('hash')}</span><span class="dv-message-body"><span class="dv-message-from">${c.person || c.name}${c.unread ? '<span class="dv-sr">, unread</span>' : ''}</span><span class="dv-message-time">${end[1]}</span><span class="dv-message-preview" data-lines="2">${end[0] === ME ? 'You' : end[0].split(' ')[0]}: ${esc(end[2])}</span></span></button>` }

// ---- Notes ----
const noteRows = () => notes.filter(n => s.book === '' || n.book === +s.book)
const bookName = () => s.book === '' ? 'All notes' : BOOKS[s.book][0]
const bookSide = (a = 'book') => `<div class="dv-nav">${nav(a, '', 'note', 'All notes', s.book === '', notes.length)}</div><div>${label('Notebooks')}<div class="dv-nav" style="margin-top:6px">${BOOKS.map((b, i) => nav(a, i, 'book', b[0], s.book === String(i), notes.filter(n => n.book === i).length)).join('')}</div></div><p class="dv-small dv-muted" style="padding:0 10px">A notebook of a team is open to that team. My notes is only yours.</p>`
const noteRow = n => `<button ${act('note', n.id)} class="dv-message" aria-current="${n.id === s.note}"><span class="dv-message-body"><span class="dv-message-from" style="font-weight:600">${n.title}</span><span class="dv-message-time">${n.time}</span><span class="dv-message-subject">${n.by === ME ? 'You' : n.by}</span><span class="dv-message-marks">${s.book === '' ? `<span class="dv-source">${BOOKS[n.book][0]}</span>` : ''}</span><span class="dv-message-preview" data-lines="2">${n.text.replace(/\s+/g, ' ')}</span></span></button>`
const noteList = () => noteRows().map(noteRow).join('') || '<p class="dv-muted" style="padding:24px">No notes here.</p>'
const page = n => `<h3 class="dv-letter-subject">${n.title}</h3><p class="dv-small dv-muted" style="margin:6px 0 18px">${BOOKS[n.book][0]}, ${BOOKS[n.book][1].toLowerCase()}. Last changed by ${n.by === ME ? 'you' : n.by}, ${n.time.toLowerCase()}.</p><div class="dv-letter-body" style="max-width:66ch">${n.text}</div>${n.todo.length ? `<div class="pv-todo">${n.todo.map((t, i) => `<label class="dv-check"><input type="checkbox" data-act="tick" data-v="${i}" ${t[1] ? 'checked' : ''}><span>${t[0]}</span></label>`).join('')}</div>` : ''}`

// ---- Tasks ----
const mine = () => tasks.filter(t => s.given ? t.by === ME && t.to !== ME : t.to === ME)
const todo = given => tasks.filter(t => !t.done && (given ? t.by === ME && t.to !== ME : t.to === ME)).length
function taskList() {
  const shown = mine().filter(t => s.show === 'all' || (s.show === 'done') === !!t.done)
  const row = t => `<li data-done="${!!t.done}"><label class="dv-check"><input type="checkbox" data-act="done" data-v="${t.id}" ${t.done ? 'checked' : ''}><span class="dv-sr">Done: ${esc(t.title)}</span></label><div><strong>${esc(t.title)}</strong><span class="pv-more"><span class="${t.late && !t.done ? 'late' : ''}">${t.day}</span>${t.to !== ME ? `<span>For ${t.to}</span>` : ''}${t.by !== ME ? `<span>Asked by ${t.by}</span>` : ''}${t.source ? `<span>${t.source}</span>` : ''}</span></div></li>`
  const add = s.given ? '' : `<form data-act="add" data-focus="#add"><input class="dv-input" id="add" name="text" data-draft="add" autocomplete="off" maxlength="120" aria-label="Add a task" placeholder="Add a task and press Enter" value="${esc(s.drafts.add || '')}"></form>`
  return `${add}<ul class="pv-rows" data-keep="tasks">${shown.map(row).join('') || `<li><p class="dv-muted" style="padding:8px 0">${s.show === 'done' ? 'Nothing done yet.' : 'Nothing to do here.'}</p></li>`}</ul>`
}

// ---- The desktop design: rail, top bar, side column and panes ----
function rail() {
  return `<nav class="dv-rail" aria-label="Views and apps"><img src="assets/icon-${s.theme === 'dark' ? 'dark' : 'light'}.svg" alt=""><div class="dv-rail-group" data-kind="views">${VIEWS.map((v, i) => `<button ${act('view', i)} class="dv-rail-item" data-kind="view" data-view="${v[2]}" aria-pressed="${inViews() && i === s.view}" aria-label="${v[0]} view" title="${v[0]}">${icon(v[1])}<span class="dv-rail-label">${v[0]}</span>${unread(v[3]) ? '<span class="dv-rail-unread"></span>' : ''}</button>`).join('')}</div><div class="dv-rail-group">${TOOLS.map(t => `<button ${act('tool', t[0])} class="dv-rail-item" data-kind="tool" aria-pressed="${s.tool === t[0]}" aria-label="${t[1]}" title="${t[1]}">${icon(t[2])}<span class="dv-rail-label">${t[1]}</span>${t[0] === 'chat' && news() ? '<span class="dv-rail-unread"></span>' : ''}</button>`).join('')}</div><div style="flex:1;min-height:8px"></div><button ${act('menu', 'account')} class="dv-rail-item dv-rail-me" aria-label="Account: Alex, ${ACCTS[s.acct].org}. Status: ${STATES[s.status]}" title="Alex, ${ACCTS[s.acct].org}" aria-haspopup="dialog" aria-expanded="${s.menu === 'account'}"><span class="dv-avatar" style="width:2rem;height:2rem;background:var(--surface);box-shadow:0 0 0 1px var(--border)">AS<i class="dv-presence" data-state="${s.status}"></i></span></button></nav>`
}
function desk() {
  const L = LAYOUTS[s.layout], v = VIEWS[s.view], t = s.tool
  const tool = (a, k, name, on, val = '') => `<button ${act(a, val)} class="dv-button" data-variant="quiet" aria-label="${name}" ${on == null ? '' : `aria-pressed="${on}"`}>${icon(k)}<span>${name}</span></button>`
  const bar = (title, more = '') => `<div class="dv-toolbar"><h3 class="dv-title dv-truncate" style="flex:1;padding-left:4px">${title}</h3>${more}</div>`
  let aside = '', main
  if (t === 'mail') {
    const m = rows().find(x => x.id === s.msg)
    if (L.side) aside = side('Folders', lead('soon', 'Writing messages', 'draft', 'New message'), folders())
    main = `<div class="dv-toolbar"><div class="dv-toolbar-actions">${m ? tool('archive', 'archive', m.folder === 'inbox' ? 'Archive' : 'Move to inbox') + tool('flag', 'flag', 'Flag', !!m.flagged) + tool('unread', 'unread', 'Mark as unread', !!m.unread) + tool('task', 'task', 'Make a task') : ''}</div></div><div class="dv-panes"><div class="dv-mail" data-open="${s.open && !!m}">${list(L)}${reader(m)}</div>${L.day ? dayPanel() : ''}</div>`
  } else if (t === 'calendar') {
    if (L.side) aside = side('Calendars', lead('soon', 'Creating events', 'plus', 'New event'), calendars())
    main = bar('11 to 15 January 2027') + `<div class="dv-card" style="flex:1;min-height:0;overflow:auto" data-keep="week">${week(sources(), 46)}</div>`
  } else if (t === 'chat') {
    const c = chats[s.chat]
    aside = side('Chats', lead('soon', 'Starting a chat', 'chat', 'New chat'), chatSide(), true)
    main = bar(`${chatName(c)}<span class="dv-small dv-muted pv-sub">${chatSub(c)}</span>`, tool('soon', 'call', 'Call', null, 'Calling')) + `<div class="dv-card pv-chat">${stream(c)}</div>`
  } else if (t === 'notes') {
    const n = noteRows().find(x => x.id === s.note)
    if (L.side) aside = side('Notebooks', lead('soon', 'Writing notes', 'plus', 'New note'), bookSide())
    main = `<div class="dv-toolbar"><div class="dv-toolbar-actions">${n ? tool('task', 'task', 'Make a task') : ''}</div></div><div class="dv-panes"><div class="dv-mail" data-open="${s.open && !!n}"><section class="dv-list dv-card" aria-label="Notes"><header><h3 class="dv-heading dv-truncate" style="flex:1;min-height:var(--control);display:flex;align-items:center">${bookName()}</h3></header><div class="dv-messages" data-keep="notes">${noteList()}</div></section><section class="dv-reader dv-card" aria-label="Note">${n ? `<div class="dv-letter">${back('Notes')}${page(n)}</div>` : '<p class="dv-muted" style="padding:24px">Choose a note to read it here.</p>'}</section></div></div>`
  } else {
    aside = side('Tasks', lead('add', '', 'plus', 'New task'), `<div class="dv-nav">${nav('given', '', 'task', 'Your tasks', !s.given, todo(false))}${nav('given', '1', 'people', 'Given to others', !!s.given, todo(true))}</div>`, true)
    main = bar(s.given ? 'Given to others<span class="dv-small dv-muted pv-sub">Tasks you asked someone else to do</span>' : 'Your tasks', `<div style="width:13rem;flex:none">${choice('show', [['open', 'To do'], ['done', 'Done'], ['all', 'All']])}</div>`) + `<div class="dv-card pv-tasks">${taskList()}</div>`
  }
  return rail() + `<div class="dv-window"><header class="dv-topbar"><h2 class="dv-heading dv-truncate">${inViews() ? v[0] : TOOLS.find(x => x[0] === t)[1]}</h2>${t === 'mail' ? `<label class="dv-search">${icon('search')}<span class="dv-sr">Search messages</span><input type="search" id="q" placeholder="Search ${v[0] === 'All' ? 'all messages' : v[0]}" value="${esc(s.q)}"></label>` : '<span></span>'}<div></div></header><div class="dv-body">${aside}<div class="dv-main">${main}</div></div></div>`
}

// ---- You: who you are, your status, a line for others, and the accounts signed in on this browser ----
const dot = (state, more = '') => `<i class="dv-presence" data-state="${state}"${more}></i>`
function accountRows(small) {
  return s.accts.map(id => {
    const a = ACCTS[id], on = id === s.acct, mark = on ? '' : a.ended ? 'Sign in again' : a.unread ? a.unread + ' unread' : ''
    const say = a.org + (a.ended ? ', signed out after 12 hours. Sign in again' : ', ' + a.mail + (on ? ', where you are now' : ', switch to it' + (a.unread ? ', ' + a.unread + ' unread' : '')))
    const names = `<strong class="dv-truncate">${a.org}</strong><span class="dv-truncate">${a.ended ? 'Signed out after 12 hours' : a.mail}</span>`, tick = on ? icon('check', 'dv-icon-sm pv-tick') : ''
    const leave = on ? '' : `<button ${act('out', id)} class="dv-button" data-variant="quiet" data-icon-only aria-label="${a.ended ? 'Take ' + a.org + ' off this list' : 'Sign out of ' + a.org}" title="${a.ended ? 'Take ' + a.org + ' off this list' : 'Sign out of ' + a.org}"${small ? '' : ' style="width:2rem;min-height:2rem"'}>${icon('out', small ? '' : 'dv-icon-sm')}</button>`
    const tag = mark ? `<span class="dv-you-mark" data-tone="${a.ended ? 'muted' : 'accent'}">${mark}</span>` : ''
    return small
      ? `<div class="dv-you-row"><button ${act('acct', id)} class="dv-nav-item dv-you-acct" style="flex:1;min-width:0;height:auto;min-height:56px;padding-block:6px" aria-current="${on}" aria-label="${say}"><i class="dv-avatar" data-view="${a.color}" aria-hidden="true">AS</i><span class="dv-you-names">${names}</span>${tick}${tag}</button>${leave}</div>`
      : `<div class="dv-you-row" data-current="${on}"><button ${act('acct', id)} class="dv-menu-item dv-you-acct" style="flex:1;min-width:0" aria-current="${on}" aria-label="${say}"><span class="dv-avatar" aria-hidden="true" data-view="${a.color}">AS</span><span class="dv-you-names">${names}</span>${tick}${tag}</button>${leave}</div>`
  }).join('')
}
const several = () => s.accts.length > 1 ? `Sign out of all ${s.accts.length} accounts` : ''
const apart = 'Each account has its own mail, views and settings. They are never mixed.'
function youMenu() {
  const now = ACCTS[s.acct], turn = icon('right', 'dv-icon-sm dv-you-turn'), slim = ' style="margin:0 4px"'
  const states = s.you === 'status' ? `<div class="dv-you-more" role="group" aria-label="Your status">${Object.keys(STATES).map(id => `<button ${act('state', id)} class="dv-menu-item" role="menuitemradio" aria-checked="${s.status === id}">${dot(id, slim)}<span>${STATES[id]}</span>${s.status === id ? icon('check', 'dv-icon-sm pv-tick') : ''}</button>`).join('')}<p class="dv-small dv-muted" style="padding:2px 10px 6px;text-wrap:pretty">${s.status === 'quiet' ? 'Calls and messages stay silent until you change this.' : s.status === 'busy' ? 'People see that you are busy. Calls still ring.' : 'In a call or a meeting from your calendar, others see that by themselves.'}</p></div>` : ''
  const text = s.drafts.line == null ? '' : s.drafts.line
  const line = s.you === 'line' ? `<div class="dv-you-more" style="display:grid;gap:8px;padding-block:4px 8px;padding-inline-end:10px"><label class="dv-sr" for="youline">A line that others see</label><textarea id="youline" class="dv-input" data-draft="line" rows="3" maxlength="280" style="padding-block:8px;resize:vertical" placeholder="For example: back on Monday">${esc(text)}</textarea><p class="dv-label">Shown until</p><fieldset class="dv-segment dv-you-until"><legend class="dv-sr">Shown until</legend>${UNTIL.map(([v, n]) => `<label><input type="radio" name="until" data-act="until" data-v="${v}" ${s.until === v ? 'checked' : ''}><span>${n}</span></label>`).join('')}</fieldset><div class="dv-actions"><button ${act('line', 'save')} class="dv-button" ${text.trim() ? '' : 'disabled'}>Save</button><button ${act('line', 'clear')} class="dv-button" data-variant="secondary" ${s.line ? '' : 'disabled'}>Take it away</button></div><p class="dv-small dv-muted" style="text-wrap:pretty">Colleagues see it beside your name in Chat, and when they start a message to you.</p></div>` : ''
  return `<button ${act('menu')} class="dv-menu-catch" aria-label="Close the menu"></button><div class="dv-menu dv-context dv-you" role="dialog" aria-label="You and your accounts" data-keep="you">
<div class="dv-you-head"><strong class="dv-truncate">${now.org}</strong><button ${act('out')} class="dv-link">Sign out</button></div>
<div class="dv-you-me"><span class="dv-avatar" aria-hidden="true" data-view="${now.color}">AS${dot(s.status)}</span><div><strong>Alex</strong><span>${now.mail}</span><span>${now.job}</span><button ${act('tell', 'account')} class="dv-link">Your account</button></div></div><hr>
<button ${act('you', 'status')} class="dv-menu-item" aria-expanded="${s.you === 'status'}">${dot(s.status, slim)}<span style="flex:1">${STATES[s.status]}</span>${turn}</button>${states}
<button ${act('you', 'line')} class="dv-menu-item dv-you-linerow" aria-expanded="${s.you === 'line'}">${icon('line')}<span class="dv-you-line" data-empty="${!s.line}">${s.line ? esc(s.line.text) : 'Add a line that others see'}</span>${turn}</button>${line}<hr>
<p class="dv-menu-title">Your mail</p><button ${act('soon', 'The page Signatures')} class="dv-menu-item">${icon('signature')}<span>Signatures</span></button><button ${act('soon', 'The page Certificates')} class="dv-menu-item">${icon('shield')}<span>Certificates</span></button><hr>
<p class="dv-menu-title">Signed in on this browser</p>${accountRows()}<button ${act('join')} class="dv-menu-item">${icon('plus')}<span>Add another account</span></button>${several() ? `<hr><button ${act('soon', 'Signing out of every account')} class="dv-menu-item"><span>${several()}</span></button>` : ''}
<p class="dv-small dv-muted" style="padding:6px 10px 4px;text-wrap:pretty">${apart}</p></div>`
}
function youSheet() {
  const now = ACCTS[s.acct]
  return `<div style="display:flex;align-items:center;gap:12px"><i class="dv-avatar pv-face" data-size="large" data-view="${now.color}" aria-hidden="true">AS</i><div style="min-width:0;display:grid;gap:1px"><strong style="font-weight:600">Alex</strong><span class="dv-small dv-muted" style="overflow-wrap:anywhere">${now.mail}</span><span class="dv-small dv-muted">${now.job}</span></div></div>
<div class="dv-nav"><button ${act('tell', 'account')} class="dv-nav-item" style="min-height:52px">${icon('people')}<span>Your account</span>${icon('right', 'dv-icon-sm')}</button></div>
<div style="display:grid;gap:4px"><h3 class="dv-label" style="margin-bottom:2px">Signed in on this phone</h3>${accountRows(true)}<button ${act('join')} class="dv-nav-item" style="min-height:52px">${icon('plus')}<span>Add another account</span></button></div>
<div style="display:grid;gap:8px"><button ${act('out')} class="dv-button" data-variant="secondary">Sign out of ${now.org}</button>${several() ? `<button ${act('soon', 'Signing out of every account')} class="dv-button" data-variant="quiet">${several()}</button>` : ''}</div>
<p class="dv-small dv-muted" style="text-wrap:pretty">${apart}</p>`
}

// ---- The phone design, as on the canvas: where you are at the left, search and you at the right, one screen at a time, and the apps in a bar below ----
function phoneScreen() {
  const v = VIEWS[s.view], t = s.tool
  const round = (a, k, name, on, val = '') => `<button ${act(a, val)} class="dv-button" data-variant="quiet" data-icon-only aria-label="${name}" title="${name}" ${on == null ? '' : `aria-pressed="${on}"`}>${icon(k)}</button>`
  const elsewhere = VIEWS.some((x, i) => i !== s.view && unread(x[3]))
  const pill = { k: v[1], name: v[0], say: `View: ${v[0]}. Show all views and folders`, dot: elsewhere }
  const where = (app, inner) => ['Views and folders', 'Where to', `<h3 class="dv-label">Views</h3><div class="dv-nav">${VIEWS.map((x, i) => `<button ${act('view', i)} class="dv-nav-item" data-view="${x[2]}" aria-current="${i === s.view}" style="min-height:52px">${icon(x[1], 'pv-ink')}<span>${x[0]}</span><span class="dv-nav-count">${unread(x[3]) || ''}</span></button>`).join('')}</div><h3 class="dv-label">${app}</h3>${inner}<div class="dv-nav"><button ${act('soon', 'Editing views')} class="dv-nav-item" style="min-height:48px">${icon('sliders')}<span>Edit views</span></button></div>`]
  if (t === 'mail') {
    const m = rows().find(x => x.id === s.msg)
    if (s.open && m) return { back: v[0], acts: round('archive', 'archive', m.folder === 'inbox' ? 'Archive' : 'Move to inbox') + round('flag', 'flag', 'Flag', !!m.flagged) + round('unread', 'unread', 'Mark as unread', !!m.unread) + round('task', 'task', 'Make a task'), body: `<main class="pv-fill" data-keep="letter" style="padding:20px 20px 32px">${letter(m)}</main>` }
    return { pill, search: true, place: place(), sheet: where('Mail', folders()), body: `<div class="dv-messages">${messages(PHONE)}</div>` }
  }
  if (t === 'calendar') {
    const days = DAYS.map((d, i) => [d, i, EVENTS.filter(e => e[1] === i && sources().includes(e[0])).sort((a, b) => a[2] - b[2])]).filter(d => d[2].length)
    return { pill, place: 'Calendar', sheet: where('Calendar', calendars()), body: days.map(([d, i, list]) => `<section><h2 class="dv-group" style="margin:0;padding-inline-start:16px">${i === 3 ? 'Today, ' : ''}${d} ${11 + i} January</h2>${list.map(agenda).join('')}</section>`).join('') || '<p class="dv-muted" style="padding:24px 16px">Nothing planned this week.</p>' }
  }
  if (t === 'chat') {
    const c = chats[s.chat]
    if (s.open) return { back: 'Chats', title: chatName(c), sub: chatSub(c), acts: round('soon', 'call', 'Call', null, 'Calling'), body: `<div class="pv-chat">${stream(c)}</div>` }
    return { title: 'Chat', body: `<div class="dv-messages">${TEAMS.map((x, i) => `<h2 class="dv-group" style="margin:0">${x[0]}, ${x[1]} people</h2>${chats.filter(c => c.team === i).map(chatRow).join('')}`).join('')}<h2 class="dv-group" style="margin:0">People</h2>${chats.filter(c => c.person).map(chatRow).join('')}</div>` }
  }
  if (t === 'notes') {
    const n = noteRows().find(x => x.id === s.note)
    if (s.open && n) return { back: 'Notes', acts: round('task', 'task', 'Make a task'), body: `<main class="pv-fill" data-keep="page" style="padding:20px 20px 32px">${page(n)}</main>` }
    return { pill: { k: 'book', name: bookName(), say: `Notebook: ${bookName()}. Show all notebooks` }, place: 'Notes', sheet: ['Notebooks', 'Notebooks', bookSide()], body: `<div class="dv-messages">${noteList()}</div>` }
  }
  return { title: 'Tasks', body: `<div class="pv-head">${choice('given', [['', 'Your tasks'], ['1', 'Given to others']])}</div><div class="pv-tasks">${taskList()}</div>`, whole: true }
}
function tabs() {
  const count = { mail: unread(VIEWS[0][3]), chat: news() }
  const tab = (a, v, k, name, on, n) => `<button ${act(a, v)} aria-current="${on}"${a === 'sheet' ? ' aria-haspopup="dialog"' : ''}><span class="pv-mark">${icon(k)}${n ? `<b><span class="dv-sr">Unread: </span>${n}</b>` : ''}</span><span class="pv-label">${name}</span></button>`
  return `<nav class="pv-tabs" aria-label="Apps">${TOOLS.filter(t => PINNED.includes(t[0])).map(t => tab('tool', t[0], t[2], t[1], s.tool === t[0], count[t[0]])).join('')}${tab('sheet', 'apps', 'apps', 'Apps', !PINNED.includes(s.tool))}</nav>`
}
function handheld() {
  const p = phoneScreen(), now = ACCTS[s.acct], finding = p.search && (s.searching || s.q)
  const names = p.title ? `<div class="pv-title"><strong class="dv-truncate">${p.title}</strong>${p.sub ? `<small class="dv-truncate">${p.sub}</small>` : ''}</div>` : ''
  // Reading: the way back at the left, and what you can do with it at the right.
  const reading = () => `<header class="pv-bar pv-read"><button ${act('back')} class="dv-button" data-variant="quiet"${names ? ` data-icon-only aria-label="Back to ${p.back}" title="${p.back}"` : ''}>${icon('left')}${names ? '' : p.back}</button>${names || '<div style="flex:1"></div>'}${p.acts || ''}</header>`
  const listing = () => `<header class="pv-bar">${p.pill ? `<button ${act('sheet', 'title')} class="dv-rail-group pv-pill" data-kind="views" aria-label="${p.pill.say}" aria-haspopup="dialog" aria-expanded="${s.sheet === 'title'}"><span class="dv-rail-item" data-kind="view" aria-pressed="true" aria-hidden="true">${icon(p.pill.k)}${p.pill.dot ? '<span class="dv-rail-unread"></span>' : ''}</span><strong class="dv-truncate">${p.pill.name}</strong>${icon('down', 'dv-icon-sm')}</button>` : names}<span style="flex:1"></span>${p.search ? `<button ${act('search')} class="dv-rail-item pv-round pv-find" aria-label="Search" aria-expanded="${!!finding}">${icon('search')}</button>` : ''}<button ${act('sheet', 'account')} class="dv-rail-item pv-round pv-you" aria-label="You: Alex, ${now.org}. Your account and the accounts on this phone" aria-haspopup="dialog" aria-expanded="${s.sheet === 'account'}"><i class="dv-avatar pv-face" data-view="${now.color}" aria-hidden="true" style="box-shadow:0 0 0 1px var(--border)">AS</i></button></header>${finding ? `<div style="flex:none;padding:10px 16px 0"><label class="dv-search">${icon('search')}<span class="dv-sr">Search ${p.pill.name}</span><input type="search" id="q" placeholder="Search this view" value="${esc(s.q)}"></label></div>` : ''}`
  const body = p.back || p.whole ? p.body : `<main class="pv-fill" data-keep="${s.tool}">${p.place ? `<h1 class="dv-title" style="padding:14px 16px 4px">${p.place}</h1>` : ''}${p.body}</main>`
  const sheet = s.sheet === 'account' ? ['You and your accounts', now.org, youSheet(), ' data-stay'] : s.sheet === 'apps' ? ['Apps', 'Apps', `<div class="dv-nav">${TOOLS.map(t => nav('tool', t[0], t[2], t[1], s.tool === t[0])).join('')}</div>`] : s.sheet && p.sheet
  return `<div class="pv-phone">${p.back ? reading() : listing()}<div class="pv-screen">${body}</div>${tabs()}${sheet ? `<button ${act('sheet')} class="pv-scrim" aria-label="Close"></button><section class="pv-sheet" role="dialog" aria-modal="true" aria-label="${sheet[0]}"${sheet[3] || ''}><header style="display:flex;align-items:center"><h2 class="dv-title dv-truncate" style="flex:1">${sheet[1]}</h2><button ${act('sheet')} class="dv-button" data-variant="quiet" data-icon-only aria-label="Close">${icon('close')}</button></header>${sheet[2]}</section>` : ''}</div>`
}

function render(focus) {
  const small = phone(), L = small ? PHONE : LAYOUTS[s.layout], device = small ? 'phone' : 'computer'
  const tops = {}
  app.querySelectorAll('[data-keep]').forEach(el => { tops[el.dataset.keep] = el.scrollTop })
  Object.assign(app.dataset, { theme: s.theme, density: L.density, pane: L.pane, labels: L.labels, view: VIEWS[s.view][2], frame: 'plain', device })
  app.classList.toggle('dv-touch', small)
  app.parentElement.dataset.device = controls.dataset.device = device
  app.innerHTML = (small ? handheld() : desk() + (s.menu === 'account' ? youMenu() : '')) + (s.toast ? `<div class="dv-toast" role="status">${s.toast}</div>` : '')
  app.querySelectorAll('[data-keep]').forEach(el => { el.scrollTop = tops[el.dataset.keep] || 0 })
  const log = app.querySelector('.pv-log')
  if (log) log.scrollTop = log.scrollHeight
  if (focus) (app.querySelector(focus) || (small ? app.querySelector('.pv-pill, .pv-bar button') : null))?.focus({ preventScroll: true })
}
function select() { const first = rows()[0]; s.msg = first ? first.id : -1; s.open = false }
let timer
function toast(text) { s.toast = text; clearTimeout(timer); timer = setTimeout(() => { s.toast = ''; app.querySelector('.dv-toast')?.remove() }, 4000) }

// An action may answer with what gets the focus after it.
const actions = {
  view(v) {
    if (!inViews()) s.tool = 'mail'
    const { box, folder, msg, open, q } = s
    places[s.view] = { box, folder, msg, open, q }
    s.view = +v
    if (places[v]) Object.assign(s, places[v])
    else { Object.assign(s, { box: sources().length === 1 ? sources()[0] : '', folder: 'inbox', q: '' }); select() }
    if (phone()) s.open = false
  },
  tool(v) { s.tool = v; s.open = false },
  sheet(v) { s.sheet = v; return v ? '.pv-sheet button' : '' },
  menu(v) { Object.assign(s, { menu: v && s.menu !== v ? v : '', you: '' }); return s.menu ? '.dv-you button' : '.dv-rail-me' },
  you(v) { s.you = s.you === v ? '' : v; s.drafts.line = s.line ? s.line.text : ''; s.until = s.line ? s.line.until : 'today' },
  state(v) { s.status = v; s.you = ''; return '[data-act="you"][data-v="status"]' },
  until(v) { s.until = v },
  line(v) {
    const text = (s.drafts.line || '').trim()
    if (v === 'save' && !text) return
    s.line = v === 'save' ? { text, until: s.until } : null
    s.you = ''
    toast(!s.line ? 'Your line is gone.' : s.until === 'stay' ? 'Others see your line until you take it away.' : 'Others see your line ' + (s.until === 'today' ? 'until tonight.' : 'until the end of this week.'))
    return '[data-act="you"][data-v="line"]'
  },
  acct(v) {
    const a = ACCTS[v]
    if (v === s.acct) return
    if (a.ended) return void toast(`The sign-in page of ${a.org} opens, and asks for its passkey. You stay signed in to ${ACCTS[s.acct].org}.`)
    Object.assign(s, { acct: v, menu: '', sheet: '', you: '' })
    toast(`You are now in ${a.org} as ${a.mail}. Mail, Chat and the rest are those of ${a.org}.`)
    return '.dv-rail-me, .pv-you'
  },
  // Without a value it is the account you are in.
  out(v) {
    const id = v || s.acct, a = ACCTS[id], on = id === s.acct, rest = s.accts.filter(x => x !== id), next = on ? rest.find(x => !ACCTS[x].ended) : s.acct
    if (!next) return void toast('Signing out of your last account is not part of this preview.')
    Object.assign(s, { accts: rest, acct: next })
    toast(a.ended ? `${a.org} is off the list.` : on ? `Signed out of ${a.org} on this ${phone() ? 'phone' : 'browser'}. You are now in ${ACCTS[next].org}.` : `Signed out of ${a.org}.`)
    return '.dv-you button, .pv-sheet button'
  },
  join() {
    const more = ['beta', 'shop'].find(id => !s.accts.includes(id)), now = ACCTS[s.acct].org
    if (!more) return void toast(`The sign-in page opens. Choose the organisation and use its passkey. You stay signed in to ${now}.`)
    s.accts.push(more)
    toast(`After the sign-in page and the passkey of ${ACCTS[more].org}, it is in the list. You stay in ${now} until you switch.`)
  },
  tell() { s.sheet = ''; toast('Your account opens: your name and details, your passkeys, and the phones and apps that are signed in.') },
  folder(v) { [s.box, s.folder] = v.split(':'); s.q = ''; select() },
  msg(v) { s.msg = +v; s.open = true; mail[s.msg].unread = false },
  only(v) { s.only = v },
  back() { s.open = false },
  answer(v) { INVITE[6] = v === 'Accept' ? '' : 'declined'; toast(v === 'Accept' ? 'Accepted. It is in your calendar.' : 'Declined.') },
  archive() { const m = mail[s.msg]; const out = m.folder === 'inbox'; m.folder = out ? 'archive' : 'inbox'; select(); toast(out ? 'Archived' : 'Moved to inbox') },
  flag() { mail[s.msg].flagged = !mail[s.msg].flagged },
  unread() { mail[s.msg].unread = !mail[s.msg].unread },
  search() { s.searching = !(s.searching || s.q); s.q = ''; return s.searching ? '#q' : '.pv-find' },
  chat(v) { s.chat = +v; s.open = true; chats[s.chat].unread = 0 },
  say(text) { chats[s.chat].said.push([ME, 'Now', text]) },
  book(v) { s.book = v; const first = noteRows()[0]; s.note = first ? first.id : -1; s.open = false },
  note(v) { s.note = +v; s.open = true },
  tick(v) { const line = notes[s.note].todo[v]; line[1] = !line[1] },
  // A task remembers where it came from: a mail or a note here.
  task() {
    const from = s.tool === 'mail' ? [mail[s.msg].subject, 'From a mail'] : [notes[s.note].title, 'From a note']
    tasks.unshift({ id: tasks.length, title: from[0], day: 'Today', by: ME, to: ME, source: from[1] })
    toast('Task made. It is in Tasks.')
  },
  given(v) { s.given = v },
  show(v) { s.show = v },
  add(text) {
    if (text == null || text === '') { Object.assign(s, { given: '', show: 'open' }); return '#add' }
    tasks.unshift({ id: tasks.length, title: text, day: 'Today', by: ME, to: ME })
    if (s.show === 'done') s.show = 'open'
  },
  done(v) { const t = tasks.find(x => x.id === +v); t.done = !t.done },
  soon(v) { toast(v + ' is not part of this preview.') }
}
const run = el => {
  const { act: a, v } = el.dataset
  if (a !== 'sheet' && !el.closest('[data-stay]')) s.sheet = ''
  render(actions[a](v) || `[data-act="${a}"][data-v="${v}"]`)
}
app.addEventListener('click', e => { const b = e.target.closest('button[data-act]'); if (b) run(b) })
app.addEventListener('change', e => { if (e.target.dataset.act) run(e.target) })
app.addEventListener('input', e => {
  const el = e.target
  if (el.dataset.draft) s.drafts[el.dataset.draft] = el.value
  if (el.id === 'youline') app.querySelector('[data-act="line"][data-v="save"]').disabled = !el.value.trim()
  if (el.id !== 'q') return
  const at = el.selectionStart
  s.q = el.value
  render('#q')
  document.getElementById('q')?.setSelectionRange(at, at)
})
app.addEventListener('submit', e => {
  e.preventDefault()
  const form = e.target, text = String(new FormData(form).get('text') || '').trim()
  if (!text) return
  s.drafts[form.dataset.act] = ''
  actions[form.dataset.act](text)
  render(form.dataset.focus)
})
app.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !(s.sheet || s.menu)) return
  Object.assign(s, { sheet: '', menu: '', you: '' })
  render('.dv-rail-me, .pv-pill, .pv-tabs [aria-haspopup]')
})

// [key, label, options, when it is offered: always, on a page wide enough for both designs, or only with the desktop design]
const segment = (key, name, options, on = '') => `<fieldset data-on="${on}"><legend>${name}</legend><div class="dv-segment">${options.map(([v, n]) => `<label><input type="radio" name="${key}" value="${v}" ${s[key] === v ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>`
controls.innerHTML = segment('screen', 'Screen', [['computer', 'Computer'], ['phone', 'Phone']], 'wide') + segment('layout', 'Layout', [['balanced', 'Balanced'], ['focus', 'Focus'], ['triage', 'Triage']], 'computer') + segment('theme', 'Theme', [['light', 'Day'], ['paper', 'Paper'], ['dark', 'Ink']])
const reset = () => { Object.assign(s, { open: false, sheet: '', menu: '', you: '', show: 'open', searching: false }); if (phone()) s.only = 'all'; render() }
controls.addEventListener('change', e => { s[e.target.name] = e.target.value; reset() })
narrow.addEventListener('change', reset)
render()
document.getElementById('week').innerHTML = week(['alex', 'support', 'planning'], 42)
}
