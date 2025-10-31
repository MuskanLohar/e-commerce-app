import React from 'react'
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Card from './pages/Card'
import Details from './pages/Details'

    
    const App = () => {
      return (
        <Router>
        <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/products' element={<Products/>}/>
          <Route path='/products/:id' element={<Details/>}/>
          <Route path='/card' element={<Card/>}/>
         
      </Routes>
       <Footer />
        </Router>
      )
    }
    
    export default App
    
