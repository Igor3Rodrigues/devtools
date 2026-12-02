import { Terminal, House, LayoutGrid, Star, CodeXml, ShieldCheck, Network, Palette, Zap } from 'lucide-react'
import { workspace, groups } from '../../core/registry/catalog'
const icons = [House, LayoutGrid, Star, CodeXml, ShieldCheck, Terminal, Network, Palette, Zap]
export default function Sidebar({menu,pt,category,onCategory}: {menu:boolean;pt:boolean;category:string;onCategory:(id:string)=>void}) {
 return <aside id="dt-sidebar" className={`dt-sidebar ${menu ? 'dt-open' : ''}`}>
 <div className="dt-brand"><span><Terminal size={22} aria-hidden="true"/></span> DevTools</div>
 <nav aria-label={pt?'Categorias':'Categories'}>
 <small>{pt?'ESPAÇO DE TRABALHO':'WORKSPACE'}</small>
 {workspace.map(([id,p,e],i)=>{const Icon=icons[i];return <button key={id} aria-pressed={category===id} onClick={()=>onCategory(id)}><Icon size={18} aria-hidden="true"/>{pt?p:e}</button>})}
 <small>{pt?'CATEGORIAS':'CATEGORIES'}</small>
 {groups.map(([id,p,e,color],i)=>{const Icon=icons[i+3];return <button key={id} aria-pressed={category===id} onClick={()=>onCategory(id)}><Icon size={18} color={color} aria-hidden="true"/>{pt?p:e}</button>})}
 </nav><footer>Open source · MIT</footer></aside>
}
