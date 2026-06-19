import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Hero from '../components/Hero'
import PropertyCard from '../components/PropertyCard'
import Footer from '../components/Footer'
import data from '../data/properties.json'

const TYPES = ['All', 'Hotel', 'Apartment', 'Resort', 'Villa']

const destinations = [
  { city: 'Kigali', img: 'https://images.unsplash.com/photo-1580744619741-3e0a5c4ce37e?w=400&auto=format&fit=crop', properties: 4 },
  { city: 'Gisenyi', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop', properties: 2 },
  { city: 'Musanze', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&auto=format&fit=crop', properties: 1 },
  { city: 'Akagera', img: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&auto=format&fit=crop', properties: 1 },
  { city: 'Nyungwe', img: 'https://images.unsplash.com/photo-1549294413-26f195200c16?w=400&auto=format&fit=crop', properties: 1 },
  { city: 'Rubavu', img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=400&auto=format&fit=crop', properties: 1 },
]

export default function Home() {
  const [activeType, setActiveType] = useState('All')

  const filtered = activeType === 'All'
    ? data
    : data.filter(p => p.type === activeType)

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header />
      <Hero />

      <main className='max-w-6xl mx-auto px-4'>

        {/* Property Type Tabs */}
        <section className='mt-8'>
          <div className='flex gap-2 overflow-x-auto pb-2 scrollbar-hide'>
            {TYPES.map(type => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium border transition-colors
                  ${activeType === type
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-primary hover:text-primary'}`}
              >
                {type === 'All' ? '🏠 All' : type === 'Hotel' ? '🏨 Hotels' : type === 'Apartment' ? '🏢 Apartments' : type === 'Resort' ? '🌴 Resorts' : '🏡 Villas'}
              </button>
            ))}
          </div>
        </section>

        {/* Trending Destinations */}
        <section className='mt-10'>
          <h2 className='text-xl font-bold text-gray-900 mb-4'>Trending destinations</h2>
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3'>
            {destinations.map(d => (
              <Link
                key={d.city}
                to={`/search?destination=${d.city}`}
                className='relative rounded-xl overflow-hidden group cursor-pointer h-32'
              >
                <img
                  src={d.img}
                  alt={d.city}
                  className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&auto=format&fit=crop' }}
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/70 to-transparent' />
                <div className='absolute bottom-2 left-3 text-white'>
                  <p className='font-bold text-sm'>{d.city}</p>
                  <p className='text-xs opacity-80'>{d.properties} properties</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Deals Banner */}
        <section className='mt-10 bg-primary rounded-2xl overflow-hidden flex flex-col md:flex-row items-center'>
          <div className='p-8 text-white flex-1'>
            <span className='bg-accent text-primary text-xs font-bold px-2 py-0.5 rounded mb-3 inline-block'>LIMITED OFFER</span>
            <h2 className='text-2xl font-bold mb-2'>Get 20% off your first booking</h2>
            <p className='text-blue-200 text-sm mb-4'>Use code <span className='font-bold text-accent'>STAYFIRST</span> at checkout. Valid on all properties this month.</p>
            <Link to='/search' className='inline-block bg-accent text-primary font-bold px-6 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm'>
              Explore deals
            </Link>
          </div>
          <div className='hidden md:block w-64 h-48 overflow-hidden'>
            <img
              src='https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&auto=format&fit=crop'
              alt='Deal'
              className='w-full h-full object-cover'
            />
          </div>
        </section>

        {/* Properties Grid */}
        <section className='mt-10'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-xl font-bold text-gray-900'>
              {activeType === 'All' ? 'All properties' : `${activeType}s`}
              <span className='text-gray-400 font-normal text-base ml-2'>({filtered.length})</span>
            </h2>
            <Link to='/search' className='text-primary text-sm font-medium hover:underline'>See all →</Link>
          </div>
          <div className='flex flex-col gap-4'>
            {filtered.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
        </section>

        {/* Why StayFinder */}
        <section className='mt-14 grid sm:grid-cols-3 gap-6 text-center'>
          {[
            { icon: '🔒', title: 'Safe & Secure', desc: 'Your payments and personal data are always protected.' },
            { icon: '💰', title: 'Best Price Guarantee', desc: 'Find a lower price? We\'ll match it, no questions asked.' },
            { icon: '🎧', title: '24/7 Support', desc: 'Our team is available around the clock to help you.' },
          ].map(item => (
            <div key={item.title} className='bg-white rounded-xl p-6 border border-gray-100 shadow-sm'>
              <div className='text-3xl mb-3'>{item.icon}</div>
              <h3 className='font-bold text-gray-900 mb-1'>{item.title}</h3>
              <p className='text-sm text-gray-500'>{item.desc}</p>
            </div>
          ))}
        </section>

      </main>

      <Footer />
    </div>
  )
}
