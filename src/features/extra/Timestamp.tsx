import { useState } from 'react'
import { fromTimestamp, fromDate } from './time'
export default function Timestamp({pt}:{pt:boolean}) {
  const [mode,setMode]=useState('s')
  const [value,setValue]=useState(()=>String(Math.floor(Date.now()/1000)))
  const [notice,setNotice]=useState('')
  let date: Date | null = null
  try { date=mode==='date'?fromDate(value):fromTimestamp(value,mode==='s'?'s':'ms') } catch { /* invalid input */ }
  const rows=date?[['Unix (s)',String(date.getTime()/1000)],['Unix (ms)',String(date.getTime())],['ISO 8601',date.toISOString()],['UTC',date.toUTCString()],[pt?'Horário local':'Local time',date.toLocaleString(pt?'pt-BR':'en-US')]]:[]
  return <div className="dt-extra"><h1>Timestamp Converter</h1><div className="dt-extra-bar"><select aria-label={pt?'Formato':'Format'} value={mode} onChange={e=>{setMode(e.target.value);setValue('')}}><option value="s">Unix (s)</option><option value="ms">Unix (ms)</option><option value="date">ISO / {pt?'Data':'Date'}</option></select><button onClick={()=>setValue(mode==='date'?new Date().toISOString():String(mode==='s'?Math.floor(Date.now()/1000):Date.now()))}>{pt?'Agora':'Now'}</button></div><input aria-label={pt?'Entrada':'Input'} value={value} onChange={e=>{setValue(e.target.value);setNotice('')}} placeholder={mode==='date'?'2026-12-02T12:00:00Z':'0'}/>{!date&&<p role="alert">{pt?'Entrada inválida':'Invalid input'}</p>}{rows.map(([name,result])=><div className="dt-extra-result" key={name}><strong>{name}</strong><code>{result}</code><button onClick={()=>void navigator.clipboard.writeText(result).then(()=>setNotice(pt?'Copiado':'Copied'),()=>setNotice(pt?'Falha ao copiar':'Copy failed'))}>{pt?'Copiar':'Copy'}</button></div>)}<p role="status">{notice}</p><p className="dt-muted">{pt?'Datas sem fuso explícito podem usar o horário local. Prefira ISO com Z ou offset.':'Dates without an explicit zone may use local time. Prefer ISO with Z or an offset.'}</p></div>
}
