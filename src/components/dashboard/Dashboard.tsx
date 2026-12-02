import type { CSSProperties } from 'react'
import { categories, groups, filterTools, toolGroup } from '../../core/registry/catalog'
import ToolGrid from './ToolGrid'
export default function Dashboard({pt,category,query,favorites,onCategory,onToggle}:{pt:boolean;category:string;query:string;favorites:readonly string[];onCategory:(id:string)=>void;onToggle:(id:string)=>void}) {
 const filtered=filterTools(category,query,favorites)
 const grouped=category==='main'||category==='all'
 const title=categories.find(c=>c[0]===category)
 return <section className="dt-content dt-dashboard dt-workspace"><div className="dt-workspace-heading"><h1>{title?.[pt?1:2] ?? 'DevTools'}</h1><p className="dt-muted">{pt?'Seu ambiente de desenvolvimento em um só lugar.':'Your development workspace in one place.'}</p><p className="dt-muted" aria-live="polite" aria-atomic="true">{filtered.length} {pt?'ferramentas':'tools'}</p></div>
 <div className="dt-workspace-tools" role="group" aria-label={pt?'Filtrar ferramentas':'Filter tools'}>
 {grouped ? groups.map(([id,p,e,color])=>{const items=filtered.filter(t=>toolGroup(t)===id);return items.length>0 && <section key={id} className="dt-tool-section" style={{'--group-color':color} as CSSProperties}><div className="dt-section-heading"><h2>{pt?p:e}</h2>{category==='main' && <button onClick={()=>onCategory(id)}>{pt?'Ver todas':'View all'}</button>}</div><div className={category==='main'?'dt-horizontal':''} tabIndex={category==='main'?0:undefined} role={category==='main'?'region':undefined} aria-label={pt?p:e}><ToolGrid items={items} pt={pt} favorites={favorites} onToggle={onToggle}/></div></section>}) : <ToolGrid items={filtered} pt={pt} favorites={favorites} onToggle={onToggle}/>}
 {!filtered.length && <p role="status">{pt?'Nenhuma ferramenta encontrada.':'No tools found.'}</p>}</div></section>
}
