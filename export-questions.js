// node tools/export-questions.js  ->  data/questions.json, ready to seed a database
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'js/bank.js'), 'utf8');
const { BANK, NOVEL, CLOZE, COMPREHENSION } = new Function(src + '; return { BANK, NOVEL, CLOZE, COMPREHENSION };')();
const rows = [...BANK, ...NOVEL, ...CLOZE, ...COMPREHENSION].map((q, i) => ({
  id: 'bank-' + String(i + 1).padStart(4, '0'), subject: q.subject, topic: q.topic, text: q.q,
  options: q.options, answerIndex: 0, explanation: q.e, passage: q.passage || null
}));
fs.writeFileSync(path.join(root, 'data/questions.json'), JSON.stringify(rows, null, 1));
console.log(rows.length + ' questions written');
