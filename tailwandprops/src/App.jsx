import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)


let newArr = [1, 2, 3]

  return (
    <>
     <h1>software engineering</h1>
     <h1 className="text-5xl text-green-500 font-bold">
  Working Tailwind 🚀
</h1>
  <Card username="eng"  />
  <Card username="jos engles"/>

    </>
  )
}

export default App
