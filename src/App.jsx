import './App.css'
import Navbar from './Components/navbar'
import Hero from './Components/hero'
import Footer from './Components/Footer'
import { useState } from 'react'
function App() {

  const [searchTerm, setSearchTerm] = useState("");

  // Function to receive search input from Navbar
  function handleSearch(value) {
    setSearchTerm(value);
  }

  return (
    <div className='root'>
      <Navbar onSearch ={handleSearch}/>
      <Hero query={searchTerm}/>
      <Footer />
    </div>

  )
}

export default App
