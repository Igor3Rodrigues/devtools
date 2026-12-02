import { useState } from 'react'
import { generatePassword, generateUuids, type PasswordOptions } from './generate'

export default function Generator({ pt, kind }: { pt: boolean; kind: 'uuid' | 'password' }) {
  const [count, setCount] = useState(1)
  const [options, setOptions] = useState<PasswordOptions>({ length: 24, upper: true, lower: true, digits: true, symbols: true, excludeAmbiguous: false })
  const [values, setValues] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const uuid = kind === 'uuid'
  function run() {
    try { setValues(uuid ? generateUuids(count) : [generatePassword(options)]); setMessage('') }
    catch { setValues([]); setMessage(pt ? 'Configuração inválida ou Web Crypto indisponível.' : 'Invalid options or Web Crypto unavailable.') }
  }
  async function copy(value: string) {
    try { await navigator.clipboard.writeText(value); setMessage(pt ? 'Copiado!' : 'Copied!') }
    catch { setMessage(pt ? 'Não foi possível copiar.' : 'Could not copy.') }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([values.join('\n')], { type: 'text/plain' }))
    const link = document.createElement('a'); link.href = url; link.download = 'uuids.txt'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const flags = [['upper','Maiúsculas','Uppercase'],['lower','Minúsculas','Lowercase'],['digits','Números','Digits'],['symbols','Símbolos','Symbols'],['excludeAmbiguous','Excluir caracteres ambíguos','Exclude ambiguous characters']] as const
  return <div className="dt-json">
    <h1>{uuid ? 'UUID Generator' : 'Password Generator'}</h1>
    <p className="dt-muted">{pt ? 'Geração local com Web Crypto.' : 'Local generation with Web Crypto.'}</p>
    <div className="dt-filters">
      {uuid ? <label>{pt ? 'Quantidade (1–100)' : 'Count (1–100)'} <input type="number" min={1} max={100} value={count} onChange={e => setCount(Number(e.target.value))}/></label> : <><label>{pt ? 'Comprimento (8–128)' : 'Length (8–128)'} <input type="number" min={8} max={128} value={options.length} onChange={e => setOptions(old => ({ ...old, length: Number(e.target.value) }))}/></label>{flags.map(([key,p,e]) => <label key={key}><input type="checkbox" checked={options[key]} onChange={event => setOptions(old => ({ ...old, [key]: event.target.checked }))}/> {pt ? p : e}</label>)}</>}
    </div>
    <div className="dt-filters"><button onClick={run}>{pt ? 'Gerar' : 'Generate'}</button><button disabled={!values.length} onClick={() => void copy(values.join('\n'))}>{pt ? 'Copiar tudo' : 'Copy all'}</button><button disabled={!values.length} onClick={() => { setValues([]); setMessage('') }}>{pt ? 'Limpar' : 'Clear'}</button>{uuid && <button disabled={!values.length} onClick={download}>{pt ? 'Exportar TXT' : 'Export TXT'}</button>}</div>
    <div className="dt-json-grid"><label>{pt ? 'Resultado' : 'Output'}<textarea readOnly spellCheck={false} value={values.join('\n')}/></label></div>
    {uuid && values.map((value,index) => <div className="dt-filters" key={`${index}-${value}`}><code>{value}</code><button onClick={() => void copy(value)}>{pt ? 'Copiar' : 'Copy'}</button></div>)}
    <p role="status">{message}</p><p className="dt-muted">{pt ? 'Resultados não são armazenados pelo aplicativo. Use HTTPS ou localhost.' : 'Results are not stored by the app. Use HTTPS or localhost.'}</p>
  </div>
}
