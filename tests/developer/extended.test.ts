import { describe, expect, it } from 'vitest'
import {
  cases,
  diff,
  cron,
  tsType,
  gitCommand,
  curlConvert,
  mock,
  validate,
} from '../../src/features/developer/transform'

describe('Case Converter', () => {
  it('handles empty input', () => {
    expect(cases('').camelCase).toBe('')
  })

  it('handles separators', () => {
    expect(cases('hello_world-test').PascalCase)
      .toBe('HelloWorldTest')
  })

  it('handles numbers', () => {
    expect(cases('version 2').snake_case).toBe('version_2')
  })
})

describe('Text Diff Checker', () => {
  it('handles identical lines', () => {
    expect(diff('a', 'a')).toBe('  a')
  })

  it('detects inserted lines', () => {
    expect(diff('a', 'a\nb')).toBe('  a\n+ b')
  })

  it('detects removed lines', () => {
    expect(diff('a\nb', 'a')).toBe('  a\n- b')
  })

  it('rejects excessive line counts', () => {
    const text = Array(501).fill('a').join('\n')
    expect(() => diff(text, text)).toThrow()
  })
})

describe('Cron Expression Generator', () => {
  it('accepts step expressions', () => {
    expect(cron('*/15 * * * *')).toBe('*/15 * * * *')
  })

  it('accepts lists', () => {
    expect(cron('0 8,12,18 * * *')).toBe('0 8,12,18 * * *')
  })

  it.each([
    '* * *',
    'abc * * * *',
    '0 24 * * *',
    '0 9 0 * *',
    '0 9 * 13 *',
    '0 9 * * 7',
    '0 9 * * 5-1',
    '*/0 * * * *',
    '*/61 * * * *',
  ])('rejects invalid expression %s', (expression) => {
    expect(() => cron(expression)).toThrow()
  })
})

describe('JSON to TypeScript', () => {
  it('handles null', () => {
    expect(tsType(null)).toBe('null')
  })

  it('handles empty arrays', () => {
    expect(tsType([])).toBe('(unknown)[]')
  })

  it('deduplicates array types', () => {
    expect(tsType([1, 2, 3])).toBe('(number)[]')
  })

  it('handles boolean values', () => {
    expect(tsType(true)).toBe('boolean')
  })

  it('rejects excessive depth', () => {
    expect(() => tsType({}, 31)).toThrow()
  })
})

describe('Git Command Generator', () => {
  it('generates status command', () => {
    expect(gitCommand('status', '')).toBe('git status --short')
  })

  it('generates log command', () => {
    expect(gitCommand('log', '')).toBe('git log --oneline -10')
  })

  it('generates switch command', () => {
    expect(gitCommand('switch', 'main')).toBe('git switch main')
  })

  it.each(['', '-main', 'feat//test', 'feat/'])(
    'rejects invalid branch %s',
    (branch) => {
      expect(() => gitCommand('create', branch)).toThrow()
    },
  )

  it('rejects unknown actions', () => {
    expect(() => gitCommand('unknown', 'main')).toThrow()
  })
})

describe('cURL Converter', () => {
  it('defaults to GET', () => {
    expect(curlConvert('curl https://example.com'))
      .toContain('"GET"')
  })

  it('defaults to POST with body', () => {
    expect(curlConvert('curl https://example.com -d "hello"'))
      .toContain('"POST"')
  })

  it('converts headers', () => {
    expect(curlConvert(
      'curl https://example.com -H "Accept: application/json"',
    )).toContain('application/json')
  })

  it.each([
    'wget https://example.com',
    'curl',
    'curl https://example.com -X',
    'curl https://example.com -H invalid',
    'curl https://example.com -d @file.txt',
    'curl https://example.com -d a -d b',
    'curl https://example.com -X GET -d hello',
    'curl https://example.com --unknown',
  ])('rejects unsupported command %s', (command) => {
    expect(() => curlConvert(command)).toThrow()
  })
})

describe('Mock Data Generator', () => {
  it('generates deterministic sample data', () => {
    expect(mock(1)[0]).toEqual({
      id: 1,
      name: 'Sample 1',
      email: 'sample1@example.com',
      active: true,
    })
  })

  it('supports maximum count', () => {
    expect(mock(1000)).toHaveLength(1000)
  })

  it.each([-1, 0, 1.5, 1001, NaN])(
    'rejects invalid count %s',
    (count) => {
      expect(() => mock(count)).toThrow()
    },
  )
})

describe('JSON Schema Validator', () => {
  it('supports boolean schemas', () => {
    expect(validate(1, true)).toBe(true)
    expect(validate(1, false)).toBe(false)
  })

  it('validates array items', () => {
    const schema = { type: 'array', items: { type: 'number' } }
    expect(validate([1, 2], schema)).toBe(true)
    expect(validate([1, 'a'], schema)).toBe(false)
  })

  it('rejects additional properties', () => {
    expect(validate({ extra: true }, {
      type: 'object',
      additionalProperties: false,
    })).toBe(false)
  })

  it('validates null', () => {
    expect(validate(null, { type: 'null' })).toBe(true)
  })

  it('rejects fractional integers', () => {
    expect(validate(1.5, { type: 'integer' })).toBe(false)
  })

  it.each([
    null,
    [],
    { type: 'unknown' },
    { type: ['string'] },
    { required: [1] },
    { properties: [] },
    { additionalProperties: 'invalid' },
    { minimum: 1 },
  ])('rejects unsupported schema %j', (schema) => {
    expect(() => validate({}, schema)).toThrow()
  })

  it('rejects excessive depth', () => {
    expect(() => validate(1, true, 31)).toThrow()
  })
})