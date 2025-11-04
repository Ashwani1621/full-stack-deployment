import { useState , useEffect} from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState('')
  useEffect(()=>{
   fetch("http://localhost:3000/api/message") 
    .then((res) => res.json())
    .then((data) => setMessage(data.message))
    .catch((err) => {
      console.error("Error fetchhing the messages", err)
    })
  }
    ,[])

  return (
    <>

      <h1>Full Stack Deployent</h1>


        <p>
          Message : {message}
        </p>
      

    </>
  )
}

export default App
