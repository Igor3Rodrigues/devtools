import { useState } from 'react'
import { hexToRgb, rgbToHex, rgbToHsl, hslToRgb, contrast, palette, type RGB, type HSL } from './convert'
import './color.css'
export default function ColorConverter({pt}: {pt:boolean}) {
  const [hex,setHex]=useState('#2563eb')
  const [draft,setDraft]=useState('#2563eb')
  const [message,setMessage]=useState('')
  const [background,setBackground]=useState('#ffffff')
  const rgb=hexToRgb(hex), hsl=rgbToHsl(rgb)
  const ratio=contrast(rgb,hexToRgb(background))
  function update(value:string) {setDraft(value); try {setHex(rgbToHex(hexToRgb(value)));setMessage('')} catch {setMessage(pt?'HEX inválido':'Invalid HEX')} }
  async function copy(value:string) {try {await navigator.clipboard.writeText(value);setMessage(pt?'Copiado!':'Copied!')} catch {setMessage(pt?'Não foi possível copiar.':'Could not copy.')}}
  const css=`color: ${hex};\n/* rgb(${rgb.join(', ')}) */\n/* hsl(${hsl[0].toFixed(1)}, ${hsl[1].toFixed(1)}%, ${hsl[2].toFixed(1)}%) */`
  return <div className="dt-json dt-color"><h1>Color Converter</h1><p className="dt-muted">{pt?'Converta cores e explore paletas.':'Convert colors and explore palettes.'}</p>
    <div className="dt-card dt-color-fields"><div className="dt-color-preview" style={{background:hex}}/><label>HEX <input value={draft} onChange={e=>update(e.target.value)}/></label><label>{pt?'Seletor':'Picker'} <input type="color" value={hex} onChange={e=>update(e.target.value)}/></label>
    {(['RGB','HSL'] as const).map(kind=><fieldset key={kind}><legend>{kind}</legend>{(kind==='RGB'?rgb:hsl).map((v,i)=><label key={i}>{kind[i]} <input type="number" min={0} max={kind==='RGB'?255:i===0?360:100} step={kind==='RGB'?1:0.1} value={Number(v.toFixed(1))} onChange={e=>{const n=e.target.valueAsNumber;if(!Number.isFinite(n))return;const max=kind==='RGB'?255:i===0?360:100;const next=[...(kind==='RGB'?rgb:hsl)];next[i]=Math.min(max,Math.max(0,n));update(rgbToHex(kind==='RGB'?next as RGB:hslToRgb(next as HSL)))}}/></label>)}</fieldset>)}
    <pre>{css}</pre><button onClick={()=>void copy(css)}>{pt?'Copiar CSS':'Copy CSS'}</button></div>
    <div className="dt-grid">{([['Complementar','Complementary',[0,180]],['Análoga','Analogous',[-30,0,30]],['Triádica','Triadic',[0,120,240]]] as const).map(([p,e,offsets])=><article className="dt-card" key={e}><h2>{pt?p:e}</h2><div className="dt-swatches">{palette(rgb,[...offsets]).map((c,i)=><button key={i} onClick={()=>void copy(c)}><span style={{background:c}}/>{c}</button>)}</div></article>)}</div>
    <article className="dt-card"><h2>{pt?'Contraste WCAG':'WCAG contrast'}</h2><label>{pt?'Fundo':'Background'} <input type="color" value={background} onChange={e=>setBackground(e.target.value)}/></label><p style={{background,color:hex,padding:20}}>DevTools — Aa</p><p>{ratio.toFixed(2)}:1 · AA {ratio>=4.5?'✓':'✗'} · AAA {ratio>=7?'✓':'✗'} ({pt?'texto normal':'normal text'})</p></article><p role="status">{message}</p></div>
}
