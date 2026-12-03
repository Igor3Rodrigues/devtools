import { navigate, toolHref } from '../../core/navigation/routes'
import { Braces, Binary, Fingerprint, KeyRound, Palette, Clock, FileCode, QrCode, Link, Star, ArrowUpRight, CodeXml, Code, Database, Table, ArrowLeftRight, HardDrive, Paintbrush, ShieldCheck, LockKeyhole, FileCheck, Shield } from 'lucide-react'
import { availableTools, toolGroup } from '../../core/registry/catalog'
import type { Tool } from '../../core/registry/catalog'
const toolIcons = { json: Braces, base64: Binary, uuid: Fingerprint, password: KeyRound, color: Palette, timestamp: Clock, markdown: FileCode, qr: QrCode, url: Link, 'xml': CodeXml, 'html': Code, 'css': Paintbrush, 'sql': Database, 'yaml': ArrowLeftRight, 'csv': Table, 'number-base': Binary, 'data-size': HardDrive, hash: Fingerprint, jwt: ShieldCheck, aes: LockKeyhole, 'password-strength': Shield, checksum: FileCheck, 'html-entity': CodeXml }
export default function ToolCard({tool,pt,favorites,onToggle}:{tool:Tool;pt:boolean;favorites:readonly string[];onToggle:(id:string)=>void}) {
const [id,name,p,e] = tool
const ToolIcon = toolIcons[id]
return <article className="dt-card" data-tool={id} data-group={toolGroup(tool)} ><div className="dt-card-top"><span className="dt-symbol"><ToolIcon size={32} aria-hidden="true"/></span><button aria-label={`${pt?'Favoritar':'Favorite'} ${name}`} aria-pressed={favorites.includes(id)} onClick={()=>onToggle(id)}><Star size={19} fill={favorites.includes(id)?'currentColor':'none'} aria-hidden="true"/></button></div><h2>{name}</h2><p>{pt?p:e}</p>{availableTools.has(id) ? <a className="dt-status" href={toolHref(id)} onClick={event=>{if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey&&event.button===0){event.preventDefault();navigate(toolHref(id))}}}>{pt?'Abrir ferramenta':'Open tool'} <ArrowUpRight size={16} aria-hidden="true"/></a> : <span className="dt-status">{pt?'Em breve':'Coming soon'}</span>}</article>
}
