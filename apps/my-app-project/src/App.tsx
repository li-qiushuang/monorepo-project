import { useState } from 'react'
import { useWelcome } from '@my-project/hooks'
import './App.css'

function App() {
  const [name, setName] = useState('World')
  const welcomeMessage = useWelcome(name)

  return (
    <div className="App">
      <h1>{welcomeMessage}</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
    </div>
  )
}

export default App