export const people = [
  ['梓晴', 'Ching'],
  ['子謙', 'Him'],
  ['樂希', 'Hay'],
  ['班主任', 'Class teacher'],
]
const event = (sender, to, zh, en) => ({ sender, to, text: [zh, en] })
const all = [0, 1, 2]
export const stories = [
  {
    name: ['照片可以轉發嗎？', 'May I forward the photo?'],
    title: ['美術小組', 'Art group'],
    setup: [
      '一張排練照出現在小組，誰知道相片原本的用途？',
      'A rehearsal photo surfaces in the group. Who was it originally meant for?',
    ],
    log: [
      event(
        0,
        [0, 1],
        '這張照片只供製作封面，請不要放進群組。',
        'Use this photo for the cover only. Please keep it out of the chat.',
      ),
      event(1, [0, 1], '收到。我會把封面交給老師。', 'Got it. I will give the cover to our teacher.'),
      event(1, all, '我把剛才的排練照改成了貼圖。', 'I made a sticker out of the rehearsal photo.'),
      event(2, all, '這張貼圖是誰做的？', 'Who made this sticker?'),
      event(
        0,
        [0, 2],
        '我只同意用來做封面。可否陪我處理？',
        'I only agreed to the cover. Could you stay with me while I sort this out?',
      ),
    ],
    key: 0,
    public: [
      '請先停止轉發，未經同意不要再使用照片。',
      'Please stop sharing. Do not reuse the photo without permission.',
    ],
    private: ['我看見你的訊息。你希望我怎樣陪你處理？', 'I saw your message. What would help you right now?'],
    check: ['同意製作封面是否也等於同意製作貼圖？', 'Does consent for a cover include a sticker?'],
  },
  {
    name: ['誰沒有收到邀請？', 'Who missed the invitation?'],
    title: ['科學小隊', 'Science team'],
    setup: [
      '小組臨時轉到另一個聊天室，集合地點改了。',
      'The team moves to a different chat and changes the meeting place.',
    ],
    log: [
      event(0, all, '我放學後可以協助做模型。', 'I can help with the model after school.'),
      event(1, [1, 2], '另開小組吧，暫時只加你。', 'Let us start a new chat with just you for now.'),
      event(1, [1, 2], '改在圖書館集合，不用到課室。', 'Meet at the library instead of the classroom.'),
      event(0, [0, 2], '我還在課室，大家在哪裏？', 'I am still in the classroom. Where is everyone?'),
      event(1, [1, 2], '時間不夠，我們先開始。', 'We are short on time. Let us start now.'),
    ],
    key: 2,
    public: [
      '請在原本的小組確認集合地點，讓每個人都收到通知。',
      'Please confirm the meeting place in the original chat so everyone knows.',
    ],
    private: ['我看見你仍在等候。我可以陪你一起過去。', 'I saw you were waiting. I can walk over with you.'],
    check: [
      '誰有機會補回遺漏的通知？如何確保沒有人再被遺下？',
      'Who can relay the change? How can the group avoid leaving someone behind?',
    ],
  },
  {
    name: ['截圖少了半句', 'The missing context'],
    title: ['校隊事務', 'Team plans'],
    setup: [
      '有人轉述一句對話，小組開始猜測一位同學的意思。',
      'A remark is passed on without context. The group starts guessing what it meant.',
    ],
    log: [
      event(0, [0, 1], '我不參加今天的練習。', 'I will miss practice today.'),
      event(0, [0, 1], '今天要覆診。我會在星期五回來。', 'I have an appointment. I will be back on Friday.'),
      event(
        1,
        all,
        '有人說不參加。是否打算退出校隊？',
        'Someone said they would not take part. Are they quitting?',
      ),
      event(2, [1, 2], '原來的訊息是指哪一天？', 'Which day was the original message about?'),
      event(0, [0, 2], '請別在群組公開我的私人安排。', 'Please do not post my personal plans in the group.'),
    ],
    key: 1,
    public: [
      '暫時沒有資料證實有人退出，請大家不要再猜測。',
      'Nobody has confirmed a departure. Please stop speculating.',
    ],
    private: [
      '你不用公開私人安排。我可以陪你向老師說明。',
      'You do not have to share private plans. I can go with you to talk to a teacher.',
    ],
    check: ['怎樣澄清猜測，又不公開原因？', 'How can you correct a rumour without revealing the reason?'],
  },
  {
    name: ['投票結束了嗎？', 'Is the poll over?'],
    title: ['班會籌備', 'Class committee'],
    setup: [
      '午休時有人發起投票，當事人並沒有參與討論。',
      'A lunchtime vote starts without the person being discussed.',
    ],
    log: [
      event(1, [1, 2], '不如投票決定誰最不適合做主持？', 'Shall we vote on who is least suited to hosting?'),
      event(2, [1, 2], '我不想參加這樣的投票。', 'I do not want to take part in a vote like that.'),
      event(1, all, '午休時有一個關於主持的投票。', 'There was a vote about hosting at lunch.'),
      event(0, [0, 2], '我不知道有這件事。我有點不安。', 'I did not know about this. I feel uneasy.'),
      event(1, [1, 2], '還有人在問投票的結果。', 'People are still asking for the result.'),
    ],
    key: 3,
    public: [
      '請停止針對個人的投票。可否先討論主持的工作？',
      'Please stop voting about people. Can we discuss the tasks instead?',
    ],
    private: [
      '謝謝你告訴我。我可以陪你找一位你信任的成人。',
      'Thank you for telling me. We can talk to an adult you trust.',
    ],
    check: [
      '誰知道有人感到不安？還有誰可以提供協助？',
      'Who knows someone feels uneasy? Who else could help?',
    ],
  },
]
export const decisions = [
  ['私下陪伴', 'Private support'],
  ['在原群組回應', 'Group reply'],
  ['向可信任成人求助', 'Ask an adult'],
  ['暫不回應', 'Wait'],
]
export const starts = [
  ['我在這裏。', 'I am here.'],
  ['謝謝你告訴我。', 'Thank you for telling me.'],
  ['你不必獨自面對。', 'You do not have to face this alone.'],
]
export const ends = [
  ['你希望我如何協助？', 'What would help?'],
  ['我可以陪你找老師。', 'I can go with you to a teacher.'],
  ['我們可否一起找一位你信任的成人？', 'Could we find an adult you trust together?'],
]
export function initial() {
  return {
    story: 0,
    actions: [],
    previous: [],
    read: [false, false, false],
    completed: false,
    arranged: false,
  }
}
export function clean(s) {
  const valid = (a) =>
    Array.isArray(a) &&
    a.length <= 3 &&
    a.every((k) => Number.isInteger(k) && k >= 0 && k <= 3) &&
    a.length === new Set(a).size &&
    (!a.includes(3) || a.length === 1)
  if (
    !s ||
    !Number.isInteger(s.story) ||
    !stories[s.story] ||
    !valid(s.actions) ||
    !valid(s.previous) ||
    !Array.isArray(s.read) ||
    s.read.length !== 3 ||
    s.read.some((x) => typeof x !== 'boolean') ||
    typeof s.completed !== 'boolean' ||
    typeof s.arranged !== 'boolean'
  )
    return null
  if (s.completed && !s.read.every(Boolean)) return null
  if (!s.completed && (s.actions.length || s.arranged || s.previous.length)) return null
  return {
    story: s.story,
    read: s.read.slice(),
    completed: s.completed,
    actions: s.actions.slice(),
    previous: s.previous.slice(),
    arranged: s.arranged,
  }
}
export function events(id, actions = []) {
  const story = stories[id]
  return story.log.concat(
    actions.map(
      (action) =>
        [
          event(2, [0, 2], ...story.private),
          event(2, all, ...story.public),
          event(
            2,
            [2, 3],
            '老師，有同學需要協助。我想私下向你說明。',
            'Someone needs help. Could we speak in private?',
          ),
          event(2, [2], '我暫時沒有發出任何訊息。', 'I have not sent anything yet.'),
        ][action],
    ),
  )
}
export function visible(id, role, at, actions = []) {
  return events(id, actions)
    .map((e, n) => ({ ...e, n }))
    .filter((x) => x.n <= at && x.to.includes(role))
}
export function question(id) {
  const i = stories[id].key
  return { index: i, people: stories[id].log[i].to.slice() }
}
export function summary(list) {
  return { direct: list.includes(0), public: list.includes(1), adult: list.includes(2) }
}
export function toggle(list, action) {
  if (action === 3) return [3]
  const items = list.filter((i) => i !== 3)
  return items.includes(action) ? items.filter((i) => i !== action) : items.concat(action)
}

// A second, unsolved activity for the same classroom. No student data in its URL.
export function nextLesson() {
  return { ...initial(), story: 2 }
}
