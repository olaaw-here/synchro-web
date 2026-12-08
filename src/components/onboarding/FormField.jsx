export default function FormField({ htmlFor, label, col = false, className = '', labelClassName = '', children }) {
  const groupClasses = [
    'flex w-full flex-col items-start gap-[6px]',
    col ? 'min-w-0 flex-1 basis-0' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const labelClasses = [
    'w-full font-sans text-[13px] font-medium leading-[18.85px] text-[#141413]',
    labelClassName,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={groupClasses}>
      <label htmlFor={htmlFor} className={labelClasses}>{label}</label>
      {children}
    </div>
  )
}
