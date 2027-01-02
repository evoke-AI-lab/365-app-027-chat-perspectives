import type { KeptButton, KeptState } from './kept-work'

// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  aiCheck: 'AI 可能會出錯，使用前請先核對。',
  noCredit: '你現在沒有可用的 AI 額度',
  creditPage: '查看你的額度和原因',
  aiOff: '這裏尚未開通 AI。',
  answerUnusable: 'AI 的回應不完整或不合用，請再試一次。',
  checkInput: '請檢查你輸入的內容：可能沒有填寫，或者太長。',
  filesLabel: '附加檔案（可以不加）',
  filesKinds: '圖片、PDF、Word、PowerPoint 和 Excel（新舊版本）、RTF、OpenDocument、Pages、Keynote、Numbers、影片、文字檔，或整個資料夾。大小和數目不限。影片只看畫面，不聽聲音。',
  filesPrivacy: '檔案內容會傳送到 AI 服務。請先遮蓋學生的姓名和其他個人資料。',
  chooseFiles: '選擇檔案',
  chooseFolder: '選擇資料夾',
  dropFiles: '也可以把檔案或資料夾拖到這裏。',
  filesChosen: '已選 {count} 個檔案。AI 只知道編號，不知道檔案名稱，除非你在問題中寫出名稱。',
  removeFile: '移除 {name}',
  removeAllFiles: '全部移除',
  readingFiles: '正在讀第 {file} 個檔案，共 {files} 個。',
  notesOnFiles: '檔案較多，AI 會分開閱讀，已讀完 {notes} 部分。',
  filesUnreadable: '所選的檔案全部未能讀取，所以沒有問 AI。原因寫在每個檔案旁邊。',
  whyEmpty: '在這個檔案裏找不到可以讀取的文字或圖片。',
  whyUnsupported: '不支援這種檔案。如果是文件，請先存成 PDF；如果是壓縮檔，請先解壓，再加入裏面的檔案。',
  whyOldOffice: '這個檔案用了 1997 年之前的 Office 格式。請先用 Word、Excel 或 PowerPoint 開啟，再另存為新的格式或 PDF。',
  whyPassword: '這個檔案有密碼。請先移除密碼。',
  whyDamaged: '檔案損壞，或未能讀完。',
  whyPicture: '這個瀏覽器打不開這種圖片。請先存成 JPEG 或 PNG。',
  whyVideo: '這個瀏覽器播放不到這段影片。請先轉成 MP4（H.264）。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
  whyNoText: '在這個檔案裏找不到文字，而這種檔案裏的圖片不會讀。如果有圖片，請先存成 PDF。',
  whyOldIwork: '這個檔案用了 2013 年之前的 Pages、Keynote 或 Numbers 格式。請先用較新的版本開啟並儲存，或者存成 PDF。',
  whySound: '這是錄音或音樂。這裏的 AI 只會讀和看，不會聽。',
  whyGoogle: '這只是 Google 文件的連結，裏面沒有內容。請先在 Google 下載為 Word、Excel、PowerPoint 或 PDF。',
  whyGoogleLink: '這只是 Google 服務的連結，裏面沒有內容。請先在 Google 開啟，再把需要的內容存成 PDF 或截圖。',
  whyTooLong: '這個檔案的文字太多，未能讀完。請先分成幾個較小的檔案。',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  aiCheck: 'AI can be wrong. Check the answer before you use it.',
  noCredit: 'You have no AI credit to use at the moment',
  creditPage: 'See your credit, and why',
  aiOff: 'AI is not switched on here yet.',
  answerUnusable: 'The AI\'s answer was incomplete or could not be used. Please try again.',
  checkInput: 'Please check what you entered: something is missing or too long.',
  filesLabel: 'Add files (optional)',
  filesKinds: 'Pictures, PDF, Word, PowerPoint and Excel (old and new), RTF, OpenDocument, Pages, Keynote, Numbers, videos, text files, or a whole folder. Any size and any number. A video is watched, not listened to.',
  filesPrivacy: 'What is in the files is sent to the AI service. Cover the names and other personal details of pupils first.',
  chooseFiles: 'Choose files',
  chooseFolder: 'Choose a folder',
  dropFiles: 'You can also drop files or a folder here.',
  filesChosen: 'Files chosen: {count}. The AI knows them by their numbers, and by name only if you write the name in your question.',
  removeFile: 'Remove {name}',
  removeAllFiles: 'Remove all',
  readingFiles: 'Reading file {file} of {files}.',
  notesOnFiles: 'There is a lot to read, so the AI reads it in parts. Parts read so far: {notes}.',
  filesUnreadable: 'None of the files could be read, so the AI was not asked. The reason is beside each file.',
  whyEmpty: 'No text or picture that can be read was found in this file.',
  whyUnsupported: 'This kind of file cannot be read. If it is a document, save it as a PDF first. If it is a zip or another archive, unpack it first and add the files in it.',
  whyOldOffice: 'This file is in a format of Office from before 1997. Open it in Word, Excel or PowerPoint first, and save it in the new format or as a PDF.',
  whyPassword: 'This file has a password. Remove the password first.',
  whyDamaged: 'The file is damaged, or could not be read to its end.',
  whyPicture: 'This browser cannot open this kind of picture. Save it as JPEG or PNG first.',
  whyVideo: 'This browser cannot play this video. Convert it to MP4 (H.264) first.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
  whyNoText: 'No text was found in this file, and pictures in this kind of file are not read. If it has some, save it as a PDF first.',
  whyOldIwork: 'This file is in a format of Pages, Keynote or Numbers from before 2013. Open and save it in a newer version first, or save it as a PDF.',
  whySound: 'This is a sound recording or music. The AI here reads and looks, but does not listen.',
  whyGoogle: 'This is only a link to a Google file, with nothing in it. Download it from Google as Word, Excel, PowerPoint or PDF first.',
  whyGoogleLink: 'This is only a link to something at Google, with nothing in it. Open it there first, and save what you need as a PDF or a screenshot.',
  whyTooLong: 'There is more text in this file than can be read. Split it into smaller files first.',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

/**
 * What an app that keeps work (lib/kept-work.ts) says of it: each state, each button with what it asks first, and the two of the choice
 * in `two`. The button is the one that `button()` gives.
 */
export const keptWords: Record<KeptState | KeptButton | `${KeptButton}Ask` | 'elsewhereAsk' | 'chooseHere' | 'chooseAccount', Record<Locale, string>> = {
  off: { 'zh-HK': '作品只留在本頁。離開前請儲存作品檔。', en: 'Work stays on this page. Save a file before leaving.' },
  unseen: {
    'zh-HK': '你的 365 帳戶內有這個 App 的作品，但暫時未能載入，本頁會再嘗試。如已在本頁開始寫，請先儲存作品檔。',
    en: 'Your 365 account has work from this app, but it could not be loaded yet. This page will try again. If you have already started writing here, save a file first.',
  },
  left: {
    'zh-HK': '你的 365 帳戶內仍有這個 App 的作品。本頁之後的更改不再保留，離開前請儲存作品檔。',
    en: 'Your 365 account still has work from this app. Changes on this page are no longer kept. Save a file before leaving.',
  },
  saving: { 'zh-HK': '正在保留…', en: 'Keeping…' },
  kept: { 'zh-HK': '已保留在這部裝置。請不時儲存作品檔作備份。', en: 'Kept on this device. Save a file now and then as a backup.' },
  both: { 'zh-HK': '已保留在這部裝置和你的 365 帳戶。請不時儲存作品檔作備份。', en: 'Kept on this device and in your 365 account. Save a file now and then as a backup.' },
  account: { 'zh-HK': '已保留在你的 365 帳戶，這部裝置沒有副本。', en: 'Kept in your 365 account, with no copy on this device.' },
  two: {
    'zh-HK': '這裏的作品與 365 帳戶內的不同。請選擇繼續使用哪一份；另一份會被取代，請先儲存作品檔。',
    en: 'The work here and the work in your 365 account differ. Choose which one to go on with. It replaces the other, so save a file first.',
  },
  failed: { 'zh-HK': '未能保留。離開前請儲存作品檔。', en: 'Your work could not be kept. Save a file before leaving.' },
  elsewhere: {
    'zh-HK': '保留的作品已在另一個分頁改動，本頁不再自動保留。請儲存作品檔，或重新載入。',
    en: 'The kept work was changed in another tab, so this page keeps no more. Save a file, or reload.',
  },
  elsewhereAsk: {
    'zh-HK': '這個瀏覽器保留的可能是另一分頁較新的作品。要刪除那份作品嗎？請先儲存本頁的作品檔。',
    en: 'This browser may have newer work from another tab. Delete that copy? Save a file of this page first.',
  },
  unreadable: {
    'zh-HK': '未能讀取之前保留的作品。如要重新保留，請先刪除它。',
    en: 'The work that was kept cannot be read. To start again, delete it first.',
  },
  keep: { 'zh-HK': '在這部裝置保留', en: 'Keep on this device' },
  keepAsk: {
    'zh-HK': '請只在自己的裝置上保留。下次在這個瀏覽器開啟時，作品會自動出現。使用同一帳戶的人會看到它，這個網站的其他 App 亦可讀取，所以不要寫下私人資料。瀏覽器可能會清除作品，請另存作品檔作備份。',
    en: 'Only on your own device. Your work will be here the next time you open this page in this browser. Anyone who uses the same account will see it, and other apps on this website can read it, so write nothing private. The browser may clear it: save a file as a backup.',
  },
  keepBoth: { 'zh-HK': '在這部裝置及 365 帳戶保留', en: 'Keep here and in my 365 account' },
  keepBothAsk: {
    'zh-HK': '作品會保留在這部裝置，並存入你的 365 帳戶，讓你在其他裝置繼續。請只在自己的裝置上這樣做。使用同一帳戶的人會看到並可更改它，這個網站的其他 App 亦可讀取，營運 365 的人員技術上亦能讀取，所以不要寫下私人資料。作品會一直保留，直至你在這裏或 365 的「設定」刪除。請另存作品檔作備份。',
    en: 'Your work is kept on this device and in your 365 account, so that you can go on with it on another one. Only on your own device. Anyone who uses the same account can see and change it, other apps on this website can read it, and so can the people who run 365, so write nothing private. It stays until you delete it here or in the settings of 365. Save a file as a backup.',
  },
  forget: { 'zh-HK': '不再保留', en: 'Stop keeping' },
  forgetAsk: {
    'zh-HK': '要刪除這部裝置上保留的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work kept on this device? What is on this page stays. Save a file before leaving.',
  },
  forgetHere: { 'zh-HK': '從這部裝置移除', en: 'Remove from this device' },
  forgetHereAsk: {
    'zh-HK': '要移除這部裝置上的副本嗎？365 帳戶內的作品會保留。',
    en: 'Remove the copy on this device? The work in your 365 account stays.',
  },
  forgetAccount: { 'zh-HK': '從 365 帳戶刪除', en: 'Delete from my 365 account' },
  forgetAccountAsk: {
    'zh-HK': '要刪除 365 帳戶內的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work in your 365 account? What is on this page stays. Save a file before leaving.',
  },
  chooseHere: { 'zh-HK': '用這裏的作品', en: 'Use the work here' },
  chooseAccount: { 'zh-HK': '用 365 帳戶的作品', en: 'Use the one in my account' },
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "k9ad212fc5b99": {
    "zh-HK": "角色",
    "en": "Role"
  },
  "k021a958c26e2": {
    "zh-HK": "全屬虛構。不必分享親身經歷。",
    "en": "Fictional. No personal stories needed."
  },
  "k54e8ece9b359": {
    "zh-HK": "暫停或跳過",
    "en": "Pause or skip"
  },
  "k377fc3f279a4": {
    "zh-HK": "一部裝置，三人輪流閱讀。",
    "en": "One device, three perspectives."
  },
  "k05d77fe4acf3": {
    "zh-HK": "重新輪讀",
    "en": "Read again"
  },
  "kd4e494c045bb": {
    "zh-HK": "繼續輪讀",
    "en": "Continue"
  },
  "ka60481668d77": {
    "zh-HK": "開始輪讀",
    "en": "Take turns"
  },
  "ka46377b0acdb": {
    "zh-HK": "全班共讀",
    "en": "Teacher view"
  },
  "k6a1fab639419": {
    "zh-HK": "選擇情境",
    "en": "Choose a story"
  },
  "k83e3226c1846": {
    "zh-HK": "只閱讀模擬訊息。若感到不安，可停止活動並向可信任的成人求助。",
    "en": "All messages are simulated. You can stop at any time and speak with an adult you trust."
  },
  "kd64866f1190b": {
    "zh-HK": "請把裝置交給",
    "en": "PLEASE PASS THE DEVICE TO"
  },
  "k5144b7bceccd": {
    "zh-HK": "其他人請先移開視線。準備好才開啟。",
    "en": "Others can look away. Open when you are ready."
  },
  "k707c2ab38924": {
    "zh-HK": "我已準備好",
    "en": "I am ready"
  },
  "k039ca49d25ec": {
    "zh-HK": "略過我的回合",
    "en": "Pass my turn"
  },
  "ke7892cd0c95e": {
    "zh-HK": "個人記錄",
    "en": "Personal"
  },
  "k1ad4d0ae9333": {
    "zh-HK": "私訊",
    "en": "Private"
  },
  "k2467a10e7d98": {
    "zh-HK": "暫時沒有訊息。",
    "en": "No messages yet."
  },
  "kab32b8322bea": {
    "zh-HK": "此刻未收到新訊息。",
    "en": "Nothing new at this moment."
  },
  "k23c3a63fbad0": {
    "zh-HK": "只根據眼前的資料",
    "en": "ONLY WHAT YOU SAW"
  },
  "k5bf3171d82a7": {
    "zh-HK": "你確定知道甚麼？",
    "en": "What do you know for certain?"
  },
  "k3e0a9bb24e26": {
    "zh-HK": "默想一件你無法確定的事。暫時不要向下一位透露對話內容。",
    "en": "Think of one thing you cannot know yet. Keep the chat private for now."
  },
  "kff663b18a89a": {
    "zh-HK": "遮住畫面，再交給下一位",
    "en": "Hide and pass on"
  },
  "kb649f685be4f": {
    "zh-HK": "三張訊息卡",
    "en": "MESSAGE ORDER"
  },
  "k6290cd84e712": {
    "zh-HK": "哪一件事先發生？",
    "en": "Which happened first?"
  },
  "ke39acde8eaa4": {
    "zh-HK": "三人合力用箭嘴排列，再核對時間。",
    "en": "Use arrows together to put the messages in order."
  },
  "k4a0439712c7a": {
    "zh-HK": "上移",
    "en": "Move up"
  },
  "k388ab3f37303": {
    "zh-HK": "下移",
    "en": "Move down"
  },
  "k3c1f14391130": {
    "zh-HK": "收件人",
    "en": "WHO COULD SEE THIS?"
  },
  "kbf88e97cd4c6": {
    "zh-HK": "誰看得到這句話？",
    "en": "Who could see this line?"
  },
  "k22db2c6f1dfb": {
    "zh-HK": "包括發訊息的人，可選多項。",
    "en": "Include the sender. Select all that apply."
  },
  "k1cae9a6567d7": {
    "zh-HK": "時間次序相符。",
    "en": "The times match."
  },
  "k0c70ea9e7320": {
    "zh-HK": "請按訊息時間重新排列。",
    "en": "Compare the timestamps and reorder."
  },
  "k8c3179f3149f": {
    "zh-HK": "已找齊收件人。",
    "en": "All recipients found."
  },
  "kcbedf423984b": {
    "zh-HK": "對照私訊和群組的收件人。",
    "en": "Compare the private and group audiences."
  },
  "k441c52bd0695": {
    "zh-HK": "核對時間和對象",
    "en": "Check order and audience"
  },
  "k7bd2bf50c117": {
    "zh-HK": "一起查看三個畫面",
    "en": "Reveal all three together"
  },
  "k81784a82fcc5": {
    "zh-HK": "沒有收到",
    "en": "Not received"
  },
  "k01d78abf40e2": {
    "zh-HK": "個人記錄",
    "en": "Private note"
  },
  "ked4dd313be78": {
    "zh-HK": "發出",
    "en": "Sent"
  },
  "kf820d4c433b5": {
    "zh-HK": "收到",
    "en": "Received"
  },
  "k56e0b3741e3a": {
    "zh-HK": "拖動時間線，比較同一刻三人的訊息。",
    "en": "Scrub the timeline to compare the same moment."
  },
  "kf64105eefa7c": {
    "zh-HK": "試作回應",
    "en": "Respond"
  },
  "k2aa9205da668": {
    "zh-HK": "播放時間線",
    "en": "Play timeline"
  },
  "ke7457caf6a0f": {
    "zh-HK": "上一則",
    "en": "Earlier"
  },
  "k77e20ae0afe9": {
    "zh-HK": "時間線",
    "en": "Timeline"
  },
  "k131233558a77": {
    "zh-HK": "下一則",
    "en": "Later"
  },
  "kc39af84085a4": {
    "zh-HK": "暫停時間線",
    "en": "Pause timeline"
  },
  "keb5a5c3e0b8f": {
    "zh-HK": "私下收到支援",
    "en": "Private support"
  },
  "ke41fb7589ec3": {
    "zh-HK": "原群組看見",
    "en": "Group informed"
  },
  "kaf92557d3260": {
    "zh-HK": "成人已獲通知",
    "en": "Adult alerted"
  },
  "kbeb58ef24188": {
    "zh-HK": "回應後，誰真正收到訊息？",
    "en": "Who receives the response?"
  },
  "k74d10fd6d6ed": {
    "zh-HK": "每人練習一句",
    "en": "Practise a line"
  },
  "kaad60322f5b6": {
    "zh-HK": "旁觀者視角",
    "en": "BYSTANDER"
  },
  "k2fbbd35dece7": {
    "zh-HK": "套用並看結果",
    "en": "Trace the response"
  },
  "k1cef3fc47aad": {
    "zh-HK": "換一個做法",
    "en": "Try another path"
  },
  "k7107e645e484": {
    "zh-HK": "上一個做法",
    "en": "Earlier choice"
  },
  "k3104b43b3e47": {
    "zh-HK": "這個做法",
    "en": "This choice"
  },
  "kb703ffed6909": {
    "zh-HK": "這表示成人已收到請求，仍需核實對方能否跟進。",
    "en": "The request has reached an adult. Check whether they can follow up."
  },
  "k985325e733d3": {
    "zh-HK": "若有危險或持續困擾，請立即向可信任的成人求助，不必先公開發言。",
    "en": "Ask a trusted adult immediately about danger or distress. You do not need to post publicly first."
  },
  "k8f207a902b40": {
    "zh-HK": "只比較訊息送達誰，無法推斷事情已解決。不要再轉發原圖、引用私人資料或要求同學公開解釋。",
    "en": "A message reaching someone does not guarantee a resolution. Avoid forwarding material, revealing private facts or demanding explanations."
  },
  "kd065db9d401d": {
    "zh-HK": "只作口頭練習",
    "en": "Rehearsal only"
  },
  "k843d8f12a002": {
    "zh-HK": "選一個開頭和一個下一步，讀出你願意說的話。請勿填入真實姓名或事件。",
    "en": "Choose an opening and a next step. Say it aloud. Keep real names and events out of this exercise."
  },
  "kb4c99cb49808": {
    "zh-HK": "先表示關心",
    "en": "Acknowledge"
  },
  "kfb3ca57ebd8b": {
    "zh-HK": "提出下一步",
    "en": "Offer a next step"
  },
  "k86e5fa91a710": {
    "zh-HK": "可自行改寫，關閉後清除。",
    "en": "Edit freely. Cleared on closing."
  },
  "k33ccfe5a2b4f": {
    "zh-HK": "清除並完成",
    "en": "Clear and finish"
  },
  "k4743635e316b": {
    "zh-HK": "清除並交給下一位",
    "en": "Clear and pass"
  },
  "k424e26d99d96": {
    "zh-HK": "略過",
    "en": "Pass"
  },
  "k08cfcbf18ef1": {
    "zh-HK": "活動已暫停",
    "en": "Activity paused"
  },
  "kd895bf24800d": {
    "zh-HK": "可以不參與。若有真實情況令你感到不安，請私下找一位你信任的成人、班主任或學校輔導人員。不要在這裏提交真實資料。",
    "en": "You can sit out. For a real concern, speak privately to a trusted adult, teacher or school counsellor. Do not enter personal details here."
  },
  "k95bbe00917d8": {
    "zh-HK": "轉換情境？",
    "en": "Change story?"
  },
  "k139a84580231": {
    "zh-HK": "轉換後會重新開始輪讀。可以先從選單下載目前的工作檔。",
    "en": "The next story starts a new round. Save your current project from the menu to keep it."
  },
  "k7908c8c37ef1": {
    "zh-HK": "保留目前情境",
    "en": "Stay"
  },
  "kece5921e460b": {
    "zh-HK": "轉換情境",
    "en": "Switch"
  },
  "kc65cdf87ed76": {
    "zh-HK": "由教師帶領全班共讀",
    "en": "Teacher-led reading"
  },
  "k03b95f32a1f4": {
    "zh-HK": "這會一併展示三人的虛構對話。只在全班同意共讀時使用。",
    "en": "All three fictional perspectives will appear together. Use this when the group is ready."
  },
  "k8a0727bc05bb": {
    "zh-HK": "共同閱讀",
    "en": "Read together"
  },
  "k9f469e954955": {
    "zh-HK": "已復原次序和收件人。請對照三個畫面。",
    "en": "Order and recipients match. Compare the three views."
  },
  "k6bd3b65b0e4e": {
    "zh-HK": "已清除三次練習文字。",
    "en": "The practice text was cleared."
  },
  "kebe43e05dbba": {
    "zh-HK": "請交給下一位",
    "en": "Please pass the device"
  },
  "k304c3cc22e91": {
    "zh-HK": "上一位的文字已清除。",
    "en": "The last practice text was cleared."
  },
  "kd157ef856129": {
    "zh-HK": "準備好了",
    "en": "Ready"
  },
  "kc5d79ebbeabf": {
    "zh-HK": "對象不同，作用也不同",
    "en": "Different actions reach different people"
  },
  "k26b65995b5e2": {
    "zh-HK": "私下陪伴",
    "en": "Private support"
  },
  "ka5835bb651c7": {
    "zh-HK": "原群組",
    "en": "Group"
  },
  "k1beb9b19fdf5": {
    "zh-HK": "成人",
    "en": "Adult"
  },
  "kffe58f48ddf9": {
    "zh-HK": "模擬選擇",
    "en": "Simulated choices"
  },
  "kf8939fc02e0b": {
    "zh-HK": "討論",
    "en": "Discuss"
  },
  "kdaa7b8c2faea": {
    "zh-HK": "示範句",
    "en": "Example only"
  },
  "kfc244b3416bb": {
    "zh-HK": "虛構活動。沒有附上任何練習文字或學生資料。需要支援時，請私下聯絡可信任的成人。",
    "en": "Fictional activity. No practice text or child data included. Seek help from a trusted adult."
  },
  "kb730245fa409": {
    "zh-HK": "班主任先說明活動可以跳過。只討論故事角色，不請學生提名同學或公開親身經歷。",
    "en": "Make participation optional. Discuss fictional characters only. Avoid identifying peers or asking for personal stories."
  },
  "kd06ce6664c65": {
    "zh-HK": "輪流看",
    "en": "Take turns"
  },
  "ke8b7d42cd9c4": {
    "zh-HK": "每位同學只看自己的畫面，記下一件未能確定的事。若全班投影，可直接選教師帶領共讀。",
    "en": "Pass a device and name one uncertainty, or use the teacher-led view on a projector."
  },
  "k6c8f7dff4737": {
    "zh-HK": "對照",
    "en": "Compare"
  },
  "k7d2f32189c33": {
    "zh-HK": "先排列三張卡，再用時間線核對。群組回應和私訊有不同的收件人，不要假設每位同學都知道事情的始末。",
    "en": "Order the cards. Use the timeline to check who knew what at each point."
  },
  "k19e68863386c": {
    "zh-HK": "實際練習",
    "en": "Rehearse"
  },
  "kcdb8a565598a": {
    "zh-HK": "比較不同回應的收件人，再輪流練習一句關心及一個可行的下一步。若有真實困擾，停止角色扮演並按校內支援程序處理。",
    "en": "Trace who receives support. Rehearse one sentence and a practical next step. Stop role play and follow school support procedures for real concerns."
  },
  "k49f6ffd73b93": {
    "zh-HK": "故事、角色及回應均為虛構。沒有性格評分或真實通報。工作檔只含進度和示例選項，練習文字不會存檔。共用裝置上的遮屏並非保密機制。",
    "en": "No rating, real messages or referrals. Project files contain progress and scripted choices only. A handover screen is not a security boundary."
  },
  "k9405c3020c5c": {
    "zh-HK": "請先由校內輔導人員審閱情境再試教。",
    "en": "Review with the school guidance team before use."
  },
  "k5c1f464b37db": {
    "zh-HK": "輪讀",
    "en": "Roles"
  },
  "kb0ee3f85cfff": {
    "zh-HK": "回應",
    "en": "Respond"
  }
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '027',
    view: 'main',
    slug: 'chat-perspectives',
    area: 'decide',
    subject: {
      'zh-HK': '數碼公民',
      en: 'Digital citizenship',
    },
    team: 3,
    doIt: {
      'zh-HK': '三人各讀一個角色的訊息。停在同一時間，輪流指出當時能看見的內容。',
      en: 'Read one perspective each. Stop at the same time and list what each person could see.',
    },
    explain: {
      'zh-HK': '哪一句推測需要改成提問？請用當時可見的訊息寫一句回應。',
      en: 'Which assumption should become a question? Reply using only messages available then.',
    },
    expect: {
      'zh-HK': '一條區分事實與推測的回應',
      en: 'A reply separating evidence from assumptions',
    },
    limit: {
      'zh-HK': '只使用虛構訊息。請勿上載真實群組對話或公開討論可辨認的同學。',
      en: 'Use fictional messages only. Avoid real chat logs or identifying classmates.',
    },
    title: {
      'zh-HK': '群組中的我',
      en: 'Three Sides of a Chat',
    },
    ask: {
      'zh-HK': '同一分鐘，三位同學各自看見甚麼？',
      en: 'What could each of three classmates see at the same time?',
    },
    start: '',
    dark: false,
    accent: '#682e96',
    feature: false,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '匯出圖卡與列印',
    en: 'Export or print a card',
  },
}

export const keepPanel = {
  title: { 'zh-HK': '保留作品', en: 'Keep work' },
  cancel: { 'zh-HK': '取消', en: 'Cancel' },
  restored: { 'zh-HK': '已取回上次保留的作品。', en: 'Restored your work from last time.' },
  scope: { 'zh-HK': "保留虛構情境的排序和選擇。請勿加入真實姓名或對話。", en: "Keeps the sequence and choices for the fictional chat. Leave out real names and conversations." },
}
