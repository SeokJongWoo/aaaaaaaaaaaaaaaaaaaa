import { useEffect } from "react";
import Counter from './components/Counter'
export default function App() {
  useEffect(() => {
    console.log('app.jsx mount')
  })
  return (
    <main>
      <p>sdsdsd</p>
      <Counter />
      <Counter />
      <Counter />
      <Counter />
    </main>
  )
}