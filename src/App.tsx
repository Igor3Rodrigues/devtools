import { useEffect, useRef, useState } from 'react'
import './dashboard.css'
import './dashboard-redesign.css'
import './accessibility.css'
import './workspace.css'
import AppLayout from './app/layouts/AppLayout'
import ToolView from './app/routes/ToolView'
import Sidebar from './components/navigation/Sidebar'
import Header from './components/navigation/Header'
import Dashboard from './components/dashboard/Dashboard'
import { categoryHref, navigate, normalizeLegacy, readRoute } from './core/navigation/routes'
import { usePreferences } from './hooks/usePreferences'
export default function App() {
 const {pt,setLang,theme,setTheme,favorites,toggleFavorite} = usePreferences()
 const [route,setRoute] = useState(()=>readRoute(window.location.pathname,window.location.hash))
 const {category,active,missing}=route
 const [query,setQuery] = useState('')
 const [menu,setMenu] = useState(false)
 const search = useRef<HTMLInputElement>(null)
 const previousTool = useRef(active)
 useEffect(() => {
   if (previousTool.current !== active) {
     previousTool.current = active
     if (document.activeElement !== search.current) document.getElementById('dt-main-content')?.focus()
   }
 }, [active])
 useEffect(() => {
   if (!menu) return
   const close = (event: KeyboardEvent) => {
     if (event.key === 'Escape') { setMenu(false); document.getElementById('dt-menu-toggle')?.focus() }
   }
   window.addEventListener('keydown', close)
   return () => window.removeEventListener('keydown', close)
 }, [menu])
  useEffect(() => { normalizeLegacy(); const sync = () => { normalizeLegacy(); setRoute(readRoute(window.location.pathname,window.location.hash)) }; window.addEventListener('popstate',sync); window.addEventListener('hashchange',sync); return () => { window.removeEventListener('popstate',sync); window.removeEventListener('hashchange',sync) } },[])
  useEffect(() => { const handler = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.current?.focus() } }; window.addEventListener('keydown',handler); return () => window.removeEventListener('keydown',handler) },[])
return <AppLayout theme={theme} pt={pt}
 sidebar={<Sidebar menu={menu} pt={pt} category={category} onCategory={id=>{setQuery('');setMenu(false);navigate(categoryHref(id));document.getElementById('dt-main-content')?.focus()}}/>}
 header={<Header menu={menu} pt={pt} query={query} theme={theme} search={search} onMenu={()=>setMenu(!menu)} onQuery={value=>{setQuery(value);navigate(categoryHref('all'))}} onLanguage={()=>setLang(pt?'en':'pt')} onTheme={setTheme}/> }>
 {missing ? <section className="dt-content"><h1>404</h1><button onClick={()=>navigate(categoryHref('main'))}>{pt?'Voltar ao dashboard':'Back to dashboard'}</button></section> : active ? <ToolView active={active} pt={pt}/> : <Dashboard pt={pt} category={category} query={query} favorites={favorites} onCategory={id=>{setQuery('');navigate(categoryHref(id))}} onToggle={toggleFavorite}/>}
 </AppLayout>
}
