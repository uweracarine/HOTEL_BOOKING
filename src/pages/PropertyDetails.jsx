import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import data from '../data/properties.json'

function ratingLabel(r) {
  if (r >= 4.8) return 'Exceptional'
  if (r >= 4.5) return 'Excellent'
  if (r >= 4.0) return 'Very Good'
  return 'Good'
}

const MOCK_REVIEWS = [
  { name: 'Alice M.', date: 'May 2025', score: 9.2, comment: 'Absolutely loved my stay. The staff were incredibly welcoming and the room was spotless.' },
  { name: 'David K.', date: 'April 2025', score: 8.8, comment: 'Great location and fantastic views. Breakfast was delicious. Would definitely return.' },
  { name: 'Sophie L.', date: 'March 2025', score: 9.5, comment: 'One of the best hotels I\'ve ever stayed in. The attention to detail is remarkable.' },
]

export default function PropertyDetails() {
  const { id } = useParams()
  const property = data.find(p => p.id === id)
  const [activeImg, setActiveImg] = useState(0)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)

  if (!property) return (
    <div>
      <Header />
      <div className='p-20 text-center text-gray-400'>
        <p className='text-5xl mb-4'>🏨</p>
        <p className='text-xl font-semibold'>Property not found</p>
        <Link to='/' className='text-primary text-sm mt-2 inline-block hover:underline'>← Back to home</Link>
      </div>
    </div>
  )

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header />

      {/* Breadcrumb */}
      <div className='bg-white border-b border-gray-200'>
        <div className='max-w-6xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-2'>
          <Link to='/' className='hover:text-primary'>Home</Link>
          <span>›</span>
          <Link to='/search' className='hover:text-primary'>Properties</Link>
          <span>›</span>
          <span className='text-gray-900 font-medium'>{property.name}</span>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 py-6'>

        {/* Title Row */}
        <div className='flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4'>
          <div>
            <span className='text-xs text-primary font-semibold uppercase tracking-wide'>{property.type}</span>
            <h1 className='text-2xl font-bold text-gray-900 mt-1'>{property.name}</h1>
            <p className='text-gray-500 text-sm flex items-center gap-1 mt-1'>
              <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
              </svg>
              {property.location}
              <a href='#' className='text-primary ml-1 hover:underline'>Show on map</a>
            </p>
          </div>
          <div className='flex items-center gap-3'>
            <div className='text-right'>
              <p className='text-sm text-gray-500'>{ratingLabel(property.rating)}</p>
              <p className='text-xs text-gray-400'>{property.reviews} reviews</p>
            </div>
            <span className='bg-primary text-white text-lg font-bold px-3 py-2 rounded-xl rounded-br-none'>
              {property.rating}
            </span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className='mb-6'>
          <div className='rounded-xl overflow-hidden h-64 md:h-96 mb-2'>
            <img
              src={property.images[activeImg]}
              alt={property.name}
              className='w-full h-full object-cover'
              onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop' }}
            />
          </div>
          <div className='flex gap-2'>
            {property.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`h-16 w-24 rounded-lg overflow-hidden border-2 transition-all shrink-0
                  ${activeImg === i ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img
                  src={img}
                  alt={`View ${i + 1}`}
                  className='w-full h-full object-cover'
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop' }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Body: Info + Booking Widget */}
        <div className='flex flex-col lg:flex-row gap-8'>

          {/* Left: Details */}
          <div className='flex-1 min-w-0'>

            <p className='text-gray-700 leading-relaxed mb-6'>{property.description}</p>

            {/* Amenities */}
            <div className='bg-white rounded-xl border border-gray-200 p-5 mb-6'>
              <h2 className='font-bold text-gray-900 mb-3'>Most popular amenities</h2>
              <div className='grid grid-cols-2 sm:grid-cols-3 gap-3'>
                {property.amenities.map(a => (
                  <div key={a} className='flex items-center gap-2 text-sm text-gray-700'>
                    <span className='text-green-500'>✓</span> {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Room Types Table */}
            <div className='bg-white rounded-xl border border-gray-200 overflow-hidden mb-6'>
              <div className='px-5 py-4 border-b border-gray-100'>
                <h2 className='font-bold text-gray-900'>Available rooms</h2>
              </div>
              <table className='w-full text-sm'>
                <thead className='bg-gray-50 text-gray-500 text-xs uppercase'>
                  <tr>
                    <th className='text-left px-5 py-3'>Room type</th>
                    <th className='text-left px-5 py-3'>Guests</th>
                    <th className='text-left px-5 py-3'>Price / night</th>
                    <th className='px-5 py-3'></th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-gray-100'>
                  {property.roomTypes.map(room => (
                    <tr key={room.name} className='hover:bg-gray-50'>
                      <td className='px-5 py-4 font-medium text-gray-900'>{room.name}</td>
                      <td className='px-5 py-4 text-gray-600'>👤 × {room.capacity}</td>
                      <td className='px-5 py-4 font-bold text-gray-900'>${room.price}</td>
                      <td className='px-5 py-4'>
                        <button className='bg-accent hover:bg-yellow-400 text-primary font-bold text-xs px-4 py-2 rounded-lg transition-colors'>
                          Reserve
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Reviews */}
            <div className='bg-white rounded-xl border border-gray-200 p-5'>
              <div className='flex items-center gap-4 mb-5'>
                <div>
                  <h2 className='font-bold text-gray-900'>Guest reviews</h2>
                  <p className='text-xs text-gray-500'>{property.reviews} verified reviews</p>
                </div>
                <div className='ml-auto flex items-center gap-2'>
                  <span className='bg-primary text-white font-bold text-lg px-3 py-2 rounded-xl rounded-br-none'>{property.rating}</span>
                  <div>
                    <p className='font-semibold text-gray-900'>{ratingLabel(property.rating)}</p>
                    <p className='text-xs text-gray-400'>Overall score</p>
                  </div>
                </div>
              </div>
              <div className='space-y-4'>
                {MOCK_REVIEWS.map(r => (
                  <div key={r.name} className='border-b border-gray-100 pb-4 last:border-0'>
                    <div className='flex items-center justify-between mb-2'>
                      <div>
                        <p className='font-semibold text-sm text-gray-900'>{r.name}</p>
                        <p className='text-xs text-gray-400'>{r.date}</p>
                      </div>
                      <span className='bg-primary text-white text-xs font-bold px-2 py-1 rounded-lg'>{r.score}</span>
                    </div>
                    <p className='text-sm text-gray-600'>{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Booking Widget (sticky on desktop) */}
          <div className='lg:w-80 shrink-0'>
            <div className='lg:sticky lg:top-24 bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden'>
              <div className='bg-primary px-5 py-4 text-white'>
                <p className='text-sm opacity-80'>Starting from</p>
                <p className='text-3xl font-bold'>${property.pricePerNight}<span className='text-base font-normal opacity-70'>/night</span></p>
              </div>
              <div className='p-5'>
                <div className='border border-gray-300 rounded-lg overflow-hidden mb-3 divide-y divide-gray-300'>
                  <div className='p-3'>
                    <p className='text-xs text-gray-500 font-semibold uppercase mb-1'>Check-in</p>
                    <input
                      type='date'
                      value={checkIn}
                      onChange={e => setCheckIn(e.target.value)}
                      className='w-full text-sm outline-none text-gray-800'
                    />
                  </div>
                  <div className='p-3'>
                    <p className='text-xs text-gray-500 font-semibold uppercase mb-1'>Check-out</p>
                    <input
                      type='date'
                      value={checkOut}
                      onChange={e => setCheckOut(e.target.value)}
                      className='w-full text-sm outline-none text-gray-800'
                    />
                  </div>
                  <div className='p-3'>
                    <p className='text-xs text-gray-500 font-semibold uppercase mb-1'>Guests</p>
                    <input
                      type='number'
                      min={1} max={10}
                      value={guests}
                      onChange={e => setGuests(e.target.value)}
                      className='w-full text-sm outline-none text-gray-800'
                    />
                  </div>
                </div>

                <button className='w-full bg-accent hover:bg-yellow-400 text-primary font-bold py-3 rounded-lg transition-colors text-sm'>
                  Reserve now
                </button>

                <p className='text-center text-xs text-gray-400 mt-2'>You won't be charged yet</p>

                <div className='border-t border-gray-100 mt-4 pt-4 space-y-2 text-sm text-gray-600'>
                  <div className='flex justify-between'>
                    <span>${property.pricePerNight} × 1 night</span>
                    <span>${property.pricePerNight}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Taxes & fees</span>
                    <span>${Math.round(property.pricePerNight * 0.1)}</span>
                  </div>
                  <div className='flex justify-between font-bold text-gray-900 border-t pt-2 mt-2'>
                    <span>Total</span>
                    <span>${property.pricePerNight + Math.round(property.pricePerNight * 0.1)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
}
