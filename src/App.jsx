import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Movies from './components/Movies'
import About from './components/About'
import Contact from './components/Contact'
import Nav from './components/Nav'
import Search from './components/Search'

export default function App() {
  return (
    <BrowserRouter>
    <nav>
      <Nav/>
      <Link to="/">Home</Link>
      <Link to="/Movies">Movies</Link>
      <Link to="/About">About</Link>
      <Link to="/Contact">Contact</Link>
      <Search/>
    </nav>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Movies" element={<Movies/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Contact" element={<Contact/>}/>
     
    </Routes> 
    </BrowserRouter>
  )
}
