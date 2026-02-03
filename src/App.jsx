import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Prototype1 from './pages/Prototype1'
import Prototype2 from './pages/Prototype2'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prototype1" element={<Prototype1 />} />
        <Route path="/prototype2" element={<Prototype2 />} />
      </Routes>
    </div>
  )
}

export default App
