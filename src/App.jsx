import React from 'react'
import { Routes, Route} from 'react-router-dom'
import Init from './pages/Init'
import User from './pages/User/User'
import Admin from './pages/Admin/Admin'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Init/>}/>
        <Route path="/User/*" element={<User/>}/>
        <Route path="/Admin/*" element={<Admin/>}/>
      </Routes>
    </>
  )
}

export default App