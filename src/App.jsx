import { useState } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

import './App.css'
import NoteState from './component/context/notes/NoteState.jsx';
import Alert from './component/Alert.jsx';
import Home from './component/Home.jsx';
import About from './component/About.jsx';
import Login from './component/Login.jsx';
import Signup from './component/Signup.jsx';
import Navbar from './component/Navbar.jsx';

function App() {
 

  return (
    
    <>
    <NoteState>
      <Router>
        <Navbar/>
       <div className="pt-2">
  <Alert message="This is amazing react course" />
</div>
        <div className="container">
                <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/about" element={<About />} />
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/signup" element={<Signup />} />
      </Routes>
        </div>
      </Router>
     
        
     
</NoteState>
    </>
  )
}

export default App
