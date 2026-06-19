import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const errs = {}
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
    // Simulate login success, redirect to home after 1.5s
    setTimeout(() => navigate('/'), 1500)
  }

  if (submitted) {
    return (
      <div className='min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4'>
        <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-10 text-center max-w-sm w-full'>
          <div className='text-5xl mb-4'>👋</div>
          <h2 className='text-xl font-bold text-gray-900 mb-2'>Welcome back!</h2>
          <p className='text-gray-500 text-sm'>Redirecting you to the home page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gray-50 flex flex-col'>

      {/* Top bar */}
      <div className='bg-primary py-4 px-6 flex justify-center'>
        <Link to='/' className='text-white font-extrabold text-2xl'>
          <span className='text-accent'>Stay</span>Finder
        </Link>
      </div>

      <div className='flex-1 flex items-center justify-center px-4 py-12'>
        <div className='w-full max-w-md'>

          <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-8'>
            <h1 className='text-2xl font-bold text-gray-900 mb-1'>Sign in</h1>
            <p className='text-gray-500 text-sm mb-6'>
              New to StayFinder?{' '}
              <Link to='/signup' className='text-primary font-semibold hover:underline'>Create an account</Link>
            </p>

            <form onSubmit={handleSubmit} noValidate className='space-y-4'>

              {/* Email */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Email address</label>
                <input
                  type='email'
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  placeholder='you@example.com'
                  className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary transition
                    ${errors.email ? 'border-red-400 focus:ring-red-300' : 'border-gray-300'}`}
                />
                {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
                <input
                  type='password'
                  name='password'
                  value={form.password}
                  onChange={handleChange}
                  placeholder='Enter your password'
                  className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary transition
                    ${errors.password ? 'border-red-400 focus:ring-red-300' : 'border-gray-300'}`}
                />
                {errors.password && <p className='text-red-500 text-xs mt-1'>{errors.password}</p>}
              </div>

              {/* Remember me + Forgot */}
              <div className='flex items-center justify-between text-sm'>
                <label className='flex items-center gap-2 cursor-pointer'>
                  <input
                    type='checkbox'
                    name='remember'
                    checked={form.remember}
                    onChange={handleChange}
                    className='accent-primary'
                  />
                  <span className='text-gray-600'>Remember me</span>
                </label>
                <a href='#' className='text-primary hover:underline'>Forgot password?</a>
              </div>

              <button
                type='submit'
                className='w-full bg-primary hover:bg-blue-900 text-white font-bold py-3 rounded-lg transition-colors text-sm'
              >
                Sign in
              </button>
            </form>

            <div className='flex items-center gap-3 my-5'>
              <div className='flex-1 h-px bg-gray-200' />
              <span className='text-xs text-gray-400'>or continue with</span>
              <div className='flex-1 h-px bg-gray-200' />
            </div>

            <div className='grid grid-cols-2 gap-3'>
              <button className='flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors'>
                🇬 Google
              </button>
              <button className='flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors'>
                🍎 Apple
              </button>
            </div>
          </div>

          <p className='text-center text-xs text-gray-400 mt-4'>
            By signing in, you agree to our{' '}
            <a href='#' className='hover:underline'>Terms of Service</a> and{' '}
            <a href='#' className='hover:underline'>Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
