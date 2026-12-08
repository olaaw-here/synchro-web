export default function ProgressStepper({ active = 1, total = 5, wrapperClassName = '' }) {
  return (
    <div className={wrapperClassName}>
      <div
        className="flex w-full items-start justify-center gap-[10px]"
        role="progressbar"
        aria-label={`Langkah ${active} dari ${total}`}
        aria-valuenow={active}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            className={['h-1 min-w-0 flex-1 basis-0 rounded-full', index < active ? 'bg-[#FF5B0A]' : 'bg-[#E5E2DA]'].join(' ')}
          />
        ))}
      </div>
    </div>
  )
}
