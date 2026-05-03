import { cn } from './cn.js'

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'h-12 w-full rounded-xl bg-slate-50 border border-slate-200 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 focus:bg-white',
        className,
      )}
      {...props}
    />
  )
}

