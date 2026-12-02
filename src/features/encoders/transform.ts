export function encodeBase64(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}
export function decodeBase64(input: string): string {
  const clean = input.replace(/[\t\n\r ]/g, '')
  const binary = atob(clean)
  return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(binary, c => c.charCodeAt(0)))
}
export const encodeUrl = (input: string) => encodeURIComponent(input)
export const decodeUrl = (input: string) => decodeURIComponent(input)
