'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { Mail, Lock, User, Building, ArrowRight, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'

export default function RegistrationPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [company, setCompany] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const supabase = createClient()

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          company: company,
        }
      }
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden font-sans text-white">
      <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-[var(--color-electric-aura-start)] opacity-10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[35vw] h-[35vw] rounded-full bg-[var(--color-emerald-pulse-start)] opacity-10 blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-[480px] z-10">
        <div className="bg-glass-modal rounded-[48px] p-10 flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 gradient-emerald-pulse opacity-80"></div>

          {!success ? (
            <>
              <div className="text-center mb-4">
                <h1 className="text-4xl font-bold mb-2">Join <span className="text-gradient-electric">Zephflow</span></h1>
                <p className="text-[var(--color-on-surface-variant)]">Autonomous intelligence awaits.</p>
              </div>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleEmailSignUp} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-[var(--color-muted-slate)] uppercase tracking-wider ml-3" htmlFor="fullName">Full Name</label>
                  <div className="relative rounded-2xl bg-[var(--color-surface-container)] border border-[var(--color-glass-border)] transition-all duration-300 focus-within:border-[var(--color-electric-aura-start)] focus-within:shadow-[0_0_15px_rgba(42,129,255,0.2)] p-[1px]">
                    <div className="flex items-center px-4 py-[14px] bg-[#0a0a0c] rounded-[15px]">
                      <User size={20} className="text-[var(--color-muted-slate)] mr-3" />
                      <input 
                        id="fullName" 
                        required 
                        placeholder="Jane Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-transparent border-none outline-none text-white placeholder-[var(--color-muted-slate)] p-0 focus:ring-0"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs text-[var(--color-muted-slate)] uppercase tracking-wider ml-3" htmlFor="email">Work Email</label>
                  <div className="relative rounded-2xl bg-[var(--color-surface-container)] border border-[var(--color-glass-border)] transition-all duration-300 focus-within:border-[var(--color-electric-aura-start)] focus-within:shadow-[0_0_15px_rgba(42,129,255,0.2)] p-[1px]">
                    <div className="flex items-center px-4 py-[14px] bg-[#0a0a0c] rounded-[15px]">
                      <Mail size={20} className="text-[var(--color-muted-slate)] mr-3" />
                      <input 
                        id="email" 
                        type="email" 
                        required 
                        placeholder="jane@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-transparent border-none outline-none text-white placeholder-[var(--color-muted-slate)] p-0 focus:ring-0"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center ml-3">
                    <label className="text-xs text-[var(--color-muted-slate)] uppercase tracking-wider" htmlFor="company">Company</label>
                    <span className="text-xs text-[var(--color-muted-slate)] opacity-50 normal-case tracking-normal">Optional</span>
                  </div>
                  <div className="relative rounded-2xl bg-[var(--color-surface-container)] border border-[var(--color-glass-border)] transition-all duration-300 focus-within:border-[var(--color-electric-aura-start)] focus-within:shadow-[0_0_15px_rgba(42,129,255,0.2)] p-[1px]">
                    <div className="flex items-center px-4 py-[14px] bg-[#0a0a0c] rounded-[15px]">
                      <Building size={20} className="text-[var(--color-muted-slate)] mr-3" />
                      <input 
                        id="company" 
                        placeholder="Acme Inc."
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full bg-transparent border-none outline-none text-white placeholder-[var(--color-muted-slate)] p-0 focus:ring-0"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 mb-4">
                  <label className="text-xs text-[var(--color-muted-slate)] uppercase tracking-wider ml-3" htmlFor="password">Password</label>
                  <div className="relative rounded-2xl bg-[var(--color-surface-container)] border border-[var(--color-glass-border)] transition-all duration-300 focus-within:border-[var(--color-electric-aura-start)] focus-within:shadow-[0_0_15px_rgba(42,129,255,0.2)] p-[1px]">
                    <div className="flex items-center px-4 py-[14px] bg-[#0a0a0c] rounded-[15px]">
                      <Lock size={20} className="text-[var(--color-muted-slate)] mr-3" />
                      <input 
                        id="password" 
                        type={showPassword ? 'text' : 'password'} 
                        required 
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-transparent border-none outline-none text-white placeholder-[var(--color-muted-slate)] p-0 focus:ring-0"
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-[var(--color-muted-slate)] hover:text-white transition-colors focus:outline-none ml-2"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn-gradient-aura text-white font-semibold py-4 px-6 rounded-full shadow-[0_8px_20px_rgba(42,129,255,0.25)] hover:shadow-[0_12px_24px_rgba(42,129,255,0.35)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 mt-2 disabled:opacity-50"
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                  {!loading && <ArrowRight size={20} />}
                </button>

                <p className="text-sm text-center text-[var(--color-muted-slate)] mt-2">
                  By creating an account, you agree to our <Link href="#" className="text-white hover:text-[var(--color-electric-aura-start)] underline decoration-white/30 underline-offset-2 transition-colors">Terms of Service</Link>.
                </p>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center gap-6">
              <div className="w-20 h-20 rounded-full gradient-emerald-pulse flex items-center justify-center shadow-[0_8px_20px_rgba(16,185,129,0.3)] mb-3">
                <Mail size={40} className="text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-white">Check your email</h2>
              <p className="text-[var(--color-on-surface-variant)] max-w-[280px]">
                We&apos;ve sent a verification link to your inbox. Click it to activate your account.
              </p>
              <button 
                onClick={() => setSuccess(false)}
                className="mt-3 text-[var(--color-electric-aura-start)] font-medium hover:underline underline-offset-4"
              >
                Back to registration
              </button>
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-[var(--color-glass-border)] text-center">
            <p className="text-[var(--color-on-surface-variant)]">
              Already have an account?{' '}
              <Link href="/login" className="text-white font-semibold hover:text-[var(--color-electric-aura-start)] transition-colors ml-1">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
