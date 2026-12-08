import { useState, useEffect } from "react";

export default function Counter({id}) {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState();
  useEffect(() => {
    console.log("Counter.jsx mount");
  }, []);

  return (
    <div style={{ border: "1px solid #ccc", padding: "12px", margin: "8px 0" }}>
      {}
      <p>{id}</p>
      <p>현재 카운트: {count}</p>
      {}
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(count * 2)}>*2</button>
      <button onClick={() => setCount(0)}>set 0</button>
    </div>
  );
}