export function transformJson(input: string, indent: number | null = 2): string {
  const value: unknown = JSON.parse(input)
  return JSON.stringify(value, null, indent ?? 0)
}
