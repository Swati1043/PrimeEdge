import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/products')
  }

  return (
    <main className="relative min-h-[calc(100vh-82px)] overflow-hidden bg-[#111827] px-4 py-8 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute left-[-8rem] top-[-8rem] h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-10rem] right-[-8rem] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-146px)] w-full max-w-6xl overflow-hidden rounded-[28px] border border-cyan-500/20 bg-[#151E2E] shadow-[0_24px_80px_rgba(0,0,0,0.35)] lg:grid-cols-[1.08fr_0.92fr]">
        <section className="relative hidden overflow-hidden border-r border-cyan-500/10 p-12 lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,0.15),transparent_32%),linear-gradient(135deg,#172235_0%,#111827_100%)]" />
          <div className="relative">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-3xl font-extrabold tracking-wide text-[#06B6D4]"
            >
              PrimeEdge
            </button>
          </div>

          <div className="relative max-w-lg">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Everything you need, in one place
            </span>
            <h1 className="text-5xl font-extrabold leading-[1.08] text-white">
              Welcome back to{' '}
              <span className="text-[#06B6D4]">better shopping.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-gray-400">
              Discover top products, compare options, and keep every great find in one place.
            </p>
          </div>

          <div className="relative flex items-center gap-3 text-sm text-gray-400">
            <div className="flex -space-x-2">
              {['E', 'M', 'A'].map((letter, index) => (
                <span
                  key={letter}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#172235] text-xs font-bold text-black ${
                    index === 0 ? 'bg-cyan-300' : index === 1 ? 'bg-cyan-400' : 'bg-cyan-500'
                  }`}
                >
                  {letter}
                </span>
              ))}
            </div>
            Trusted by thousands of happy shoppers
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-14">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-2xl font-extrabold tracking-wide text-[#06B6D4]"
              >
                PrimeEdge
              </button>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Welcome back</p>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Sign in to your account</h2>
              <p className="mt-3 text-sm text-gray-400">
                Enter your details to continue shopping.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-200">
                  Email address
                </label>
                <div className="relative">
                  <svg className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#374151] bg-[#111827] py-3.5 pl-12 pr-4 text-white outline-none placeholder:text-gray-500 transition-all focus:border-[#06B6D4] focus:ring-4 focus:ring-cyan-500/15"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium text-gray-200">
                    Password
                  </label>
                  <button type="button" className="text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <svg className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-[#374151] bg-[#111827] py-3.5 pl-12 pr-12 text-white outline-none placeholder:text-gray-500 transition-all focus:border-[#06B6D4] focus:ring-4 focus:ring-cyan-500/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-cyan-400"
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M3 3l18 18M10.7 10.7a2 2 0 0 0 2.6 2.6M9.9 4.2A10.8 10.8 0 0 1 12 4c5.5 0 9 6 9 6a15 15 0 0 1-2.1 2.8M6.6 6.6C4.3 8.1 3 10 3 10s3.5 6 9 6c1 0 2-.2 2.9-.5" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-400">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-600 bg-[#111827] accent-cyan-500" />
                Keep me signed in
              </label>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#06B6D4] py-3.5 font-bold text-[#111827] shadow-[0_12px_30px_rgba(6,182,212,0.18)] transition-all hover:bg-cyan-400 hover:shadow-[0_14px_35px_rgba(6,182,212,0.28)]"
              >
                Sign in
                <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-gray-400">
              New to PrimeEdge?{' '}
              <Link to="/products" className="font-semibold text-cyan-400 hover:text-cyan-300">
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Login