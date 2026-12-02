import { isToolId } from '../registry/catalog'
export function read(key: string, fallback: string) { try { return localStorage.getItem(key) ?? fallback } catch { return fallback } }
export function save(key: string, value: string) { try { localStorage.setItem(key,value) } catch { /* storage unavailable */ } }
export function initialFavorites(): string[] { try { const value: unknown = JSON.parse(read('dt-favorites','[]')); return Array.isArray(value) ? [...new Set(value.filter((x): x is string => typeof x === 'string' && isToolId(x)))] : [] } catch { return [] } }
