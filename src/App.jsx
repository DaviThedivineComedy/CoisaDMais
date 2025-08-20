import { useState } from 'react'
import Like from './components/Likes/Likes'
import ListaCompras from './components/Lista/Lista'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    < Like />
    < ListaCompras />
    </>
  )
}

export default App
