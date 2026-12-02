import { isToolId, type ToolId } from '../registry/catalog'

export function parseToolHash(hash: string): ToolId | '' {
  const id = hash.startsWith('#/') ? hash.slice(2) : ''

  return isToolId(id) ? id : ''
}

export function currentTool(): ToolId | '' {
  return parseToolHash(window.location.hash)
}

export function goHome(): void {
  window.location.hash = '/'
}