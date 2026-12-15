import bytes from 'bytes'
import { ChartOptions } from 'chart.js'

import 'chartjs-adapter-dayjs-4/dist/chartjs-adapter-dayjs-4.esm'

export const getChartOptions = (isDark: boolean): ChartOptions<'line'> => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    title: {
      display: false,
    },
    legend: {
      display: true,
      position: 'bottom',
      labels: {
        color: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.65)',
        boxWidth: 20,
      },
    },
    tooltip: {
      enabled: false,
    },
  },
  hover: {
    mode: 'nearest',
    intersect: true,
  },
  animation: {
    duration: 400,
  },
  scales: {
    x: {
      type: 'timeseries',
      display: false,
      reverse: false,
      ticks: {
        autoSkip: false,
      },
    },
    y: {
      display: true,
      beginAtZero: true,
      grid: {
        display: true,
        color: isDark ? 'rgba(255, 255, 255, 0.12)' : 'hsl(0, 0%, 84%)',
        drawTicks: false,
      },
      position: 'right',
      border: {
        dash: [3, 6],
        display: false,
      },
      ticks: {
        color: isDark ? 'rgba(255, 255, 255, 0.55)' : 'rgba(0, 0, 0, 0.55)',
        callback(value): string {
          return (
            bytes(value as number, { decimalPlaces: 0, unitSeparator: ' ' }) +
            '/s '
          )
        },
        maxTicksLimit: 4,
      },
    },
  },
})

export const chartStyles = {
  up: {
    borderColor: '#8250ff',
    borderWidth: 2,
    lineTension: 0.3,
    pointRadius: 0,
    backgroundColor: 'rgba(130, 80, 255, 0.2)',
  },
  down: {
    borderColor: '#06b5f4',
    borderWidth: 2,
    lineTension: 0.3,
    pointRadius: 0,
    backgroundColor: 'rgba(6, 181, 244, 0.2)',
  },
}
