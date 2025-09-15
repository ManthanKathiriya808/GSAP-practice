import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Square from './Pages/Square'
import TimeLine from './Pages/TimeLine'
import Stagger from './Pages/Stagger'
import ScrollTriggers from './Pages/ScrollTrigger'
import Text from './Pages/Text'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='lg:px-30 bg-black w-full  '>
      <Square />
      <TimeLine />
      <Stagger />
      <ScrollTriggers />
      <Text />
    </div>
  )
}

export default App
