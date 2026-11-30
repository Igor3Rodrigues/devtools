import { useEffect, useRef, useState } from 'react'
import './dashboard.css'

const tools = [
  ['json','JSON Formatter','Formate e valide JSON','Format and validate JSON','format','{ }'],
  ['base64','Base64','Codifique e decodifique texto','Encode and decode text','encode','64'],
  ['uuid','UUID Generator','Gere identificadores únicos','Generate unique identifiers','generate','#'],
  ['password','Password Generator','Gere senhas seguras','Generate secure passwords','generate','***'],
  ['color','Color Converter','Converta HEX, RGB e HSL','Convert HEX, RGB and HSL','convert','◉'],
  ['timestamp','Timestamp Converter','Converta datas e horários','Convert dates and times','convert','◷'],
  ['markdown','Markdown Editor','Edite documentos Markdown','Edit Markdown documents','format','M↓'],
  ['qr','QR Code','Gere códigos QR','Generate QR codes','generate','▦'],
  ['url','URL Encoder','Codifique endereços URL','Encode URL addresses','encode','%'],
] as const
const categories = [['all','Todas','All'],['favorites','Favoritos','Favorites'],['format','Formatadores','Formatters'],['encode','Codificadores','Encoders'],['generate','Geradores','Generators'],['convert','Conversores','Converters']] as const
function read(key: string, fallback: string) { try { return localStorage.getItem(key) ?? fallback } catch { return fallback } }
function save(key: string, value: string) { try { localStorage.setItem(key,value) } catch { /* storage unavailable */ } }
function initialFavorites(): string[] { try { const value: unknown = JSON.parse(read('dt-favorites','[]')); return Array.isArray(value) ? value.filter((x): x is string => typeof x === 'string') : [] } catch { return [] } }
export default function App() {
  const [lang,setLang] = useState(read('dt-lang','pt') === 'en' ? 'en' : 'pt')
  const [theme,setTheme] = useState(read('dt-theme','system'))
  const [favorites,setFavorites] = useState(initialFavorites)
  const [category,setCategory] = useState('all')
  const [query,setQuery] = useState('')
  const [menu,setMenu] = useState(false)
  const search = useRef<HTMLInputElement>(null)
  const pt = lang === 'pt'
  useEffect(() => { save('dt-lang',lang); document.documentElement.lang = pt ? 'pt-BR' : 'en' },[lang,pt])
  useEffect(() => { save('dt-theme',theme) },[theme])
  useEffect(() => { save('dt-favorites',JSON.stringify(favorites)) },[favorites])
  useEffect(() => { const handler = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.current?.focus() } }; window.addEventListener('keydown',handler); return () => window.removeEventListener('keydown',handler) },[])
  const filtered = tools.filter(t => (category === 'all' || (category === 'favorites' ? favorites.includes(t[0]) : t[4] === category)) && t.slice(1,4).join(' ').toLowerCase().includes(query.toLowerCase().trim()))
  return <div className="dt-shell" data-theme={theme}>
    <aside className={`dt-sidebar ${menu ? 'dt-open' : ''}`}>
      <div className="dt-brand"><span>&lt;/&gt;</span> DevTools</div>
      <small>WORKSPACE</small>
      <nav aria-label={pt ? 'Categorias' : 'Categories'}>{categories.map(([id,p,e]) => <button key={id} aria-pressed={category===id} onClick={() => {setCategory(id);setMenu(false)}}>{pt?p:e}</button>)}</nav>
      <footer>Open source · MIT</footer>
    </aside>
    <main className="dt-main">
      <header className="dt-header"><button className="dt-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Menu">☰</button><input ref={search} value={query} onChange={e=>setQuery(e.target.value)} placeholder={pt?'Buscar ferramentas… (Ctrl K)':'Search tools… (Ctrl K)'} aria-label={pt?'Buscar ferramentas':'Search tools'}/><button onClick={()=>setLang(pt?'en':'pt')}>{pt?'PT-BR':'EN'}</button><select aria-label={pt?'Tema':'Theme'} value={theme} onChange={e=>setTheme(e.target.value)}><option value="system">{pt?'Sistema':'System'}</option><option value="light">{pt?'Claro':'Light'}</option><option value="dark">{pt?'Escuro':'Dark'}</option></select><a href="https://github.com/Igor3Rodrigues/devtools" target="_blank" rel="noreferrer">GitHub ↗</a></header>
      <section className="dt-content"><p className="dt-eyebrow">OPEN SOURCE / DEVELOPER WORKSPACE</p><h1>Developer Toolkit</h1><p className="dt-muted">{pt?'Ferramentas essenciais para o seu desenvolvimento.':'Essential tools for your development workflow.'}</p>
      <div className="dt-filters">{categories.map(([id,p,e])=><button key={id} aria-pressed={category===id} onClick={()=>setCategory(id)}>{pt?p:e}</button>)}</div>
      <p className="dt-muted">{filtered.length} {pt?'ferramentas':'tools'}</p>
      <div className="dt-grid">{filtered.map(([id,name,p,e,,symbol])=><article className="dt-card" key={id}><div className="dt-card-top"><span className="dt-symbol">{symbol}</span><button aria-label={`${pt?'Favoritar':'Favorite'} ${name}`} aria-pressed={favorites.includes(id)} onClick={()=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}>{favorites.includes(id)?'★':'☆'}</button></div><h2>{name}</h2><p>{pt?p:e}</p><span className="dt-status">{pt?'Em breve':'Coming soon'}</span></article>)}</div>
      {!filtered.length && <p role="status">{pt?'Nenhuma ferramenta encontrada.':'No tools found.'}</p>}
      <footer className="dt-footer">DevTools · {pt?'Catálogo inicial · Sem cadastro':'Initial catalog · No account required'}</footer></section>
    </main>
  </div>
}
