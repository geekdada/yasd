import React from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/shadcn'

const TYPE_STYLES: Record<string, string> = {
  internal:
    'bg-black/[0.06] text-neutral-600 hover:bg-black/[0.06] dark:bg-white/[0.12] dark:text-neutral-300 dark:hover:bg-white/[0.12]',
  local:
    'bg-amber-500/12 text-amber-700 hover:bg-amber-500/12 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/15',
  installed:
    'bg-blue-500/12 text-blue-700 hover:bg-blue-500/12 dark:bg-blue-400/15 dark:text-blue-300 dark:hover:bg-blue-400/15',
}

const KNOWN_TYPE_KEYS = new Set(['internal', 'local', 'installed'])

interface ModuleTypeBadgeProps {
  type?: string
}

const ModuleTypeBadge: React.FC<ModuleTypeBadgeProps> = ({ type }) => {
  const { t } = useTranslation()

  if (!type) return null

  const label = KNOWN_TYPE_KEYS.has(type) ? t(`modules.type_${type}`) : type

  return (
    <Badge
      variant="secondary"
      className={cn(
        'border-transparent px-1.5 py-0.5 text-[11px] font-medium leading-tight',
        TYPE_STYLES[type] ?? TYPE_STYLES.internal,
      )}
    >
      {label}
    </Badge>
  )
}

export default ModuleTypeBadge
