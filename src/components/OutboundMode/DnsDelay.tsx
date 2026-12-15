import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Gauge } from 'lucide-react'

import { DataRowMain } from '@/components/Data'
import { Button } from '@/components/ui/button'
import { useProfile } from '@/store'
import fetcher from '@/utils/fetcher'
import { cn } from '@/utils/shadcn'

const DNS_DELAY_TEST_TIMEOUT = 15_000

type DnsDelayResponse = {
  delay?: number
}

function formatDnsDelay(delaySeconds: number | null): string {
  if (delaySeconds === null) return '-'
  return `${Math.round(delaySeconds * 1000)}ms`
}

export default function DnsDelay() {
  const { t } = useTranslation()
  const profile = useProfile()
  const profileId = profile?.id
  const activeProfileIdRef = useRef(profileId)

  const [testing, setTesting] = useState(false)
  const [result, setResult] = useState<{
    profileId?: string
    delay: number
  } | null>(null)

  useEffect(() => {
    activeProfileIdRef.current = profileId
  }, [profileId])

  const delaySeconds =
    result && result.profileId === profileId ? result.delay : null

  const testDnsDelay = async () => {
    if (testing) return
    const requestProfileId = profileId
    setTesting(true)
    try {
      const response = await fetcher<DnsDelayResponse>({
        url: '/test/dns_delay',
        method: 'POST',
        timeout: DNS_DELAY_TEST_TIMEOUT,
      })
      if (
        activeProfileIdRef.current === requestProfileId &&
        typeof response?.delay === 'number' &&
        Number.isFinite(response.delay) &&
        response.delay >= 0
      ) {
        setResult({ profileId: requestProfileId, delay: response.delay })
      }
    } catch (error) {
      console.error(error)
    } finally {
      setTesting(false)
    }
  }

  return (
    <DataRowMain>
      <div className="font-bold">{t('outbound.dns_delay')}</div>
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'tabular-nums',
            delaySeconds === null && 'text-muted-foreground',
          )}
        >
          {formatDnsDelay(delaySeconds)}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={t('outbound.test_dns_delay')}
          title={t('outbound.test_dns_delay')}
          isLoading={testing}
          onClick={() => void testDnsDelay()}
        >
          <Gauge />
        </Button>
      </div>
    </DataRowMain>
  )
}
