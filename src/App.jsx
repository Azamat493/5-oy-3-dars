import React from 'react'
import Header from './components/Header'
import Showcase from './components/Showcase'
import About from './components/About'
import Offer from './components/Offer'
import Popular from './components/Popular'
import Journey from './components/Journey'
import Impression from './components/Impression'
import Footer from './components/Footer'


const App = () => {
  return (
    <div>
      <Header />
      <Showcase/>
      <About/>
      <Offer/>
      <Popular/> 
      <Journey/> 
      <Impression/> 
      <Footer/> 
    </div>
  )
}

export default App