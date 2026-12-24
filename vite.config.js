import { readFileSync, readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { splitChapter } from './src/content/source.js'

// Cuprinsul (titluri, rezumate, identificatorii întrebărilor) intră în pagina
// inițială ca modulul "virtual:cuprins". Textul capitolelor se încarcă separat.
function contents() {
  const dir = new URL('./src/chapters/', import.meta.url)
  return {
    name: 'uso-cuprins',
    resolveId: id => (id === 'virtual:cuprins' ? '\0cuprins' : null),
    load(id) {
      if (id !== '\0cuprins') return null
      const list = readdirSync(dir).filter(f => /^\d+\.md$/.test(f)).sort().map((file, num) => {
        const ch = splitChapter(readFileSync(new URL(file, dir), 'utf8'), num)
        return {
          title: ch.title,
          summary: ch.summary,
          sections: ch.sections.map(s => s.title),
          exercises: ch.exercises.length,
          questions: ch.questions.map(q => q.id),
        }
      })
      return `export default ${JSON.stringify(list)}`
    },
    handleHotUpdate({ file, server }) {
      if (!file.endsWith('.md')) return
      const mod = server.moduleGraph.getModuleById('\0cuprins')
      if (mod) server.moduleGraph.invalidateModule(mod)
      server.ws.send({ type: 'full-reload' })
    },
  }
}

export default defineConfig({
  plugins: [react(), contents()],
  base: '/calc-platform/',  // ← numele exact al repo-ului
})
