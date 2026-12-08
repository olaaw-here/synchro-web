export default function Toast({ message, variant = 'status', className = '' }) {
  if (!message) return null

  const base = 'fixed bottom-6 left-1/2 z-50 -translate-x-1/2 text-white'
  const styles =
    variant === 'status'
      ? 'max-w-[calc(100vw-32px)] rounded-full bg-[#141413] px-[18px] py-[10px] text-center font-sans text-[13px] font-medium shadow-[0_8px_20px_rgba(20,20,19,0.16)]'
      : 'rounded-xl bg-[#231e1b] px-5 py-3 text-[14px] shadow-[0_8px_24px_rgba(0,0,0,0.2)]'

  return (
    <div className={[base, styles, className].filter(Boolean).join(' ')} role="status" aria-live="polite">
      {message}
    </div>
  )
}
