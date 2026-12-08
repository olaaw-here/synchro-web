import { useRef } from 'react'

const inputBase =
  'min-w-0 flex-1 basis-0 max-w-[65px] h-[58px] px-px py-[14px] rounded-[10px] border bg-[#F4F3EF] text-center font-team text-[22px] font-bold leading-normal text-[#141413] transition-colors duration-150 placeholder:text-[#757575] focus:outline-none focus:border-[#FF5B0A] focus:bg-white max-[480px]:h-[50px] max-[480px]:text-[20px]'

export default function OtpInput({ value, onChange, length = 6, invalidIndexes = [] }) {
  const refs = useRef([])

  const setDigit = (index, digit) => {
    const next = [...value]
    next[index] = digit
    onChange(next)
  }

  const handleInput = (index, event) => {
    const digits = event.target.value.replace(/\D/g, '')
    if (!digits) {
      setDigit(index, '')
      return
    }
    if (digits.length > 1) {
      const next = [...value]
      digits.split('').forEach((digit, offset) => {
        if (index + offset < length) next[index + offset] = digit
      })
      onChange(next)
      refs.current[Math.min(index + digits.length, length - 1)]?.focus()
      return
    }
    setDigit(index, digits)
    if (index < length - 1) refs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1]?.focus()
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      refs.current[index - 1]?.focus()
    } else if (event.key === 'ArrowRight' && index < length - 1) {
      event.preventDefault()
      refs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (index, event) => {
    const pasted = (event.clipboardData || window.clipboardData)?.getData('text').replace(/\D/g, '')
    if (!pasted) return
    event.preventDefault()
    const next = [...value]
    pasted.slice(0, length).split('').forEach((digit, offset) => {
      if (index + offset < length) next[index + offset] = digit
    })
    onChange(next)
    refs.current[Math.min(index + pasted.length, length - 1)]?.focus()
  }

  return (
    <div className="flex w-full items-center justify-center gap-[10px] max-[480px]:gap-2" role="group" aria-label="Kode Verifikasi 6 Digit">
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(node) => { refs.current[index] = node }}
          id={`otp-${index + 1}`}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          className={[
            inputBase,
            invalidIndexes.includes(index)
              ? 'border-[#DC2626] bg-[#FEF2F2]'
              : 'border-[#DCD9D0]',
          ].join(' ')}
          placeholder="·"
          aria-label={`Digit ${index + 1}`}
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          value={value[index] ?? ''}
          onChange={(event) => handleInput(index, event)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          onFocus={(event) => event.target.select()}
        />
      ))}
    </div>
  )
}
