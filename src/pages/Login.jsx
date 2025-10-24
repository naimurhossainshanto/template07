import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FcGoogle } from 'react-icons/fc'
import { FaPhoneAlt, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import { motion } from 'motion/react'

export default function Login() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('email') // 'email' | 'phone'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const bgColor = '#EFE6E1'

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (mode === 'email') {
      if (!email) return setError('Email is required')
      if (!password) return setError('Password is required')
    } else {
      if (!phone) return setError('Phone number is required')
      if (!/^\+?[0-9]{6,15}$/.test(phone)) return setError('Invalid phone format')
    }

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      alert('Login successful (Demo)')
    }, 900)
  }

  const handleGoogle = () => {
    alert('Google Login demo')
  }

  return (
       <motion.div
      className="min-h-screen flex items-center justify-center py-30"
      style={{ background: bgColor }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

          {/* Left: Illustration */}
          <div className="hidden lg:flex flex-col items-center justify-center p-10">
           <div className="w-56 h-56 rounded-xl bg-[url('/images/login.webp')] bg-cover bg-center shadow-lg" />

            <h3 className="mt-6 text-2xl font-semibold text-[#1b1b1b]">Welcome Back!</h3>
            <p className="mt-2 text-sm text-gray-600 text-center px-6">Secure login panel — sign in with email, phone, or Google.</p>
          </div>

          {/* Right: Form */}
          <div className="p-6 sm:p-10">
            <h2 className="text-2xl font-bold mb-2 text-[#111827]">Login</h2>
            <p className="text-sm text-gray-600 mb-6">Login using Google, phone, or email</p>

            <div className="flex gap-3 mb-5">
              <button
                onClick={() => setMode('email')}
                className={`flex-1 py-2 rounded-md border ${mode === 'email' ? 'bg-[#EFE6E1] border-[#e0cfc9]' : 'bg-white border-gray-200'} font-medium`}
              >
                <span className="inline-flex items-center gap-2"><FaEnvelope/> Email</span>
              </button>

              <button
                onClick={() => setMode('phone')}
                className={`flex-1 py-2 rounded-md border ${mode === 'phone' ? 'bg-[#EFE6E1] border-[#e0cfc9]' : 'bg-white border-gray-200'} font-medium`}
              >
                <span className="inline-flex items-center gap-2"><FaPhoneAlt/> Phone</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 space-y-4">
              {mode === 'email' ? (
                <>
                  <label className="block">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">Email</div>
                    <div className="relative">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d6c6bf]"
                        placeholder="you@example.com"
                      />
                    </div>
                  </label>

                  <label className="block">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">Password</div>
                    <div className="relative">
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d6c6bf]"
                        placeholder="Enter password"
                      />
                      <button type="button" onClick={() => setShowPass((s) => !s)} className="absolute right-3 top-3 text-gray-500">
                        {showPass ? <FaEyeSlash/> : <FaEye/>}
                      </button>
                    </div>
                  </label>
                </>
              ) : (
                <>
                  <label className="block">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">Phone (International format)</div>
                    <div className="relative">
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#d6c6bf]"
                        placeholder="+8801XXXXXXXXX"
                      />
                    </div>
                  </label>
                </>
              )}

              {error && <div className="text-sm text-red-600">{error}</div>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg font-semibold shadow-sm hover:shadow-md transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: '#1f2937', color: '#fff' }}
              >
                {loading ? 'Loading...' : 'Login'}
              </button>
            </form>

            <div className="flex items-center gap-3 my-3">
              <div className="flex-1 h-px bg-gray-200" />
              <div className="text-xs text-gray-500">Or</div>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button onClick={handleGoogle} className="w-full border rounded-lg p-2 flex items-center justify-center gap-2 font-medium hover:shadow-sm transition-shadow">
              <FcGoogle size={20} /> <span>Login with Google</span>
            </button>

            <p className="text-xs text-gray-500 text-center mt-3">
              Don't have an account?{' '}
              <span
                onClick={() => navigate('/signup')}
                className="text-[#1f2937] font-medium cursor-pointer hover:underline"
              >
                Sign Up
              </span>
            </p>
          </div>

        </div>
      </div>
    </motion.div>
  )
}
