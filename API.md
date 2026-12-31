# Backend handover

The screens (`js/app.js`) never read the question bank. They call `window.API` (`js/api.js`).
To connect a server, replace each method body with a request. Keep the shapes below.

| Method | Suggested endpoint | Returns |
|---|---|---|
| `getUser()` / `saveUser(user)` / `clearUser()` | `GET` / `PUT` / `DELETE /me` | `{ name, school, cls }` or `null`; `cls` is SS1, SS2, SS3 or Jambite |
| `getTopics()` | `GET /topics` | `[{ subject, name, aliases[] }]` |
| `searchTopics(text)` | `GET /topics/search?q=` | `[{ topic, score }]`, best first, score 0 to 100 |
| `countQuestions(subject, topic)` | `GET /questions/count` | number |
| `getPractice({ subject, topic?, count })` | `POST /practice` | `Question[]` |
| `checkAnswer(questionId, choiceIndex)` | `POST /practice/answers` | `{ correct, answerIndex, explanation }`; `choiceIndex` is `null` on time-out |
| `getMockPaper(otherSubjects)` | `POST /mocks` | `Question[]` in exam order, English first |
| `submitMock(questions, answers)` | `POST /mocks/{id}/submit` | see below. Send only ids and `answers` |

`Question = { id, subject, topic, text, options[4], source, passage, passageTitle, timedBlock }`

Questions never include the answer. Keep it that way on the server.

`submitMock` returns
`{ total, subjects: [{ subject, right, count, score, topics: { name: { right, count } } }], review: [Question & { chosen, answerIndex, explanation }] }`

## Still to do on the server
- Accounts and authentication (the demo stores three fields in the browser).
- A mock id, and server-side timing, so a reload or a changed clock cannot extend an exam.
- Saving progress.
- Question generation for any typed topic. `js/gen.js` only covers some Maths, Physics and Chemistry topics.
- In the demo the bank and answer key are in the page, so anyone can read them. Moving them to the server fixes this.

## Seed data
`data/questions.json` holds the written questions. `answerIndex` is 0 there; shuffle options when serving.
Settings such as timings and subject names are in `js/config.js`.
