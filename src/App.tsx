import { useEffect, useRef, useState } from 'react'
import './dashboard.css'
import './dashboard-redesign.css'
import AppLayout from './app/layouts/AppLayout'
import ToolView from './app/routes/ToolView'
import Sidebar from './components/navigation/Sidebar'
import Header from './components/navigation/Header'
import Dashboard from './components/dashboard/Dashboard'
import { currentTool, goHome } from './core/navigation/hash'
import { usePreferences } from './hooks/usePreferences'
export default function App() {
 const {pt,setLang,theme,setTheme,favorites,toggleFavorite} = usePreferences()
 const [category,setCategory] = useState('all')
 const [query,setQuery] = useState('')
 const [active,setActive] = useState(currentTool)
 const [menu,setMenu] = useState(false)
 const search = useRef<HTMLInputElement>(null)
  useEffect(() => { const sync = () => setActive(currentTool()); window.addEventListener('hashchange',sync); return () => window.removeEventListener('hashchange',sync) },[])
  useEffect(() => { const handler = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.current?.focus() } }; window.addEventListener('keydown',handler); return () => window.removeEventListener('keydown',handler) },[])
return <AppLayout theme={theme}
 sidebar={<Sidebar menu={menu} pt={pt} category={category} onCategory={id=>{setCategory(id);setMenu(false);goHome()}}/>}
 header={<Header menu={menu} pt={pt} query={query} theme={theme} search={search} onMenu={()=>setMenu(!menu)} onQuery={value=>{setQuery(value);goHome()}} onLanguage={()=>setLang(pt?'en':'pt')} onTheme={setTheme}/> }>
 {active ? <ToolView active={active} pt={pt}/> : <Dashboard pt={pt} category={category} query={query} favorites={favorites} onCategory={setCategory} onToggle={toggleFavorite}/>}
 </AppLayout>
}
