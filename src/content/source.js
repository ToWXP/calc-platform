// Împarte fișierul unui capitol (src/chapters/NN.md) în titlu, rezumat,
// secțiuni, exerciții și întrebări. Textul secțiunilor e citit de parse.js.
// Rulează și în browser, și la build (vite.config.js).

// Un identificator scurt pentru o întrebare. Se schimbă numai dacă se schimbă
// textul ei, deci progresul la recapitulare rezistă la mutarea întrebărilor.
export function questionId(chapter, text) {
  let h = 2166136261
  for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0
  return `${chapter}-${h.toString(36)}`
}

const headings = (text, mark) =>
  text.split(new RegExp(`^${mark} `, 'm')).slice(1).map(part => {
    const end = part.indexOf('\n')
    return end < 0 ? [part.trim(), ''] : [part.slice(0, end).trim(), part.slice(end + 1).trim()]
  })

const exercises = text =>
  headings(text, '###').map(([title, body]) => {
    const [task, solution = ''] = body.split(/^Rezolvare:\s*$/m)
    return { title, task: task.trim(), solution: solution.trim() }
  })

const questions = (text, chapter) =>
  text.split(/^\? /m).slice(1).map(part => {
    const [q, a = ''] = part.split(/^= /m)
    return { id: questionId(chapter, q.trim()), q: q.trim(), a: a.trim() }
  })

export function splitChapter(source, num) {
  const [, front, body] = source.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const field = name => front.match(new RegExp(`^${name}: (.*)$`, 'm'))?.[1].trim() || ''
  const chapter = {
    num,
    title: field('titlu'),
    summary: field('rezumat'),
    keyTerms: field('termeni').split(' | '),
    sections: [],
    exercises: [],
    questions: [],
  }
  for (const [title, text] of headings(body, '##')) {
    if (title === 'Exerciții') chapter.exercises = exercises(text)
    else if (title === 'Întrebări') chapter.questions = questions(text, num)
    else chapter.sections.push({ title: title.replace(/^\d+\.\s*/, ''), text })
  }
  return chapter
}
