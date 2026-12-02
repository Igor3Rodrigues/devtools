import { Terminal } from 'lucide-react'
import { categories } from '../../core/registry/catalog'
export default function Sidebar({menu,pt,category,onCategory}: {menu:boolean;pt:boolean;category:string;onCategory:(id:string)=>void}) {
return <aside id="dt-sidebar" className={`dt-sidebar ${menu ? 'dt-open' : ''}`}>
      <div className="dt-brand"><span><Terminal size={22} aria-hidden="true"/></span> DevTools</div>
      <small>{pt?'ESPAÇO DE TRABALHO':'WORKSPACE'}</small>
      <nav aria-label={pt ? 'Categorias' : 'Categories'}>{categories.map(([id,p,e]) => <button key={id} aria-pressed={category===id} onClick={() => onCategory(id)}>{pt?p:e}</button>)}</nav>
      <footer>Open source · MIT</footer>
    </aside>
}
