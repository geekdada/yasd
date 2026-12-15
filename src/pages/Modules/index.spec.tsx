import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import { toast } from 'sonner'
import { SWRConfig } from 'swr'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'

import { useVersionSupport } from '@/hooks/useVersionSupport'
import fetcher from '@/utils/fetcher'

import { Component } from './index'

vi.mock('@/utils/fetcher', () => ({ default: vi.fn() }))
vi.mock('@/store', () => ({ useProfile: () => ({ id: 'test' }) }))
vi.mock('@/hooks/useVersionSupport', () => ({ useVersionSupport: vi.fn() }))
vi.mock('usehooks-ts', () => ({ useMediaQuery: () => true }))
vi.mock('@/components/BackButton', () => ({ default: () => null }))
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }))
vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

const renderPage = () =>
  render(
    <SWRConfig value={{ provider: () => new Map(), dedupingInterval: 0 }}>
      <Component />
    </SWRConfig>,
  )

describe('modules page', () => {
  beforeEach(() => {
    vi.mocked(fetcher).mockReset()
    vi.mocked(useVersionSupport).mockReturnValue(true)
    vi.mocked(fetcher).mockImplementation(async (request) =>
      request.method === 'POST'
        ? {}
        : { available: ['Alpha', 'Beta'], enabled: ['Beta'] },
    )
  })
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('lists modules with their state', async () => {
    renderPage()

    expect(await screen.findByRole('switch', { name: 'Alpha' })).toHaveProperty(
      'ariaChecked',
      'false',
    )
    expect(screen.getByRole('switch', { name: 'Beta' })).toHaveProperty(
      'ariaChecked',
      'true',
    )
  })

  it('shows only enabled modules', async () => {
    renderPage()
    await screen.findByText('Alpha')

    fireEvent.mouseDown(
      screen.getByRole('tab', { name: 'modules.filter_enabled' }),
    )

    expect(screen.queryByText('Alpha')).toBeNull()
    expect(screen.getByText('Beta')).toBeTruthy()
  })

  it('toggles a module without opening the detail dialog', async () => {
    renderPage()

    fireEvent.click(await screen.findByRole('switch', { name: 'Alpha' }))

    await waitFor(() =>
      expect(toast.success).toHaveBeenCalledWith('common.success_interaction'),
    )
    expect(fetcher).toHaveBeenCalledWith({
      url: '/modules',
      method: 'POST',
      data: { Alpha: true },
    })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('disables only the module currently being toggled', async () => {
    let resolveToggle!: () => void
    vi.mocked(fetcher).mockImplementation((request) => {
      if (request.method === 'POST') {
        return new Promise((resolve) => {
          resolveToggle = () => resolve({})
        })
      }
      return Promise.resolve({
        available: ['Alpha', 'Beta'],
        enabled: ['Beta'],
      })
    })
    renderPage()

    const alphaSwitch = await screen.findByRole('switch', { name: 'Alpha' })
    const betaSwitch = screen.getByRole('switch', { name: 'Beta' })

    fireEvent.click(alphaSwitch)

    expect(alphaSwitch.hasAttribute('disabled')).toBe(true)
    expect(betaSwitch.hasAttribute('disabled')).toBe(false)

    resolveToggle()
    await waitFor(() =>
      expect(alphaSwitch.hasAttribute('disabled')).toBe(false),
    )
  })

  it('reports a failed toggle as an error', async () => {
    vi.mocked(fetcher).mockImplementation(async (request) => {
      if (request.method === 'POST') throw new Error('Bad Request')
      return { available: ['Alpha'], enabled: [] }
    })
    renderPage()

    fireEvent.click(await screen.findByRole('switch', { name: 'Alpha' }))

    await waitFor(() =>
      expect(toast.error).toHaveBeenCalledWith('common.failed_interaction'),
    )
    expect(toast.success).not.toHaveBeenCalled()
  })

  it('displays module description and type chip on the row and moves sections to the detail dialog', async () => {
    vi.mocked(fetcher).mockImplementation(async (request) => {
      if (request.url?.startsWith('/modules/detail')) {
        return {
          name: 'HTTP Download Optimization',
          enabled: false,
          type: 'internal',
          category: null,
          path: '%INTERNAL%/http-download-skip.sgmodule',
          description: 'Treat sliced downloads as raw TCP.',
          sections: { General: 1, 'URL Rewrite': 1, MITM: 1 },
          text: '#!name=HTTP Download Optimization\n[General]\nforce-http-engine-hosts=%APPEND% router.com',
        }
      }
      if (request.method === 'POST') return {}
      return {
        available: [
          'HTTP Download Optimization',
          'Custom Local',
          'Remote Installed',
        ],
        enabled: ['Custom Local'],
        modules: [
          {
            name: 'HTTP Download Optimization',
            enabled: false,
            type: 'internal',
            category: null,
            path: '%INTERNAL%/http-download-skip.sgmodule',
            description: 'Treat sliced downloads as raw TCP.',
            sections: { General: 1, 'URL Rewrite': 1, MITM: 1 },
          },
          {
            name: 'Custom Local',
            enabled: true,
            type: 'local',
            category: null,
            description: 'Local overrides',
            sections: { General: 2 },
          },
          {
            name: 'Remote Installed',
            enabled: false,
            type: 'installed',
            category: null,
            description: null,
            sections: {},
          },
        ],
      }
    })
    renderPage()

    expect(
      await screen.findByRole('switch', { name: 'HTTP Download Optimization' }),
    ).toHaveProperty('ariaChecked', 'false')
    expect(screen.getByText('modules.type_internal')).toBeTruthy()
    expect(screen.getByText('modules.type_local')).toBeTruthy()
    expect(screen.getByText('modules.type_installed')).toBeTruthy()
    expect(screen.getByText('Treat sliced downloads as raw TCP.')).toBeTruthy()
    expect(screen.queryByText('General 1 – URL Rewrite 1 – MITM 1')).toBeNull()

    fireEvent.click(screen.getByText('HTTP Download Optimization'))

    const dialog = await screen.findByRole('dialog')
    expect(
      within(dialog).getByText('General 1 – URL Rewrite 1 – MITM 1'),
    ).toBeTruthy()
    expect(
      within(dialog).getByText('%INTERNAL%/http-download-skip.sgmodule'),
    ).toBeTruthy()
    expect(
      await within(dialog).findByText(/force-http-engine-hosts=%APPEND%/),
    ).toBeTruthy()
    expect(fetcher).toHaveBeenCalledWith({
      url: '/modules/detail?name=HTTP%20Download%20Optimization',
    })

    fireEvent.click(
      within(dialog).getByRole('switch', { name: 'modules.detail.enabled' }),
    )
    await waitFor(() =>
      expect(fetcher).toHaveBeenCalledWith({
        url: '/modules',
        method: 'POST',
        data: { 'HTTP Download Optimization': true },
      }),
    )
  })

  it('skips fetching module text on unsupported Surge versions', async () => {
    vi.mocked(useVersionSupport).mockReturnValue(false)
    vi.mocked(fetcher).mockResolvedValue({
      available: ['router.com'],
      enabled: [],
      modules: [
        {
          name: 'router.com',
          enabled: false,
          type: 'internal',
          category: null,
          path: '%INTERNAL%/router-com.sgmodule',
          description: 'Redirect router.com to gateway.',
          sections: { General: 1 },
        },
      ],
    })
    renderPage()

    fireEvent.click(await screen.findByText('router.com'))

    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('General 1')).toBeTruthy()
    expect(within(dialog).getByText('modules.detail.unsupported')).toBeTruthy()
    expect(fetcher).not.toHaveBeenCalledWith(
      expect.objectContaining({
        url: expect.stringContaining('/modules/detail'),
      }),
    )
  })

  it('groups modules by category and places uncategorized ones under other', async () => {
    vi.mocked(fetcher).mockResolvedValue({
      available: ['Uncategorized', 'AdBlock'],
      enabled: [],
      modules: [
        {
          name: 'Uncategorized',
          enabled: false,
          type: 'internal',
          category: null,
          description: 'Built-in module',
        },
        {
          name: 'AdBlock',
          enabled: false,
          type: 'installed',
          category: 'Privacy',
          description: 'Blocks ads',
        },
      ],
    })
    renderPage()

    expect(await screen.findByText('Privacy')).toBeTruthy()
    expect(screen.getByText('modules.category_other')).toBeTruthy()
  })
})
