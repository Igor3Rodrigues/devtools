import type { Tool } from '../../core/registry/catalog'
import ToolCard from './ToolCard'
export default function ToolGrid({items,pt,favorites,onToggle}:{items:readonly Tool[];pt:boolean;favorites:readonly string[];onToggle:(id:string)=>void}) {
return <div className="dt-grid">{items.map(tool=><ToolCard key={tool[0]} tool={tool} pt={pt} favorites={favorites} onToggle={onToggle}/>)}</div>
}
