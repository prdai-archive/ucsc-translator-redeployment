import { rules } from './data/kaputaToUnicode'

const compiled = rules.map(
  ([pattern, flags, replacement]) => [new RegExp(pattern, flags), replacement] as const,
)

export function toUnicode(input: string): string {
  return compiled.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), input)
}
