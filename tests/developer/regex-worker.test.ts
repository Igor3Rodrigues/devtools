// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

type Payload = {
  pattern: string
  flags: string
  text: string
}

type WorkerScope = {
  onmessage: ((event: MessageEvent<Payload>) => void) | null
  postMessage: ReturnType<typeof vi.fn>
}

let scope: WorkerScope

beforeEach(async () => {
  vi.resetModules()

  scope = {
    onmessage: null,
    postMessage: vi.fn(),
  }

  vi.stubGlobal('self', scope)

  await import('../../src/features/developer/regex.worker')
})

afterEach(() => {
  vi.unstubAllGlobals()
})

function send(pattern: string, flags: string, text: string) {
  scope.onmessage?.(new MessageEvent('message', {
    data: { pattern, flags, text },
  }))

  return scope.postMessage.mock.calls[0][0]
}

it('returns matches and capture groups', () => {
  const response = send('(a)(b)', 'g', 'ab ab')
  expect(JSON.parse(response.result)).toEqual([
    { match: 'ab', index: 0, groups: ['a', 'b'] },
    { match: 'ab', index: 3, groups: ['a', 'b'] },
  ])
})

it('adds global flag automatically', () => {
  const response = send('a', 'i', 'Aa')
  expect(JSON.parse(response.result)).toHaveLength(2)
})

it('returns empty matches', () => {
  const response = send('z', 'g', 'abc')
  expect(JSON.parse(response.result)).toEqual([])
})

it('rejects invalid patterns', () => {
  expect(send('[', 'g', 'abc')).toEqual({ error: true })
})

it('rejects invalid flags', () => {
  expect(send('a', 'gg', 'abc')).toEqual({ error: true })
})

it('limits results to 1000 matches', () => {
  const response = send('a', 'g', 'a'.repeat(1500))
  expect(JSON.parse(response.result)).toHaveLength(1000)
})