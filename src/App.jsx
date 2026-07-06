import { useState } from 'react'

const COLORS = {
  navy: '#1d4c80',
  dark: '#133365',
  yellow: '#f9af15',
  green: '#95c11e',
  magenta: '#cc0066',
  bg: '#f2f5f9',
  card: '#fff',
  border: '#dde4ef',
  text: '#1a2035',
  muted: '#6b7a99',
}

function PickItem({ selected, onClick, children }) {
  return (
    <div
      onClick={onClick}
      style={{
        border: `1.5px solid ${selected ? COLORS.navy : COLORS.border}`,
        background: selected ? '#eaf1fb' : COLORS.card,
        borderRadius: 8,
        padding: '9px 6px',
        textAlign: 'center',
        cursor: 'pointer',
        userSelect: 'none',
        transition: 'all 0.15s',
      }}
    >
      {children}
    </div>
  )
}

export default function App() {
  const [url, setUrl] = useState('')
  const [tab, setTab] = useState('bild') // 'bild' | 'info'
  const [stil, setStil] = useState('a') // 'a' | 'b' | 'c'
  const [persons, setPersons] = useState('1')
  const [typ, setTyp] = useState('a young woman')
  const [auth, setAuth] = useState('auth')
  const [kleid, setKleid] = useState('mix')
  const [layout, setLayout] = useState('full')
  const [iconColor, setIconColor] = useState('color')
  const [claudePrompt, setClaudePrompt] = useState('')
  const [gptTemplate, setGptTemplate] = useState('')
  const [copied, setCopied] = useState('')

  const urlOk = url.startsWith('http') && url.includes('prozubi.de')

  function getAuthText() {
    if (auth === 'very') return 'very authentic and unposed, natural imperfections, not model-perfect'
    if (auth === 'candid') return 'candid reportage style, caught in the moment, NOT looking at camera, real people not models'
    return 'authentic and natural, not overly perfect, real people not models'
  }
  function getKleidText() {
    if (kleid === 'navy') return 'dark navy blue tops or sweaters'
    if (kleid === 'white') return 'white t-shirts or white tops'
    return 'dark navy blue or white tops – mix is fine'
  }
  function getStilText() {
    if (stil === 'a') return 'Stil A – Person links + großer gelber Kreis mit weißem Icon rechts. Natürliche, alltägliche Pose – kein werblicher Look, kein Zeigefinger-Zeigen.'
    if (stil === 'b') return 'Stil B – Person in realistischem Setting mit gelben Grafik-Overlays'
    return 'Stil C – NUR Objekte, KEINE Personen, Adobe Stock Feeling'
  }
  function getIconText() {
    return iconColor === 'white'
      ? 'Nur weiße Icons (einfarbig weiß, keine bunten Icons8-Farben)'
      : 'Icons8 Color-Stil (bunt, flat)'
  }

  function generate() {
    if (tab === 'bild') {
      const pInfo = stil === 'c' ? '' :
        ` Personen: ${persons} Person(en) (${typ}), Authentizität: ${getAuthText()}, Kleidung: ${getKleidText()}.`

      const cp = `Bitte führe folgende Schritte aus:

1. LADE diese URL und extrahiere den vollständigen Lerntext:
   ${url}

2. ANALYSIERE den Inhalt:
   - Titel / Thema
   - Max. 4 konkrete Kernpunkte mit Beispielen aus dem Text
   - Pose der Person(en) passend zum Thema – natürlich, nicht werblich

3. GIB AUS:
Ein vollständiger englischer ChatGPT DALL-E Prompt:

Bildstil: ${getStilText()}${pInfo}

Design-Regeln:
- Font: Poppins only
- Background: #1d4c80 navy | Panels: #133365
- Overlays: #f9af15 golden yellow ONLY – never dark blue
- Positive: #95c11e green | Negative: #cc0066 magenta
- All text: #ffffff white
- Icons: ${getIconText()}
- No gradients, no shadows, no blur, no logo, no badge, no label
- Pose derived from topic content, not standardized`

      const gp = `[Von Claude nach URL-Analyse ausgefüllt]

ABLAUF:
① Claude-Prompt (links) kopieren
② claude.ai/new öffnen → einfügen
③ Claude lädt ${url} und gibt den fertigen ChatGPT-Prompt aus
④ Diesen Prompt hier in ChatGPT DALL-E einfügen

DESIGN-REGELN (Vorschau):
Bildstil: ${getStilText()}
${stil !== 'c' ? `Person: ${persons}× ${typ}\nAuth: ${getAuthText()}\nKleidung: ${getKleidText()}` : 'KEINE Personen – nur Objekte'}
Icons: ${getIconText()}
Font: Poppins only | Text: #ffffff weiß
Navy: #1d4c80 | Gelb: #f9af15 | Grün: #95c11e | Magenta: #cc0066`

      setClaudePrompt(cp)
      setGptTemplate(gp)
    } else {
      const lt = layout === 'full'
        ? 'Volle Breite 680×383px – nur Grafik, kein Foto-Platzhalter'
        : 'Links echtes themenpassendes Foto (Personen oder Objekte je nach Kontext, KEIN Platzhalter) mit Navy #1d4c80 Fläche bei 20% Deckkraft darüber, rechts Infografik-Inhalt (440px)'

      const cp = `Bitte führe folgende Schritte aus:

1. LADE diese URL und extrahiere den vollständigen Lerntext:
   ${url}

2. ANALYSIERE den Inhalt:
   - Titel / Thema
   - Max. 4 konkrete Kernpunkte mit Beispielen aus dem Text
   - Welche Inhalte positiv (grün) / negativ (magenta) sind
   - Passendes Layout: Vergleich / Ablauf / Liste / Definition

3. GIB AUS:
Ein vollständiger englischer ChatGPT DALL-E Prompt für die Infografik:
Layout: ${lt}
Icons: ${getIconText()}
- Poppins only | #1d4c80 navy | #f9af15 yellow | #95c11e green | #cc0066 magenta | white text
- No gradients, no shadows, no blur, no badge, no label, no logo`

      const gp = `[Von Claude nach URL-Analyse ausgefüllt]

ABLAUF:
① Claude-Prompt (links) kopieren
② claude.ai/new öffnen → einfügen
③ Claude lädt ${url} und gibt den fertigen ChatGPT-Prompt aus
④ Diesen Prompt hier in ChatGPT DALL-E einfügen

DESIGN-REGELN (Vorschau):
Layout: ${lt}
Icons: ${getIconText()}
Font: Poppins only | Text: #ffffff weiß
Navy: #1d4c80 | Gelb: #f9af15 | Grün: #95c11e | Magenta: #cc0066`

      setClaudePrompt(cp)
      setGptTemplate(gp)
    }
  }

  function copy(text, which) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(which)
      setTimeout(() => setCopied(''), 2000)
    })
  }

  return (
    <div>
      {/* HEADER */}
      <div style={{
        background: COLORS.dark, padding: '0 28px', height: 54,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 9, height: 9, background: COLORS.yellow, borderRadius: '50%' }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Prozubi Prompt Generator</span>
        </div>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)' }}>prozubi.de</span>
      </div>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '24px 20px 60px' }}>

        {/* URL INPUT */}
        <div style={{ background: COLORS.dark, borderRadius: 10, padding: '14px 18px', marginBottom: 14 }}>
          <label style={{ fontSize: 10, fontWeight: 600, color: COLORS.yellow, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 7, display: 'block' }}>
            Artikel-URL
          </label>
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://prozubi.de/lernen/thema/..."
            style={{
              width: '100%', fontSize: 12, padding: '9px 12px',
              background: 'rgba(255,255,255,0.09)', border: '1.5px solid rgba(255,255,255,0.14)',
              borderRadius: 8, color: '#fff', outline: 'none',
            }}
          />
          <div style={{ fontSize: 11, color: urlOk ? COLORS.green : 'rgba(255,255,255,0.38)', marginTop: 7 }}>
            {urlOk ? '✓ URL erkannt' : 'Bitte eine gültige Prozubi-URL eingeben'}
          </div>
        </div>

        {/* TABS */}
        <div style={{ display: 'flex', background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 4, marginBottom: 14, gap: 4 }}>
          {['bild', 'info'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: 10, fontSize: 13, fontWeight: tab === t ? 600 : 500,
              color: tab === t ? '#fff' : COLORS.muted,
              background: tab === t ? COLORS.navy : 'transparent',
              border: 'none', borderRadius: 8, cursor: 'pointer',
            }}>
              {t === 'bild' ? '🖼 Bildkomposition' : '📊 Infografik'}
            </button>
          ))}
        </div>

        {/* CARD */}
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 18, marginBottom: 14 }}>

          {tab === 'bild' ? (
            <>
              <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', marginBottom: 8 }}>Bildstil</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 7, marginBottom: 12 }}>
                <PickItem selected={stil === 'a'} onClick={() => setStil('a')}>
                  <div style={{ fontSize: 17 }}>🧑</div>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>Stil A</div>
                  <div style={{ fontSize: 10, color: COLORS.muted }}>Person + Grafik</div>
                </PickItem>
                <PickItem selected={stil === 'b'} onClick={() => setStil('b')}>
                  <div style={{ fontSize: 17 }}>🏢</div>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>Stil B</div>
                  <div style={{ fontSize: 10, color: COLORS.muted }}>Person + Setting</div>
                </PickItem>
                <PickItem selected={stil === 'c'} onClick={() => setStil('c')}>
                  <div style={{ fontSize: 17 }}>📦</div>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>Stil C</div>
                  <div style={{ fontSize: 10, color: COLORS.muted }}>Nur Objekte</div>
                </PickItem>
              </div>

              {stil === 'c' && (
                <div style={{ background: '#eaf1fb', borderRadius: 8, padding: '9px 13px', fontSize: 11, color: COLORS.navy, marginBottom: 12 }}>
                  Keine Menschen. Themenrelevante Objekte aus dem Text. Adobe Stock Feeling. Gelbe Overlays.
                </div>
              )}
              {stil === 'a' && (
                <div style={{ background: '#eaf1fb', borderRadius: 8, padding: '9px 13px', fontSize: 11, color: COLORS.navy, marginBottom: 12 }}>
                  Natürliche, alltägliche Pose – kein werblicher Look, kein Zeigefinger-Zeigen.
                </div>
              )}

              {stil !== 'c' && (
                <div style={{ opacity: stil === 'c' ? 0.3 : 1, pointerEvents: stil === 'c' ? 'none' : 'auto' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', marginBottom: 8 }}>Personen</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 7, marginBottom: 12 }}>
                    <PickItem selected={persons === '1'} onClick={() => setPersons('1')}><div style={{ fontSize: 11, fontWeight: 600 }}>1 Person</div></PickItem>
                    <PickItem selected={persons === '2'} onClick={() => setPersons('2')}><div style={{ fontSize: 11, fontWeight: 600 }}>2 Personen</div></PickItem>
                    <PickItem selected={persons === '3'} onClick={() => setPersons('3')}><div style={{ fontSize: 11, fontWeight: 600 }}>3 Personen</div></PickItem>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
                    <div>
                      <label style={{ fontSize: 10, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Typ</label>
                      <select value={typ} onChange={e => setTyp(e.target.value)} style={{ width: '100%', fontSize: 12, padding: '8px 10px', border: `1.5px solid ${COLORS.border}`, borderRadius: 8 }}>
                        <option value="a young woman">Junge Frau</option>
                        <option value="a young man">Junger Mann</option>
                        <option value="one young woman and one young man">Frau + Mann</option>
                        <option value="two young women">Zwei Frauen</option>
                        <option value="two young men">Zwei Männer</option>
                        <option value="a diverse group of young people">Diverse Gruppe</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 10, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Authentizität</label>
                      <select value={auth} onChange={e => setAuth(e.target.value)} style={{ width: '100%', fontSize: 12, padding: '8px 10px', border: `1.5px solid ${COLORS.border}`, borderRadius: 8 }}>
                        <option value="auth">Authentisch</option>
                        <option value="very">Sehr authentisch</option>
                        <option value="candid">Candid</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', marginBottom: 8 }}>Kleidung</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 7 }}>
                    <PickItem selected={kleid === 'mix'} onClick={() => setKleid('mix')}><div style={{ fontSize: 11, fontWeight: 600 }}>Mix</div></PickItem>
                    <PickItem selected={kleid === 'navy'} onClick={() => setKleid('navy')}><div style={{ fontSize: 11, fontWeight: 600 }}>Dunkelblau</div></PickItem>
                    <PickItem selected={kleid === 'white'} onClick={() => setKleid('white')}><div style={{ fontSize: 11, fontWeight: 600 }}>Weiß</div></PickItem>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', marginBottom: 8 }}>Layout</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
                <PickItem selected={layout === 'full'} onClick={() => setLayout('full')}>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>Volle Breite</div>
                  <div style={{ fontSize: 10, color: COLORS.muted }}>680×383px</div>
                </PickItem>
                <PickItem selected={layout === 'split'} onClick={() => setLayout('split')}>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>Foto + Grafik</div>
                  <div style={{ fontSize: 10, color: COLORS.muted }}>Echtes Foto + Navy 20%</div>
                </PickItem>
              </div>

              {layout === 'split' && (
                <div style={{ background: '#eaf1fb', borderRadius: 8, padding: '9px 13px', fontSize: 11, color: COLORS.navy, marginBottom: 14 }}>
                  Kein Platzhalter – echtes themenpassendes Foto mit Navy #1d4c80 Fläche bei 20% Deckkraft darüber.
                </div>
              )}

              <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, textTransform: 'uppercase', marginBottom: 8 }}>Icon-Farbe</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <PickItem selected={iconColor === 'color'} onClick={() => setIconColor('color')}>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>Icons8 Color-Stil</div>
                  <div style={{ fontSize: 10, color: COLORS.muted }}>Bunte Icons</div>
                </PickItem>
                <PickItem selected={iconColor === 'white'} onClick={() => setIconColor('white')}>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>Nur weiße Icons</div>
                  <div style={{ fontSize: 10, color: COLORS.muted }}>Einfarbig weiß</div>
                </PickItem>
              </div>
            </>
          )}

          <button
            onClick={generate}
            disabled={!urlOk}
            style={{
              width: '100%', marginTop: 16, padding: 13,
              background: urlOk ? '#c96442' : '#b0bcd0', color: '#fff',
              border: 'none', borderRadius: 9, fontSize: 13, fontWeight: 600,
              cursor: urlOk ? 'pointer' : 'not-allowed',
            }}
          >
            Prompts generieren
          </button>
        </div>

        {/* OUTPUT */}
        {claudePrompt && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ border: `1.5px solid ${COLORS.border}`, borderLeft: `4px solid ${COLORS.navy}`, borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ padding: '11px 15px', background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}` }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>Claude-Prompt</div>
                <div style={{ fontSize: 10, color: COLORS.muted }}>In claude.ai einfügen</div>
              </div>
              <textarea readOnly value={claudePrompt} rows={10} style={{ width: '100%', fontFamily: 'monospace', fontSize: 11, padding: 14, border: 'none', outline: 'none', resize: 'vertical' }} />
              <div style={{ padding: 10, display: 'flex', gap: 8, borderTop: `1px solid ${COLORS.border}` }}>
                <button onClick={() => copy(claudePrompt, 'claude')} style={{ padding: '6px 12px', fontSize: 11, fontWeight: 600, border: `1.5px solid ${COLORS.navy}`, borderRadius: 7, background: copied === 'claude' ? COLORS.green : '#fff', color: copied === 'claude' ? '#fff' : COLORS.navy, cursor: 'pointer' }}>
                  {copied === 'claude' ? '✓ Kopiert!' : 'Kopieren'}
                </button>
                <a href="https://claude.ai/new" target="_blank" rel="noreferrer" style={{ padding: '6px 12px', fontSize: 11, fontWeight: 600, border: `1.5px solid ${COLORS.navy}`, borderRadius: 7, color: COLORS.navy, textDecoration: 'none' }}>
                  ↗ Claude öffnen
                </a>
              </div>
            </div>

            <div style={{ border: `1.5px solid ${COLORS.border}`, borderLeft: `4px solid ${COLORS.green}`, borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ padding: '11px 15px', background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}` }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>ChatGPT-Vorlage</div>
                <div style={{ fontSize: 10, color: COLORS.muted }}>Nach Claude-Antwort ausfüllen</div>
              </div>
              <textarea readOnly value={gptTemplate} rows={10} style={{ width: '100%', fontFamily: 'monospace', fontSize: 11, padding: 14, border: 'none', outline: 'none', resize: 'vertical' }} />
              <div style={{ padding: 10, display: 'flex', gap: 8, borderTop: `1px solid ${COLORS.border}` }}>
                <button onClick={() => copy(gptTemplate, 'gpt')} style={{ padding: '6px 12px', fontSize: 11, fontWeight: 600, border: `1.5px solid ${COLORS.green}`, borderRadius: 7, background: copied === 'gpt' ? COLORS.green : '#fff', color: copied === 'gpt' ? '#fff' : '#3d6e10', cursor: 'pointer' }}>
                  {copied === 'gpt' ? '✓ Kopiert!' : 'Kopieren'}
                </button>
                <a href="https://chatgpt.com" target="_blank" rel="noreferrer" style={{ padding: '6px 12px', fontSize: 11, fontWeight: 600, border: `1.5px solid ${COLORS.green}`, borderRadius: 7, color: '#3d6e10', textDecoration: 'none' }}>
                  ↗ ChatGPT öffnen
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
