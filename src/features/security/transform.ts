export type Algorithm = 'SHA-256'|'SHA-384'|'SHA-512'
const encoder = new TextEncoder()
const decoder = new TextDecoder('utf-8',{fatal:true})
export async function hash(value: string|ArrayBuffer, algorithm: Algorithm) {
  const result = await crypto.subtle.digest(algorithm,typeof value==='string'?encoder.encode(value):value)
  return Array.from(new Uint8Array(result),b=>b.toString(16).padStart(2,'0')).join('')
}
function b64(bytes: Uint8Array) { return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')) }
function unb64(value: string) { return Uint8Array.from(atob(value),c=>c.charCodeAt(0)) }
export function decodeJwt(value: string) {
  const parts=value.trim().split('.')
  if(parts.length!==3 || !parts.every(p=>/^[A-Za-z0-9_-]*$/.test(p))) throw new Error('Invalid JWT')
  const parse=(p:string)=>JSON.parse(decoder.decode(unb64(p.replace(/-/g,'+').replace(/_/g,'/'))))
  const header=parse(parts[0]), payload=parse(parts[1])
  if(!header || typeof header!=='object' || Array.isArray(header) || !payload || typeof payload!=='object' || Array.isArray(payload)) throw new Error('Invalid JWT')
  return JSON.stringify({header,payload,expiration:typeof payload.exp==='number' && Number.isFinite(payload.exp)?new Date(payload.exp*1000).toISOString():null},null,2)
}
async function key(password:string,salt:Uint8Array<ArrayBuffer>) {
  if(!password) throw new Error('Password required')
  const material=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export async function aes(value:string,password:string,reverse:boolean) {
  if(reverse) {
    const [version,s,i,c,...extra]=value.trim().split('.')
    if(version!=='dt1'||!s||!i||!c||extra.length) throw new Error('Invalid envelope')
    const salt=unb64(s),iv=unb64(i),cipher=unb64(c)
    if(salt.length!==16||iv.length!==12||cipher.length<16) throw new Error('Invalid envelope')
    return decoder.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},await key(password,salt),cipher))
  }
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(password,salt),encoder.encode(value))
  return ['dt1',b64(salt),b64(iv),b64(new Uint8Array(cipher))].join('.')
}
export function strength(value:string) {
  if(!value) return 0
  if(/^(password|senha|qwerty|123456|admin)/i.test(value)||/^(.)\1+$/.test(value)) return 1
  return Math.min(4,Number(value.length>=8)+Number(value.length>=12)+Number(value.length>=16)+Number(value.length>=20))
}
const entities:Record<string,string>={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}
export function entity(value:string,reverse:boolean) {
  if(!reverse) return Array.from(value,c=>entities[c]??(c.codePointAt(0)!>127?`&#${c.codePointAt(0)};`:c)).join('')
  return value.replace(/&(?:#x[0-9a-f]+|#[0-9]+|amp|lt|gt|quot|apos|nbsp);/gi,m=>{
    if(m.startsWith('&#')) {const n=m[2].toLowerCase()==='x'?parseInt(m.slice(3,-1),16):Number(m.slice(2,-1));return n>0&&n<=0x10ffff&&!(n>=0xd800&&n<=0xdfff)?String.fromCodePoint(n):m}
    return ({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'",'&nbsp;':'\u00a0'} as Record<string,string>)[m]??m
  })
}
