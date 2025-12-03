import { useEffect, useState } from "react";
import './App.css'

function App() {
    const [message, setMessage] = useState('');


    useEffect(() => {
        fetch('/api/hello').then(res => {
            return res.json();
        }).then(data => {
            setMessage(data.message);
        })
    }, [])

  return (
    <>
          <p>The following message was originally for the server but through a proxy was sent here: </p>
          <p className="text-3xl font-bold underline">{message}</p>
    </>
  )
}

export default App
