import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className='bg-gray-900 text-gray-300 mt-16'>
      <div className='max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8'>
        <div>
          <p className='font-extrabold text-white text-lg mb-4'>
            <span className='text-accent'>Stay</span>Finder
          </p>
          <p className='text-sm text-gray-400'>
            Find your perfect stay across Rwanda and beyond. Trusted by thousands of travelers.
          </p>
        </div>

        <div>
          <p className='font-semibold text-white mb-3'>Support</p>
          <ul className='space-y-2 text-sm'>
            <li><Link to='/' className='hover:text-white transition-colors'>Help Center</Link></li>
            <li><Link to='/' className='hover:text-white transition-colors'>Safety Info</Link></li>
            <li><Link to='/' className='hover:text-white transition-colors'>Cancellation Options</Link></li>
            <li><Link to='/' className='hover:text-white transition-colors'>Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <p className='font-semibold text-white mb-3'>Company</p>
          <ul className='space-y-2 text-sm'>
            <li><Link to='/' className='hover:text-white transition-colors'>About Us</Link></li>
            <li><Link to='/' className='hover:text-white transition-colors'>Careers</Link></li>
            <li><Link to='/' className='hover:text-white transition-colors'>Press</Link></li>
            <li><Link to='/' className='hover:text-white transition-colors'>Investor Relations</Link></li>
          </ul>
        </div>

        <div>
          <p className='font-semibold text-white mb-3'>Explore</p>
          <ul className='space-y-2 text-sm'>
            <li><Link to='/search?destination=Kigali' className='hover:text-white transition-colors'>Kigali</Link></li>
            <li><Link to='/search?destination=Gisenyi' className='hover:text-white transition-colors'>Gisenyi</Link></li>
            <li><Link to='/search?destination=Musanze' className='hover:text-white transition-colors'>Musanze</Link></li>
            <li><Link to='/search?destination=Akagera' className='hover:text-white transition-colors'>Akagera</Link></li>
          </ul>
        </div>
      </div>

      <div className='border-t border-gray-800 py-4 px-4 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-2'>
        <p>© 2025 StayFinder. All rights reserved.</p>
        <div className='flex gap-4'>
          <Link to='/' className='hover:text-white'>Privacy Policy</Link>
          <Link to='/' className='hover:text-white'>Terms of Service</Link>
          <Link to='/' className='hover:text-white'>Cookie Policy</Link>
        </div>
      </div>
    </footer>
  )
}
