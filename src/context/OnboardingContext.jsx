import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'synchro_onboarding'

const initialValue = {
  fullName: '',
  email: '',
  accountRole: 'student',
  university: '',
  studyProgram: '',
  cvUrl: '',
  portfolioUrl: '',
  portfolioStatus: 'Belum diisi',
  specializations: [],
  roleTags: [],
}

const OnboardingContext = createContext(null)

function readStored() {
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY)
    return stored ? { ...initialValue, ...JSON.parse(stored) } : initialValue
  } catch {
    return initialValue
  }
}

export function OnboardingProvider({ children }) {
  const [onboarding, setOnboardingState] = useState(readStored)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(onboarding))
    } catch {
      // sessionStorage can be unavailable in restricted browsers.
    }
  }, [onboarding])

  const setOnboarding = useCallback((patch) => {
    setOnboardingState((current) => ({ ...current, ...patch }))
  }, [])

  const resetOnboarding = useCallback(() => setOnboardingState(initialValue), [])

  const value = useMemo(
    () => ({ onboarding, setOnboarding, resetOnboarding }),
    [onboarding, setOnboarding, resetOnboarding],
  )

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
}

export function useOnboarding() {
  const value = useContext(OnboardingContext)
  if (!value) throw new Error('useOnboarding must be used inside OnboardingProvider')
  return value
}
