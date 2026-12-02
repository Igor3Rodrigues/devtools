import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { downloadFile } from './download'
type Level='L'|'M'|'Q'|'H'
export default function QR({pt}:{pt:boolean}) {
  const [value,setValue]=useState('https://github.com/Igor3Rodrigues/devtools')
  const [size,setSize]=useState(256)
  const [level,setLevel]=useState<Level>('M')
  const [dark,setDark]=useState('#000000')
  const [light,setLight]=useState('#ffffff')
  const [png,setPng]=useState('')
  const [svg,setSvg]=useState('')
  const [error,setError]=useState(false)
  useEffect(()=>{let live=true; const options={width:size,margin:4,errorCorrectionLevel:level,color:{dark,light}}; const timer=window.setTimeout(()=>{if(!value.trim())return; void Promise.all([QRCode.toDataURL(value,options),QRCode.toString(value,{...options,type:'svg'})]).then(([p,s])=>{if(live){setPng(p);setSvg(s);setError(false)}},()=>{if(live){setPng('');setSvg('');setError(true)}})},150);return()=>{live=false;window.clearTimeout(timer)}},[value,size,level,dark,light])
  function reset(){setPng('');setSvg('');setError(false)}
  return <div className="dt-extra"><h1>QR Code Generator</h1><textarea aria-label={pt?'Texto ou URL':'Text or URL'} value={value} onChange={e=>{reset();setValue(e.target.value)}}/><div className="dt-extra-bar"><label>{pt?'Tamanho':'Size'} <select value={size} onChange={e=>{reset();setSize(Number(e.target.value))}}>{[128,256,512,1024].map(n=><option key={n}>{n}</option>)}</select></label><label>{pt?'Correção':'Correction'} <select value={level} onChange={e=>{reset();setLevel(e.target.value as Level)}}>{['L','M','Q','H'].map(n=><option key={n}>{n}</option>)}</select></label><label>{pt?'Código':'Code'} <input type="color" value={dark} onChange={e=>{reset();setDark(e.target.value)}}/></label><label>{pt?'Fundo':'Background'} <input type="color" value={light} onChange={e=>{reset();setLight(e.target.value)}}/></label></div>{error&&<p role="alert">{pt?'Não foi possível gerar o QR. Reduza o texto.':'Could not generate QR. Shorten the text.'}</p>}{png&&<img className="dt-qr-image" src={png} alt="QR Code"/>}<div className="dt-extra-bar"><button disabled={!png} onClick={()=>{const a=document.createElement('a');a.href=png;a.download='qrcode.png';a.click()}}>PNG</button><button disabled={!svg} onClick={()=>downloadFile(new Blob([svg],{type:'image/svg+xml'}),'qrcode.svg')}>SVG</button></div><p className="dt-muted">{pt?'Use cores contrastantes e teste a leitura antes de compartilhar.':'Use contrasting colors and test scanning before sharing.'}</p></div>
}
