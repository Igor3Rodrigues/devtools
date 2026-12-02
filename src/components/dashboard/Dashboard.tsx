import { useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Tool } from '../../core/registry/catalog'
import { categories, groups, filterTools, toolGroup } from '../../core/registry/catalog'
import ToolGrid from './ToolGrid'
const compactQuery = '(max-width: 760px), (max-height: 820px)'
function subscribe(callback: () => void) {
 const media = window.matchMedia?.(compactQuery)
 media?.addEventListener('change', callback)
 return () => media?.removeEventListener('change', callback)
}
function compactSnapshot() { return window.matchMedia?.(compactQuery).matches ?? false }
function PagedTools({items,pt,favorites,onToggle}:{items:readonly Tool[];pt:boolean;favorites:readonly string[];onToggle:(id:string)=>void}) {
 const compact = useSyncExternalStore(subscribe, compactSnapshot, () => false)
 const size = compact ? 3 : 9
 const [requested,setPage] = useState(0)
 const count = Math.max(1, Math.ceil(items.length / size))
 const page = Math.min(requested,count-1)
 return <><ToolGrid items={items.slice(page*size,(page+1)*size)} pt={pt} favorites={favorites} onToggle={onToggle}/><div role="group" className="dt-pagination" aria-label={pt?'Paginação de ferramentas':'Tool pagination'}><button type="button" aria-label={pt?'Página anterior':'Previous page'} disabled={page===0} onClick={()=>setPage(page-1)}><ChevronLeft size={20}/></button><span aria-live="polite">{pt?'Página':'Page'} {page+1} {pt?'de':'of'} {count}</span><button type="button" aria-label={pt?'Próxima página':'Next page'} disabled={page+1>=count} onClick={()=>setPage(page+1)}><ChevronRight size={20}/></button></div></>
}
export default function Dashboard({pt,category,query,favorites,onCategory,onToggle}:{pt:boolean;category:string;query:string;favorites:readonly string[];onCategory:(id:string)=>void;onToggle:(id:string)=>void}) {
 const filtered=filterTools(category,query,favorites)
 const grouped=category==='main'||category==='all'
 const paged=groups.some(g=>g[0]===category)&&!query.trim()
 const title=categories.find(c=>c[0]===category)
 return <section className={`dt-content dt-dashboard dt-workspace${paged?' dt-paged':''}`}><div className="dt-workspace-heading"><h1>{title?.[pt?1:2] ?? 'DevTools'}</h1><p className="dt-muted">{pt?'Seu ambiente de desenvolvimento em um só lugar.':'Your development workspace in one place.'}</p><p className="dt-muted" aria-live="polite" aria-atomic="true">{filtered.length} {pt?'ferramentas':'tools'}</p></div>
 <div className="dt-workspace-tools" role="group" aria-label={pt?'Filtrar ferramentas':'Filter tools'}>
 {grouped ? groups.map(([id,p,e,color])=>{const items=filtered.filter(t=>toolGroup(t)===id);return items.length>0 && <section key={id} className="dt-tool-section" style={{'--group-color':color} as CSSProperties}><div className="dt-section-heading"><h2>{pt?p:e}</h2>{category==='main' && <button onClick={()=>onCategory(id)}>{pt?'Ver todas':'View all'}</button>}</div><div className={category==='main'?'dt-horizontal':''} tabIndex={category==='main'?0:undefined} role={category==='main'?'region':undefined} aria-label={pt?p:e}><ToolGrid items={items} pt={pt} favorites={favorites} onToggle={onToggle}/></div></section>}) : paged ? <PagedTools key={JSON.stringify([category,query])} items={filtered} pt={pt} favorites={favorites} onToggle={onToggle}/> : <ToolGrid items={filtered} pt={pt} favorites={favorites} onToggle={onToggle}/>}
 {!filtered.length && <p role="status">{pt?'Nenhuma ferramenta encontrada.':'No tools found.'}</p>}</div></section>
}
