/* SCREENS. All data comes from window.API (api.js). */
(async () => {
'use strict';
const { secondsPerQuestion: SECONDS, comprehensionSeconds: BLOCK, subjects: SUBJECTS, label, short } = CONFIG;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $('#app'), modal = $('#modal'), splash = $('#splash');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick = a => a[Math.random() * a.length | 0];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

let user = await API.getUser();
const TOPICS = await API.getTopics();
let session = null, timer = null, splashTimers = [];

const logo = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#fff"/><path d="M12 17c8-3 14-2 20 3 6-5 12-6 20-3v29c-8-3-14-2-20 3-6-5-12-6-20-3z" fill="#6D28D9"/><path class="tick" d="M21 32l8 8 15-17" fill="none" stroke="#FFC928" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/* a little talking bubble from your padi */
const gist = text => `<div class="gist">${logo}<p>${text}</p></div>`;

/* ---------- shell ---------- */
function shell(exam) {
  document.body.classList.toggle('exam', !!exam);
  $('#topbar').innerHTML = `<div class="bar"><button class="brand" data-home>${logo}<span>SabiPadi${exam ? ' JAMB' : ''}</span></button>${user ? `<div class="who"><b>${exam ? '' : 'How far, '}${esc(user.name.split(' ')[0])}</b>${esc(user.cls)}, ${esc(user.school)}</div>` : ''}</div>`;
  $('[data-home]').onclick = () => leave(home);
  $('#footer').innerHTML = `${exam ? '' : '<b>SabiPadi: your study padi. No dulling.</b><br>'}Demo with practice questions. SabiPadi is not affiliated with JAMB. <button class="link" id="reset">Clear my details</button>`;
  $('#reset').onclick = () => confirmBox('Clear your details?', 'The welcome form will show again.', 'Clear details', async () => { stopTimer(); session = null; await API.clearUser(); user = null; start(); });
}
function view(html, exam) {
  shell(exam); app.innerHTML = html;
  window.scrollTo(0, 0); app.focus({ preventScroll: true });
}
function confirmBox(title, text, yes, onYes, no = 'Keep going') {
  modal.innerHTML = `<div class="dialog stack" role="alertdialog" aria-modal="true" aria-labelledby="dt"><h2 id="dt">${title}</h2><p>${text}</p><div class="row"><button class="btn" id="yes">${yes}</button><button class="btn ghost" id="no">${no}</button></div></div>`;
  modal.hidden = false; $('#no').focus();
  $('#no').onclick = () => modal.hidden = true;
  $('#yes').onclick = () => { modal.hidden = true; onYes(); };
}
function leave(next) {
  const go = () => { stopTimer(); session = null; next(); };
  if (session && !session.finished) confirmBox('Leave this session?', session.mode === 'exam' ? 'Your answers in this examination will be lost.' : 'You wan comot? Your answers for this session go loss.', 'Leave', go);
  else go();
}

/* ---------- loading screen (every visit) + first-time form ---------- */
function start() {
  splashTimers.forEach(clearTimeout);
  const line = pick(['We dey load your questions…','Oya, make we learn small…','Hold on, your padi dey come…','Sharpen your biro, we don nearly ready…']);
  splash.innerHTML = `<div class="logo-anim">${logo}<div>SabiPadi</div><p>${line}</p><span class="load"><i></i></span></div>`;
  splash.className = ''; splash.hidden = false;
  modal.hidden = true;
  if (user) home(); else view('');
  splashTimers = [setTimeout(() => {
    splash.className = 'out';
    splashTimers = [setTimeout(() => { splash.hidden = true; if (!user) onboard(); }, 400)];
  }, 2000)];
}
function onboard() {
  home(true);
  modal.innerHTML = `<form class="dialog" role="dialog" aria-modal="true" aria-labelledby="ot" novalidate>
    <h2 id="ot">Welcome to SabiPadi</h2><p class="muted">Abeg, tell us small thing about you. Three quick things, then you start.</p>
    <label class="field">Name<input type="text" name="name" autocomplete="given-name" maxlength="40" placeholder="Wetin be your name?"></label>
    <label class="field">School<input type="text" name="school" maxlength="60" placeholder="Which school you dey?"></label>
    <fieldset class="field"><legend>Class</legend><div class="chips">${['SS1','SS2','SS3','Jambite'].map(c => `<label class="radio"><input type="radio" name="cls" value="${c}"><span class="chip">${c}</span></label>`).join('')}</div></fieldset>
    <p class="error" role="alert"></p><button class="btn yellow block">Start practising</button></form>`;
  modal.hidden = false;
  const f = $('form', modal); f.elements.name.focus();
  f.onsubmit = async ev => {
    ev.preventDefault();
    const d = new FormData(f), name = (d.get('name') || '').trim(), school = (d.get('school') || '').trim(), cls = d.get('cls');
    if (!name || !school || !cls) { $('.error', f).textContent = !name ? 'Enter your name.' : !school ? 'Enter your school.' : 'Choose your class.'; return; }
    user = await API.saveUser({ name, school, cls }); modal.hidden = true; home();
  };
}

/* ---------- home ---------- */
function home(behindForm) {
  session = null;
  const line = pick(['Wetin your teacher teach today? Type am, make we run am.','No dulling. Small practice every day go make you sabi.','Class don close, but your brain still dey open. Oya!','Who dey practise, dey pass. Na so e be.']);
  const quick = ['Mathematics','English Language','Physics','Chemistry','Biology','Economics','Government','Commerce'];
  view(`<div class="home">
    <section class="book">
      <h1>What did your teacher teach today?</h1>
      <p class="muted">Type the topic and answer questions on it, 40 seconds each.</p>
      <form class="ask" id="ask"><input id="topic" type="text" aria-label="Topic taught in class" placeholder="e.g. Photosynthesis" autocomplete="off" list="topics" maxlength="80"><button class="btn yellow">Practise this topic</button></form>
      <datalist id="topics">${TOPICS.map(t => `<option value="${esc(t.name)}">`).join('')}</datalist>
      <div id="found" aria-live="polite"></div>
      <div class="chips">${['Photosynthesis','Quadratic equations',"Newton's laws of motion",'Demand and supply','Concord','Trade'].map(t => `<button class="chip" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      ${gist(line)}
    </section>
    <div class="side">
      <section class="card path"><h2>Test Yourself</h2><p>Pick up to 5 subjects, then practise them one at a time. <b class="pidgin">Check yourself before exam check you.</b></p><button class="btn" id="goTest">Choose subjects</button></section>
      <section class="card path jamb"><h2>JAMB mock examination</h2><p>Use of English and three other subjects. 180 questions in one sitting, scored out of 400.</p><button class="btn" id="goJamb">Enter JAMB section</button></section>
    </div>
    <section class="card wide"><h3>Jump enter any subject</h3><div class="quick">${quick.map((s, i) => `<button class="q${i % 4}" data-q="${s}"><b>${short(s)}</b><span>Test yourself</span></button>`).join('')}</div></section>
    <section class="card wide"><h3>How e dey work</h3><ol class="steps">
      <li><b>Type or pick</b>Enter the topic from class, or choose a subject.</li>
      <li><b>Beat the clock</b>You get 40 seconds for each question. Sharp sharp!</li>
      <li><b>Learn from am</b>See the correct answer and why, then go again.</li></ol></section>
  </div>`);
  if (behindForm === true) return;
  $('#ask').onsubmit = ev => { ev.preventDefault(); search($('#topic').value); };
  $$('[data-t]').forEach(b => b.onclick = () => search(b.dataset.t));
  $$('[data-q]').forEach(b => b.onclick = () => testHub([b.dataset.q], {}));
  $('#goTest').onclick = () => testSetup([]);
  $('#goJamb').onclick = enterJamb;
}
async function search(text) {
  const box = $('#found');
  if (!text.trim()) { box.innerHTML = `<p class="error">Type the topic first. We no fit guess am.</p>`; $('#topic').focus(); return; }
  const hits = await API.searchTopics(text);
  if (hits.length && (hits[0].score === 100 || (hits.length === 1 && hits[0].score >= 80))) return topicSetup(hits[0].topic);
  const list = hits.length ? hits.map(h => h.topic) : TOPICS;
  box.innerHTML = `<p style="margin-bottom:8px"><b>${hits.length ? 'Which one you mean?' : `E be like say we never get “${esc(text.trim())}” for this demo.`}</b> ${hits.length ? '' : 'Try one of these:'}</p>
    <div class="chips" style="margin-bottom:12px;max-height:170px;overflow:auto">${list.map((t, i) => `<button class="chip" data-i="${i}">${esc(t.name)} (${label(t.subject)})</button>`).join('')}</div>`;
  $$('[data-i]', box).forEach(b => b.onclick = () => topicSetup(list[b.dataset.i]));
}
function countPicker(max) {
  const counts = [5,10,15,20].filter(n => n <= max);
  if (!counts.includes(max) && max < 20) counts.push(max);
  const def = counts.includes(10) ? 10 : counts.at(-1);
  return `<fieldset class="field"><legend>How many questions you wan answer?</legend><div class="chips">${counts.map(n => `<label class="radio"><input type="radio" name="count" value="${n}" ${n === def ? 'checked' : ''}><span class="chip">${n}</span></label>`).join('')}</div></fieldset>`;
}
const chosenCount = () => +$('input[name=count]:checked').value;

async function topicSetup(t) {
  const max = await API.countQuestions(t.subject, t.name);
  view(`<div class="narrow card stack"><span class="source">${label(t.subject)}</span><h2>${esc(t.name)}</h2>
    ${gist('Oya! 40 seconds per question. After each one, we go show you the answer and why.')}
    ${countPicker(max)}
    ${t.name.startsWith('Reading text') ? '<p class="muted">Based on published study guides. Check details against your copy of the book.</p>' : ''}
    <div class="row"><button class="btn yellow" id="go">Start practice</button><button class="btn ghost" id="back">Change topic</button></div></div>`);
  $('#back').onclick = () => home();
  $('#go').onclick = async () => {
    const count = chosenCount(); $('#go').disabled = true;
    run({ mode: 'practice', title: t.name, qs: await API.getPractice({ subject: t.subject, topic: t.name, count }), again: () => topicSetup(t), exit: () => home() });
  };
}

/* ---------- Test Yourself ---------- */
function testSetup(selected) {
  view(`<div class="stack"><h2>Choose your subjects</h2>${gist('Pick up to 5. We go run them one by one, no mix-up.')}
    <div class="subjects">${SUBJECTS.map(s => `<button class="subject" data-s="${s}">${label(s)}</button>`).join('')}</div>
    <div class="row between dock"><p id="n" aria-live="polite"></p><button class="btn yellow" id="go">Continue</button></div></div>`);
  const sync = () => {
    $$('[data-s]').forEach(b => { const on = selected.includes(b.dataset.s); b.setAttribute('aria-pressed', on); b.disabled = !on && selected.length === 5; });
    $('#n').textContent = `${selected.length} of 5 selected`; $('#go').disabled = !selected.length;
  };
  $$('[data-s]').forEach(b => b.onclick = () => { const s = b.dataset.s; selected = selected.includes(s) ? selected.filter(x => x !== s) : [...selected, s]; sync(); });
  $('#go').onclick = () => testHub(selected, {});
  sync();
}
function testHub(selected, results, current) {
  current = current || selected.find(s => !results[s]) || selected[0];
  view(`<div class="narrow card stack"><h2>One subject at a time</h2>
    <div class="subjects">${selected.map(s => `<button class="subject" data-s="${s}" aria-pressed="${s === current}">${label(s)}<small>${results[s] || 'Not done yet'}</small></button>`).join('')}</div>
    ${countPicker(20)}
    <div class="row"><button class="btn yellow" id="go">Start ${label(current)}</button><button class="btn ghost" id="edit">Change subjects</button></div></div>`);
  $$('[data-s]').forEach(b => b.onclick = () => testHub(selected, results, b.dataset.s));
  $('#edit').onclick = () => testSetup(selected);
  $('#go').onclick = async () => {
    const count = chosenCount(); $('#go').disabled = true;
    run({ mode: 'practice', title: label(current), qs: await API.getPractice({ subject: current, count }),
      onFinish: (right, total) => results[current] = `${right} of ${total} correct`,
      exit: () => testHub(selected, results), exitLabel: 'Back to my subjects' });
  };
}

/* ---------- JAMB setup (no playful language here) ---------- */
function enterJamb() {
  const veil = $('#veil');
  veil.textContent = 'Entering the examination section';
  veil.hidden = false;
  veil.style.animation = 'none'; void veil.offsetWidth; veil.style.animation = '';
  setTimeout(() => jambSetup([]), 420);
  setTimeout(() => veil.hidden = true, 1350);
}
function jambSetup(others) {
  view(`<div class="stack"><h2>Select your subjects</h2><p class="muted">Use of English is compulsory. Select three of the other ${SUBJECTS.length - 1} subjects.</p>
    <div class="subjects">${SUBJECTS.map((s, i) => `<button class="subject" data-s="${s}">${i ? label(s) : 'Use of English'}<small>${i ? '40' : '60'} questions${i ? '' : ', compulsory'}</small></button>`).join('')}</div>
    <div class="row between dock"><p id="n" aria-live="polite"></p><button class="btn yellow" id="go">Continue</button></div>
    <div class="card"><h3>Examination rules</h3><ul class="rules">
      <li>180 questions taken in one continuous sitting.</li><li>40 seconds for each question. You cannot return to an earlier question.</li>
      <li>The comprehension passage comes last in Use of English, with 3 minutes 30 seconds for the passage and its questions.</li>
      <li>Use of English includes 10 questions on <i>Wounds to Wings</i> by Samuel Adekoya.</li>
      <li>Answers and explanations are shown only after the whole examination.</li></ul></div></div>`, true);
  const sync = () => {
    $$('[data-s]').forEach((b, i) => { const on = !i || others.includes(b.dataset.s); b.setAttribute('aria-pressed', on); b.disabled = !i || (!on && others.length === 3); });
    $('#n').textContent = `${others.length + 1} of 4 subjects selected`; $('#go').disabled = others.length !== 3;
  };
  $$('[data-s]').forEach(b => b.onclick = () => { const s = b.dataset.s; others = others.includes(s) ? others.filter(x => x !== s) : [...others, s]; sync(); });
  $('#go').onclick = () => jambTarget(others);
  sync();
}
function jambTarget(others) {
  view(`<form class="narrow card stack target" novalidate><label><h2>What score out of 400 do you intend to get?</h2><input id="t" type="number" inputmode="numeric" min="1" max="400"></label>
    <p class="error" role="alert"></p>
    <p>Subjects: Use of English, ${others.map(label).join(', ')}. The timer starts as soon as you begin.</p>
    <div class="row"><button class="btn yellow" id="begin">Begin examination</button><button type="button" class="btn ghost" id="back">Back</button></div></form>`, true);
  $('#t').focus();
  $('#back').onclick = () => jambSetup(others);
  $('form').onsubmit = async ev => {
    ev.preventDefault();
    const v = Number($('#t').value);
    if (!Number.isInteger(v) || v < 1 || v > 400) { $('.error').textContent = 'Enter a whole number from 1 to 400.'; return; }
    $('#begin').disabled = true;
    run({ mode: 'exam', target: v, subjects: [CONFIG.english, ...others], qs: await API.getMockPaper(others) });
  };
}

/* ---------- quiz engine ---------- */
const TEACHER = [
  'Your teacher don teach this one for class. Check your note.',
  'This solution has been taught by your teacher in class.',
  'Remember: your teacher don explain part of this during the lesson.',
  'You don see this one before. Your teacher covered it in class.',
  'Think back to class. Your teacher showed you the idea behind this answer.',
  'This one comes from your lesson. Your teacher don waka you through am.'
];
const PRAISE = ['Correct! You dey try well well.','Correct! Sharp person.','Correct! You sabi this thing.','Correct! Keep am up.','Correct! Oshey!'];
const COMFORT = ['E miss small. No wahala, read why.','Not this one. You go get the next.','Ah, e slip. Now you don know am.','No shaking. Check the reason below.'];
const HYPE = ['Oya, think am well.','Read am well before you pick.','You fit do this one.','Take am easy, but no sleep o.'];

function run(cfg) {
  stopTimer();
  session = { ...cfg, i: 0, finished: false, deadline: 0, lastTeacher: -1, state: cfg.qs.map(() => ({ chosen: null, done: false })) };
  showQuestion();
}
function stopTimer() { clearInterval(timer); timer = null; }
function startTimer(seconds) {
  stopTimer();
  session.total = seconds; session.deadline = Date.now() + seconds * 1000;
  timer = setInterval(tick, 200);
}
function tick() {
  const left = Math.max(0, (session.deadline - Date.now()) / 1000), s = Math.ceil(left);
  const c = $('#clock'), m = $('#meter');
  if (c) {
    c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    const low = left <= (session.total > 60 ? 30 : 10);
    c.classList.toggle('low', low); m.classList.toggle('low', low);
    m.firstChild.style.transform = `scaleX(${left / session.total})`;
    const h = $('#hype');
    if (h && low && session.mode === 'practice' && !session.state[session.i].done) h.textContent = 'Time dey go! Sharp sharp!';
  }
  if (left <= 0) timeUp();
}
function timeUp() {
  stopTimer();
  const { qs, state } = session;
  if (session.mode === 'practice') return answer(null);
  if (qs[session.i].timedBlock) {
    qs.forEach((x, i) => { if (x.timedBlock) state[i].done = true; });
    while (qs[session.i + 1]?.timedBlock) session.i++;
  }
  advance();
}
const optionsHtml = q => `<div class="options">${q.options.map((o, i) => `<button class="opt" data-o="${i}"><b>${'ABCD'[i]}</b><span>${esc(o)}</span></button>`).join('')}</div>`;
const passageHtml = q => q.passage ? `<div class="passage" tabindex="0"><h3>${q.passageTitle}</h3><p style="margin-top:8px">${esc(q.passage)}</p></div>` : '';

function showQuestion() {
  const s = session, q = s.qs[s.i], exam = s.mode === 'exam';
  let head, side = '', tabs = '';
  if (exam) {
    const idx = s.qs.map((x, i) => i).filter(i => s.qs[i].subject === q.subject), at = idx.indexOf(s.i), now = s.subjects.indexOf(q.subject);
    tabs = `<div class="tabs">${s.subjects.map((x, i) => `<div class="tab ${i === now ? 'now' : i < now ? 'done' : ''}" title="${label(x)}">${short(x)}</div>`).join('')}</div>`;
    head = `<div><h3>${q.subject === CONFIG.english ? 'Use of English' : label(q.subject)}</h3><span class="muted">Question ${at + 1} of ${idx.length}</span></div>`;
    side = `<aside class="card stack"><h3>Question palette</h3><div class="navgrid">${idx.map((g, i) => `<span class="${s.state[g].done ? (s.state[g].chosen !== null ? 'a' : 's') : ''} ${i === at ? 'c' : ''}">${i + 1}</span>`).join('')}</div>
      <p class="muted" style="font-size:.85rem">Dark: answered. Grey: not answered.</p><button class="btn ghost block" id="submit">Submit examination</button></aside>`;
  } else {
    head = `<div><h3>${esc(s.title)}</h3><span class="muted">Question ${s.i + 1} of ${s.qs.length}</span></div>`;
  }
  const blockStart = q.timedBlock && !s.qs[s.i - 1]?.timedBlock;
  view(`${tabs}<div class="${exam ? 'exam-grid' : 'narrow'}"><section>
      <div class="quizhead">${head}<div class="clock" id="clock" role="timer" aria-label="Time left"></div></div>
      <div class="meter" id="meter"><i></i></div>
      ${q.timedBlock ? `<p style="margin-bottom:10px"><b>Comprehension: 3 minutes 30 seconds for the passage and all its questions.</b></p>` : ''}
      ${passageHtml(q)}
      <div class="card">${exam ? '' : `<div class="row between"><span class="source ${q.source === 'Question bank' ? '' : 'fresh'}">${q.source}</span><span class="hype" id="hype">${pick(HYPE)}</span></div>`}
        <p class="qtext">${esc(q.text)}</p>${optionsHtml(q)}
        <div id="after" aria-live="polite"></div>
        <div class="row between" style="margin-top:14px">${exam ? `<span></span><button class="btn yellow" id="next">${s.i === s.qs.length - 1 ? 'Finish examination' : 'Next question'}</button>` : `<button class="link" id="quit">End practice</button>`}</div>
      </div></section>${side}</div>`, exam);
  $$('[data-o]').forEach(b => b.onclick = () => {
    if (!exam) return answer(+b.dataset.o);
    s.state[s.i].chosen = +b.dataset.o;
    $$('[data-o]').forEach(x => { x.classList.toggle('chosen', x === b); x.setAttribute('aria-pressed', x === b); });
  });
  if (exam) {
    $('#next').onclick = advance;
    $('#submit').onclick = () => {
      const unanswered = s.state.filter(x => x.chosen === null).length;
      confirmBox('Submit the examination now?', `${unanswered} of ${s.qs.length} questions are unanswered. They will be marked wrong.`, 'Submit', () => { if (session === s && !s.finished) finishExam(); });
    };
  } else $('#quit').onclick = () => leave(s.exit);
  if (!q.timedBlock || blockStart) startTimer(q.timedBlock ? BLOCK : SECONDS);
  tick();
}

/* practice: lock the answer, then reveal */
async function answer(choice) {
  const s = session, st = s.state[s.i], q = s.qs[s.i];
  if (st.done) return;
  stopTimer(); st.done = true; st.chosen = choice;
  $$('[data-o]').forEach(b => b.disabled = true);
  const r = await API.checkAnswer(q.id, choice);
  if (session !== s) return;
  st.result = r;
  $$('[data-o]').forEach((b, i) => {
    if (i === r.answerIndex) { b.classList.add('right'); b.insertAdjacentHTML('beforeend', '<em>✓ Correct</em>'); }
    else if (i === choice) { b.classList.add('wrong'); b.insertAdjacentHTML('beforeend', '<em>✕ Yours</em>'); }
  });
  let t; do t = Math.random() * TEACHER.length | 0; while (t === s.lastTeacher);
  s.lastTeacher = t;
  const headline = choice === null ? 'Time don finish!' : r.correct ? pick(PRAISE) : pick(COMFORT);
  $('#hype').textContent = '';
  $('#after').innerHTML = `<div class="reveal ${r.correct ? 'good' : ''}"><h3>${headline}</h3><p style="margin-top:6px">The answer is <b>${'ABCD'[r.answerIndex]}. ${esc(q.options[r.answerIndex])}</b></p><p>${esc(r.explanation)}</p><p class="teacher">${TEACHER[t]}</p></div>
    <button class="btn yellow block" id="next" style="margin-top:12px">${s.i === s.qs.length - 1 ? 'See my score' : 'Next question'}</button>`;
  $('#next').onclick = advance;
  $('#next').focus({ preventScroll: true });
  $('#after').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function advance() {
  const s = session, q = s.qs[s.i], next = s.qs[s.i + 1];
  s.state[s.i].done = true;
  if (!(q.timedBlock && next?.timedBlock)) stopTimer();
  if (next) { s.i++; showQuestion(); }
  else { stopTimer(); modal.hidden = true; s.mode === 'exam' ? finishExam() : practiceResults(); }
}
function reviewHtml(q, i, chosen, answerIndex, explanation) {
  const ok = chosen === answerIndex;
  return `<div class="review ${ok ? 'hit' : 'miss'}"><p><b>${i + 1}. ${esc(q.text)}</b></p>
    <p class="${ok ? 'ok' : 'no'}">${chosen === null ? 'Not answered' : `${ok ? 'Correct' : 'Your answer'}: ${esc(q.options[chosen])}`}</p>
    ${ok ? '' : `<p>Correct answer: <b>${esc(q.options[answerIndex])}</b></p>`}<p class="muted">${esc(explanation)}</p></div>`;
}
function practiceResults() {
  const s = session; s.finished = true;
  const right = s.state.filter(x => x.result?.correct).length, total = s.qs.length, pct = Math.round(100 * right / total);
  s.onFinish?.(right, total);
  view(`<div class="narrow stack"><div class="card stack"><h2>${pct >= 70 ? 'Correct! You sabi this thing.' : pct >= 40 ? 'You dey try. Small push remain.' : 'No shaking. Practice go help.'}</h2>
    <div class="stats"><div class="stat good"><b>${right}</b>correct</div><div class="stat bad"><b>${total - right}</b>missed</div><div class="stat"><b>${pct}%</b>score</div></div>
    ${gist(pct >= 70 ? 'Na you biko! Try another topic make the streak continue.' : 'Read the answers below, then run am again. E go enter.')}
    <div class="row">${s.again ? '<button class="btn yellow" id="again">Practise this topic again</button>' : ''}<button class="btn ${s.again ? 'ghost' : 'yellow'}" id="exit">${s.exitLabel || 'Back to home'}</button></div></div>
    <div class="card"><h3>Your answers</h3>${s.qs.map((q, i) => reviewHtml(q, i, s.state[i].chosen, s.state[i].result.answerIndex, s.state[i].result.explanation)).join('')}</div></div>`);
  if (s.again) $('#again').onclick = s.again;
  $('#exit').onclick = s.exit;
}

/* ---------- JAMB results ---------- */
const HUES = ['#6D28D9', '#0B7A75', '#C2410C', '#BE185D'];
const subjName = s => s === CONFIG.english ? 'Use of English' : label(s);
async function finishExam() {
  const s = session; stopTimer(); s.finished = true; modal.hidden = true;
  const answers = {};
  s.qs.forEach((q, i) => { if (s.state[i].chosen !== null) answers[q.id] = s.state[i].chosen; });
  s.result = await API.submitMock(s.qs, answers);
  results(true);
}
function chart(rows) {
  const y = v => 190 - v * 1.65;
  return `<svg class="chart" viewBox="0 0 360 222" role="img" aria-label="Score out of 100 by subject: ${rows.map(r => `${subjName(r.subject)} ${r.score}`).join(', ')}">
    ${[0,25,50,75,100].map(v => `<line x1="28" x2="356" y1="${y(v)}" y2="${y(v)}" stroke="${v === 50 ? '#575166' : '#E4DCF6'}" ${v === 50 ? 'stroke-dasharray="4 4"' : ''}/><text x="23" y="${y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`).join('')}
    ${rows.map((r, i) => { const x = 44 + i * 80; return `<rect x="${x}" y="${y(100)}" width="52" height="165" rx="8" fill="${HUES[i]}" opacity=".09"/><rect class="grow" x="${x}" y="${y(r.score)}" width="52" height="${r.score * 1.65}" rx="${Math.min(8, r.score)}" fill="${HUES[i]}"/><text x="${x + 26}" y="${Math.max(12, y(r.score) - 6)}" text-anchor="middle" font-size="14" font-weight="850" style="fill:${HUES[i]}">${r.score}</text><text x="${x + 26}" y="210" text-anchor="middle" font-size="11" font-weight="700">${short(r.subject)}</text>`; }).join('')}</svg>`;
}
function results(first) {
  const s = session, { total, subjects: rows } = s.result;
  const grade = total >= 300 ? 'Excellent' : total >= 250 ? 'Very good' : total >= 200 ? 'Good' : total >= 150 ? 'Fair' : 'Needs more preparation';
  const best = rows.reduce((a, b) => b.score > a.score ? b : a), weak = rows.reduce((a, b) => b.score < a.score ? b : a);
  const strong = [], improve = [];
  rows.forEach(r => Object.entries(r.topics).forEach(([name, t]) => {
    if (t.count < 2) return;
    const tag = `${name.replace('Reading text: ', '')} (${t.right}/${t.count})`, share = t.right / t.count;
    if (share >= .7) strong.push(tag); else if (share < .4) improve.push({ tag, share });
  }));
  improve.sort((a, b) => a.share - b.share);
  const gap = s.target - total;
  const para = `${esc(user.name.split(' ')[0])}, you completed the mock and now know where you stand. ${gap <= 0 ? `You met your target of ${s.target}. Keep practising so the result holds on examination day.` : `You are ${gap} mark${gap === 1 ? '' : 's'} from your target of ${s.target}.`} ${total === 0 ? 'Begin with one subject, review each explanation, then sit the mock again.' : best.score === weak.score ? 'Review the questions you missed, then sit the mock again.' : `${subjName(best.subject)} is your strongest subject. Give your next study sessions to ${subjName(weak.subject)}, where steady revision can raise your total.`}`;
  view(`<div class="stack result">
    <section class="hero">
      <div class="ring" style="--p:${total / 4}"><div><strong id="total">${total}</strong><span>out of 400</span></div></div>
      <div class="herotext"><h2>Examination results</h2><p class="grade">${grade}</p>
        <div class="goal"><i style="width:${Math.min(100, total / s.target * 100)}%"></i></div>
        <p>${gap <= 0 ? `Target of ${s.target} reached.` : `${total} of your target ${s.target}. ${gap} to go.`}</p></div>
    </section>
    <section class="scorecards">${rows.map((r, i) => `<div class="sc" style="--h:${HUES[i]}"><h3>${subjName(r.subject)}</h3><p><strong>${r.score}</strong>/100</p><div class="goal"><i style="width:${r.score}%"></i></div><span>${r.right} of ${r.count} correct${r === best && r.score > 0 ? '<em>★ Best subject</em>' : ''}</span></div>`).join('')}</section>
    <div class="two">
      <section class="card"><h3>Performance chart</h3>${chart(rows)}<p class="muted small">Score out of 100. The dashed line marks 50.</p></section>
      <div class="stack">
        <section class="card well"><h3>Where you did well</h3><div>${strong.length ? strong.map(x => `<span class="tag">✓ ${esc(x)}</span>`).join('') : '<p>No topic reached 70% this time. The review shows where to start.</p>'}</div></section>
        ${improve.length ? `<section class="card work"><h3>Revise these next</h3><div>${improve.slice(0, 6).map(x => `<span class="tag">${esc(x.tag)}</span>`).join('')}</div></section>` : ''}
        <section class="card word"><h3>A word for you</h3><p>${para}</p></section>
      </div></div>
    <div class="row"><button class="btn yellow" id="review">Review answers and explanations</button><button class="btn ghost" id="done">Return to home</button></div></div>`, true);
  $('#review').onclick = () => review(rows[0].subject, false);
  $('#done').onclick = () => { session = null; home(); };
  if (first === true && !still && total) {
    const el = $('#total'), ring = $('.ring'), t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 900)), v = Math.round(total * (1 - (1 - k) ** 3));
      el.textContent = v; ring.style.setProperty('--p', v / 4);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
}
function review(subject, missedOnly) {
  const { subjects: rows, review: all } = session.result;
  const set = all.filter(q => q.subject === subject);
  let lastPassage = null;
  const body = set.map((q, i) => {
    if (missedOnly && q.chosen === q.answerIndex) return '';
    const p = q.passage && q.passage !== lastPassage ? passageHtml(q) : '';
    if (q.passage) lastPassage = q.passage;
    return p + reviewHtml(q, i, q.chosen, q.answerIndex, q.explanation);
  }).join('');
  view(`<div class="narrow stack"><div class="row between"><h2>Answer review</h2><button class="btn ghost" id="back">Back to results</button></div>
    <div class="chips">${rows.map(r => `<button class="chip ${r.subject === subject ? 'on' : ''}" data-s="${r.subject}">${subjName(r.subject)}</button>`).join('')}</div>
    <label class="row"><input type="checkbox" id="missed" ${missedOnly ? 'checked' : ''}> Show only questions I missed</label>
    <div class="card">${body || '<p>You missed nothing in this subject.</p>'}</div></div>`, true);
  $('#back').onclick = () => results();
  $$('[data-s]').forEach(b => b.onclick = () => review(b.dataset.s, missedOnly));
  $('#missed').onchange = e => review(subject, e.target.checked);
}

document.addEventListener('keydown', e => {
  if (!session || session.finished || !modal.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  const i = 'abcd'.indexOf(e.key.toLowerCase());
  if (e.key.length === 1 && i >= 0) $$('[data-o]')[i]?.click();
  else if (e.key.toLowerCase() === 'n') $('#next')?.click();
});

start();
})();
