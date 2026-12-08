import { useCallback, useEffect, useRef, useState } from 'react'

export default function useToast(duration = 2800) {
  const [message, setMessage] = useState('')
  const timerRef = useRef(null)

  const showToast = useCallback(
    (text) => {
      setMessage(text)
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setMessage(''), duration)
    },
    [duration],
  )

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  return { message, showToast }
}
