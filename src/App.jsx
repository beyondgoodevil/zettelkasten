import { useState } from 'react'
import { books, videos, movies } from './data.js'

// ─── Shared constants ────────────────────────────────────────────────────────

const SECTIONS = [
  { id: 'books',  label: 'Book Notes',          num: '01' },
  { id: 'videos', label: 'Videos & Podcasts',   num: '02' },
  { id: 'movies', label: 'Movies',              num: '03' },
]

const S = {
  // Root
  root: {
    background: '#fff',
    fontFamily: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
    color: '#111',
    minHeight: '100%',
    fontSize: '15px',
    lineHeight: 1.65,
  },

  // Nav
  nav: {
    padding: '1.75rem 2.5rem',
    display: 'flex',
    alignItems: 'baseline',
    gap: 0,
    borderBottom: '1px solid #f0f0f0',
    position: 'sticky',
    top: 0,
    background: 'rgba(255,255,255,0.97)',
    backdropFilter: 'blur(8px)',
    zIndex: 100,
  },
  navLogo: {
    fontWeight: 500,
    fontSize: '0.95rem',
    color: '#111',
    cursor: 'pointer',
    marginRight: '3rem',
    userSelect: 'none',
  },
  navLinks: {
    display: 'flex',
    gap: '2.25rem',
  },

  // Body
  body: {
    maxWidth: '680px',
    margin: '0 auto',
    padding: '4.5rem 2.5rem 8rem',
  },

  // Page headings — BIGGER
  pageTitle: {
    fontSize: '1.75rem',
    fontWeight: 300,
    color: '#111',
    marginBottom: '0.5rem',
    lineHeight: 1.2,
    letterSpacing: '-0.02em',
  },
  pageSubtitle: {
    fontSize: '0.8rem',
    color: '#ccc',
    marginBottom: '3.5rem',
    fontFamily: "'IBM Plex Mono', monospace",
  },

  // Home intro
  introText: {
    fontSize: '0.875rem',
    color: '#888',
    lineHeight: 1.85,
    maxWidth: '460px',
    marginBottom: '4rem',
  },
  introLink: {
    color: '#888',
    textDecoration: 'underline',
    textDecorationStyle: 'dotted',
    textUnderlineOffset: '3px',
    cursor: 'pointer',
  },

  // Section list on home
  sectionRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '1.75rem',
    padding: '0.65rem 0',
    borderBottom: '1px solid #f5f5f5',
    cursor: 'pointer',
  },
  sectionNum: {
    fontSize: '0.72rem',
    color: '#ddd',
    minWidth: '32px',
    fontFamily: "'IBM Plex Mono', monospace",
    fontVariantNumeric: 'tabular-nums',
  },
  sectionTitle: {
    fontSize: '0.9rem',
    color: '#555',
    flex: 1,
    transition: 'color 0.15s',
  },
  sectionCount: {
    fontSize: '0.72rem',
    color: '#ddd',
    fontFamily: "'IBM Plex Mono', monospace",
  },

  // Year group divider
  groupLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '0.65rem',
    color: '#ccc',
    marginBottom: '0.5rem',
    paddingBottom: '0.5rem',
    borderBottom: '1px solid #f0f0f0',
    letterSpacing: '0.06em',
  },
  groupWrap: {
    marginBottom: '2.5rem',
  },

  // Entry row (list)
  entryRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '1.75rem',
    padding: '0.52rem 0',
    borderBottom: '1px solid #f8f8f8',
    cursor: 'pointer',
  },
  entryNum: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '0.68rem',
    color: '#ddd',
    minWidth: '28px',
    fontVariantNumeric: 'tabular-nums',
  },
  entryTitle: {
    fontSize: '0.9rem',
    color: '#555',
    flex: 1,
    transition: 'color 0.15s',
  },
  entrySlipCount: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '0.65rem',
    color: '#ddd',
  },
  typeBadge: {
    fontSize: '0.6rem',
    color: '#ccc',
    border: '1px solid #eee',
    padding: '1px 6px',
    borderRadius: '2px',
    marginLeft: '0.6rem',
    verticalAlign: 'middle',
    fontFamily: "'IBM Plex Mono', monospace",
  },

  // Search
  search: {
    width: '100%',
    padding: '0.5rem 0',
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: '0.875rem',
    border: 'none',
    borderBottom: '1px solid #e8e8e8',
    outline: 'none',
    color: '#111',
    marginBottom: '3rem',
    background: 'transparent',
  },

  // Note detail
  detailBack: {
    fontSize: '0.75rem',
    color: '#ccc',
    cursor: 'pointer',
    display: 'inline-block',
    marginBottom: '2.75rem',
    letterSpacing: '0.02em',
    transition: 'color 0.15s',
    fontFamily: "'IBM Plex Mono', monospace",
  },
  detailId: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '0.68rem',
    color: '#ddd',
    marginBottom: '0.3rem',
  },
  detailTitle: {
    fontSize: '1.6rem',
    fontWeight: 300,
    color: '#111',
    marginBottom: '0.4rem',
    lineHeight: 1.25,
    letterSpacing: '-0.02em',
  },
  detailMeta: {
    fontSize: '0.8rem',
    color: '#ccc',
    marginBottom: '1.75rem',
    fontFamily: "'IBM Plex Mono', monospace",
  },
  stars: {
    color: '#e0c88a',
    letterSpacing: '1px',
  },
  tags: {
    display: 'flex',
    gap: '0.4rem',
    flexWrap: 'wrap',
    marginBottom: '2rem',
  },
  tag: {
    fontSize: '0.65rem',
    color: '#bbb',
    border: '1px solid #eee',
    padding: '2px 9px',
    borderRadius: '2px',
    fontFamily: "'IBM Plex Mono', monospace",
  },
  excerpt: {
    borderLeft: '2px solid #f0f0f0',
    paddingLeft: '1.1rem',
    fontSize: '0.9rem',
    color: '#555',
    lineHeight: 1.9,
    marginBottom: '3rem',
    fontStyle: 'italic',
  },
  slipsLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '0.65rem',
    color: '#ccc',
    marginBottom: '1rem',
    borderBottom: '1px solid #f0f0f0',
    paddingBottom: '0.5rem',
    letterSpacing: '0.06em',
  },
  slip: {
    padding: '1.1rem 0',
    borderBottom: '1px solid #f5f5f5',
  },
  slipId: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '0.63rem',
    color: '#ddd',
    marginBottom: '0.2rem',
  },
  slipHeading: {
    fontSize: '0.9rem',
    fontWeight: 500,
    color: '#333',
    marginBottom: '0.4rem',
  },
  slipBody: {
    fontSize: '0.86rem',
    color: '#777',
    lineHeight: 1.85,
  },
}

// ─── Components ──────────────────────────────────────────────────────────────

function NavLink({ id, label, page, setPage, setSelected, setSearch }) {
  const active = page === id
  return (
    <span
      onClick={() => { setPage(id); setSelected(null); setSearch('') }}
      style={{
        fontSize: '0.82rem',
        color: active ? '#111' : '#bbb',
        cursor: 'pointer',
        transition: 'color 0.15s',
        userSelect: 'none',
      }}
    >
      {label}
    </span>
  )
}

function NoteDetail({ item, sectionId, onBack }) {
  const meta =
    sectionId === 'books'
      ? `${item.author} · ${item.year}`
      : sectionId === 'videos'
      ? `${item.host}${item.guest ? ` × ${item.guest}` : ''} · ${item.year}`
      : `dir. ${item.director} · ${item.year}`

  return (
    <div>
      <span
        style={S.detailBack}
        onClick={onBack}
        onMouseEnter={e => (e.target.style.color = '#888')}
        onMouseLeave={e => (e.target.style.color = '#ccc')}
      >
        ← back
      </span>

      <div style={S.detailId}>{item.id}</div>
      <div style={S.detailTitle}>{item.title}</div>
      <div style={S.detailMeta}>
        {meta} &nbsp;·&nbsp;{' '}
        <span style={S.stars}>{'★'.repeat(item.rating)}</span>
        <span style={{ color: '#eee' }}>{'★'.repeat(5 - item.rating)}</span>
      </div>

      <div style={S.tags}>
        {item.tags.map(t => (
          <span key={t} style={S.tag}>{t}</span>
        ))}
      </div>

      <div style={S.excerpt}>{item.excerpt}</div>

      <div style={S.slipsLabel}>
        {item.slips.length} slip{item.slips.length !== 1 ? 's' : ''}
      </div>

      {item.slips.map(s => (
        <div key={s.id} style={S.slip}>
          <div style={S.slipId}>{s.id}</div>
          <div style={S.slipHeading}>{s.heading}</div>
          <p style={S.slipBody}>{s.body}</p>
        </div>
      ))}
    </div>
  )
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState('home')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  // Items for the current section
  const sectionItems =
    page === 'books' ? books : page === 'videos' ? videos : movies

  // Filter by search
  const filtered = sectionItems.filter(i => {
    const q = search.toLowerCase()
    return (
      i.title.toLowerCase().includes(q) ||
      (i.author || i.host || i.director || '').toLowerCase().includes(q) ||
      i.tags.some(t => t.toLowerCase().includes(q))
    )
  })

  // Group entries by year for section pages
  const grouped = {}
  filtered.forEach(i => {
    const y = String(i.year)
    if (!grouped[y]) grouped[y] = []
    grouped[y].push(i)
  })
  const years = Object.keys(grouped).sort((a, b) => b - a)

  // All items for the home "all notes" list
  const allItems = [
    ...books.map(i => ({ ...i, section: 'books' })),
    ...videos.map(i => ({ ...i, section: 'videos' })),
    ...movies.map(i => ({ ...i, section: 'movies' })),
  ]

  const currentSection = SECTIONS.find(s => s.id === page)

  // ── Note detail view ────────────────────────────────────────────────────
  if (selected) {
    return (
      <div style={S.root}>
        <nav style={S.nav}>
          <span
            style={S.navLogo}
            onClick={() => { setPage('home'); setSelected(null) }}
          >
            zettelkasten
          </span>
          <div style={S.navLinks}>
            {SECTIONS.map(s => (
              <NavLink
                key={s.id}
                {...s}
                page={page}
                setPage={setPage}
                setSelected={setSelected}
                setSearch={setSearch}
              />
            ))}
          </div>
        </nav>
        <div style={S.body}>
          <NoteDetail
            item={selected}
            sectionId={page}
            onBack={() => setSelected(null)}
          />
        </div>
      </div>
    )
  }

  // ── Section page ────────────────────────────────────────────────────────
  if (page !== 'home') {
    return (
      <div style={S.root}>
        <nav style={S.nav}>
          <span
            style={S.navLogo}
            onClick={() => setPage('home')}
          >
            zettelkasten
          </span>
          <div style={S.navLinks}>
            {SECTIONS.map(s => (
              <NavLink
                key={s.id}
                {...s}
                page={page}
                setPage={setPage}
                setSelected={setSelected}
                setSearch={setSearch}
              />
            ))}
          </div>
        </nav>
        <div style={S.body}>
          <h1 style={S.pageTitle}>{currentSection?.label}</h1>
          <div style={S.pageSubtitle}>{filtered.length} entries</div>

          <input
            style={S.search}
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="filter…"
          />

          {years.map(year => (
            <div key={year} style={S.groupWrap}>
              <div style={S.groupLabel}>{year}</div>
              {grouped[year].map((item, n) => (
                <div
                  key={item.id}
                  style={S.entryRow}
                  onClick={() => setSelected(item)}
                  onMouseEnter={e => {
                    e.currentTarget.querySelector('.entry-title').style.color = '#111'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.querySelector('.entry-title').style.color = '#555'
                  }}
                >
                  <span style={S.entryNum}>{String(n + 1).padStart(2, '0')}</span>
                  <span className="entry-title" style={S.entryTitle}>
                    {item.title}
                    {(item.type === 'podcast' || item.type === 'video') && (
                      <span style={S.typeBadge}>{item.type}</span>
                    )}
                  </span>
                  <span style={S.entrySlipCount}>
                    {item.slips.length} {item.slips.length === 1 ? 'slip' : 'slips'}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }

  // ── Home page ───────────────────────────────────────────────────────────
  return (
    <div style={S.root}>
      <nav style={S.nav}>
        <span style={S.navLogo}>zettelkasten</span>
        <div style={S.navLinks}>
          {SECTIONS.map(s => (
            <NavLink
              key={s.id}
              {...s}
              page={page}
              setPage={setPage}
              setSelected={setSelected}
              setSearch={setSearch}
            />
          ))}
        </div>
      </nav>

      <div style={S.body}>
        {/* Intro */}
        <h1 style={S.pageTitle}>zettelkasten</h1>
        <p style={{ ...S.introText, marginTop: '0.75rem' }}>
          A collection of half-formed thoughts and permanent notes. Follows
          Luhmann's slip-box method — each note is atomic, linked, and available
          for future synthesis. Contains{' '}
          <span
            style={S.introLink}
            onClick={() => setPage('books')}
          >
            {books.length} book notes
          </span>
          ,{' '}
          <span
            style={S.introLink}
            onClick={() => setPage('videos')}
          >
            {videos.length} video & podcast notes
          </span>
          , and{' '}
          <span
            style={S.introLink}
            onClick={() => setPage('movies')}
          >
            {movies.length} film notes
          </span>
          .
        </p>

        {/* Section links */}
        <div style={{ marginBottom: '4rem' }}>
          {SECTIONS.map(s => {
            const count =
              s.id === 'books'
                ? books.length
                : s.id === 'videos'
                ? videos.length
                : movies.length
            return (
              <div
                key={s.id}
                style={S.sectionRow}
                onClick={() => setPage(s.id)}
                onMouseEnter={e => {
                  e.currentTarget.querySelector('.sec-title').style.color = '#111'
                }}
                onMouseLeave={e => {
                  e.currentTarget.querySelector('.sec-title').style.color = '#555'
                }}
              >
                <span style={S.sectionNum}>{s.num}</span>
                <span className="sec-title" style={S.sectionTitle}>{s.label}</span>
                <span style={S.sectionCount}>{count} entries</span>
              </div>
            )
          })}
        </div>

        {/* All notes list */}
        <div>
          <div style={S.groupLabel}>all notes</div>
          {allItems.map((item, n) => (
            <div
              key={item.id}
              style={S.entryRow}
              onClick={() => { setPage(item.section); setSelected(item) }}
              onMouseEnter={e => {
                e.currentTarget.querySelector('.entry-title').style.color = '#111'
              }}
              onMouseLeave={e => {
                e.currentTarget.querySelector('.entry-title').style.color = '#555'
              }}
            >
              <span style={S.entryNum}>{String(n + 1).padStart(2, '0')}</span>
              <span className="entry-title" style={S.entryTitle}>
                {item.title}
                {(item.type === 'podcast' || item.type === 'video') && (
                  <span style={S.typeBadge}>{item.type}</span>
                )}
              </span>
              <span style={S.entrySlipCount}>{item.slips.length}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
