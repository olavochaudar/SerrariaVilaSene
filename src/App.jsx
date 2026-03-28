import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Job from './components/Job'
import NavBar from './components/NavBar'
import Produtos from './components/Produtos'
import Localizacao from './components/Localizacao'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Job />
      <NavBar />
      <Produtos />
      <Localizacao />
      <Footer />
    </div>
  )
}

export default App