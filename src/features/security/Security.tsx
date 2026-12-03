import { useState } from 'react'
import { tools } from '../../core/registry/catalog'
import { hash, decodeJwt, aes, strength, entity } from './transform'
import type { Algorithm } from './transform'
type Kind='hash'|'jwt'|'aes'|'password-strength'|'checksum'|'html-entity'
export default function Security({kind,pt}:{kind:Kind;pt:boolean}) {
 const [input,setInput]=useState(''),[output,setOutput]=useState(''),[password,setPassword]=useState(''),[expected,setExpected]=useState(''),[message,setMessage]=useState('')
 const [algorithm,setAlgorithm]=useState<Algorithm>('SHA-256'),[reverse,setReverse]=useState(false),[busy,setBusy]=useState(false),[file,setFile]=useState<File|null>(null)
 const tool=tools.find(t=>t[0]===kind)!,digest=kind==='hash'||kind==='checksum',secret=kind==='password-strength',direction=kind==='aes'||kind==='html-entity'
 async function run(){setBusy(true);setOutput('');setMessage('');try{
 let result:string
 if(kind==='checksum'){if(!file||file.size>64*1024*1024)throw new Error('File required or too large');result=await hash(await file.arrayBuffer(),algorithm)}
 else if(kind==='hash')result=await hash(input,algorithm)
 else if(kind==='jwt')result=decodeJwt(input)
 else if(kind==='aes')result=await aes(input,password,reverse)
 else if(kind==='html-entity')result=entity(input,reverse)
 else result=`${strength(input)}/4`
 setOutput(result);setMessage(pt?'Concluído.':'Done.')
 }catch{setMessage(pt?'Entrada inválida ou operação indisponível.':'Invalid input or unavailable operation.')}finally{setBusy(false)}}
 async function copy(){try{await navigator.clipboard.writeText(output);setMessage(pt?'Copiado!':'Copied!')}catch{setMessage(pt?'Falha ao copiar.':'Copy failed.')}}
 return <div className="dt-json"><h1>{tool[1]}</h1><p className="dt-muted">{pt?tool[2]:tool[3]}</p><div className="dt-filters">
 {digest&&<label>{pt?'Algoritmo':'Algorithm'} <select disabled={busy} value={algorithm} onChange={e=>{setAlgorithm(e.target.value as Algorithm);setOutput('')}}>{['SHA-256','SHA-384','SHA-512'].map(a=><option key={a}>{a}</option>)}</select></label>}
 {direction&&<label>{pt?'Direção':'Direction'} <select disabled={busy} value={String(reverse)} onChange={e=>{setReverse(e.target.value==='true');setOutput('')}}><option value="false">{kind==='aes'?(pt?'Criptografar':'Encrypt'):(pt?'Codificar':'Encode')}</option><option value="true">{kind==='aes'?(pt?'Descriptografar':'Decrypt'):(pt?'Decodificar':'Decode')}</option></select></label>}
 <button disabled={busy} onClick={()=>void run()}>{pt?'Executar':'Run'}</button><button disabled={busy||!output||secret} onClick={()=>void copy()}>{pt?'Copiar resultado':'Copy result'}</button><button disabled={busy} onClick={()=>{setInput('');setPassword('');setOutput('');setExpected('');setFile(null);setMessage('')}}>{pt?'Limpar':'Clear'}</button></div>
 {kind==='checksum'?<label>{pt?'Arquivo (até 64 MiB)':'File (up to 64 MiB)'}<input key={file===null?'empty':'selected'} type="file" disabled={busy} onChange={e=>{setFile(e.target.files?.[0]??null);setOutput('')}}/>{file?.name}</label>:secret?<label>{pt?'Senha de exemplo':'Sample password'}<input type="password" autoComplete="off" disabled={busy} value={input} onChange={e=>{setInput(e.target.value);setOutput('')}}/></label>:<label>{pt?'Entrada':'Input'}<textarea disabled={busy} value={input} onChange={e=>{setInput(e.target.value);setOutput('')}}/></label>}
 {kind==='aes'&&<label>{pt?'Senha':'Password'}<input type="password" autoComplete="off" disabled={busy} value={password} onChange={e=>{setPassword(e.target.value);setOutput('')}}/></label>}
 <label>{pt?'Resultado':'Output'}<textarea readOnly value={output}/></label>
 {digest&&<label>{pt?'Hash esperado':'Expected hash'}<input value={expected} onChange={e=>setExpected(e.target.value)}/></label>}{digest&&output&&expected.trim()&&<p>{output===expected.trim().toLowerCase()?(pt?'Coincide':'Match'):(pt?'Não coincide':'Mismatch')}</p>}
 {secret&&output&&<><meter min={0} max={4} value={Number(output[0])}/><p>{pt?'Estimativa simples, não garante segurança. Prefira senhas longas e únicas.':'Simple estimate, not a security guarantee. Prefer long unique passwords.'}</p></>}
 {kind==='jwt'&&<p>{pt?'A assinatura não é verificada. Não use tokens reais.':'Signature is not verified. Do not use real tokens.'}</p>}
 <p role="status">{message}</p><p className="dt-muted">{pt?'Processamento local.':'Local processing.'}</p></div>
}
