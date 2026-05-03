import { cn } from './cn.js'

export function Badge({ className, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white ring-1 ring-white/10',
        className,
      )}
      {...props}
    />
  )
}

