/* DATA LAYER. The screens (app.js) only talk to window.API.
   Every method is async, so each body can be swapped for a fetch() call. See API.md.
   In this demo the answer key lives here, in memory, standing in for the server. */
window.API = (() => {
  const USER_KEY = 'sabipadi.user';
  const NOVEL_TOPIC = NOVEL[0].topic;
  const keys = new Map();          // question id -> { answerIndex, explanation }
  let serial = 0;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* Turn a bank row (correct option first) into a public question without its answer */
  function publish(row) {
    const order = shuffle([0,1,2,3]), id = 'q' + (++serial);
    keys.set(id, { answerIndex: order.indexOf(0), explanation: row.e });
    return { id, subject: row.subject, topic: row.topic, text: row.q, options: order.map(i => row.options[i]), source: row.source,
             passage: row.passage || null, passageTitle: row.passageTitle || null, timedBlock: !!row.timedBlock };
  }
  function generated(gens, n, seen) {
    const out = [];
    if (!gens.length) return out;
    const makers = shuffle(gens.flatMap(g => g.makers.map(m => ({ g, m }))));
    for (let i = 0; out.length < n && i < n * 25; i++) {
      const { g, m } = makers[i % makers.length];
      const [q, a, b, c, d, e] = m();
      if (seen.has(q) || new Set([a,b,c,d]).size < 4) continue;
      seen.add(q);
      out.push({ subject: g.subject, topic: g.topic, q, options: [a,b,c,d], e, source: 'Freshly generated' });
    }
    return out;
  }
  function rows(n, subject, topic) {
    const match = x => x.subject === subject && (!topic || x.topic === topic);
    const stored = shuffle((topic === NOVEL_TOPIC ? NOVEL : BANK).filter(match));
    const gens = GEN.filter(match), half = Math.ceil(n / 2);
    const made = generated(gens, gens.length ? Math.max(half, n - stored.length) : 0, new Set(stored.map(q => q.q)));
    return shuffle(stored.slice(0, n - Math.min(made.length, half)).concat(made).slice(0, n));
  }

  function topicList() {
    const map = new Map();
    const put = (subject, name, aliases = []) => map.has(subject + name) || map.set(subject + name, { subject, name, aliases });
    BANK.forEach(q => put(q.subject, q.topic, q.aliases));
    GEN.forEach(g => put(g.subject, g.topic, g.aliases));
    put('English Language', NOVEL_TOPIC, ['wounds to wings','novel','jamb novel','reading text']);
    return [...map.values()];
  }
  const clean = s => s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  function near(a, b) {
    if (a === b) return true;
    if (a.length < 4 || b.length < 4) return false;
    if (a.length > 4 && b.length > 4 && (a.startsWith(b) || b.startsWith(a))) return true;
    const limit = Math.min(a.length, b.length) > 6 ? 2 : 1;
    if (Math.abs(a.length - b.length) > limit) return false;
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j-1] + 1, row[j] + 1, row[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      row = next;
    }
    return row[b.length] <= limit;
  }
  const STOP = new Set(['the','of','and','in','a','an','to','on','law','laws','theory','introduction','topic','types']);

  return {
    async getUser() { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; } },
    async saveUser(user) { try { localStorage.setItem(USER_KEY, JSON.stringify(user)); } catch {} return user; },
    async clearUser() { try { localStorage.removeItem(USER_KEY); } catch {} },

    async getTopics() { return topicList(); },
    async searchTopics(text) {
      const t = clean(text), words = t.split(' ').filter(w => w && !STOP.has(w));
      if (!t) return [];
      return topicList().map(topic => {
        let score = 0;
        [topic.name, ...topic.aliases].map(clean).forEach(n => {
          if (n === t) { score = 100; return; }
          const nw = n.split(' ').filter(w => !STOP.has(w));
          const hit = words.filter(w => nw.some(x => near(w, x))).length;
          if (hit) score = Math.max(score, 80 * hit / Math.max(words.length, nw.length) + 10 * hit / words.length);
        });
        return { topic, score };
      }).filter(x => x.score >= 40).sort((a, b) => b.score - a.score).slice(0, 4);
    },

    async countQuestions(subject, topic) { return rows(40, subject, topic).length; },
    async getPractice({ subject, topic, count }) { return rows(count, subject, topic).map(publish); },
    async checkAnswer(questionId, choiceIndex) {
      const k = keys.get(questionId);
      return { correct: choiceIndex === k.answerIndex, answerIndex: k.answerIndex, explanation: k.explanation };
    },

    async getMockPaper(others) {
      const { english, englishPaper: p, jambCounts } = CONFIG;
      const bank = BANK.filter(q => q.subject === english);
      const oral = shuffle(bank.filter(q => q.topic === 'Oral English')).slice(0, p.oral);
      const lexis = shuffle(bank.filter(q => q.topic !== 'Oral English')).slice(0, p.lexis);
      const eng = shuffle([...lexis, ...oral, ...shuffle(NOVEL).slice(0, p.novel)]).concat(CLOZE, COMPREHENSION);
      return eng.concat(...others.map(s => rows(jambCounts.other, s))).map(publish);
    },
    /* answers: { questionId: choiceIndex }. Scores and returns the review. */
    async submitMock(questions, answers) {
      const review = questions.map(q => ({ ...q, ...keys.get(q.id), chosen: answers[q.id] ?? null }));
      const subjects = [...new Set(questions.map(q => q.subject))].map(subject => {
        const set = review.filter(q => q.subject === subject), right = set.filter(q => q.chosen === q.answerIndex).length;
        const topics = {};
        set.forEach(q => { (topics[q.topic] ||= { right: 0, count: 0 }).count++; if (q.chosen === q.answerIndex) topics[q.topic].right++; });
        return { subject, right, count: set.length, score: Math.round(100 * right / set.length), topics };
      });
      return { total: subjects.reduce((a, s) => a + s.score, 0), subjects, review };
    }
  };
})();
