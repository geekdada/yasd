import React from 'react'
import { useTranslation } from 'react-i18next'
import { css } from '@emotion/react'
import dayjs from 'dayjs'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import useSWR from 'swr'

import { StatusChip } from '@/components/StatusChip'
import { TypographyH4 } from '@/components/ui/typography'
import { useProfile } from '@/store'
import { EventList } from '@/types'
import fetcher from '@/utils/fetcher'

dayjs.extend(localizedFormat)

const Events: React.FC = () => {
  const { t } = useTranslation()
  const profile = useProfile()
  const { data: events } = useSWR<EventList>(
    profile !== undefined ? '/events' : null,
    fetcher,
  )

  return (
    <div className="space-y-2">
      <TypographyH4 className="px-3 md:px-4">{t('home.events')}</TypographyH4>

      <div className="overflow-hidden rounded-xl border bg-muted">
        <div className="grid grid-cols-1 divide-y divide-border">
          {events &&
            events.events.slice(0, 8).map((item) => {
              return (
                <div key={item.identifier} className="px-3 py-2.5 md:px-4">
                  <div
                    className="text-sm leading-snug text-gray-600 dark:text-white/90"
                    css={css`
                      word-break: break-word;
                      overflow-wrap: break-word;
                    `}
                  >
                    {item.content}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500 dark:text-white/70 tabular-nums">
                    {item.type === 2 && (
                      <StatusChip size="xs" variant="error" text="ERROR" />
                    )}
                    {item.type === 1 && (
                      <StatusChip size="xs" variant="warn" text="WARN" />
                    )}
                    {item.type === 0 && (
                      <StatusChip size="xs" variant="info" text="INFO" />
                    )}
                    <span>{dayjs(item.date).format('L LTS')}</span>
                  </div>
                </div>
              )
            })}
        </div>
      </div>
    </div>
  )
}

export default Events
