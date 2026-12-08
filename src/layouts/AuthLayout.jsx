export default function AuthLayout({ children, variant = 'auth' }) {
  const className = variant === 'onboarding' ? 'legacy-onboarding' : 'legacy-auth'
  return <div className={`${className} min-h-screen`}>{children}</div>
}
