import { ModuleInfo, Modules } from '@/types'

export interface NormalizedModule {
  name: string
  enabled: boolean
  type?: ModuleInfo['type']
  description: string | null
  category: string | null
  path: string | null
  sections?: Record<string, number>
}

export interface ModuleGroup {
  category: string | null
  modules: Array<NormalizedModule>
}

export const normalizeModules = (data?: Modules): Array<NormalizedModule> => {
  if (!data) return []

  const enabledSet = new Set(data.enabled)
  const detailByName = new Map(
    (data.modules ?? []).map((item) => [item.name, item]),
  )
  const names =
    data.available.length > 0
      ? data.available
      : (data.modules ?? []).map((item) => item.name)

  return names.map((name) => {
    const detail = detailByName.get(name)
    const description = detail?.description?.trim() || null
    const category = detail?.category?.trim() || null
    const enabled =
      data.available.length > 0
        ? enabledSet.has(name)
        : (detail?.enabled ?? enabledSet.has(name))

    return {
      name,
      enabled,
      type: detail?.type,
      description,
      category,
      path: detail?.path ?? null,
      sections: detail?.sections,
    }
  })
}

export const groupModulesByCategory = (
  items: ReadonlyArray<NormalizedModule>,
): Array<ModuleGroup> => {
  const groups = new Map<string | null, Array<NormalizedModule>>()

  for (const item of items) {
    const list = groups.get(item.category) ?? []
    list.push(item)
    groups.set(item.category, list)
  }

  const uncategorized = groups.get(null)
  groups.delete(null)

  const result: Array<ModuleGroup> = Array.from(
    groups,
    ([category, modules]) => ({ category, modules }),
  )
  if (uncategorized?.length) {
    result.push({ category: null, modules: uncategorized })
  }

  return result
}

export const formatModuleSections = (
  sections?: Record<string, number>,
): string | null => {
  if (!sections) return null

  const parts = Object.entries(sections)
    .filter(([, count]) => count > 0)
    .map(([section, count]) => `${section} ${count}`)

  return parts.length > 0 ? parts.join(' – ') : null
}
