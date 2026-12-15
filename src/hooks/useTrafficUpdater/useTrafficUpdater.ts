import { useEffect } from 'react'
import { useLocation } from 'react-router'
import dayjs from 'dayjs'

import { useSplitView } from '@/hooks/useSplitView'
import { useVersionSupport } from '@/hooks/useVersionSupport'
import { useAppDispatch, useProfile } from '@/store'
import {
  buildTrafficHistoryPoints,
  trafficActions,
} from '@/store/slices/traffic'
import { ConnectorTraffic, Traffic, TrafficSpeed } from '@/types'
import fetcher from '@/utils/fetcher'

import { REFRESH_RATE, TRAFFIC_SPEED_MIN_VERSION } from './constants'
import { useOnWindowFocus } from '../useOnWindowFocus'

const useTrafficUpdater = () => {
  const dispatch = useAppDispatch()
  const profile = useProfile()
  const location = useLocation()
  const isWindowFocused = useOnWindowFocus()
  const isTrafficSpeedSupported = useVersionSupport(TRAFFIC_SPEED_MIN_VERSION)

  const { isSplitActive } = useSplitView()

  const isInForeground =
    (location.pathname === '/traffic' ||
      location.pathname === '/home' ||
      isSplitActive) &&
    isWindowFocused

  useEffect(() => {
    if (profile === undefined || !isInForeground) return

    let cancelled = false

    const fetchTraffic = (recordHistory: boolean) => {
      void fetcher<Traffic & { nowTime: number }>({ url: '/traffic' })
        .then((res) => {
          if (cancelled) return

          res.nowTime = Date.now()
          dispatch(trafficActions.updateConnector(res.connector))
          dispatch(trafficActions.updateInterface(res.interface))
          dispatch(
            trafficActions.updateStartTime(
              dayjs.unix(res.startTime).toDate().getTime(),
            ),
          )

          if (!recordHistory) return

          const aggregation: ConnectorTraffic = {
            outCurrentSpeed: 0,
            in: 0,
            inCurrentSpeed: 0,
            outMaxSpeed: 0,
            out: 0,
            inMaxSpeed: 0,
          }

          for (const name in res.interface) {
            const conn = res.interface[name]
            aggregation.in += conn.in
            aggregation.out += conn.out
            aggregation.outCurrentSpeed += conn.outCurrentSpeed
            aggregation.inCurrentSpeed += conn.inCurrentSpeed
          }

          const now = Date.now()
          dispatch(
            trafficActions.updateHistory({
              up: {
                x: now,
                y: aggregation.outCurrentSpeed,
              },
              down: {
                x: now,
                y: aggregation.inCurrentSpeed,
              },
            }),
          )
        })
        .catch((err) => console.error(err))
    }

    const fetchTrafficSpeed = () => {
      void fetcher<TrafficSpeed>({ url: '/traffic/speed' })
        .then((res) => {
          if (cancelled) return

          const now = Date.now()
          dispatch(
            trafficActions.setHistory({
              down: buildTrafficHistoryPoints(
                res.downloadSpeedHistory ?? [],
                now,
              ),
              up: buildTrafficHistoryPoints(res.uploadSpeedHistory ?? [], now),
            }),
          )
        })
        .catch((err) => console.error(err))
    }

    if (isTrafficSpeedSupported) {
      fetchTrafficSpeed()
      fetchTraffic(false)
    } else {
      fetchTraffic(true)
    }

    const intervalId = setInterval(() => {
      fetchTraffic(true)
    }, REFRESH_RATE)

    return () => {
      cancelled = true
      clearInterval(intervalId)
    }
  }, [dispatch, profile, isInForeground, isTrafficSpeedSupported])

  return undefined
}

export default useTrafficUpdater
