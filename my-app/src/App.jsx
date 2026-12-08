import { useEffect, useState } from "react";
import { BrowserRouter, Route } from "react-router-dom";
import Counter from './components/Counter'
export default function App() {
  const [a, setA] = useState('')
  useEffect(() => {
    console.log('app.jsx mount')
  })
  useEffect(() => {
    console.log('id aaa')
  }, [id])
  return (
    <main>
      <Routes>
        <Route path='/' element={<Counter />}></Route>
      </Routes>
      <input type="text" onChange={(e) => setA(e.target.value)}/>
      <p>sdsdsd</p>
      <Counter />
      <Counter />
      <Counter />
      <Counter />
    </main>
  )
}