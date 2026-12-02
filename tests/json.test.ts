import { describe, expect, it } from 'vitest'
import { transformJson } from '../src/features/json/transform'

describe('transformJson', () => {
  it('formats JSON', () => expect(transformJson('{"a":1}')).toBe('{\n  "a": 1\n}'))
  it('minifies JSON', () => expect(transformJson(' [ 1, 2 ] ', null)).toBe('[1,2]'))
  it('supports four spaces', () => expect(transformJson('{"a":1}', 4)).toContain('    "a"'))
  it('rejects invalid JSON', () => expect(() => transformJson('{')).toThrow())
  it('supports scalar values', () => expect(transformJson('null')).toBe('null'))
})
