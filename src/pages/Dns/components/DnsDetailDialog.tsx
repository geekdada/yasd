import React from 'react'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'

import GeoIPSummary from '@/components/GeoIPSummary'
import { useResponsiveDialog } from '@/components/ResponsiveDialog'
import { Button } from '@/components/ui/button'
import type { Dialog } from '@/components/ui/dialog'
import { useGeoIPSupport } from '@/data/geoip'
import { DnsCacheRecord } from '@/types'
import { isIPAddress } from '@/utils/geoip'

import ExpiredBadge, { isDnsRecordExpired } from './ExpiredBadge'

type DnsDetailDialogProps = {
  record: DnsCacheRecord | null
} & Omit<React.ComponentPropsWithoutRef<typeof Dialog>, 'children'>

const DetailField: React.FC<{
  label: string
  children: React.ReactNode
}> = ({ label, children }) => (
  <div className="space-y-1">
    <div className="text-xs text-muted-foreground">{label}</div>
    <div>{children}</div>
  </div>
)

const formatTimeCost = (timeCost?: number): string => {
  if (typeof timeCost !== 'number' || !Number.isFinite(timeCost)) return '-'
  return `${Math.round(timeCost * 1000)} ms`
}

const formatExpiresTime = (expiresTime?: number): string => {
  if (
    typeof expiresTime !== 'number' ||
    !Number.isFinite(expiresTime) ||
    expiresTime <= 0
  ) {
    return '-'
  }
  return dayjs.unix(expiresTime).format('YYYY-MM-DD HH:mm:ss')
}

const DnsDetailDialog: React.FC<DnsDetailDialogProps> = ({
  record,
  ...props
}) => {
  const { t } = useTranslation()
  const isGeoIPSupported = useGeoIPSupport()
  const {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
  } = useResponsiveDialog()

  const addresses = record?.data ?? []
  const logs = record?.logs ?? []
  const hasIpAddress = addresses.some(isIPAddress)
  const networkInterface = record?.interface?.trim()
  const expired = isDnsRecordExpired(record?.expiresTime)

  return (
    <Dialog {...props}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader className="text-left">
          <DialogTitle className="text-left break-all">
            {record?.domain ?? ''}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {t('dns.ip_info.description')}
          </DialogDescription>
        </DialogHeader>

        {record && (
          <div className="max-h-[70vh] space-y-4 overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <DetailField label={t('dns.detail.server')}>
                <div className="font-mono text-sm break-all">
                  {record.server || '-'}
                </div>
              </DetailField>

              <DetailField label={t('dns.detail.time_cost')}>
                <div className="text-sm tabular-nums">
                  {formatTimeCost(record.timeCost)}
                </div>
              </DetailField>

              <div
                className={
                  networkInterface ? 'col-span-2 sm:col-span-1' : 'col-span-2'
                }
              >
                <DetailField label={t('dns.detail.expires_time')}>
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <span className="text-sm tabular-nums">
                      {formatExpiresTime(record.expiresTime)}
                    </span>
                    {expired && <ExpiredBadge />}
                  </div>
                </DetailField>
              </div>

              {networkInterface && (
                <DetailField label={t('dns.detail.interface')}>
                  <div className="font-mono text-sm break-all">
                    {networkInterface}
                  </div>
                </DetailField>
              )}
            </div>

            {record.path && (
              <DetailField label={t('dns.path')}>
                <div className="font-mono text-sm break-all">{record.path}</div>
              </DetailField>
            )}

            <DetailField label={t('dns.detail.addresses')}>
              {addresses.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {t('dns.ip_info.no_address')}
                </p>
              ) : (
                <>
                  <div className="divide-y divide-border">
                    {addresses.map((address, index) => (
                      <div
                        key={`${address}-${index}`}
                        className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:gap-6"
                      >
                        <div className="shrink-0 font-mono text-sm sm:w-40 break-all">
                          {address}
                        </div>
                        {isGeoIPSupported && isIPAddress(address) && (
                          <div className="min-w-0 flex-1 text-sm text-muted-foreground break-words">
                            <GeoIPSummary address={address} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {!isGeoIPSupported && hasIpAddress && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {t('dns.ip_info.unsupported')}
                    </p>
                  )}
                </>
              )}
            </DetailField>

            {logs.length > 0 && (
              <DetailField label={t('dns.detail.logs')}>
                <pre className="max-h-56 overflow-auto rounded-lg border bg-muted p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words">
                  <code>{logs.join('\n')}</code>
                </pre>
              </DetailField>
            )}
          </div>
        )}

        <DialogFooter className="flex md:hidden">
          <DialogClose asChild>
            <Button variant="outline">{t('common.close')}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DnsDetailDialog
