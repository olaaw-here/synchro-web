import useCountUp from '@/hooks/useCountUp'

export default function CountUp({ value, suffix = '', className = '' }) {
  const { ref, display } = useCountUp(value)

  return (
    <span ref={ref} className={['tabular-nums', className].filter(Boolean).join(' ')}>
      {display}
      {suffix}
    </span>
  )
}
