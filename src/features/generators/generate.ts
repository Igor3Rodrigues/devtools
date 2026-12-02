export function randomIndex(size: number): number {
  if (!Number.isInteger(size) || size < 1 || size > 256) throw new RangeError('Invalid size')
  const bytes = new Uint8Array(1)
  const limit = 256 - (256 % size)
  do { crypto.getRandomValues(bytes) } while (bytes[0] >= limit)
  return bytes[0] % size
}
export function generateUuids(count: number): string[] {
  if (!Number.isInteger(count) || count < 1 || count > 100) throw new RangeError('Invalid count')
  return Array.from({ length: count }, () => crypto.randomUUID())
}
export type PasswordOptions = { length: number; upper: boolean; lower: boolean; digits: boolean; symbols: boolean; excludeAmbiguous: boolean }
export function generatePassword(options: PasswordOptions): string {
  const groups = [options.upper ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : '', options.lower ? 'abcdefghijklmnopqrstuvwxyz' : '', options.digits ? '0123456789' : '', options.symbols ? '!@#$%^&*()-_=+[]{}:,.?' : ''].filter(Boolean).map(group => options.excludeAmbiguous ? group.replace(/[Il1O0o]/g, '') : group)
  if (!Number.isInteger(options.length) || options.length < 8 || options.length > 128 || !groups.length) throw new RangeError('Invalid options')
  const pool = groups.join('')
  // Rejection sampling keeps accepted passwords uniform over the allowed set.
  for (;;) {
    const value = Array.from({ length: options.length }, () => pool[randomIndex(pool.length)]).join('')
    if (groups.every(group => [...value].some(char => group.includes(char)))) return value
  }
}
