import "./styles.css";
import { useState } from "react";

export default function App() {
  return <Counter />;
}

function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);

  const date = new Date();
  date.setDate(date.getDate() + count);

  return (
    <div>
      <div>
        <button onClick={() => setStep((s) => (s > 1 ? s - 1 : s))}>-</button>
        <span>Step: {step}</span>
        <button onClick={() => setStep((s) => s + 1)}>+</button>
      </div>
      <div>
        <button onClick={() => setCount((c) => c - step)}>-</button>
        <span>Counter: {count}</span>
        <button onClick={() => setCount((c) => c + step)}>+</button>
      </div>

      <span>
        <span>
          {count === 0 && "Today is "}
          {count > 0 && `${count} days from today is `}
          {count < 0 && `${count} days ago today was `}
        </span>
        <span>{date.toLocaleDateString()}</span>
      </span>
    </div>
  );
}
