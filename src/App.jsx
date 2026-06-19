import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Search from './pages/SearchResults'
import Property from './pages/PropertyDetails'
import Login from './pages/Login'
import Signup from './pages/Signup'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/search' element={<Search />} />
      <Route path='/property/:id' element={<Property />} />
      <Route path='/login' element={<Login />} />
      <Route path='/signup' element={<Signup />} />
    </Routes>
  )
}
