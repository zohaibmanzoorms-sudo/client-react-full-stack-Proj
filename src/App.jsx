import { useState } from 'react'

import Home from "./Home.jsx";

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>APP Component</h1>
    <Home />
    </>
  )
}

export default App
