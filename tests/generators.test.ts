import { describe, expect, it } from 'vitest'
import { generatePassword, generateUuids, randomIndex } from '../src/features/generators/generate'
const options = { length: 24, upper: true, lower: true, digits: true, symbols: true, excludeAmbiguous: false }
describe('generators', () => {
  it('generates UUID v4', () => expect(generateUuids(1)[0]).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/))
  it('generates batches', () => expect(generateUuids(100)).toHaveLength(100))
  it('rejects invalid count', () => expect(() => generateUuids(101)).toThrow())
  it('respects length', () => expect(generatePassword(options)).toHaveLength(24))
  it('includes selected groups', () => { const p = generatePassword(options); expect(p).toMatch(/[A-Z]/); expect(p).toMatch(/[a-z]/); expect(p).toMatch(/[0-9]/); expect(p).toMatch(/[^a-zA-Z0-9]/) })
  it('excludes ambiguous characters', () => expect(generatePassword({ ...options, excludeAmbiguous: true })).not.toMatch(/[Il1O0o]/))
  it('supports digits only', () => expect(generatePassword({ ...options, upper: false, lower: false, symbols: false })).toMatch(/^\d{24}$/))
  it('rejects empty groups', () => expect(() => generatePassword({ ...options, upper: false, lower: false, digits: false, symbols: false })).toThrow())
  it('rejects invalid length', () => expect(() => generatePassword({ ...options, length: 7 })).toThrow())
  it('rejects invalid random range', () => expect(() => randomIndex(0)).toThrow())
})
