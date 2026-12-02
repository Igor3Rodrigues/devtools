// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { read, save, initialFavorites } from '../../src/core/storage/preferences'
afterEach(() => { vi.restoreAllMocks(); localStorage.clear() })
it('falls back when storage is blocked', () => { vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') }); expect(read('dt-theme','system')).toBe('system') })
it('handles quota errors', () => { vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota') }); expect(() => save('dt-theme','dark')).not.toThrow() })
it('rejects malformed favorites', () => { localStorage.setItem('dt-favorites','{'); expect(initialFavorites()).toEqual([]) })
it('rejects non-array favorites', () => { localStorage.setItem('dt-favorites','{}'); expect(initialFavorites()).toEqual([]) })
it('keeps only valid unique tool IDs', () => { localStorage.setItem('dt-favorites',JSON.stringify(['json',1,'unknown','json','qr'])); expect(initialFavorites()).toEqual(['json','qr']) })
it('persists preferences', () => { save('dt-theme','dark'); expect(read('dt-theme','system')).toBe('dark') })
