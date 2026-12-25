import type { ReactNode } from 'react'

interface Props {
  title: string
  action?: ReactNode
  /** Sur mobile, un seul panneau est visible à la fois. */
  visible: boolean
  children: ReactNode
}

export function Panel({ title, action, visible, children }: Props) {
  return (
    <section
      aria-label={title}
      className={`${visible ? 'flex' : 'hidden'} min-h-0 min-w-0 flex-col lg:flex`}
    >
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 px-4">
        <h2 className="font-semibold">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  )
}
