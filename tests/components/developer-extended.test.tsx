// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import Developer from '../../src/features/developer/Developer'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), {
    target: { value },
  })
}

function run() {
  fireEvent.click(screen.getByRole('button', { name: 'Executar' }))
}

function result() {
  return screen.getByLabelText<HTMLTextAreaElement>('Resultado').value
}

it('compares texts', () => {
  render(<Developer kind="diff" pt/>)
  fill('Entrada', 'a')
  fill('Texto modificado', 'b')
  run()
  expect(result()).toBe('- a\n+ b')
})

it('validates cron expressions', () => {
  render(<Developer kind="cron" pt/>)
  fill('Entrada', '*/15 * * * *')
  run()
  expect(result()).toBe('*/15 * * * *')
})

it('rejects invalid cron expressions', () => {
  render(<Developer kind="cron" pt/>)
  fill('Entrada', 'invalid')
  run()
  expect(screen.getByRole('status')).toHaveTextContent('Entrada')
  expect(result()).toBe('')
})

it('validates JSON against a schema', () => {
  render(<Developer kind="schema" pt/>)
  fill('Entrada', '{"id":1}')
  fill('JSON Schema', '{"type":"object"}')
  run()
  expect(result()).not.toBe('')
  expect(screen.getByRole('status')).not.toHaveTextContent('Entrada')
})

it('generates TypeScript types', () => {
  render(<Developer kind="json-ts" pt/>)
  fill('Entrada', '{"id":1}')
  run()
  expect(result()).toContain('"id": number')
})

it('converts cURL commands', () => {
  render(<Developer kind="curl" pt/>)
  fill('Entrada', 'curl https://example.com')
  run()
  expect(result()).toContain('fetch(')
})

it('generates Git commands', () => {
  render(<Developer kind="git" pt/>)
  fill('Nome da branch', 'feat/test')
  fill('Operação', 'create')
  run()
  expect(result()).toBe('git switch -c feat/test')
})

it('renders JSON tree', () => {
  render(<Developer kind="tree" pt/>)
  fill('Entrada', '{"user":{"id":1}}')
  run()
  expect(screen.getByText('root (1)')).toBeInTheDocument()
  expect(screen.getByText('user (1)')).toBeInTheDocument()
  expect(screen.getByText('id: 1')).toBeInTheDocument()
})

it('generates mock data', () => {
  render(<Developer kind="mock" pt/>)
  fireEvent.change(screen.getByRole('textbox', {
    name: /Quantidade/,
  }), {
    target: { value: '3' },
  })
  run()
  expect(JSON.parse(result())).toHaveLength(3)
})

it('clears inputs and results', () => {
  render(<Developer kind="case" pt/>)
  fill('Entrada', 'hello world')
  run()
  fireEvent.click(screen.getByRole('button', { name: 'Limpar' }))
  expect(result()).toBe('')
  expect(screen.getByLabelText('Entrada')).toHaveValue('')
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})

it('supports English interface', () => {
  render(<Developer kind="case" pt={false}/>)
  fill('Input', 'hello world')
  fireEvent.click(screen.getByRole('button', { name: 'Run' }))
  expect(screen.getByRole('status')).toHaveTextContent('Done.')
  expect(screen.getByLabelText<HTMLTextAreaElement>('Output').value)
    .toContain('helloWorld')
})

it('rejects oversized input', () => {
  render(<Developer kind="case" pt/>)
  fill('Entrada', 'a'.repeat(100001))
  run()
  expect(result()).toBe('')
  expect(screen.getByRole('status')).toHaveTextContent('Entrada')
})

it('processes regex worker results', async () => {
  const terminate = vi.fn()

  class FakeWorker {
    onmessage: ((event: MessageEvent) => void) | null = null

    postMessage() {
      this.onmessage?.(new MessageEvent('message', {
        data: { result: '[{"match":"abc","index":0,"groups":[]}]' },
      }))
    }

    terminate = terminate
  }

  vi.stubGlobal('Worker', FakeWorker)

  render(<Developer kind="regex" pt/>)
  fill('Entrada', 'abc')
  fill('Expressão regular', '[a-z]+')
  fill('Flags', 'i')
  run()

  await waitFor(() => {
    expect(JSON.parse(result())[0].match).toBe('abc')
  })

  expect(terminate).toHaveBeenCalledOnce()
})

it('handles regex worker errors', async () => {
  class FakeWorker {
    onmessage: ((event: MessageEvent) => void) | null = null

    postMessage() {
      this.onmessage?.(new MessageEvent('message', {
        data: { error: true },
      }))
    }

    terminate() {}
  }

  vi.stubGlobal('Worker', FakeWorker)

  render(<Developer kind="regex" pt/>)
  fill('Entrada', 'abc')
  fill('Expressão regular', '[')
  run()

  await waitFor(() => {
    expect(screen.getByRole('status')).toHaveTextContent('Entrada')
  })

  expect(result()).toBe('')
})