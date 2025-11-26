import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [message, setMessage] = useState("")

  useEffect(()=>{
    fetch("http://localhost:8000/api/message")
    .then(res => res.json())
    .then((data) => setMessage(data.message))
  }, [])

  return (
    <>
      <h1>Welcome </h1>
      <h2>Nilesh Bera {message}</h2>
    </>
  )
}

export default App
