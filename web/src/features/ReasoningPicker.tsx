import { Brain, Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ReasoningEffort } from '../api'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/components/popover'
import { cn } from '../ui/lib/cn'

const LEVELS: ReasoningEffort[] = ['low', 'medium', 'high', 'xhigh']

export function ReasoningPicker({
  value,
  onChange,
  disabled,
}: {
  value: ReasoningEffort
  onChange: (effort: ReasoningEffort) => void
  disabled?: boolean
}) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  const pick = (level: ReasoningEffort) => {
    setOpen(false)
    if (level !== value) onChange(level)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          aria-label={t('reasoningEffort.label')}
          title={t('reasoningEffort.label')}
          className={cn(
            'inline-flex h-7 shrink-0 items-center gap-1 rounded-md px-1.5 text-xs text-muted-foreground transition-colors',
            'hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'disabled:cursor-not-allowed disabled:opacity-50',
            open && 'bg-background text-foreground',
          )}
        >
          <Brain className="size-3.5 shrink-0" aria-hidden />
          <span className="font-medium">{t(`reasoningEffort.short.${value}`)}</span>
          <ChevronDown className="size-3 shrink-0" aria-hidden />
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" className="w-48 p-1.5">
        <p className="px-2.5 pb-1.5 pt-1 text-xs font-medium text-muted-foreground">
          {t('reasoningEffort.label')}
        </p>
        <div role="radiogroup" aria-label={t('reasoningEffort.label')} className="flex flex-col gap-0.5">
          {LEVELS.map((level) => {
            const on = level === value
            return (
              <button
                key={level}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => pick(level)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors',
                  'hover:bg-muted focus-visible:bg-muted focus-visible:outline-none',
                  on && 'bg-muted font-medium',
                )}
              >
                <span className="min-w-0 flex-1">{t(`reasoningEffort.levels.${level}`)}</span>
                <Check className={cn('size-3.5 shrink-0', on ? 'opacity-100' : 'opacity-0')} />
              </button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}
