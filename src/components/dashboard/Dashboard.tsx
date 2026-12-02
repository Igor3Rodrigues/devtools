import { ShieldCheck } from 'lucide-react'
import { categories, filterTools } from '../../core/registry/catalog'
import DashboardHero from './DashboardHero'
import ToolGrid from './ToolGrid'
export default function Dashboard({pt,category,query,favorites,onCategory,onToggle}:{pt:boolean;category:string;query:string;favorites:readonly string[];onCategory:(id:string)=>void;onToggle:(id:string)=>void}) {
const filtered = filterTools(category,query,favorites)
return <section className="dt-content dt-dashboard"><DashboardHero pt={pt}/>
      <div className="dt-filters" role="group" aria-label={pt?'Filtrar ferramentas':'Filter tools'}>{categories.map(([id,p,e])=><button key={id} aria-pressed={category===id} onClick={()=>onCategory(id)}>{pt?p:e}</button>)}</div>
      <p className="dt-muted" aria-live="polite" aria-atomic="true">{filtered.length} {pt?'ferramentas':'tools'}</p>
<ToolGrid items={filtered} pt={pt} favorites={favorites} onToggle={onToggle}/>
      {!filtered.length && <p role="status">{pt?'Nenhuma ferramenta encontrada.':'No tools found.'}</p>}
      <footer className="dt-footer"><ShieldCheck size={17} aria-hidden="true"/> DevTools · {pt?'Catálogo inicial · Sem cadastro':'Initial catalog · No account required'}</footer></section>
}
