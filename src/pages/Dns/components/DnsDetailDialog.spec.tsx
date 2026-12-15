import { cleanup, render, screen } from '@testing-library/react'
import dayjs from 'dayjs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'

import { useGeoIP, useGeoIPSupport } from '@/data/geoip'
import { DnsCacheRecord } from '@/types'

import DnsDetailDialog from './DnsDetailDialog'

vi.mock('@/data/geoip', () => ({
  useGeoIP: vi.fn(),
  useGeoIPSupport: vi.fn(),
}))
vi.mock('usehooks-ts', () => ({ useMediaQuery: () => true }))
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' },
  }),
}))

const lookups: Record<string, ReturnType<typeof useGeoIP>> = {
  '1.1.1.1': {
    data: {
      address: '1.1.1.1',
      country: 'AU',
      asn: 13335,
      organization: 'Cloudflare, Inc.',
      'geoip-db-date': 1759800000,
      'asn-db-date': 1759800000,
    },
  },
  '192.168.1.1': {
    data: {
      address: '192.168.1.1',
      country: null,
      asn: null,
      organization: null,
      'geoip-db-date': 1759800000,
      'asn-db-date': 1759800000,
    },
  },
  '2606:4700::1111': { error: new Error('Bad Request') },
  '8.8.8.8': { isLoading: true },
} as never

const baseRecord: DnsCacheRecord = {
  domain: 'update.code.visualstudio.com',
  server: '192.168.114.1',
  interface: '',
  data: ['1.1.1.1', '192.168.1.1', '2606:4700::1111', '8.8.8.8'],
  logs: [
    '3.09ms Receive an A answer from 192.168.114.1',
    '3.18ms Receive an empty AAAA answer from 192.168.114.1, rcode: NOERROR',
  ],
  path: 'update.code.visualstudio.com -> cdn.example.com',
  timeCost: 0.003222,
  expiresTime: 1797364172.251817,
}

const renderDialog = (record: DnsCacheRecord) =>
  render(<DnsDetailDialog open record={record} />)

describe('DNS detail dialog', () => {
  beforeEach(() => {
    vi.mocked(useGeoIPSupport).mockReturnValue(true)
    vi.mocked(useGeoIP).mockImplementation(
      (ip) => lookups[ip as string] ?? ({} as never),
    )
  })
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('shows metadata, resolved addresses with GeoIP, and logs', () => {
    renderDialog(baseRecord)

    expect(screen.getByText('update.code.visualstudio.com')).toBeTruthy()
    expect(screen.getByText('192.168.114.1')).toBeTruthy()
    expect(screen.getByText('3 ms')).toBeTruthy()
    expect(
      screen.getByText(
        dayjs.unix(baseRecord.expiresTime).format('YYYY-MM-DD HH:mm:ss'),
      ),
    ).toBeTruthy()
    expect(
      screen.getByText('update.code.visualstudio.com -> cdn.example.com'),
    ).toBeTruthy()
    expect(
      screen.getByText('🇦🇺 Australia · AS13335 · Cloudflare, Inc.'),
    ).toBeTruthy()
    expect(screen.getByText('geoip.no_result')).toBeTruthy()
    expect(screen.getByText('geoip.lookup_failed')).toBeTruthy()
    expect(screen.getByText('common.is_loading...')).toBeTruthy()
    expect(
      screen.getByText(/3\.09ms Receive an A answer from 192\.168\.114\.1/),
    ).toBeTruthy()
  })

  it('shows non-IP entries without triggering GeoIP lookup for them', () => {
    renderDialog({
      ...baseRecord,
      data: ['alias.example.com', '1.1.1.1'],
    })

    expect(screen.getByText('alias.example.com')).toBeTruthy()
    expect(screen.getByText('1.1.1.1')).toBeTruthy()
    expect(useGeoIP).not.toHaveBeenCalledWith('alias.example.com')
  })

  it('shows a placeholder when the record has no addresses', () => {
    renderDialog({ ...baseRecord, data: [], logs: [] })

    expect(screen.getByText('dns.ip_info.no_address')).toBeTruthy()
    expect(screen.queryByText('dns.detail.logs')).toBeNull()
  })

  it('still shows details and addresses while skipping GeoIP on unsupported versions', () => {
    vi.mocked(useGeoIPSupport).mockReturnValue(false)

    renderDialog({ ...baseRecord, data: ['1.1.1.1'], interface: 'en0' })

    expect(screen.getByText('1.1.1.1')).toBeTruthy()
    expect(screen.getByText('en0')).toBeTruthy()
    expect(screen.getByText('dns.ip_info.unsupported')).toBeTruthy()
    expect(useGeoIP).not.toHaveBeenCalled()
  })

  it('shows an expired chip when expiresTime is in the past', () => {
    const pastSeconds = Math.floor(Date.now() / 1000) - 60
    renderDialog({ ...baseRecord, expiresTime: pastSeconds })

    expect(screen.getByText('dns.expired')).toBeTruthy()
  })

  it('hides the expired chip when expiresTime is in the future', () => {
    const futureSeconds = Math.floor(Date.now() / 1000) + 3600
    renderDialog({ ...baseRecord, expiresTime: futureSeconds })

    expect(screen.queryByText('dns.expired')).toBeNull()
  })
})
