import { useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { downloadFile } from './download'
export default function Markdown({pt}:{pt:boolean}) {
  const [value,setValue]=useState('# DevTools\n\n**Markdown**')
  const [notice,setNotice]=useState('')
  const [mode,setMode]=useState('split')
  const editor=useRef<HTMLTextAreaElement>(null)
  function insert(before:string,after:string) { const el=editor.current; if(!el)return; const start=el.selectionStart,end=el.selectionEnd; setValue(value.slice(0,start)+before+value.slice(start,end)+after+value.slice(end)); el.focus() }
  return <div className="dt-extra"><h1>Markdown Editor</h1><div className="dt-extra-bar">{[['B','**','**'],['I','_','_'],['H1','# ',''],['List','- ',''],['Code','`','`']].map(([label,b,a])=><button key={label} title={({B:pt?'Negrito':'Bold',I:pt?'Itálico':'Italic',H1:pt?'Título':'Heading',List:pt?'Lista':'List',Code:pt?'Código':'Code'} as Record<string,string>)[label]} disabled={mode==='preview'} onClick={()=>insert(b,a)}>{label}</button>)}<select aria-label={pt?'Visualização':'View'} value={mode} onChange={e=>setMode(e.target.value)}><option value="split">{pt?'Dividido':'Split'}</option><option value="edit">{pt?'Editor':'Editor'}</option><option value="preview">Preview</option></select><label>{pt?'Importar':'Import'} <input type="file" accept=".md,.markdown,.txt" onChange={e=>{const file=e.target.files?.[0];if(file)void file.text().then(setValue,()=>setNotice(pt?'Falha ao importar':'Import failed'))}}/></label><button onClick={()=>downloadFile(new Blob([value],{type:'text/markdown;charset=utf-8'}),'document.md')}>{pt?'Exportar MD':'Export MD'}</button></div><div className={mode==='split'?'dt-extra-split':'dt-extra-single'}>{mode!=='preview'&&<textarea ref={editor} aria-label="Markdown" value={value} onChange={e=>setValue(e.target.value)}/>}{mode!=='edit'&&<div className="dt-md-preview" role="region" aria-label={pt?'Prévia Markdown':'Markdown preview'} tabIndex={0}><ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml components={{img:({alt})=><span>{alt||'[image]'}</span>,a:({children})=><span>{children}</span>}}>{value}</ReactMarkdown></div>}</div><p>{value.trim()?value.trim().split(/\s+/).length:0} {pt?'palavras':'words'} · {value.length} {pt?'caracteres':'characters'}</p><p role="status">{notice}</p></div>
}
