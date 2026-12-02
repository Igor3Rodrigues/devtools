import { parse, stringify } from 'yaml'
import Papa from 'papaparse'
export const bases = [2, 8, 10, 16] as const
export const units = ['B','KB','MB','GB','TB','KiB','MiB','GiB','TiB'] as const
export function numberBase(input: string, from: number, to: number) {
  if (!bases.some(b=>b===from) || !bases.some(b=>b===to)) throw new Error('Invalid base')
  const value = input.trim().toLowerCase()
  if (!/^-?[0-9a-f]+$/.test(value)) throw new Error('Invalid integer')
  let n = 0n
  for (const c of value.replace(/^-/, '')) {
    const digit = parseInt(c,16)
    if (digit >= from) throw new Error('Invalid digit')
    n = n * BigInt(from) + BigInt(digit)
  }
  return (value.startsWith('-') ? -n : n).toString(to)
}
export function dataSize(input: string, from: string, to: string) {
  const factor = (unit: string) => {
    const i = units.findIndex(u=>u===unit)
    if (i < 0) throw new Error('Invalid unit')
    return i < 5 ? 1000 ** i : 1024 ** (i-4)
  }
  if (!input.trim()) throw new Error('Empty value')
  const n = Number(input) * factor(from) / factor(to)
  if (!Number.isFinite(n) || n < 0) throw new Error('Invalid value')
  return String(n)
}
export function yamlConvert(input: string, reverse: boolean) {
  return reverse ? JSON.stringify(parse(input),null,2) : stringify(JSON.parse(input))
}
export function csvConvert(input: string, reverse: boolean) {
  if (reverse) {
    const result = Papa.parse<Record<string,string>>(input,{header:true,skipEmptyLines:true,delimiter:','})
    if (result.errors.length) throw new Error('Invalid CSV')
    return JSON.stringify(result.data,null,2)
  }
  const rows: unknown = JSON.parse(input)
  if (!Array.isArray(rows) || !rows.every(row=>row && typeof row==='object' && !Array.isArray(row) && Object.values(row).every(v=>v===null || ['string','number','boolean'].includes(typeof v)))) throw new Error('Expected flat objects')
  const fields = [...new Set(rows.flatMap(row=>Object.keys(row)))]
  return Papa.unparse({fields,data:rows.map(row=>fields.map(key=>row[key] ?? ''))},{escapeFormulae:true})
}
export async function formatCode(kind: 'xml'|'html'|'css'|'sql', input: string) {
  if (kind==='sql') return (await import('sql-formatter')).format(input,{keywordCase:'upper'})
  const { format } = await import('prettier/standalone')
  const plugin = kind==='html' ? (await import('prettier/plugins/html')).default : kind==='css' ? (await import('prettier/plugins/postcss')).default : (await import('@prettier/plugin-xml')).default
  return format(input,{parser:kind,plugins:[plugin],tabWidth:2,xmlWhitespaceSensitivity:'strict'})
}
export function validateXml(input: string) {
  if (!input.trim() || /<!DOCTYPE/i.test(input)) throw new Error('Empty XML or unsupported DOCTYPE')
  const doc = new DOMParser().parseFromString(input,'application/xml')
  if (doc.getElementsByTagNameNS('http://www.mozilla.org/newlayout/xml/parsererror.xml','parsererror').length || doc.documentElement.localName==='parsererror') throw new Error('Invalid XML')
  return true
}
