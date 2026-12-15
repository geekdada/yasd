import React, { useCallback, useDeferredValue, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'
import { List, AutoSizer, ListRowRenderer } from 'react-virtualized'
import { css } from '@emotion/react'
import { ChevronRight } from 'lucide-react'
import useSWR, { mutate } from 'swr'

import BottomPanel from '@/components/BottomPanel'
import { ListCell } from '@/components/ListCell'
import PageTitle from '@/components/PageTitle'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import DnsDetailDialog from './components/DnsDetailDialog'
import DnsSearchPopover from './components/DnsSearchPopover'
import { isDnsRecordExpired } from './components/ExpiredBadge'
import { DnsCacheRecord, DnsResult } from '@/types'
import fetcher from '@/utils/fetcher'
import withProfile from '@/utils/with-profile'

const ComponentBase: React.FC = () => {
  const { t } = useTranslation()
  const [group, setGroup] = useState<'dynamic' | 'static'>('dynamic')
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)
  // The record outlives the open state so the dialog keeps its content while closing.
  const [selectedRecord, setSelectedRecord] = useState<DnsCacheRecord | null>(
    null,
  )
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const { data: dnsResult } = useSWR<DnsResult>('/dns', fetcher, {
    revalidateOnFocus: false,
  })
  const list = useMemo(() => {
    const items =
      group === 'dynamic'
        ? (dnsResult?.dnsCache ?? [])
        : (dnsResult?.local ?? [])
    if (!deferredSearch) return items
    const keyword = deferredSearch.toLowerCase()
    return items.filter((record) =>
      record.domain?.toLowerCase().includes(keyword),
    )
  }, [dnsResult, group, deferredSearch])

  const flushDns = () => {
    fetcher({
      url: '/dns/flush',
      method: 'POST',
    })
      .then(() => {
        toast.success(t('common.success_interaction'))
        return mutate('/dns')
      })
      .catch((err) => {
        toast.error(t('common.failed_interaction'))
        console.error(err)
      })
  }

  const openDetail = useCallback((record: DnsCacheRecord) => {
    setSelectedRecord(record)
    setIsDetailOpen(true)
  }, [])

  const rowRenderer: ListRowRenderer = useCallback(
    ({
      index, // Index of row within collection
      style, // Style object to be applied to row (to position it)
    }) => {
      if (group === 'dynamic') {
        const record = (list as ReadonlyArray<DnsCacheRecord>)[index]
        const timeCostText =
          typeof record.timeCost === 'number' &&
          Number.isFinite(record.timeCost)
            ? `${Math.round(record.timeCost * 1000)}ms`
            : null
        const expired = isDnsRecordExpired(record.expiresTime)

        return (
          <ListCell
            interactive
            role="button"
            tabIndex={0}
            key={`dynamic-${record.domain}`}
            style={style}
            className="flex flex-row items-center gap-5 py-1 outline-none focus-visible:bg-muted"
            onClick={() => openDetail(record)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                openDetail(record)
              }
            }}
          >
            <div className="flex flex-1 flex-col justify-center overflow-hidden">
              <div className="text-sm truncate">{record.domain}</div>
              <div className="text-xs text-gray-700 dark:text-white/70 leading-tight">
                DNS: {record.server}
              </div>
              <div className="text-xs text-gray-700 dark:text-white/70 leading-tight truncate">
                {t('dns.result')}: {record.data.join(', ')}
              </div>
              {(timeCostText || expired) && (
                <div className="text-xs text-gray-700 dark:text-white/70 leading-tight tabular-nums truncate">
                  {[timeCostText, expired ? t('dns.expired') : null]
                    .filter(Boolean)
                    .join(' · ')}
                </div>
              )}
            </div>
            <div className="flex shrink-0 items-center">
              <ChevronRight
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
            </div>
          </ListCell>
        )
      } else {
        const record = (list as DnsResult['local'])[index]

        return (
          <ListCell
            interactive={false}
            key={`static-${record.domain}-${record.data}`}
            style={style}
            className="flex flex-row gap-5 py-1"
          >
            <div className="flex flex-1 flex-col justify-center overflow-hidden">
              <div className="text-sm truncate">{record.domain}</div>
              {!!record.server && (
                <div className="text-xs text-gray-700 dark:text-white/70 leading-tight">
                  DNS: {record.server}
                </div>
              )}
              <div className="text-xs text-gray-700 dark:text-white/70 leading-tight">
                {t('dns.result')}: {record.data ?? 'N/A'}
              </div>
              <div className="text-xs text-gray-700 dark:text-white/70 leading-tight">
                {t('dns.source')}: {record.source ?? 'N/A'}
              </div>
              {!!record.comment && (
                <div className="text-xs text-gray-700 dark:text-white/70 leading-tight">
                  {t('dns.comment')}: {record.comment}
                </div>
              )}
            </div>
          </ListCell>
        )
      }
    },
    [group, list, openDetail, t],
  )

  const toggles = (
    [
      {
        title: t('dns.dynamic'),
        value: 'dynamic',
      },
      {
        title: t('dns.static'),
        value: 'static',
      },
    ] as const
  ).map((toggle) => (
    <Toggle
      key={toggle.value}
      pressed={group === toggle.value}
      onPressedChange={(pressed) => {
        if (pressed) {
          setGroup(toggle.value)
        }
      }}
    >
      {toggle.title}
    </Toggle>
  ))

  return (
    <>
      <PageTitle title="DNS" />

      <div className="flex-1">
        <AutoSizer>
          {({ width, height }) => {
            return (
              <List
                width={width}
                height={height}
                rowCount={list.length}
                rowHeight={85}
                rowRenderer={rowRenderer}
                style={{
                  outline: 'none',
                }}
                css={css`
                  & > div > :not([hidden]) ~ :not([hidden]) {
                    border-top-width: 1px;
                  }
                `}
              />
            )
          }}
        </AutoSizer>
      </div>

      <BottomPanel className="divide-x select-none">
        <div className="space-x-3 pr-3">{toggles}</div>
        <div className="flex items-center px-3">
          <DnsSearchPopover search={search} onSearchChange={setSearch} />
        </div>
        <div className="flex items-center pl-3">
          <Button variant="outline" size="sm" onClick={() => flushDns()}>
            {t('dns.flush_dns')}
          </Button>
        </div>
      </BottomPanel>

      <DnsDetailDialog
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        record={selectedRecord}
      />
    </>
  )
}

export const Component = withProfile(ComponentBase)

Component.displayName = 'DnsPage'

export { ErrorBoundary } from '@/components/ErrorBoundary'
