import { Braces, Binary, Fingerprint, KeyRound, Palette, Clock, FileCode, QrCode, Link, Star, ArrowUpRight, Terminal, Search, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import './dashboard.css'
import './dashboard-redesign.css'
import { tools, availableTools } from './lib/tools'
import JsonFormatter from './features/json/JsonFormatter'

import Encoder from './features/encoders/Encoder'
import Generator from './features/generators/Generator'
import ColorConverter from './features/color/ColorConverter'

import Timestamp from './features/extra/Timestamp'
import Markdown from './features/extra/Markdown'
import QR from './features/extra/QR'
import './features/extra/extra.css'

const toolIcons = { json: Braces, base64: Binary, uuid: Fingerprint, password: KeyRound, color: Palette, timestamp: Clock, markdown: FileCode, qr: QrCode, url: Link }

function currentTool() { const id = window.location.hash.slice(2); return availableTools.has(id) ? id : '' }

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
  const [active,setActive] = useState(currentTool)
  useEffect(() => { const sync = () => setActive(currentTool()); window.addEventListener('hashchange',sync); return () => window.removeEventListener('hashchange',sync) },[])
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
      <div className="dt-brand"><span><Terminal size={22}/></span> DevTools</div>
      <small>WORKSPACE</small>
      <nav aria-label={pt ? 'Categorias' : 'Categories'}>{categories.map(([id,p,e]) => <button key={id} aria-pressed={category===id} onClick={() => {setCategory(id);setMenu(false);window.location.hash='/'}}>{pt?p:e}</button>)}</nav>
      <footer>Open source · MIT</footer>
    </aside>
    <main className="dt-main">
      <header className="dt-header"><button className="dt-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Menu">☰</button><div className="dt-search"><Search size={18} aria-hidden="true"/><input ref={search} value={query} onChange={e=>{setQuery(e.target.value);window.location.hash='/'}} placeholder={pt?'Buscar ferramentas… (Ctrl K)':'Search tools… (Ctrl K)'} aria-label={pt?'Buscar ferramentas':'Search tools'}/><kbd>Ctrl K</kbd></div><button onClick={()=>setLang(pt?'en':'pt')}>{pt?'PT-BR':'EN'}</button><select aria-label={pt?'Tema':'Theme'} value={theme} onChange={e=>setTheme(e.target.value)}><option value="system">{pt?'Sistema':'System'}</option><option value="light">{pt?'Claro':'Light'}</option><option value="dark">{pt?'Escuro':'Dark'}</option></select><a href="https://github.com/Igor3Rodrigues/devtools" target="_blank" rel="noreferrer">GitHub ↗</a></header>
      {active ? <section className="dt-content"><a href="#/">← {pt?'Voltar ao dashboard':'Back to dashboard'}</a>{active === 'timestamp' ? <Timestamp pt={pt}/> : active === 'markdown' ? <Markdown pt={pt}/> : active === 'qr' ? <QR pt={pt}/> : active === 'color' ? <ColorConverter pt={pt}/> : active === 'json' ? <JsonFormatter pt={pt}/> : active === 'uuid' || active === 'password' ? <Generator key={active} pt={pt} kind={active}/> : <Encoder key={active} pt={pt} kind={active === 'base64' ? 'base64' : 'url'}/>}</section> : <section className="dt-content dt-dashboard"><div className="dt-hero"><p className="dt-eyebrow">OPEN SOURCE / DEVELOPER WORKSPACE</p><h1>Developer Toolkit</h1><p className="dt-muted">{pt?'Ferramentas essenciais para o seu desenvolvimento.':'Essential tools for your development workflow.'}</p></div>
      <div className="dt-filters">{categories.map(([id,p,e])=><button key={id} aria-pressed={category===id} onClick={()=>setCategory(id)}>{pt?p:e}</button>)}</div>
      <p className="dt-muted">{filtered.length} {pt?'ferramentas':'tools'}</p>
      <div className="dt-grid">{filtered.map(([id,name,p,e])=>{ const ToolIcon = toolIcons[id as keyof typeof toolIcons] ?? Terminal; return <article className="dt-card" data-tool={id} key={id}><div className="dt-card-top"><span className="dt-symbol"><ToolIcon size={24} aria-hidden="true"/></span><button aria-label={`${pt?'Favoritar':'Favorite'} ${name}`} aria-pressed={favorites.includes(id)} onClick={()=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}><Star size={19} fill={favorites.includes(id)?'currentColor':'none'} aria-hidden="true"/></button></div><h2>{name}</h2><p>{pt?p:e}</p>{availableTools.has(id) ? <a className="dt-status" href={`#/${id}`}>{pt?'Abrir ferramenta':'Open tool'} <ArrowUpRight size={16} aria-hidden="true"/></a> : <span className="dt-status">{pt?'Em breve':'Coming soon'}</span>}</article>})}</div>
      {!filtered.length && <p role="status">{pt?'Nenhuma ferramenta encontrada.':'No tools found.'}</p>}
      <footer className="dt-footer"><ShieldCheck size={17} aria-hidden="true"/> DevTools · {pt?'Catálogo inicial · Sem cadastro':'Initial catalog · No account required'}</footer></section>}
    </main>
  </div>
}
