// icons: Presentation MessagesSquare MessageSquareHeart Users ShieldCheck LockKeyhole Hand HeartHandshake Eye EyeOff ArrowUp ArrowDown ContactRound History MessageCircle
import {
  $,
  $$,
  icon,
  btn,
  ib,
  chosen,
  esc,
  tx,
  en,
  modal,
  dismiss,
  run,
  page,
  show,
  toast,
  listen,
  cleanup,
  select,
} from '../shared/ui.js'
import { poster, box, text, dot } from '../shared/art.js'
import {
  nextLesson,
  people,
  stories,
  initial,
  events,
  visible,
  decisions,
  question,
  summary,
  clean,
  toggle,
  starts,
  ends,
} from './model.js'
import scene from '../../art/perspectives.webp'
let s = initial(),
  mode = 'start',
  role = 0,
  at = 4,
  order = [3, 0, 2],
  guess = [],
  marked = false,
  feedback = false,
  selected = [],
  tone = 0,
  ending = 0,
  writing = 0
const story = () => stories[s.story],
  t = (x) => x[+en()],
  name = (i) => t(people[i]),
  p = (i) => ['#724899', '#076967', '#b74726', '#385387'][i]
const clock = (n) => '15:' + String(12 + n * 2).padStart(2, '0')
// Portrait coordinates use the 1536 by 1024 story atlas, so the person on a
// device is the same person in the illustration. Nothing is loaded remotely.
const char = (i) => {
  const [x, y, w] = [
    [149, 121, 200],
    [316, 105, 213],
    [837, 606, 210],
  ][i]
  return `<span aria-hidden="true" class="portrait" style="background-size:${153600 / w}% auto;background-position:${(100 * x) / (1536 - w)}% ${(100 * y) / (1024 - w)}%"></span>`
}
const chapterPosition = (i) => `${i % 2 ? 99.55 : 0.45}% ${i > 1 ? 99.55 : 0.45}%`
const user = (i) =>
  `<div class="identity">${char(i)}<div><b>${name(i)}</b><small>${tx("k9ad212fc5b99")}　${'ABC'[i]}</small></div></div>`
const safety = () =>
  `<div class="safe"><div class="row">${icon('ShieldCheck')}<span>${tx("k021a958c26e2")}</span></div>${btn('leave', tx("k54e8ece9b359"), 'Hand', 'small')}</div>`
function opening() {
  const resume = s.read.some(Boolean),
    again = s.read.every(Boolean)
  const heading = t(story().name)
  return `<section class="groupHero">
 <div class="storyArt" style="background-position:${chapterPosition(s.story)}" role="img" aria-label="${t(story().setup)}"></div>
 <div class="groupIntro">
  <div class="episode"><b>0${s.story + 1}</b><span>${t(story().title)}</span></div>
  <div><h2>${heading}</h2><p>${t(story().setup)}</p></div>
  <div class="roleShort"><p>${tx("k377fc3f279a4")}</p>
   <div class="faceRow">${[0, 1, 2].map(user).join('')}</div></div>
  <div class="actions">${btn('begin', again ? tx("k05d77fe4acf3") : resume ? tx("kd4e494c045bb") : tx("ka60481668d77"), 'Users', 'solid')}${btn('project', tx("ka46377b0acdb"), 'Presentation')}</div>
 </div></section>
 <section class="chapters" aria-label="${tx("k6a1fab639419")}">${stories
   .map(
     (a, i) => `<button type="button" data-act="story:${i}" ${chosen(i === s.story)}>
 <i aria-hidden="true" style="background-position:${chapterPosition(i)}"></i><span><small>0${i + 1}　${t(a.title)}</small><b>${t(a.name)}</b></span></button>`,
   )
   .join('')}</section>
 <p class="classCare">${tx("k83e3226c1846")}</p>`
}
function handover() {
  return `<div class="handover" style="--person:${p(role)}"><div class="shield">${icon('LockKeyhole', 36)}</div>
 <p class="over">${tx("kd64866f1190b")}</p>
 <div class="recipient">${user(role)}</div>
 <p>${tx("k5144b7bceccd")}</p>
 <div class="actions">${btn('reveal', tx("k707c2ab38924"), 'Eye', 'solid')}${btn('skipRole', tx("k039ca49d25ec"), 'ArrowRight')}</div>
 <div class="dots">${s.read.map((yes, i) => `<span class="${yes ? 'read' : ''}">${i + 1}</span>`).join('')}</div></div>`
}
function channel(e) {
  if (e.to.length === 3) return t(story().title)
  if (e.to.length === 1) return tx("ke7892cd0c95e")
  return tx("k1ad4d0ae9333") + ' · ' + e.to.map(name).join(' / ')
}
function thread(i, step, actions = [], one = false) {
  const rows = visible(s.story, i, step, actions)
  return `<article class="mobileSim" data-person="${i}" style="--person:${p(i)}"><div class="deviceHead">${user(i)}<div class="timeFace">${clock(step)}</div></div>
 <div class="bubbles">${
   rows.length
     ? rows
         .map(
           (e) => `<div class="bubble ${e.sender === i ? 'self' : ''} ${e.n === step ? 'latest' : ''}">
 <small>${icon(e.to.length === 3 ? 'Users' : e.to.length === 1 ? 'Eye' : 'LockKeyhole', 12)} ${clock(e.n)}　${channel(e)}</small>
 <div><b style="color:${p(e.sender)}">${name(e.sender)}</b><p>${esc(t(e.text))}</p></div></div>`,
         )
         .join('')
     : `<p class="unseen">${tx("k2467a10e7d98")}</p>`
 }
 ${!one && rows.at(-1)?.n !== step ? `<small class="noMore">${tx("kab32b8322bea")}</small>` : ''}</div></article>`
}
function solo() {
  return `<div class="singleRole">${thread(role, 4, [], true)}<div class="roleTask stack"><div class="moment" style="background-position:${chapterPosition(s.story)}"></div>
 <div class="over">${tx("k23c3a63fbad0")}</div><h2>${tx("k5bf3171d82a7")}</h2>
 <p>${tx("k3e0a9bb24e26")}</p>${btn('finish', tx("kff663b18a89a"), 'EyeOff', 'solid')}</div></div>`
}
function puzzle() {
  const q = question(s.story)
  return `<div class="puzzle"><section class="panel pad stack"><div class="over">01　/　${tx("kb649f685be4f")}</div><h2>${tx("k6290cd84e712")}</h2><p class="note">${tx("ke39acde8eaa4")}</p>
 ${order.map((row, j) => `<div class="orderCard"><b>${feedback ? clock(row) : '0' + (j + 1)}</b><p>${esc(t(story().log[row].text))}</p><div>${ib('up:' + j, tx("k4a0439712c7a") + ' ' + (j + 1), 'ArrowUp', 'small', j === 0 ? 'disabled' : '')}${ib('down:' + j, tx("k388ab3f37303") + ' ' + (j + 1), 'ArrowDown', 'small', j === 2 ? 'disabled' : '')}</div></div>`).join('')}</section>
 <section class="panel pad stack"><div class="over">02　/　${tx("k3c1f14391130")}</div><h2>${tx("kbf88e97cd4c6")}</h2>
 <blockquote>${esc(t(story().log[q.index].text))}</blockquote>
 <p class="note">${tx("k22db2c6f1dfb")}</p><div class="whoSaw">${[0, 1, 2].map((i) => `<button data-act="guess:${i}" ${chosen(guess.includes(i))}>${char(i)}<b>${name(i)}</b>${icon(guess.includes(i) ? 'CircleCheck' : 'CircleDot')}</button>`).join('')}</div>
 ${feedback ? `<div class="puzzleNote" role="status">${order.join('') === '023' ? tx("k1cae9a6567d7") : tx("k0c70ea9e7320")}　${marked ? tx("k8c3179f3149f") : tx("kcbedf423984b")}</div>` : ''}
 ${btn('check', tx("k441c52bd0695"), 'Check', 'solid')}${btn('guided', tx("k7bd2bf50c117"), 'Users', 'ghost')}</section></div>`
}
function rolePage() {
  return (
    safety() +
    (mode === 'start' ? opening() : mode === 'handover' ? handover() : mode === 'read' ? solo() : puzzle())
  )
}
function recipients(event) {
  return [0, 1, 2]
    .map((i) => {
      const reached = event.to.includes(i)
      const text = !reached
        ? tx("k81784a82fcc5")
        : event.to.length === 1
          ? tx("k01d78abf40e2")
          : event.sender === i
            ? tx("ked4dd313be78")
            : tx("kf820d4c433b5")
      return `<button type="button" data-act="focus:${i}" class="focusChip ${reached ? 'reached' : ''}" style="--person:${p(i)}">
   ${char(i)}<span><strong>${name(i)}</strong><small>${text}</small></span>${icon(reached ? 'CheckCheck' : 'Minus', 17)}
   </button>`
    })
    .join('')
}
function timeline() {
  const last = 4 + s.actions.length,
    e = events(s.story, s.actions)[at]
  return (
    safety() +
    `<div class="titleRow storyHeading"><div><h2>${t(story().name)}</h2><p class="note">${tx("k56e0b3741e3a")}</p></div>${btn('respond', tx("kf64105eefa7c"), 'HeartHandshake', 'solid')}</div>
 <div class="syncStrip">
 ${ib('runClock', tx("k2aa9205da668"), 'Play', 'runClock')}
 ${ib('step:-1', tx("ke7457caf6a0f"), 'ChevronLeft', '', at === 0 ? 'disabled' : '')}
 <div class="grow">
  <div class="row between"><b class="num" id="chatMinute">${clock(at)}</b><span id="touchpoint" aria-live="polite">${channel(e)}</span></div>
  <input type="range" min="0" max="${last}" step="1" value="${at}" id="time" aria-label="${tx("k77e20ae0afe9")}" aria-valuetext="${clock(at)} ${channel(e)}"></div>
 ${ib('step:1', tx("k131233558a77"), 'ChevronRight', '', at === last ? 'disabled' : '')}</div>
 <div class="screenNav">${recipients(e)}</div>
 <div class="threeScreens">${[0, 1, 2].map((i) => thread(i, at, s.actions)).join('')}</div>
 <p class="classCare">${t(story().check)}</p>`
  )
}
let ticker = null
function running(value = false) {
  clearInterval(ticker)
  ticker = null
  const b = $('[data-act="runClock"]')
  if (!b) return
  if (value) {
    if (at >= 4 + s.actions.length) goTime(0)
    ticker = setInterval(() => {
      goTime(at + 1)
      if (at >= 4 + s.actions.length) running()
    }, 3700)
  }
  b.innerHTML = icon(value ? 'Pause' : 'Play')
  b.title = value ? tx("kc39af84085a4") : tx("k2aa9205da668")
  b.setAttribute('aria-label', b.title)
  b.setAttribute('aria-pressed', String(value))
}
function goTime(n) {
  const last = 4 + s.actions.length
  at = Math.min(last, Math.max(0, n))
  const e = events(s.story, s.actions)[at]
  $('#time').value = at
  $('#time').setAttribute('aria-valuetext', clock(at) + ' ' + channel(e))
  $('#chatMinute').textContent = clock(at)
  $('#touchpoint').textContent = channel(e)
  $('.screenNav').innerHTML = recipients(e)
  const view = $('.threeScreens'),
    left = view.scrollLeft
  view.innerHTML = [0, 1, 2].map((i) => thread(i, at, s.actions)).join('')
  view.scrollLeft = left
  for (const b of $$('.bubbles')) b.scrollTop = b.scrollHeight
  $('[data-act="step:-1"]').disabled = at === 0
  $('[data-act="step:1"]').disabled = at === last
}
function channelSummary(list) {
  const f = summary(list)
  return `<div class="pathStatus">${[tx("keb5a5c3e0b8f"), tx("ke41fb7589ec3"), tx("kaf92557d3260")].map((x, j) => `<div class="${Object.values(f)[j] ? 'has' : ''}">${icon(Object.values(f)[j] ? 'CircleCheck' : 'Minus')}<span>${x}</span></div>`).join('')}</div>`
}
function actionPage() {
  const before = s.actions.join() === selected.join() ? s.previous : s.actions
  const after = selected
  return (
    safety() +
    `<div class="titleRow"><h2>${tx("kbeb58ef24188")}</h2>${btn('write', tx("k74d10fd6d6ed"), 'MessageSquareHeart', 'solid')}</div>
 <div class="responseGrid"><section class="panel pad stack"><p class="over">${name(2)}　/　${tx("kaad60322f5b6")}</p><p>${t(story().check)}</p>
 ${decisions.map((a, i) => `<button type="button" class="decision" data-act="decide:${i}" ${chosen(selected.includes(i))}><span>${icon(selected.includes(i) ? 'CircleCheck' : 'CircleDot')}${t(a)}</span><small>${t(events(s.story, [i]).at(-1).text)}</small></button>`).join('')}
 <div class="actions">${btn('act', tx("k2fbbd35dece7"), 'ArrowRight', 'solid', !selected.length ? 'disabled' : '')}${btn('retry', tx("k1cef3fc47aad"), 'RefreshCw')}</div></section>
 <div class="stack"><section class="panel pad stack"><div class="over">${tx("k7107e645e484")}</div>${channelSummary(before)}<div class="over">${tx("k3104b43b3e47")}</div>${channelSummary(after)}
 <p>${after.includes(2) ? tx("kb703ffed6909") : tx("k985325e733d3")}</p></section>
 <div class="adviceBox">${icon('ShieldCheck', 25)}<p>${tx("k8f207a902b40")}</p></div></div></div>`
  )
}

function writeLine() {
  const str = t(starts[tone]) + ' ' + t(ends[ending])
  modal(
    tx("kd065db9d401d") + ' · ' + (writing + 1) + ' / 3',
    `<div class="stack"><p>${tx("k843d8f12a002")}</p>
 ${select(
   'tone',
   tx("kb4c99cb49808"),
   starts.map((x, i) => [i, t(x)]),
   tone,
 )}
 ${select(
   'ending',
   tx("kfb3ca57ebd8b"),
   ends.map((x, i) => [i, t(x)]),
   ending,
 )}
 <label class="field"><span>${tx("k86e5fa91a710")}</span><textarea id="privateLine" rows="3" maxlength="140" autocomplete="off">${esc(str)}</textarea></label>
 <div class="actions">${btn('written', writing === 2 ? tx("k33ccfe5a2b4f") : tx("k4743635e316b"), 'EyeOff', 'solid')}${btn('_close', tx("k424e26d99d96"))}</div></div>`,
  )
  const editor = $('#privateLine')
  $('#sheet').addEventListener(
    'close',
    () => {
      editor.value = ''
      editor.textContent = ''
    },
    { once: true },
  )
  for (const sel of [$('#tone'), $('#ending')])
    sel.onchange = () => {
      tone = +$('#tone').value
      ending = +$('#ending').value
      editor.value = t(starts[tone]) + ' ' + t(ends[ending])
    }
}
function newStory(st) {
  s = initial()
  s.story = st
  at = 4
  mode = 'start'
  role = 0
  order = [3, 0, 2]
  guess = []
  marked = feedback = false
  selected = []
  tone = ending = writing = 0
}
function privacy() {
  if (mode === 'read') mode = 'handover'
  const a = $('#privateLine')
  if (a) {
    a.value = ''
    a.textContent = ''
    dismiss()
  }
}
function openAll() {
  s.completed = true
  s.read = [true, true, true]
  mode = 'start'
  at = 4
  show('time', true)
}
function nextRole() {
  s.read[role] = true
  const n = s.read.indexOf(false)
  if (n < 0) {
    mode = 'puzzle'
    s.completed = true
  } else {
    mode = 'handover'
    role = n
  }
  show('roles', true)
}
function mount() {
  $('#studio').style.setProperty('--comic', 'url(' + scene + ')')
  cleanup(() => {
    clearInterval(ticker)
    ticker = null
  })
  listen($('#time'), 'input', (e) => {
    running()
    goTime(+e.target.value)
  })
  if (page() === 'time') for (const b of $$('.bubbles')) b.scrollTop = b.scrollHeight
  listen(document, 'visibilitychange', () => {
    if (document.hidden) {
      running()
      const was = mode
      privacy()
      if (was === 'read') show('roles', true)
    }
  })
}
function action(a, n) {
  const i = +n
  if (a === 'leave') {
    privacy()
    mode = 'start'
    show('roles', true)
    modal(
      tx("k08cfcbf18ef1"),
      `<p>${tx("kd895bf24800d")}</p>`,
    )
  }
  if (a === 'story' && i !== s.story) {
    if (s.read.some(Boolean))
      modal(
        tx("k95bbe00917d8"),
        `<div class="stack"><p>${tx("k139a84580231")}</p><div class="actions">${btn('_close', tx("k7908c8c37ef1"))}${btn('switch:' + i, tx("kece5921e460b"), 'ArrowRight', 'solid')}</div></div>`,
      )
    else {
      newStory(i)
      show('roles', true)
    }
  }
  if (a === 'switch') {
    newStory(i)
    show('roles', true)
  }
  if (a === 'runClock') running(ticker === null)
  if (a === 'begin') {
    if (s.read.every(Boolean)) newStory(s.story)
    role = s.read.indexOf(false)
    mode = 'handover'
    show('roles', true)
  }
  if (a === 'reveal') {
    mode = 'read'
    show('roles', true)
  }
  if (a === 'finish' || a === 'skipRole') nextRole()
  if (a === 'project')
    modal(
      tx("kc65cdf87ed76"),
      `<p>${tx("k03b95f32a1f4")}</p><div class="actions">${btn('_close', tx("k1800e4dbf3b7"))}${btn('guided', tx("k8a0727bc05bb"), 'Users', 'solid')}</div>`,
    )
  if (a === 'up' || a === 'down') {
    const j = i + (a === 'up' ? -1 : 1)
    if (j < 0 || j > 2) return
    ;[order[i], order[j]] = [order[j], order[i]]
    feedback = false
    show()
  }
  if (a === 'guess') {
    guess = guess.includes(i) ? guess.filter((x) => x !== i) : [...guess, i]
    feedback = false
    show()
  }
  if (a === 'check') {
    marked = [...guess].sort().join('') === question(s.story).people.join('')
    feedback = true
    s.arranged = marked && order.join('') === '023'
    show()
    if (s.arranged)
      toast(
        tx("k9f469e954955"),
      )
  }
  if (a === 'guided') openAll()
  if (a === 'step') {
    running()
    goTime(at + i)
  }
  if (a === 'focus') {
    running()
    const screen = $$('.threeScreens .mobileSim')[i]
    const holder = $('.threeScreens')
    holder.scrollTo({ left: screen.offsetLeft - $$('.threeScreens .mobileSim')[0].offsetLeft })
    screen.classList.remove('noticeMe')
    void screen.offsetHeight
    screen.classList.add('noticeMe')
    const b = screen.querySelector('.bubbles')
    b.scrollTop = b.scrollHeight
    if (innerWidth < 710) holder.scrollIntoView({ block: 'nearest' })
  }
  if (a === 'respond') show('actions', true)
  if (a === 'decide') {
    selected = toggle(selected, i)
    show()
  }
  if (a === 'act') {
    s.previous = [...s.actions]
    s.actions = [...selected]
    at = 4 + s.actions.length
    show('time', true)
  }
  if (a === 'retry') {
    selected = []
    s.previous = [...s.actions]
    show()
  }
  if (a === 'write') {
    tone = ending = writing = 0
    writeLine()
  }
  if (a === 'written') {
    $('#privateLine').value = ''
    $('#privateLine').textContent = ''
    dismiss()
    tone = ending = 0
    writing++
    if (writing === 3) {
      toast(tx("k6bd3b65b0e4e"))
      return
    }
    modal(
      tx("kebe43e05dbba"),
      `<p>${tx("k304c3cc22e91")}</p>${btn('nextWriter', tx("kd157ef856129"), 'ArrowRight', 'solid')}`,
    )
  }
  if (a === 'nextWriter') writeLine()
}
function output() {
  const list = s.actions,
    info = summary(list)
  return poster({
    heading: t(story().name),
    tag: tx("kc5d79ebbeabf"),
    color: '#62428e',
    back: '#faf6ee',
    height: 237,
    art(c, w, h) {
      box(c, 0, 0, w, h, 20, '#302b49')
      ;[tx("k26b65995b5e2"), tx("ka5835bb651c7"), tx("k1beb9b19fdf5")].forEach((x, j) => {
        const a = Object.values(info)[j],
          xx = ((j + 0.5) * w) / 3
        dot(c, xx, 80, 30, a ? '#99e5c6' : '#68657c')
        text(c, a ? '✓' : '–', xx, 80, 32, a ? '#163836' : '#ffffff', 780, 'center')
        text(c, x, xx, 161, 27, '#fff', 650, 'center')
      })
    },
    rows: [
      [tx("kffe58f48ddf9"), list.map((x) => t(decisions[x])).join(' · ') || '—'],
      [tx("kf8939fc02e0b"), t(story().check)],
      [tx("kdaa7b8c2faea"), t(story().private)],
    ],
    credit: tx("kfc244b3416bb"),
  })
}
function help() {
  return {
    intro: tx("kb730245fa409"),
    steps: [
      [
        tx("kd06ce6664c65"),
        tx("ke8b7d42cd9c4"),
      ],
      [
        tx("k6c8f7dff4737"),
        tx("k7d2f32189c33"),
      ],
      [
        tx("k19e68863386c"),
        tx("kcdb8a565598a"),
      ],
    ],
    limit: tx("k49f6ffd73b93"),
    sources: [
      [
        '教育局｜學校及教師應如何處理網絡欺凌',
        'https://www.edb.gov.hk/attachment/tc/edu-system/primary-secondary/applicable-to-primary-secondary/it-in-edu/Information-Literacy/Seminar-202101/15012021/Cyberbully210115%28Pri%29.pdf#page=4',
      ],
    ].concat([
      [
        '教育局 · 校不容凌',
        'https://www.edb.gov.hk/attachment/tc/teacher/student-guidance-discipline-services/gd-resources/anti-bullying/stopbullying_chi_final.pdf#page=10',
      ],
    ]),
    credit: tx("k9405c3020c5c"),
  }
}
run({
  nextLesson,
  icon: 'MessagesSquare',
  start: 'roles',
  tabs: () => [
    ['roles', tx("k5c1f464b37db"), 'Users'],
    ['time', tx("k77e20ae0afe9"), s.completed ? 'History' : 'LockKeyhole'],
    ['actions', tx("kb0ee3f85cfff"), s.completed ? 'HeartHandshake' : 'LockKeyhole'],
  ],
  before: (k) => {
    if (k !== 'roles' && !s.completed) {
      const accessibleAction = $('[data-act="begin"]') || $('[data-act="reveal"]') || $('[data-act="finish"]')
      accessibleAction?.scrollIntoView({ block: 'nearest' })
      accessibleAction?.focus({ preventScroll: true })
      toast(
        tx(
          mode === 'start' ? '請先輪讀，或選擇「全班共讀」。' : '三位同學完成輪讀後，便可查看時間線及回應。',
          mode === 'start'
            ? 'Take turns or start the teacher-led view.'
            : 'Finish all three roles to compare and respond.',
        ),
      )
      return false
    }
    if (k === 'roles') {
      privacy()
      mode = 'start'
    }
    return true
  },
  render: (k) => (k === 'time' ? timeline() : k === 'actions' ? actionPage() : rolePage()),
  action,
  mount,
  output,
  help,
  save: () => s,
  validate: clean,
  load: (v) => {
    newStory(v.story)
    s = v
    selected = [...s.actions]
    return s.completed ? 'time' : 'roles'
  },
  reset: () => newStory(0),
})
