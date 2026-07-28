import { zh, type CliTranslationKey } from "./zh"

type Params = Record<string, string | number>

export function t(key: CliTranslationKey, params?: Params): string {
  let text = zh[key] ?? key
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value))
    }
  }
  return text
}

export { zh }
export type { CliTranslationKey }
