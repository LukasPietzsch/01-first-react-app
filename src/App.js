import "./styles.css";
import { useState } from "react";

export default function App() {
  const [bill, setBill] = useState(100);
  const [myValue, setMyValue] = useState(10);
  const [hisValue, setHisValue] = useState(10);

  const tip = ((myValue + hisValue) / 2 / 100) * bill;

  function handleReset() {
    setBill(100);
    setMyValue(10);
    setHisValue(10);
  }

  return (
    <div>
      <TipInput
        bill={bill}
        onBillChange={setBill}
        myValue={myValue}
        onMyValueChange={setMyValue}
        hisValue={hisValue}
        onHisValueChange={setHisValue}
      />
      <Total net={bill} tip={tip} />
      <Reset onReset={handleReset} />
    </div>
  );
}

function TipInput({
  bill,
  onBillChange,
  myValue,
  onMyValueChange,
  hisValue,
  onHisValueChange,
}) {
  return (
    <div>
      <div>
        <span>How much was the bill?</span>
        <input
          type="text"
          value={bill}
          onChange={(e) => onBillChange(Number(e.target.value))}
        />
      </div>
      <Tipper selectedValue={myValue} onSelectedChange={onMyValueChange}>
        <span>How did you like the service?</span>
      </Tipper>
      <Tipper selectedValue={hisValue} onSelectedChange={onHisValueChange}>
        <span>How did your friend like the service?</span>
      </Tipper>
    </div>
  );
}

function Tipper({ children, selectedValue, onSelectedChange }) {
  const options = [
    { value: 0, text: "Dissatisfied" },
    { value: 5, text: "It was okay" },
    { value: 10, text: "It was good" },
    { value: 20, text: "It was amazing!" },
  ];

  return (
    <div>
      {children}
      <select
        value={selectedValue}
        onChange={(e) => onSelectedChange(Number(e.target.value))}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.text} {`(${option.value}%)`}
          </option>
        ))}
      </select>
    </div>
  );
}

function Total({ net, tip }) {
  const total = net + tip;

  return (
    <div>
      <span>
        You pay ${total} (${net} + ${tip})
      </span>
    </div>
  );
}

function Reset({ onReset }) {
  return <button onClick={onReset}>Reset</button>;
}
