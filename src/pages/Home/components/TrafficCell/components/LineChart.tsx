import React, { useEffect, useMemo, useRef } from 'react'
import { Line } from 'react-chartjs-2'
import { css } from '@emotion/react'
import {
  Chart,
  TimeSeriesScale,
  Tooltip,
  Legend,
  LinearScale,
  PointElement,
  LineElement,
} from 'chart.js'
import set from 'lodash-es/set'

import { useTheme } from '@/components/ThemeProvider'
import { useTrafficHistory } from '@/store'
import { DataPoint } from '@/types'

import { chartStyles, getChartOptions } from '../chart-config'
import { CHART_SIZE } from '../constants'

Chart.register(
  TimeSeriesScale,
  LinearScale,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
)

const LineChart: React.FC = () => {
  const { theme } = useTheme()
  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)
  const chartOptions = useMemo(() => getChartOptions(isDark), [isDark])
  const trafficHistory = useTrafficHistory()
  const chartRef = useRef<Chart<'line'> | null>(null)
  const lastRevisionRef = useRef(trafficHistory.revision)
  const chartData = useRef<{
    up: DataPoint[]
    down: DataPoint[]
  }>({
    up: [],
    down: [],
  })

  useEffect(() => {
    chartData.current.up = []
    chartData.current.down = []
  }, [])

  useEffect(() => {
    const minX = trafficHistory.up[CHART_SIZE]?.x
    if (minX !== undefined) {
      set(chartRef, 'current.config.options.scales.x.min', minX)
    }

    if (
      chartData.current.up.length === 0 ||
      lastRevisionRef.current !== trafficHistory.revision
    ) {
      lastRevisionRef.current = trafficHistory.revision
      chartData.current.up = [...trafficHistory.up]
      chartData.current.down = [...trafficHistory.down]

      const chart = chartRef.current
      if (chart) {
        chart.data.datasets[0].data = chartData.current.up
        chart.data.datasets[1].data = chartData.current.down
        chart.update('none')
      }
    } else {
      chartData.current.up.unshift(trafficHistory.up[0])
      chartData.current.down.unshift(trafficHistory.down[0])
      if (chartData.current.up.length > trafficHistory.up.length) {
        chartData.current.up.pop()
      }
      if (chartData.current.down.length > trafficHistory.down.length) {
        chartData.current.down.pop()
      }
    }
  }, [trafficHistory])

  return (
    <div
      css={css`
        height: 200px;
      `}
    >
      <Line
        ref={chartRef}
        data={{
          datasets: [
            {
              ...chartStyles.up,
              label: 'Upload',
              data: chartData.current.up,
            },
            {
              ...chartStyles.down,
              label: 'Download',
              data: chartData.current.down,
            },
          ],
        }}
        options={chartOptions}
        updateMode="default"
      />
    </div>
  )
}

export default LineChart
