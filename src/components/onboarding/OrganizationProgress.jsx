export default function OrganizationProgress({ active = 3, total = 5 }) {
  return (
    <>
      <progress className="sr-only" max={total} value={active} aria-label={`Langkah ${active} dari ${total}`}>
        {active} dari {total}
      </progress>
      <div
        className="mt-2 grid w-full gap-2"
        style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={['h-1 rounded-full', index < active ? 'bg-[#FF5B0A]' : 'bg-[#E5E2DA]'].join(' ')} />
        ))}
      </div>
    </>
  )
}
