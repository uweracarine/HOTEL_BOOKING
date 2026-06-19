import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Hero() {
  const navigate = useNavigate()
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)

  function handleSearch(e) {
    e.preventDefault()
    navigate(`/search?destination=${destination}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`)
  }

  return (
    <section className='relative bg-primary pb-16 pt-10 px-4'>
      {/* Background pattern */}
      <div className='absolute inset-0 opacity-10 bg-[url("https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&auto=format&fit=crop")] bg-cover bg-center' />

      <div className='relative max-w-4xl mx-auto text-white'>
        <h1 className='text-3xl md:text-4xl font-bold mb-2'>
          Find your next perfect stay
        </h1>
        <p className='text-blue-200 mb-8 text-sm md:text-base'>
          Discover great places to stay across Rwanda and beyond
        </p>

        {/* Search Card — overlaps below */}
        <form
          onSubmit={handleSearch}
          className='bg-accent rounded-xl p-2 flex flex-col md:flex-row gap-2 shadow-2xl'
        >
          {/* Destination */}
          <div className='flex-1 bg-white rounded-lg flex items-center gap-2 px-3 py-2'>
            <svg className='w-5 h-5 text-gray-400 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 11a3 3 0 11-6 0 3 3 0 016 0z' />
            </svg>
            <input
              type='text'
              placeholder='Where are you going?'
              value={destination}
              onChange={e => setDestination(e.target.value)}
              className='w-full text-sm outline-none text-gray-800 placeholder-gray-400'
            />
          </div>

          {/* Check-in */}
          <div className='bg-white rounded-lg flex items-center gap-2 px-3 py-2 md:w-40'>
            <svg className='w-5 h-5 text-gray-400 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' />
            </svg>
            <input
              type='date'
              value={checkIn}
              onChange={e => setCheckIn(e.target.value)}
              className='w-full text-sm outline-none text-gray-800'
            />
          </div>

          {/* Check-out */}
          <div className='bg-white rounded-lg flex items-center gap-2 px-3 py-2 md:w-40'>
            <svg className='w-5 h-5 text-gray-400 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' />
            </svg>
            <input
              type='date'
              value={checkOut}
              onChange={e => setCheckOut(e.target.value)}
              className='w-full text-sm outline-none text-gray-800'
            />
          </div>

          {/* Guests */}
          <div className='bg-white rounded-lg flex items-center gap-2 px-3 py-2 md:w-32'>
            <svg className='w-5 h-5 text-gray-400 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' />
            </svg>
            <input
              type='number'
              min={1}
              max={20}
              value={guests}
              onChange={e => setGuests(e.target.value)}
              className='w-full text-sm outline-none text-gray-800'
            />
            <span className='text-xs text-gray-400'>guests</span>
          </div>

          {/* Search Button */}
          <button
            type='submit'
            className='bg-primary hover:bg-blue-900 text-white font-bold px-6 py-2 rounded-lg transition-colors text-sm shrink-0'
          >
            Search
          </button>
        </form>
      </div>
    </section>
  )
}
