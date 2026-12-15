import React, { useId } from 'react'
import { useTranslation } from 'react-i18next'

import { useResponsiveDialog } from '@/components/ResponsiveDialog'
import { Button } from '@/components/ui/button'
import type { Dialog } from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import { useModuleDetail, useModuleDetailSupport } from '@/data/modules'

import { formatModuleSections, NormalizedModule } from '../normalizeModules'

import ModuleTypeBadge from './ModuleTypeBadge'

type ModuleDetailDialogProps = {
  module: NormalizedModule | null
  disabled: boolean
  onToggle: (name: string, enabled: boolean) => void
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

const ModuleDetailDialog: React.FC<ModuleDetailDialogProps> = ({
  module,
  disabled,
  onToggle,
  open,
  ...props
}) => {
  const { t } = useTranslation()
  const switchId = useId()
  const isDetailSupported = useModuleDetailSupport()
  const {
    data: detail,
    error,
    isLoading,
  } = useModuleDetail(module ? module.name : null)
  const {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
  } = useResponsiveDialog()

  const description = detail?.description?.trim() || module?.description
  const type = detail?.type ?? module?.type
  const path = detail?.path ?? module?.path
  const sectionsSummary = formatModuleSections(
    detail?.sections ?? module?.sections,
  )

  const renderContent = () => {
    if (!isDetailSupported) {
      return (
        <p className="text-sm text-muted-foreground">
          {t('modules.detail.unsupported')}
        </p>
      )
    }
    if (isLoading) {
      return (
        <p className="text-sm text-muted-foreground">
          {t('common.is_loading')}...
        </p>
      )
    }
    if (error) {
      return (
        <p className="text-sm text-destructive">
          {t('modules.detail.load_failed')}
        </p>
      )
    }
    if (!detail?.text) {
      return <p className="text-sm text-muted-foreground">-</p>
    }
    return (
      <pre className="max-h-80 overflow-auto rounded-lg border bg-muted p-4 font-mono text-xs leading-relaxed">
        <code>{detail.text}</code>
      </pre>
    )
  }

  return (
    <Dialog open={open} {...props}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader className="text-left">
          <DialogTitle className="text-left break-words">
            {module?.name ?? ''}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {description ?? module?.name ?? ''}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[70vh] space-y-4 overflow-y-auto">
          {module && (
            <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted px-3 py-2.5">
              <label
                htmlFor={switchId}
                className="cursor-pointer text-sm font-medium"
              >
                {t('modules.detail.enabled')}
              </label>
              <Switch
                id={switchId}
                className="shrink-0"
                disabled={disabled}
                checked={module.enabled}
                onCheckedChange={(checked) => onToggle(module.name, checked)}
              />
            </div>
          )}

          {description && (
            <DetailField label={t('modules.detail.description')}>
              <p className="text-sm leading-relaxed whitespace-pre-line break-words text-balance">
                {description}
              </p>
            </DetailField>
          )}

          {type && (
            <DetailField label={t('modules.detail.type')}>
              <ModuleTypeBadge type={type} />
            </DetailField>
          )}

          {path && (
            <DetailField label={t('modules.detail.path')}>
              <div className="font-mono text-sm font-medium break-all">
                {path}
              </div>
            </DetailField>
          )}

          {sectionsSummary && (
            <DetailField label={t('modules.detail.sections')}>
              <div className="text-sm tabular-nums">{sectionsSummary}</div>
            </DetailField>
          )}

          <DetailField label={t('modules.detail.content')}>
            {renderContent()}
          </DetailField>
        </div>

        <DialogFooter className="flex md:hidden">
          <DialogClose asChild>
            <Button variant="outline">{t('common.close')}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ModuleDetailDialog
