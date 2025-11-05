import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetch("http://localhost:3000/api/v1/message")
    .then((res) => res.json())
    .then((data) => setMessage(data.message))
    .catch((err) => {
      console.error("Error", err);
      
    })
  }, []);

  return (
    <>
    <h1>Welcome to frontend</h1>
      <h2>Data {message} </h2>
    </>
  )
}

export default App
