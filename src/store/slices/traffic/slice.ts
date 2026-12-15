import { createSlice } from '@reduxjs/toolkit'
import dayjs from 'dayjs'

import type { ConnectorTraffic, DataPoint, Traffic } from '@/types'

import type { PayloadAction } from '@reduxjs/toolkit'

export const HISTORY_SIZE = 60

export interface TrafficState {
  startTime?: number
  interface: {
    [name: string]: ConnectorTraffic
  }
  connector: {
    [name: string]: ConnectorTraffic
  }
  history: {
    down: DataPoint[]
    up: DataPoint[]
    // Increments whenever history is replaced in bulk so charts reset instead of unshifting.
    revision: number
  }
}

const initialState: TrafficState = getInitialState()

const trafficSlice = createSlice({
  name: 'traffic',
  initialState,
  reducers: {
    updateStartTime(state, action: PayloadAction<number>) {
      state.startTime = action.payload
    },
    updateInterface(state, action: PayloadAction<Traffic['interface']>) {
      state.interface = action.payload
    },
    updateConnector(state, action: PayloadAction<Traffic['connector']>) {
      state.connector = action.payload
    },
    setHistory(
      state,
      action: PayloadAction<{
        down: DataPoint[]
        up: DataPoint[]
      }>,
    ) {
      state.history = {
        down: action.payload.down,
        up: action.payload.up,
        revision: state.history.revision + 1,
      }
    },
    updateHistory(
      state,
      action: PayloadAction<{
        down?: DataPoint
        up?: DataPoint
      }>,
    ) {
      const history = {
        down: [...state.history.down],
        up: [...state.history.up],
        revision: state.history.revision,
      }

      if (action.payload.down) {
        history.down.unshift(action.payload.down)
      }
      if (action.payload.up) {
        history.up.unshift(action.payload.up)
      }

      if (history.down.length > HISTORY_SIZE) {
        history.down.pop()
      }
      if (history.up.length > HISTORY_SIZE) {
        history.up.pop()
      }

      state.history = history
    },
    clear(state) {
      const nextRevision = state.history.revision + 1
      Object.assign(state, getInitialState(nextRevision))
    },
  },
})

export function buildTrafficHistoryPoints(
  samples: ReadonlyArray<number>,
  now: number,
): DataPoint[] {
  const recent = samples.slice(-HISTORY_SIZE).reverse()
  const result: DataPoint[] = []

  for (let i = 0; i < HISTORY_SIZE; i++) {
    const value = recent[i]
    result.push({
      x: now - i * 1000,
      y: typeof value === 'number' && Number.isFinite(value) ? value : 0,
    })
  }

  return result
}

function getInitialState(revision = 0): TrafficState {
  return {
    startTime: undefined,
    interface: {},
    connector: {},
    history: {
      down: getInitialTrafficHistory(),
      up: getInitialTrafficHistory(),
      revision,
    },
  }
}

function getInitialTrafficHistory(): DataPoint[] {
  const result = []

  for (let i = 1; i < HISTORY_SIZE + 1; i++) {
    const time = dayjs()
      .subtract(i * 1000, 'millisecond')
      .toDate()
      .getTime()

    result.push({ x: time, y: 0 })
  }

  return result
}

const trafficActions = trafficSlice.actions

export { trafficSlice, trafficActions }
