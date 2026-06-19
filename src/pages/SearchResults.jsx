import { useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import PropertyCard from '../components/PropertyCard'
import Footer from '../components/Footer'
import data from '../data/properties.json'

const SORTS = [
  { label: 'Our top picks', value: 'top' },
  { label: 'Price (low to high)', value: 'price_asc' },
  { label: 'Price (high to low)', value: 'price_desc' },
  { label: 'Best rated', value: 'rating' },
]

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const destination = searchParams.get('destination') || ''

  const [sort, setSort] = useState('top')
  const [maxPrice, setMaxPrice] = useState(500)
  const [selectedTypes, setSelectedTypes] = useState([])
  const [minRating, setMinRating] = useState(0)
  const [filtersOpen, setFiltersOpen] = useState(false)

  function toggleType(t) {
    setSelectedTypes(prev =>
      prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
    )
  }

  const results = useMemo(() => {
    let list = [...data]

    if (destination) {
      list = list.filter(p =>
        p.location.toLowerCase().includes(destination.toLowerCase()) ||
        p.city.toLowerCase().includes(destination.toLowerCase()) ||
        p.name.toLowerCase().includes(destination.toLowerCase())
      )
    }

    list = list.filter(p => p.pricePerNight <= maxPrice)
    list = list.filter(p => p.rating >= minRating)

    if (selectedTypes.length > 0) {
      list = list.filter(p => selectedTypes.includes(p.type))
    }

    if (sort === 'price_asc') list.sort((a, b) => a.pricePerNight - b.pricePerNight)
    else if (sort === 'price_desc') list.sort((a, b) => b.pricePerNight - a.pricePerNight)
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)

    return list
  }, [destination, sort, maxPrice, selectedTypes, minRating])

  const FilterPanel = () => (
    <aside className='bg-white rounded-xl border border-gray-200 p-5 h-fit'>
      <h3 className='font-bold text-gray-900 mb-4'>Filter by:</h3>

      {/* Price */}
      <div className='mb-5'>
        <p className='text-sm font-semibold text-gray-700 mb-2'>Budget per night</p>
        <input
          type='range' min={30} max={500} step={10}
          value={maxPrice}
          onChange={e => setMaxPrice(Number(e.target.value))}
          className='w-full accent-primary'
        />
        <div className='flex justify-between text-xs text-gray-500 mt-1'>
          <span>$30</span>
          <span className='font-semibold text-primary'>Up to ${maxPrice}</span>
          <span>$500+</span>
        </div>
      </div>

      {/* Property type */}
      <div className='mb-5'>
        <p className='text-sm font-semibold text-gray-700 mb-2'>Property type</p>
        {['Hotel', 'Apartment', 'Resort', 'Villa'].map(t => (
          <label key={t} className='flex items-center gap-2 mb-2 cursor-pointer'>
            <input
              type='checkbox'
              checked={selectedTypes.includes(t)}
              onChange={() => toggleType(t)}
              className='accent-primary'
            />
            <span className='text-sm text-gray-700'>{t}</span>
          </label>
        ))}
      </div>

      {/* Rating */}
      <div>
        <p className='text-sm font-semibold text-gray-700 mb-2'>Minimum rating</p>
        {[0, 4.0, 4.5, 4.8].map(r => (
          <label key={r} className='flex items-center gap-2 mb-2 cursor-pointer'>
            <input
              type='radio'
              name='rating'
              checked={minRating === r}
              onChange={() => setMinRating(r)}
              className='accent-primary'
            />
            <span className='text-sm text-gray-700'>
              {r === 0 ? 'Any' : `${r}+ ⭐`}
            </span>
          </label>
        ))}
      </div>
    </aside>
  )

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header />

      {/* Search summary bar */}
      <div className='bg-primary text-white py-4 px-4'>
        <div className='max-w-6xl mx-auto flex flex-wrap items-center gap-3'>
          <p className='text-sm'>
            {destination
              ? <>Showing results for <strong>"{destination}"</strong> · </>
              : 'All properties · '}
            <strong>{results.length}</strong> found
          </p>
          <Link to='/' className='ml-auto text-blue-200 text-sm hover:text-white'>← Modify search</Link>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 py-6'>
        <div className='flex gap-6'>

          {/* Sidebar filters — desktop */}
          <div className='hidden lg:block w-64 shrink-0'>
            <FilterPanel />
          </div>

          {/* Main results */}
          <div className='flex-1 min-w-0'>

            {/* Sort bar */}
            <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
              <div className='flex gap-2 flex-wrap'>
                {SORTS.map(s => (
                  <button
                    key={s.value}
                    onClick={() => setSort(s.value)}
                    className={`text-sm px-3 py-1.5 rounded-full border transition-colors
                      ${sort === s.value
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-primary'}`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Mobile filter toggle */}
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className='lg:hidden flex items-center gap-1 text-sm text-primary border border-primary px-3 py-1.5 rounded-full'
              >
                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z' />
                </svg>
                Filters
              </button>
            </div>

            {/* Mobile filter panel */}
            {filtersOpen && (
              <div className='lg:hidden mb-4'>
                <FilterPanel />
              </div>
            )}

            {/* Results list */}
            {results.length === 0 ? (
              <div className='text-center py-16 text-gray-400'>
                <p className='text-4xl mb-3'>🔍</p>
                <p className='text-lg font-semibold'>No properties found</p>
                <p className='text-sm'>Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div className='flex flex-col gap-4'>
                {results.map(p => <PropertyCard key={p.id} property={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
