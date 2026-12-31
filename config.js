/* Shared settings. A backend can serve these later. */
window.CONFIG = {
  secondsPerQuestion: 40,
  comprehensionSeconds: 210,
  english: 'English Language',
  subjects: ['English Language','Mathematics','Physics','Chemistry','Biology','Agricultural Science','Economics','Commerce','Accounting','Government','Geography','Literature','CRS','IRS'],
  jambCounts: { english: 60, other: 40 },
  englishPaper: { lexis: 25, oral: 10, novel: 10 },  // plus 10 cloze and 5 comprehension
  label: s => ({ Literature: 'Literature in English', CRS: 'Christian Religious Studies', IRS: 'Islamic Studies', Accounting: 'Principles of Accounts' }[s] || s),
  short: s => ({ 'English Language': 'English', Mathematics: 'Maths', 'Agricultural Science': 'Agric', Accounting: 'Accounts', Government: 'Govt', Literature: 'Literature', Geography: 'Geography' }[s] || s)
};
