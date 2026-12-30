import { cn } from '@/lib/utils'

const base =
  'pressable type-ui inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-6 text-center font-semibold disabled:cursor-not-allowed'

const variants = {
  primary: 'bg-[#9B1C2E] text-white shadow-card hover:-translate-y-0.5 hover:bg-[#7f1625] disabled:bg-ink-muted disabled:shadow-none',
  bio: 'bg-[#18352F] text-white shadow-card hover:-translate-y-0.5 hover:bg-[#224d44] disabled:bg-ink-muted disabled:shadow-none',
  ink: 'bg-ink text-lit shadow-card hover:-translate-y-0.5 hover:bg-surface-dark disabled:bg-ink-muted disabled:shadow-none',
  outline: 'border border-ink/25 bg-lit text-ink shadow-xs hover:-translate-y-0.5 hover:border-ink hover:shadow-card disabled:text-ink-muted',
  onColour: 'bg-white text-[#091714] shadow-float hover:-translate-y-0.5 hover:bg-[#f1eee7] disabled:bg-on-ink-soft',
}

export function buttonClass(variant: keyof typeof variants = 'primary', className?: string) {
  return cn(base, variants[variant], className)
}

export function Button({
  variant,
  className,
  type = 'button',
  ...props
}: React.ComponentProps<'button'> & { variant?: keyof typeof variants }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />
}
