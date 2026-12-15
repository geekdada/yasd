import React from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'

export const isDnsRecordExpired = (
  expiresTime?: number,
  nowMs = Date.now(),
): boolean =>
  typeof expiresTime === 'number' &&
  Number.isFinite(expiresTime) &&
  expiresTime > 0 &&
  expiresTime * 1000 <= nowMs

const ExpiredBadge: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Badge
      variant="secondary"
      className="shrink-0 border-transparent bg-amber-500/12 px-1.5 py-0.5 text-[11px] font-medium leading-tight text-amber-700 hover:bg-amber-500/12 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/15"
    >
      {t('dns.expired')}
    </Badge>
  )
}

export default ExpiredBadge
