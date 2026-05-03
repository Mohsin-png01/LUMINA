import { cn } from './cn.js'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-slate-900/10 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]'

const variants = {
  primary:
    'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-200',
  soft: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
  ghost: 'bg-transparent text-slate-500 hover:bg-slate-100 border border-slate-200',
  danger:
    'bg-red-50 text-red-600 hover:bg-red-100 border border-red-100',
}

export function Button({
  variant = 'primary',
  className,
  as: Comp = 'button',
  ...props
}) {
  return (
    <Comp className={cn(base, variants[variant], className)} {...props} />
  )
}

