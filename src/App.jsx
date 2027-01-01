// import { useState } from 'react'
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from "./components/Home.jsx";
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import './App.css'

function App() {

  return (
    <BrowserRouter>
    {/* <Navbar /> */}
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/register" element={<Register />}></Route>
    </Routes>
    
    </BrowserRouter>
  )
}

export default App
