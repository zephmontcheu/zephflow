'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { Mail, Lock, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      setError(error.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden font-sans text-white">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[var(--color-electric-aura-start)] opacity-10 blur-[120px]"></div>
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] rounded-full bg-[var(--color-electric-aura-end)] opacity-10 blur-[100px]"></div>
      </div>

      <div className="w-full max-w-[440px] z-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 text-white">Zephflow</h1>
          <p className="text-[var(--color-muted-slate)]">Autonomous intelligence for creative minds.</p>
        </div>

        <div className="bg-glass-modal rounded-3xl p-10 shadow-ambient">
          <h2 className="text-2xl font-semibold mb-6">Welcome back</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleEmailSignIn} className="space-y-6">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-[var(--color-on-surface-variant)]" htmlFor="email">Email address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--color-muted-slate)]">
                  <Mail size={20} />
                </span>
                <input 
                  id="email" 
                  type="email" 
                  required 
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 bg-[var(--color-surface-container)] border border-[var(--color-outline-variant)] rounded-xl text-white placeholder-[var(--color-muted-slate)] transition-all duration-200 input-focus-glow outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-[var(--color-on-surface-variant)]" htmlFor="password">Password</label>
                <Link href="#" className="text-sm text-[var(--color-electric-aura-start)] hover:text-[var(--color-electric-aura-end)] transition-colors">Forgot password?</Link>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-[var(--color-muted-slate)]">
                  <Lock size={20} />
                </span>
                <input 
                  id="password" 
                  type="password" 
                  required 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 bg-[var(--color-surface-container)] border border-[var(--color-outline-variant)] rounded-xl text-white placeholder-[var(--color-muted-slate)] transition-all duration-200 input-focus-glow outline-none"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 px-6 btn-gradient-aura text-white rounded-xl font-medium transition-all duration-200 flex justify-center items-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--color-outline-variant)] opacity-50"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-[#0a0a0c] text-[var(--color-muted-slate)]">Or continue with</span>
            </div>
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => handleOAuthSignIn('google')}
              type="button" 
              className="w-full py-3 px-6 bg-[var(--color-surface-container)] border border-[var(--color-glass-border)] rounded-xl font-medium hover:bg-white/10 transition-colors duration-200 flex justify-center items-center gap-3"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              Sign in with Google
            </button>
            <button 
              onClick={() => handleOAuthSignIn('github')}
              type="button" 
              className="w-full py-3 px-6 bg-[var(--color-surface-container)] border border-[var(--color-glass-border)] rounded-xl font-medium hover:bg-white/10 transition-colors duration-200 flex justify-center items-center gap-3"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"></path>
              </svg>
              Sign in with GitHub
            </button>
          </div>

          <p className="text-center text-sm text-[var(--color-on-surface-variant)] mt-10">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="font-medium text-white hover:text-[var(--color-electric-aura-start)] transition-colors">Request access</Link>
          </p>
        </div>

        <div className="mt-10 text-center flex justify-center gap-6">
          <Link href="#" className="text-sm text-[var(--color-muted-slate)] hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-sm text-[var(--color-muted-slate)] hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  )
}
