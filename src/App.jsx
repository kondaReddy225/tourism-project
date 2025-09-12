import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Jkr from './components/Jkr.jsx'
import React from 'react'
import { BrowserRouter as Router,Routes,Route} from 'react-router-dom'

import Homepage from './components/home/Homepage.jsx'
import About from './components/about/About.jsx'

function App() {
  

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/about" element={<About/>}/>
      </Routes>
    </Router>

  );
    
    
    
  

}
export default App;
