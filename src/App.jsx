import { useState, useEffect, useCallback } from 'react'
import { chapters } from './chaptersData'
import styles from './App.module.css'

// ─── Content Renderer ───────────────────────────────────────────────────────

function renderContent(content) {
  const lines = content.split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    // Table: lines starting with |
    if (line.trim().startsWith('|')) {
      const tableLines = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i])
        i++
      }
      const rows = tableLines.filter(l => !l.match(/^\s*\|[-| :]+\|\s*$/))
      if (rows.length > 0) {
        elements.push(
          <div key={`t${i}`} className={styles.tableWrap}>
            <table className={styles.table}>
              <tbody>
                {rows.map((row, ri) => {
                  const cells = row.split('|').slice(1, -1)
                  return (
                    <tr key={ri} className={ri === 0 ? styles.tableHead : ''}>
                      {cells.map((cell, ci) =>
                        ri === 0
                          ? <th key={ci}>{cell.trim()}</th>
                          : <td key={ci}>{cell.trim()}</td>
                      )}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )
      }
      continue
    }

    // Code block: 2+ spaces indent (but not bullet)
    if (line.match(/^ {2,}/) && line.trim().length > 0 && !line.trim().startsWith('•')) {
      const codeLines = []
      while (i < lines.length && (lines[i].match(/^ {2,}/) || (lines[i].trim() === '' && codeLines.length > 0))) {
        codeLines.push(lines[i])
        i++
      }
      while (codeLines.length > 0 && codeLines[codeLines.length - 1].trim() === '') codeLines.pop()
      if (codeLines.length > 0) {
        elements.push(
          <pre key={`c${i}`} className={styles.codeBlock}>
            {codeLines.join('\n')}
          </pre>
        )
      }
      continue
    }

    // Non-empty line
    if (line.trim().length > 0) {
      const isBullet = line.trim().startsWith('•')
      elements.push(
        <p key={`p${i}`} className={isBullet ? styles.bullet : styles.para}>
          {line.trim()}
        </p>
      )
    }
    i++
  }

  return elements
}

// ─── Section Block ───────────────────────────────────────────────────────────

function SectionBlock({ section, index }) {
  const [open, setOpen] = useState(index === 0)
  return (
    <div className={`${styles.section} ${open ? styles.sectionOpen : ''}`}>
      <button className={styles.sectionBtn} onClick={() => setOpen(o => !o)}>
        <span className={styles.sectionTitle}>{section.title}</span>
        <span className={styles.sectionChevron}>{open ? '▼' : '▶'}</span>
      </button>
      {open && (
        <div className={styles.sectionBody}>
          {renderContent(section.content)}
        </div>
      )}
    </div>
  )
}

// ─── Chapter Card ────────────────────────────────────────────────────────────

function ChapterCard({ chapter, onClick }) {
  return (
    <button
      className={styles.card}
      style={{ '--col': chapter.color }}
      onClick={() => onClick(chapter)}
    >
      <span className={styles.cardIcon}>{chapter.icon}</span>
      <div className={styles.cardBody}>
        <span className={styles.cardNum}>Capitol {chapter.num}</span>
        <span className={styles.cardTitle}>{chapter.label}</span>
        <span className={styles.cardSummary}>{chapter.summary}</span>
      </div>
      <span className={styles.cardArrow}>→</span>
    </button>
  )
}

// ─── Chapter Detail ──────────────────────────────────────────────────────────

function ChapterDetail({ chapter, onBack }) {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [chapter])

  return (
    <div className={styles.detail}>
      <button className={styles.backBtn} onClick={onBack}>
        ← Înapoi
      </button>

      <div className={styles.detailHero} style={{ '--col': chapter.color }}>
        <div className={styles.detailEmoji}>{chapter.icon}</div>
        <div className={styles.detailMeta}>
          <span className={styles.detailCap}>Capitolul {chapter.num}</span>
          <h1 className={styles.detailTitle}>{chapter.label}</h1>
          <p className={styles.detailSummary}>{chapter.summary}</p>
        </div>
      </div>

      <div className={styles.detailContent}>
        <h2 className={styles.blockHeading}>📖 Conținut</h2>
        {chapter.sections.map((s, i) => (
          <SectionBlock key={i} section={s} index={i} />
        ))}

        <h2 className={styles.blockHeading} style={{ marginTop: '2rem' }}>🔑 Termeni cheie</h2>
        <div className={styles.terms}>
          {chapter.keyTerms.map((t, i) => (
            <span key={i} className={styles.term} style={{ '--col': chapter.color }}>{t}</span>
          ))}
        </div>
      </div>

      <button className={styles.backBtn} style={{ marginTop: '2rem' }} onClick={onBack}>
        ← Înapoi la capitole
      </button>
    </div>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')

  const filtered = chapters.filter(ch => {
    const q = query.toLowerCase()
    return (
      ch.label.toLowerCase().includes(q) ||
      ch.summary.toLowerCase().includes(q) ||
      ch.keyTerms.some(t => t.toLowerCase().includes(q))
    )
  })

  const handleKey = useCallback(e => {
    if (e.key === 'Escape' && selected) setSelected(null)
  }, [selected])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🐧</span>
            <div>
              <span className={styles.logoTitle}>USO</span>
              <span className={styles.logoSub}>Utilizarea Sistemelor de Operare</span>
            </div>
          </div>
          {selected && (
            <button className={styles.headerBack} onClick={() => setSelected(null)}>
              ← Capitole
            </button>
          )}
        </div>
      </header>

      <main className={styles.main}>
        {selected ? (
          <ChapterDetail chapter={selected} onBack={() => setSelected(null)} />
        ) : (
          <>
            <div className={styles.hero}>
              <h2 className={styles.heroTitle}>Rezumate clare, structurate pe capitole</h2>
              <p className={styles.heroSub}>
                Materia de <strong>Utilizarea Sistemelor de Operare</strong> organizată pentru studiu eficient.
              </p>
              <div className={styles.searchWrap}>
                <span>🔍</span>
                <input
                  className={styles.searchInput}
                  type="text"
                  placeholder="Caută capitol, comandă, concept..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                />
                {query && (
                  <button className={styles.clearBtn} onClick={() => setQuery('')}>✕</button>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className={styles.empty}>
                <span>😕</span>
                <p>Niciun rezultat pentru <strong>"{query}"</strong></p>
                <button onClick={() => setQuery('')}>Șterge filtrul</button>
              </div>
            ) : (
              <div className={styles.grid}>
                {filtered.map(ch => (
                  <ChapterCard key={ch.id} chapter={ch} onClick={setSelected} />
                ))}
              </div>
            )}

            <div className={styles.stats}>
              <span>📚 {chapters.length} capitole</span>
              <span>📝 {chapters.reduce((a, c) => a + c.sections.length, 0)} secțiuni</span>
              <span>🔑 {chapters.reduce((a, c) => a + c.keyTerms.length, 0)} termeni</span>
            </div>
          </>
        )}
      </main>

      <footer className={styles.footer}>
        <p>📚 Platformă educațională USO · Material didactic pentru studenți</p>
      </footer>
    </div>
  )
}
