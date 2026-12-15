import useSWR from 'swr'

import { useVersionSupport } from '@/hooks/useVersionSupport'
import { useProfile } from '@/store'
import { ModuleDetail } from '@/types'
import fetcher from '@/utils/fetcher'

export const MODULE_DETAIL_MIN_VERSION = {
  ios: '6.0.0',
  macos: '6.11.0',
}

export const useModuleDetailSupport = (): boolean =>
  useVersionSupport(MODULE_DETAIL_MIN_VERSION)

export const useModuleDetail = (name: string | null) => {
  const profile = useProfile()
  const isSupported = useModuleDetailSupport()

  return useSWR(
    isSupported && profile && name
      ? (['/modules/detail', name, profile.id] as const)
      : null,
    ([url, moduleName]) =>
      fetcher<ModuleDetail>({
        url: `${url}?name=${encodeURIComponent(moduleName)}`,
      }),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    },
  )
}
