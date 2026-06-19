import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreed: false,
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    // clear error on change
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const errs = {}
    if (!form.firstName.trim()) errs.firstName = 'First name is required'
    if (!form.lastName.trim()) errs.lastName = 'Last name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters'
    if (!form.confirmPassword) errs.confirmPassword = 'Please confirm your password'
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    if (!form.agreed) errs.agreed = 'You must agree to the terms'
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
    // Simulate account creation, then redirect to login after 1.5s
    setTimeout(() => navigate('/login'), 1500)
  }

  if (submitted) {
    return (
      <div className='min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4'>
        <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-10 text-center max-w-sm w-full'>
          <div className='text-5xl mb-4'>🎉</div>
          <h2 className='text-xl font-bold text-gray-900 mb-2'>Account created!</h2>
          <p className='text-gray-500 text-sm'>Redirecting you to sign in...</p>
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
            <h1 className='text-2xl font-bold text-gray-900 mb-1'>Create your account</h1>
            <p className='text-gray-500 text-sm mb-6'>
              Already have an account?{' '}
              <Link to='/login' className='text-primary font-semibold hover:underline'>Sign in</Link>
            </p>

            <form onSubmit={handleSubmit} noValidate className='space-y-4'>

              {/* Name row */}
              <div className='grid grid-cols-2 gap-3'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>First name</label>
                  <input
                    type='text'
                    name='firstName'
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder='John'
                    className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary transition
                      ${errors.firstName ? 'border-red-400 focus:ring-red-300' : 'border-gray-300'}`}
                  />
                  {errors.firstName && <p className='text-red-500 text-xs mt-1'>{errors.firstName}</p>}
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>Last name</label>
                  <input
                    type='text'
                    name='lastName'
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder='Doe'
                    className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary transition
                      ${errors.lastName ? 'border-red-400 focus:ring-red-300' : 'border-gray-300'}`}
                  />
                  {errors.lastName && <p className='text-red-500 text-xs mt-1'>{errors.lastName}</p>}
                </div>
              </div>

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
                  placeholder='At least 8 characters'
                  className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary transition
                    ${errors.password ? 'border-red-400 focus:ring-red-300' : 'border-gray-300'}`}
                />
                {errors.password && <p className='text-red-500 text-xs mt-1'>{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Confirm password</label>
                <input
                  type='password'
                  name='confirmPassword'
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder='Repeat your password'
                  className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary transition
                    ${errors.confirmPassword ? 'border-red-400 focus:ring-red-300' : 'border-gray-300'}`}
                />
                {errors.confirmPassword && <p className='text-red-500 text-xs mt-1'>{errors.confirmPassword}</p>}
              </div>

              {/* Terms checkbox */}
              <div>
                <label className='flex items-start gap-2 cursor-pointer text-sm text-gray-600'>
                  <input
                    type='checkbox'
                    name='agreed'
                    checked={form.agreed}
                    onChange={handleChange}
                    className='accent-primary mt-0.5'
                  />
                  <span>
                    I agree to the{' '}
                    <a href='#' className='text-primary hover:underline'>Terms of Service</a> and{' '}
                    <a href='#' className='text-primary hover:underline'>Privacy Policy</a>
                  </span>
                </label>
                {errors.agreed && <p className='text-red-500 text-xs mt-1'>{errors.agreed}</p>}
              </div>

              <button
                type='submit'
                className='w-full bg-accent hover:bg-yellow-400 text-primary font-bold py-3 rounded-lg transition-colors text-sm'
              >
                Create account
              </button>
            </form>

            <div className='flex items-center gap-3 my-5'>
              <div className='flex-1 h-px bg-gray-200' />
              <span className='text-xs text-gray-400'>or sign up with</span>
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

        </div>
      </div>
    </div>
  )
}
