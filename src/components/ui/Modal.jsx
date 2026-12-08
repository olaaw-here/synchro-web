import { useEffect } from 'react'

export default function Modal({ open, onClose, className, backdropClassName, labelledBy, children }) {
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className={className} role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
      <div className={backdropClassName} onClick={onClose} />
      {children}
    </div>
  )
}
