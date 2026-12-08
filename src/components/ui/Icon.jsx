export default function Icon({ name, className = '', size }) {
  const hasSize = Boolean(size) || /(^|\s)(h-|w-|size-)/.test(className)
  const hasFill = /(^|\s)fill-/.test(className)
  const classes = [
    'shrink-0 stroke-current [stroke-width:2] [stroke-linecap:round] [stroke-linejoin:round]',
    hasFill ? '' : 'fill-none',
    hasSize ? '' : 'h-5 w-5',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const style = size ? { width: size, height: size } : undefined

  return (
    <svg className={classes} style={style} aria-hidden="true" focusable="false">
      <use href={`#i-${name}`} />
    </svg>
  )
}
