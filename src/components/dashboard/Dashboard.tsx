import { useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Tool } from '../../core/registry/catalog'
import { categories, groups, filterTools, toolGroup } from '../../core/registry/catalog'
import ToolGrid from './ToolGrid'
const queries = ['(max-width: 760px)', '(max-width: 1050px)', '(max-height: 820px)']
function subscribe(callback: () => void) {
 const media = queries.map(query => window.matchMedia?.(query))
 media.forEach(m => m?.addEventListener('change', callback))
 return () => media.forEach(m => m?.removeEventListener('change', callback))
}
function layoutSnapshot() {
 return queries.findIndex(query => window.matchMedia?.(query).matches)
}
function useLayout() {
 const mode = useSyncExternalStore(subscribe, layoutSnapshot, () => -1)
 return mode === 0 ? {columns:1,rows:3,sections:1} : mode === 1 ? {columns:2,rows:2,sections:2} : {columns:3,rows:mode===2?2:3,sections:mode===2?2:3}
}
function PagedTools({items,pt,favorites,onToggle}:{items:readonly Tool[];pt:boolean;favorites:readonly string[];onToggle:(id:string)=>void}) {
 const {columns,rows} = useLayout()
 const size = columns * rows
 const [requested,setPage] = useState(0)
 const count = Math.max(1, Math.ceil(items.length / size))
 const page = Math.min(requested,count-1)
 return <><ToolGrid items={items.slice(page*size,(page+1)*size)} pt={pt} favorites={favorites} onToggle={onToggle}/><div role="group" className="dt-pagination" aria-label={pt?'Paginação de ferramentas':'Tool pagination'}><button type="button" aria-label={pt?'Página anterior':'Previous page'} disabled={page===0} onClick={()=>setPage(page-1)}><ChevronLeft size={20}/></button><span aria-live="polite">{pt?'Página':'Page'} {page+1} {pt?'de':'of'} {count}</span><button type="button" aria-label={pt?'Próxima página':'Next page'} disabled={page+1>=count} onClick={()=>setPage(page+1)}><ChevronRight size={20}/></button></div></>
}
function Catalog({items,pt,favorites,onToggle,category,onCategory}:{items:readonly Tool[];pt:boolean;favorites:readonly string[];onToggle:(id:string)=>void;category:string;onCategory:(id:string)=>void}) {
 const [tab,setTab]=useState('all')
 const [requested,setPage]=useState(0)
 const {columns,sections:sectionCount}=useLayout()
 const sections=groups.map(g=>({group:g,items:items.filter(t=>toolGroup(t)===g[0])})).filter(g=>g.items.length)
 const main=category==='main'
 const size=sectionCount
 const count=Math.max(1,Math.ceil(sections.length/size))
 const page=Math.min(requested,count-1)
 const mixed=Array.from({length:Math.max(0,...sections.map(g=>g.items.length))},(_,i)=>sections.flatMap(g=>g.items[i]?[g.items[i]]:[])).flat()
 return main ? <><div className="dt-featured">{sections.slice(page*size,(page+1)*size).map(({group:[id,p,e,color],items})=><section key={id} className="dt-tool-section" style={{'--group-color':color} as CSSProperties}><div className="dt-section-heading"><h2>{pt?p:e}</h2><button onClick={()=>onCategory(id)}>{pt?'Ver todas':'View all'}</button></div><ToolGrid items={items.slice(0,columns)} pt={pt} favorites={favorites} onToggle={onToggle}/></section>)}</div><div className="dt-pagination" role="group" aria-label={pt?'Paginação de ferramentas':'Tool pagination'}><button aria-label={pt?'Página anterior':'Previous page'} disabled={!page} onClick={()=>setPage(page-1)}><ChevronLeft/></button><span aria-live="polite">{pt?'Página':'Page'} {page+1} {pt?'de':'of'} {count}</span><button aria-label={pt?'Próxima página':'Next page'} disabled={page+1>=count} onClick={()=>setPage(page+1)}><ChevronRight/></button></div></> : <>{category==='all' && <div className="dt-filter-tabs" role="group" aria-label={pt?'Categorias do catálogo':'Catalog categories'}><button aria-pressed={tab==='all'} onClick={()=>setTab('all')}>{pt?'Todas':'All'} ({items.length})</button>{sections.map(({group:[id,p,e],items})=><button key={id} aria-pressed={tab===id} onClick={()=>setTab(id)}>{pt?p:e} ({items.length})</button>)}</div>}<PagedTools key={tab} items={category==='all'?(tab==='all'?mixed:items.filter(t=>toolGroup(t)===tab)):items} pt={pt} favorites={favorites} onToggle={onToggle}/></>
}
export default function Dashboard({pt,category,query,favorites,onCategory,onToggle}:{pt:boolean;category:string;query:string;favorites:readonly string[];onCategory:(id:string)=>void;onToggle:(id:string)=>void}) {
 const filtered=filterTools(category,query,favorites)
 const title=categories.find(c=>c[0]===category)
 return <section className="dt-content dt-dashboard dt-workspace dt-paged"><div className="dt-workspace-heading"><h1>{title?.[pt?1:2] ?? 'DevTools'}</h1><p className="dt-muted">{pt?'Seu ambiente de desenvolvimento em um só lugar.':'Your development workspace in one place.'}</p><p className="dt-muted" aria-live="polite" aria-atomic="true">{filtered.length} {pt?'ferramentas':'tools'}</p></div><div className="dt-workspace-tools" role="group" aria-label={pt?'Filtrar ferramentas':'Filter tools'}><Catalog key={JSON.stringify([category,query])} items={filtered} pt={pt} favorites={favorites} onToggle={onToggle} category={category} onCategory={onCategory}/>{!filtered.length && <p role="status">{pt?'Nenhuma ferramenta encontrada.':'No tools found.'}</p>}</div></section>
}
