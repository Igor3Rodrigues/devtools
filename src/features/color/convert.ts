export type RGB = [number, number, number]
export type HSL = [number, number, number]
export function hexToRgb(hex: string): RGB {
  let value = hex.trim().replace(/^#/, '')
  if (/^[\da-f]{3}$/i.test(value)) value = [...value].map(c => c + c).join('')
  if (!/^[\da-f]{6}$/i.test(value)) throw new Error('Invalid HEX')
  return [0, 2, 4].map(i => parseInt(value.slice(i, i + 2), 16)) as RGB
}
export function rgbToHex(rgb: RGB): string {
  if (rgb.some(v => !Number.isFinite(v) || v < 0 || v > 255)) throw new Error('Invalid RGB')
  return '#' + rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')
}
export function rgbToHsl(rgb: RGB): HSL {
  const [r,g,b] = rgb.map(v => v / 255)
  const max = Math.max(r,g,b), min = Math.min(r,g,b), d = max-min, l = (max+min)/2
  const h = !d ? 0 : max === r ? ((g-b)/d+6)%6 : max === g ? (b-r)/d+2 : (r-g)/d+4
  return [h*60, d ? d/(1-Math.abs(2*l-1))*100 : 0, l*100]
}
export function hslToRgb([h,s,l]: HSL): RGB {
  if (![h,s,l].every(Number.isFinite) || s<0 || s>100 || l<0 || l>100) throw new Error('Invalid HSL')
  h = ((h%360)+360)%360; s/=100; l/=100
  const a = s*Math.min(l,1-l)
  const f = (n: number) => { const k=(n+h/30)%12; return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))) }
  return [f(0),f(8),f(4)]
}
export function contrast(a: RGB,b: RGB): number {
  const lum = (rgb: RGB) => rgb.map(v => { const c=v/255; return c<=0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4 }).reduce((sum,v,i)=>sum+v*[0.2126,0.7152,0.0722][i],0)
  const x=lum(a), y=lum(b)
  return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)
}
export function palette(rgb: RGB, offsets: number[]): string[] {
  const [h,s,l]=rgbToHsl(rgb)
  return offsets.map(offset=>rgbToHex(hslToRgb([h+offset,s,l])))
}
