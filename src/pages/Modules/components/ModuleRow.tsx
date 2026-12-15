import React from 'react'
import { ChevronRight } from 'lucide-react'

import { Switch } from '@/components/ui/switch'

import { NormalizedModule } from '../normalizeModules'

import ModuleTypeBadge from './ModuleTypeBadge'

interface ModuleRowProps {
  module: NormalizedModule
  disabled: boolean
  onSelect: (name: string) => void
  onToggle: (name: string, enabled: boolean) => void
}

const ModuleRow: React.FC<ModuleRowProps> = ({
  module,
  disabled,
  onSelect,
  onToggle,
}) => {
  return (
    <div
      className="flex cursor-pointer items-center justify-between gap-3 px-3 py-3 transition-colors hover:bg-gray-100 dark:hover:bg-black/20 @md:px-5"
      onClick={() => onSelect(module.name)}
    >
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="cursor-pointer text-left text-sm font-semibold leading-normal break-words outline-none focus-visible:underline"
          >
            {module.name}
          </button>
          <ModuleTypeBadge type={module.type} />
        </div>

        {module.description && (
          <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground whitespace-pre-line break-words text-balance">
            {module.description}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Switch
          aria-label={module.name}
          disabled={disabled}
          checked={module.enabled}
          onClick={(event) => event.stopPropagation()}
          onCheckedChange={(checked) => onToggle(module.name, checked)}
        />
        <ChevronRight
          aria-hidden="true"
          className="-mr-1 size-4 text-muted-foreground"
        />
      </div>
    </div>
  )
}

export default ModuleRow
