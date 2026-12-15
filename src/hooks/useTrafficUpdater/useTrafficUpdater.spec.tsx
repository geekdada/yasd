import { configureStore } from '@reduxjs/toolkit'
import { cleanup, render, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'

import { useVersionSupport } from '@/hooks/useVersionSupport'
import {
  buildTrafficHistoryPoints,
  HISTORY_SIZE,
  trafficSlice,
} from '@/store/slices/traffic'
import fetcher from '@/utils/fetcher'

import { TRAFFIC_SPEED_MIN_VERSION } from './constants'
import useTrafficUpdater from './useTrafficUpdater'

vi.mock('@/utils/fetcher', () => ({ default: vi.fn() }))
vi.mock('@/hooks/useVersionSupport', () => ({ useVersionSupport: vi.fn() }))
vi.mock('@/hooks/useSplitView', () => ({
  useSplitView: () => ({ isSplitActive: false }),
}))
vi.mock('../useOnWindowFocus', () => ({ useOnWindowFocus: () => true }))
vi.mock('react-router', () => ({
  useLocation: () => ({ pathname: '/home' }),
}))
vi.mock('@/store', async () => {
  const actual = await vi.importActual<typeof import('@/store')>('@/store')
  return {
    ...actual,
    useProfile: () => ({ id: 'test' }),
  }
})

const Harness = () => {
  useTrafficUpdater()
  return null
}

const createTestStore = () =>
  configureStore({
    reducer: {
      traffic: trafficSlice.reducer,
    },
  })

const sampleTraffic = {
  startTime: 1700000000,
  connector: {},
  interface: {
    en0: {
      in: 1000,
      out: 500,
      inCurrentSpeed: 300,
      outCurrentSpeed: 100,
      inMaxSpeed: 1000,
      outMaxSpeed: 500,
    },
  },
}

describe('buildTrafficHistoryPoints', () => {
  it('reverses newest-last samples and pads missing older seconds with zeros', () => {
    const now = 1_000_000
    const points = buildTrafficHistoryPoints([0, 1024, 18432], now)

    expect(points).toHaveLength(HISTORY_SIZE)
    expect(points[0]).toEqual({ x: now, y: 18432 })
    expect(points[1]).toEqual({ x: now - 1000, y: 1024 })
    expect(points[2]).toEqual({ x: now - 2000, y: 0 })
    expect(points[HISTORY_SIZE - 1]).toEqual({
      x: now - (HISTORY_SIZE - 1) * 1000,
      y: 0,
    })
  })

  it('keeps only the newest 60 samples when more than 60 are returned', () => {
    const now = 1_000_000
    const samples = Array.from({ length: 70 }, (_, i) => i + 1)
    const points = buildTrafficHistoryPoints(samples, now)

    expect(points).toHaveLength(HISTORY_SIZE)
    expect(points[0].y).toBe(70)
    expect(points[HISTORY_SIZE - 1].y).toBe(11)
  })
})

describe('useTrafficUpdater', () => {
  beforeEach(() => {
    vi.mocked(fetcher).mockReset()
    vi.mocked(useVersionSupport).mockReset()
  })

  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('seeds traffic history from /traffic/speed when version supports it', async () => {
    vi.mocked(useVersionSupport).mockReturnValue(true)
    vi.mocked(fetcher).mockImplementation(async (request) => {
      if (request.url === '/traffic/speed') {
        return {
          in: 18432,
          out: 2048,
          downloadSpeedHistory: [0, 0, 1024, 18432],
          uploadSpeedHistory: [0, 0, 512, 2048],
        }
      }
      return sampleTraffic
    })

    const store = createTestStore()
    render(
      <Provider store={store}>
        <Harness />
      </Provider>,
    )

    expect(useVersionSupport).toHaveBeenCalledWith(TRAFFIC_SPEED_MIN_VERSION)

    await waitFor(() =>
      expect(store.getState().traffic.history.revision).toBe(1),
    )

    const { history, interface: interfaces } = store.getState().traffic
    expect(history.down).toHaveLength(HISTORY_SIZE)
    expect(history.down.slice(0, 4).map((p) => p.y)).toEqual([
      18432, 1024, 0, 0,
    ])
    expect(history.up.slice(0, 4).map((p) => p.y)).toEqual([2048, 512, 0, 0])
    expect(interfaces.en0.in).toBe(1000)
    expect(fetcher).toHaveBeenCalledWith({ url: '/traffic/speed' })
    expect(fetcher).toHaveBeenCalledWith({ url: '/traffic' })
  })

  it('falls back to /traffic without calling /traffic/speed on unsupported versions', async () => {
    vi.mocked(useVersionSupport).mockReturnValue(false)
    vi.mocked(fetcher).mockResolvedValue(sampleTraffic)

    const store = createTestStore()
    render(
      <Provider store={store}>
        <Harness />
      </Provider>,
    )

    await waitFor(() =>
      expect(store.getState().traffic.history.down[0].y).toBe(300),
    )

    expect(store.getState().traffic.history.up[0].y).toBe(100)
    expect(store.getState().traffic.history.revision).toBe(0)
    expect(fetcher).not.toHaveBeenCalledWith({ url: '/traffic/speed' })
  })
})
