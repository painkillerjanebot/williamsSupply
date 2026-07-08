interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  header?: React.ReactNode
  body?: React.ReactNode
  footer?: React.ReactNode
}

export function Card({ header, body, footer, className = '', ...rest }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900 ${className}`}
      {...rest}
    >
      {header && (
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-700">{header}</div>
      )}
      {body && <div className="p-5">{body}</div>}
      {footer && (
        <div className="px-5 py-4 border-t border-zinc-200 dark:border-zinc-700">{footer}</div>
      )}
    </div>
  )
}
