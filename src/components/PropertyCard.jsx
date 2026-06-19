import { Link } from 'react-router-dom'

function ratingLabel(r) {
  if (r >= 4.8) return 'Exceptional'
  if (r >= 4.5) return 'Excellent'
  if (r >= 4.0) return 'Very Good'
  return 'Good'
}

export default function PropertyCard({ property }) {
  return (
    <Link
      to={`/property/${property.id}`}
      className='flex flex-col sm:flex-row bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group'
    >
      {/* Image */}
      <div className='sm:w-52 h-44 sm:h-auto shrink-0 overflow-hidden'>
        <img
          src={property.images[0]}
          alt={property.name}
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop' }}
        />
      </div>

      {/* Info */}
      <div className='flex flex-1 flex-col sm:flex-row p-4 gap-3'>
        <div className='flex-1'>
          <span className='text-xs text-primary font-semibold uppercase tracking-wide'>{property.type}</span>
          <h3 className='font-bold text-lg text-primary mt-0.5 group-hover:underline'>{property.name}</h3>
          <p className='text-gray-500 text-sm flex items-center gap-1 mt-0.5'>
            <svg className='w-3.5 h-3.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
            </svg>
            {property.location}
          </p>
          <div className='flex flex-wrap gap-1 mt-3'>
            {property.amenities.slice(0, 3).map(a => (
              <span key={a} className='text-xs bg-blue-50 text-primary px-2 py-0.5 rounded-full'>{a}</span>
            ))}
          </div>
        </div>

        {/* Price + Rating */}
        <div className='flex sm:flex-col items-center sm:items-end justify-between sm:justify-between shrink-0 sm:text-right'>
          <div className='flex items-center gap-2'>
            <div className='text-center'>
              <p className='text-xs text-gray-500'>{ratingLabel(property.rating)}</p>
              <p className='text-xs text-gray-400'>{property.reviews} reviews</p>
            </div>
            <span className='bg-primary text-white text-sm font-bold px-2 py-1 rounded-lg rounded-br-none'>
              {property.rating}
            </span>
          </div>
          <div className='sm:mt-4'>
            <p className='text-xs text-gray-400'>Starting from</p>
            <p className='text-2xl font-bold text-gray-900'>${property.pricePerNight}</p>
            <p className='text-xs text-gray-400'>per night</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
