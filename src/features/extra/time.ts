export function fromTimestamp(value: string, unit: 's' | 'ms') {
  if (!value.trim() || !/^[+-]?\d+(\.\d+)?$/.test(value.trim())) throw new Error('Invalid timestamp')
  const date = new Date(Number(value) * (unit === 's' ? 1000 : 1))
  if (!Number.isFinite(date.getTime())) throw new Error('Invalid timestamp')
  return date
}
export function fromDate(value: string) {
  const date = new Date(value)
  if (!value.trim() || !Number.isFinite(date.getTime())) throw new Error('Invalid date')
  return date
}
