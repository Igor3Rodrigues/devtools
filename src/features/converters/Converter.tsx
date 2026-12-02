import { useState } from 'react'
import { downloadFile } from '../extra/download'
import { bases, units, numberBase, dataSize, yamlConvert, csvConvert, formatCode, validateXml } from './transform'
import { tools } from '../../core/registry/catalog'
import type { ToolId } from '../../core/registry/catalog'
type Kind = Extract<ToolId,'xml'|'html'|'css'|'sql'|'yaml'|'csv'|'number-base'|'data-size'>
export default function Converter({kind,pt}:{kind:Kind;pt:boolean}) {
  const [input,setInput]=useState('')
  const [output,setOutput]=useState('')
  const [message,setMessage]=useState('')
  const [reverse,setReverse]=useState(false)
  const [from,setFrom]=useState(kind==='number-base'?'10':'B')
  const [to,setTo]=useState(kind==='number-base'?'16':'KiB')
  const [busy,setBusy]=useState(false)
  const numeric=kind==='number-base'||kind==='data-size'
  const bidirectional=kind==='yaml'||kind==='csv'
  const choices=kind==='number-base'?bases.map(String):units
  const tool=tools.find(t=>t[0]===kind)!
  async function run(validate=false) {
    setBusy(true);setOutput('');setMessage('')
    try {
      if (validate) { validateXml(input); setMessage(pt?'XML válido.':'Valid XML.'); return }
      const result=kind==='number-base'?numberBase(input,Number(from),Number(to)):kind==='data-size'?dataSize(input,from,to):kind==='yaml'?yamlConvert(input,reverse):kind==='csv'?csvConvert(input,reverse):await formatCode(kind,input)
      setOutput(result);setMessage(pt?'Concluído.':'Done.')
    } catch {setMessage(pt?'Entrada inválida ou não suportada.':'Invalid or unsupported input.')}
    finally {setBusy(false)}
  }
  async function copy(){try{await navigator.clipboard.writeText(output);setMessage(pt?'Copiado!':'Copied!')}catch{setMessage(pt?'Falha ao copiar.':'Copy failed.')}}
  return <div className="dt-json"><h1>{tool[1]}</h1><p className="dt-muted">{pt?tool[2]:tool[3]}</p><div className="dt-filters">
    {numeric&&<><label>{pt?'De':'From'} <select disabled={busy} value={from} onChange={e=>{setFrom(e.target.value);setOutput('')}}>{choices.map(v=><option key={v}>{v}</option>)}</select></label><label>{pt?'Para':'To'} <select disabled={busy} value={to} onChange={e=>{setTo(e.target.value);setOutput('')}}>{choices.map(v=><option key={v}>{v}</option>)}</select></label></>}
    {bidirectional&&<label>{pt?'Direção':'Direction'} <select disabled={busy} value={String(reverse)} onChange={e=>{setReverse(e.target.value==='true');setOutput('')}}><option value="false">JSON → {kind.toUpperCase()}</option><option value="true">{kind.toUpperCase()} → JSON</option></select></label>}
    <button disabled={busy} onClick={()=>void run()}>{numeric||bidirectional?(pt?'Converter':'Convert'):(pt?'Formatar':'Format')}</button><button disabled={busy} onClick={()=>{setInput('');setOutput('');setMessage('')}}>{pt?'Limpar':'Clear'}</button><button disabled={!output||busy} onClick={()=>void copy()}>{pt?'Copiar resultado':'Copy result'}</button>{kind==='xml'&&<button disabled={busy} onClick={()=>void run(true)}>{pt?'Validar XML':'Validate XML'}</button>}<button disabled={!output||busy} onClick={()=>downloadFile(new Blob([output],{type:'text/plain;charset=utf-8'}),'devtools-result.txt')}>{pt?'Exportar TXT':'Export TXT'}</button></div>
    <div className="dt-json-grid"><label>{pt?'Entrada':'Input'}<textarea disabled={busy} value={input} spellCheck={false} onChange={e=>{setInput(e.target.value);setOutput('');setMessage('')}}/></label><label>{pt?'Resultado':'Output'}<textarea readOnly value={output} spellCheck={false}/></label></div><p role="status">{message}</p><p className="dt-muted">{kind==='csv'?(pt?'CSV aceita objetos planos e importa valores como texto.':'CSV accepts flat objects and imports values as strings.'):(pt?'Processamento local.':'Local processing.')}</p></div>
}
