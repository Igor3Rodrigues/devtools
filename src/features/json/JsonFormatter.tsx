import { useState } from 'react'
import { transformJson } from './transform'

export default function JsonFormatter({ pt }: { pt: boolean }) {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [indent, setIndent] = useState(2)
  const [message, setMessage] = useState('')
  function run(mode: 'format' | 'minify' | 'validate') {
    try {
      const result = transformJson(input, mode === 'minify' ? null : indent)
      setOutput(mode === 'validate' ? '' : result)
      setMessage(pt ? 'JSON válido.' : 'Valid JSON.')
    } catch {
      setOutput('')
      setMessage(pt ? 'JSON inválido. Verifique a sintaxe.' : 'Invalid JSON. Check syntax.')
    }
  }
  async function copy() {
    try { await navigator.clipboard.writeText(output); setMessage(pt ? 'Copiado!' : 'Copied!') }
    catch { setMessage(pt ? 'Não foi possível copiar.' : 'Could not copy.') }
  }
  return <div className="dt-json">
    <h1>JSON Formatter</h1><p className="dt-muted">{pt ? 'Formate, compacte e valide JSON localmente.' : 'Format, minify and validate JSON locally.'}</p>
    <div className="dt-filters">
      <button onClick={() => run('format')}>{pt ? 'Formatar' : 'Format'}</button>
      <button onClick={() => run('minify')}>{pt ? 'Compactar' : 'Minify'}</button>
      <button onClick={() => run('validate')}>{pt ? 'Validar' : 'Validate'}</button>
      <select aria-label={pt ? 'Indentação' : 'Indentation'} value={indent} onChange={e => setIndent(Number(e.target.value))}><option value={2}>{pt?'2 espaços':'2 spaces'}</option><option value={4}>{pt?'4 espaços':'4 spaces'}</option></select>
      <button onClick={() => { setInput('{"project":"DevTools","openSource":true}'); setOutput(''); setMessage('') }}>{pt ? 'Exemplo' : 'Example'}</button>
      <button onClick={() => { setInput(''); setOutput(''); setMessage('') }}>{pt ? 'Limpar' : 'Clear'}</button>
      <button disabled={!output} onClick={() => void copy()}>{pt ? 'Copiar resultado' : 'Copy result'}</button>
    </div>
    <div className="dt-json-grid"><label>{pt ? 'Entrada' : 'Input'}<textarea spellCheck={false} value={input} onChange={e => { setInput(e.target.value); setOutput(''); setMessage('') }}/></label><label>{pt ? 'Resultado' : 'Output'}<textarea readOnly spellCheck={false} value={output}/></label></div>
    <p role="status">{message}</p><p className="dt-muted">{pt ? 'Dados não são enviados nem armazenados. Números muito grandes podem perder precisão; chaves duplicadas são consolidadas.' : 'Data is not sent or stored. Very large numbers may lose precision; duplicate keys are consolidated.'}</p>
  </div>
}
