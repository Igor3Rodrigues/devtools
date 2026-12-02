import { describe, expect, it } from 'vitest'
import { encodeBase64, decodeBase64, encodeUrl, decodeUrl } from '../src/features/encoders/transform'
describe('Base64', () => {
  it('encodes ASCII', () => expect(encodeBase64('hello')).toBe('aGVsbG8='))
  it('decodes ASCII', () => expect(decodeBase64('aGVsbG8=')).toBe('hello'))
  it('round trips Unicode', () => expect(decodeBase64(encodeBase64('Olá 🌍'))).toBe('Olá 🌍'))
  it('accepts whitespace', () => expect(decodeBase64('aGVs\nbG8=')).toBe('hello'))
  it('rejects malformed input', () => expect(() => decodeBase64('%%%')).toThrow())
  it('rejects invalid UTF-8', () => expect(() => decodeBase64('/w==')).toThrow())
})
describe('URL components', () => {
  it('encodes reserved characters', () => expect(encodeUrl('a b&c=1')).toBe('a%20b%26c%3D1'))
  it('round trips Unicode', () => expect(decodeUrl(encodeUrl('Olá 🌍'))).toBe('Olá 🌍'))
  it('preserves literal plus on decode', () => expect(decodeUrl('a+b')).toBe('a+b'))
  it('rejects malformed escapes', () => expect(() => decodeUrl('%ZZ')).toThrow())
})
