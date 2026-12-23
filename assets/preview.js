{
// All content here is fixed sample data. Nothing is fetched or stored.
const icons = {
  all: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  work: 'M4 7h16q2 0 2 2v10H2V9q0-2 2-2M8 7V4h8v3M2 12q10 5 20 0',
  home: 'M3 10l9-7 9 7v11h-7v-7h-4v7H3z',
  support: 'M3 16v-5a9 9 0 0 1 18 0v5M3 12h4v6H4q-1 0-1-2M21 12h-4v6h3q1 0 1-2',
  mail: 'M2 5h20v14H2zM2 6l10 8L22 6',
  cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4'
}
const boxes = ['Team', 'Personal', 'Support']
const addresses = ['alex@alpha.example', 'alex@beta.example', 'support@alpha.example']
const views = [['All', 'all', [0, 1, 2]], ['Work', 'work', [0, 2]], ['Personal', 'home', [1]], ['Support', 'support', [2]]]
// [mailbox, person, time, title, body]
const data = {
  mail: [
    [0, 'Maya Chen', '09:42', 'Workspace review', 'Hi Alex,\n\nThe new calendar layout is ready for our team review. I would like to start with shared schedules.\n\nCould you bring the latest mockups?\n\nThanks,\nMaya'],
    [2, 'Jon Bell', '09:18', 'Shared inbox access', 'Hi Support,\n\nCould you give our new colleague read access to the project inbox? They only need to follow the current discussion.\n\nThank you,\nJon'],
    [1, 'Emma Vos', '08:56', 'Dinner on Friday', 'Hey Alex,\n\nI booked a table for four at seven. See you there!\n\nEmma'],
    [0, 'Noor Jansen', '08:32', 'Design notes', 'I have added a few notes about keyboard shortcuts and colour contrast to the design review.\n\nNoor'],
    [2, 'Luca Moretti', 'Tue', 'Calendar permissions', 'Hello,\n\nThanks for sorting out the team calendar. I can now edit the rota.\n\nLuca'],
    [1, 'Finn Jacobs', 'Mon', 'Weekend plans', 'The weather looks good for a walk on Saturday. Shall we take the early train?\n\nFinn']
  ],
  cal: [
    [0, 'Maya Chen', '10:00', 'Workspace review', 'Meeting room 3, 45 minutes'],
    [2, 'Support team', '11:30', 'Shift handover', 'Team call, 15 minutes'],
    [0, 'Noor Jansen', '14:00', 'Design sync', 'Studio, 30 minutes'],
    [1, 'Emma Vos', '18:30', 'Evening walk', 'City park, 1 hour']
  ]
}
const app = document.getElementById('app')
let tool = 'mail'
let view = 0
const places = {}
const place = () => (places[tool + view] ??= { box: -1, item: 0 })
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const button = (act, value, on, inner, extra = '') => `<button type="button" data-act="${act}" data-value="${value}" aria-pressed="${on}" ${extra}>${inner}</button>`
const inBox = b => data[tool].filter(x => b < 0 ? views[view][2].includes(x[0]) : x[0] === b)

function render() {
  const p = place()
  const items = inBox(p.box)
  const x = items[p.item]
  const isMail = tool === 'mail'
  const rail = (act, value, on, k, label, cls = '') => button(act, value, on, icon(k), `aria-label="${label}" title="${label}" class="${cls}"`)
  app.innerHTML =
    `<div class="rail"><img src="assets/icon-dark.svg" alt="">${views.map((v, i) => rail('view', i, i === view, v[1], v[0] + ' view')).join('')}<i></i>${rail('tool', 'mail', isMail, 'mail', 'Mail', 'tool')}${rail('tool', 'cal', !isMail, 'cal', 'Calendar', 'tool')}</div>` +
    `<div class="boxes"><h3>${views[view][0]}</h3>${[-1, ...views[view][2]].map(b => button('box', b, b === p.box, `${icon(tool)}${b < 0 ? (isMail ? 'All inboxes' : 'All calendars') : boxes[b]}<span>${inBox(b).length}</span>`)).join('')}</div>` +
    `<div class="panes"><div class="list">${items.map((m, i) => button('item', i, i === p.item, `<small>${m[2]}</small><b>${isMail ? m[1] : m[3]}</b><span>${isMail ? m[3] : m[4]}</span>`)).join('')}</div>` +
    `<div class="read"><h3>${x[3]}</h3><p class="meta">${isMail ? `${x[1]} to ${addresses[x[0]]}` : `Today at ${x[2]}, ${boxes[x[0]]} calendar`}</p><p class="body">${isMail ? x[4] : `${x[4]}\nWith ${x[1]}`}</p></div></div>`
}
app.addEventListener('click', e => {
  const b = e.target.closest('button')
  if (!b) return
  const { act, value } = b.dataset
  const scroll = app.querySelector('.list').scrollTop
  if (act === 'view') view = +value
  else if (act === 'tool') tool = value
  else if (act === 'box') Object.assign(place(), { box: +value, item: 0 })
  else place().item = +value
  render()
  if (act === 'item') app.querySelector('.list').scrollTop = scroll
  app.querySelector(`[data-act="${act}"][data-value="${value}"]`).focus({ preventScroll: true })
})
render()
}
