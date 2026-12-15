import React, { useCallback, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'
import useSWR, { mutate } from 'swr'

import { DataGroup } from '@/components/Data'
import FilterTabs from '@/components/FilterTabs'
import { ListFullHeightCell } from '@/components/ListCell'
import PageTitle from '@/components/PageTitle'
import { Modules } from '@/types'
import fetcher from '@/utils/fetcher'
import withProfile from '@/utils/with-profile'

import ModuleDetailDialog from './components/ModuleDetailDialog'
import ModuleRow from './components/ModuleRow'
import { groupModulesByCategory, normalizeModules } from './normalizeModules'

type Filter = 'all' | 'enabled'

const ComponentBase: React.FC = () => {
  const { t } = useTranslation()
  const { data: modules, isLoading } = useSWR<Modules>('/modules', fetcher)
  const [pendingModules, setPendingModules] = useState<ReadonlySet<string>>(
    () => new Set(),
  )
  const [filter, setFilter] = useState<Filter>('all')
  const [selectedModuleName, setSelectedModuleName] = useState<string | null>(
    null,
  )
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const openDetail = useCallback((name: string) => {
    setSelectedModuleName(name)
    setIsDetailOpen(true)
  }, [])

  const allModules = useMemo(() => normalizeModules(modules), [modules])
  const selectedModule = useMemo(
    () => allModules.find((mod) => mod.name === selectedModuleName) ?? null,
    [allModules, selectedModuleName],
  )
  const hasModules = allModules.length > 0

  const visibleModules = useMemo(
    () =>
      filter === 'all' ? allModules : allModules.filter((mod) => mod.enabled),
    [allModules, filter],
  )

  const hasCategories = useMemo(
    () => visibleModules.some((mod) => mod.category !== null),
    [visibleModules],
  )

  const groups = useMemo(
    () =>
      hasCategories
        ? groupModulesByCategory(visibleModules)
        : [{ category: null, modules: visibleModules }],
    [hasCategories, visibleModules],
  )

  const toggle = useCallback(
    (name: string, newVal: boolean) => {
      setPendingModules((prev) => new Set(prev).add(name))

      fetcher({
        url: '/modules',
        method: 'POST',
        data: {
          [name]: newVal,
        },
      })
        .then(() => {
          toast.success(t('common.success_interaction'))
          return mutate('/modules')
        })
        .catch((err) => {
          toast.error(t('common.failed_interaction'))
          console.error(err)
        })
        .finally(() => {
          setPendingModules((prev) => {
            const next = new Set(prev)
            next.delete(name)
            return next
          })
        })
    },
    [t],
  )

  if (isLoading || !hasModules) {
    return (
      <>
        <PageTitle title={t('home.modules')} />
        <ListFullHeightCell>
          {isLoading ? t('common.is_loading') + '...' : t('modules.empty_list')}
        </ListFullHeightCell>
      </>
    )
  }

  return (
    <>
      <PageTitle title={t('home.modules')} />

      <div className="space-y-4 p-4 pb-0 md:space-y-5 md:p-5 md:pb-0">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: t('modules.filter_all') },
            { value: 'enabled', label: t('modules.filter_enabled') },
          ]}
        />

        {visibleModules.length === 0 ? (
          <div className="py-10 text-center text-sm text-muted-foreground">
            {t('modules.none_enabled')}
          </div>
        ) : (
          groups.map((group) => (
            <DataGroup
              key={group.category ?? ''}
              title={
                hasCategories
                  ? (group.category ?? t('modules.category_other'))
                  : undefined
              }
            >
              {group.modules.map((mod) => (
                <ModuleRow
                  key={mod.name}
                  module={mod}
                  disabled={pendingModules.has(mod.name)}
                  onSelect={openDetail}
                  onToggle={toggle}
                />
              ))}
            </DataGroup>
          ))
        )}
      </div>

      <ModuleDetailDialog
        module={selectedModule}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        disabled={
          selectedModule ? pendingModules.has(selectedModule.name) : false
        }
        onToggle={toggle}
      />
    </>
  )
}

export const Component = withProfile(ComponentBase)

Component.displayName = 'ModulesPage'

export { ErrorBoundary } from '@/components/ErrorBoundary'
