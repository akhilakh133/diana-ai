import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import {useState} from 'react'
import Login from './Login'
import Memories from './Memories'
import Counter from './Components/Counter' // ✅ Import your Counter component
import DianaLove from './Components/DianaLove';


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <BrowserRouter>
      <Routes>
        {/* Login route (always accessible) */}
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* Home route - Protected */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Memories setIsLoggedIn={setIsLoggedIn} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* ✅ Counter route - Also protected */}
        <Route
          path="/counter"
          element={
            isLoggedIn ? (
              <Counter />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        
        <Route path="/love" element={<DianaLove />}
/>

      </Routes>
    </BrowserRouter>
  )
}

export default App
