import { useState, useEffect } from 'react'
import UserCard from './components/UserCard'
import { Routes, Route, Link } from 'react-router-dom'
import Detail from './pages/Detail'
import Home from './pages/Home'
import './App.css'

function App() {

  return (
    <>

      <nav style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
        <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:id" element={<Detail />} />
      </Routes>
    </>
  )
}

export default App
