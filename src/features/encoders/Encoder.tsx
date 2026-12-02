import { useState } from 'react'
import { encodeBase64, decodeBase64, encodeUrl, decodeUrl } from './transform'

export default function Encoder({ pt, kind }: { pt: boolean; kind: 'base64' | 'url' }) {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [message, setMessage] = useState('')
  const base64 = kind === 'base64'
  function reset(value: string) { setInput(value); setOutput(''); setMessage('') }
  function run(decode: boolean) {
    try {
      const transform = base64 ? (decode ? decodeBase64 : encodeBase64) : (decode ? decodeUrl : encodeUrl)
      setOutput(transform(input)); setMessage(pt ? 'Concluído.' : 'Done.')
    } catch { setOutput(''); setMessage(pt ? 'Entrada inválida ou texto UTF-8 incompatível.' : 'Invalid input or incompatible UTF-8 text.') }
  }
  async function copy() {
    try { await navigator.clipboard.writeText(output); setMessage(pt ? 'Copiado!' : 'Copied!') }
    catch { setMessage(pt ? 'Não foi possível copiar.' : 'Could not copy.') }
  }
  return <div className="dt-json">
    <h1>{base64 ? 'Base64 Encoder / Decoder' : 'URL Encoder / Decoder'}</h1>
    <p className="dt-muted">{base64 ? (pt ? 'Converta texto UTF-8 para Base64 e vice-versa.' : 'Convert UTF-8 text to Base64 and back.') : (pt ? 'Codifique componentes de URL, não endereços completos.' : 'Encode URL components, not entire addresses.')}</p>
    <div className="dt-filters">
      <button onClick={() => run(false)}>{pt ? 'Codificar' : 'Encode'}</button>
      <button onClick={() => run(true)}>{pt ? 'Decodificar' : 'Decode'}</button>
      <button onClick={() => reset(base64 ? 'Olá, DevTools!' : 'Olá mundo & teste=1')}>{pt ? 'Exemplo' : 'Example'}</button>
      <button onClick={() => reset('')}>{pt ? 'Limpar' : 'Clear'}</button>
      <button disabled={!output} onClick={() => reset(output)}>{pt ? 'Usar resultado como entrada' : 'Use output as input'}</button>
      <button disabled={!output} onClick={() => void copy()}>{pt ? 'Copiar resultado' : 'Copy output'}</button>
    </div>
    <div className="dt-json-grid"><label>{pt ? 'Entrada' : 'Input'}<textarea spellCheck={false} value={input} onChange={e => reset(e.target.value)}/></label><label>{pt ? 'Resultado' : 'Output'}<textarea readOnly spellCheck={false} value={output}/></label></div>
    <p role="status">{message}</p><p className="dt-muted">{pt ? 'Processamento local. Entradas não são armazenadas. Codificação não é criptografia.' : 'Local processing. Inputs are not stored. Encoding is not encryption.'}</p>
  </div>
}
