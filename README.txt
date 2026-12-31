SabiPadi frontend (HTML, CSS, JavaScript)

Run it: unzip, then double-click index.html (or sabipadi.html, the same site in one file).
Put it online: upload index.html, css/ and js/ to any static web host.

  index.html          page shell
  css/styles.css      colours and layout
  css/fonts.css       Inter font, embedded
  js/config.js        timings, subjects, paper structure
  js/bank.js          written questions
  js/gen.js           Maths, Physics, Chemistry question generators
  js/api.js           data layer  <- backend developer starts here (see API.md)
  js/app.js           screens, timers
  data/questions.json seed data for a database
  tools/, build.py    optional helper scripts

The loading animation plays on every visit. The form shows only the first time.
