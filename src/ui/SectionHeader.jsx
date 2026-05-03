import { cn } from './cn.js'

export function SectionHeader({ eyebrow, title, subtitle, className }) {
  return (
    <div className={cn('max-w-2xl', className)}>
      {eyebrow ? (
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full inline-block mb-3">
          {eyebrow}
        </div>
      ) : null}
      <h1 className="text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-4 text-pretty text-base font-medium text-slate-500 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

