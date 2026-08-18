// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

export default function App() {
  const [value, setValue] = useState(0);
  const [inputCurrency, setInputCurrency] = useState("EUR");
  const [outputCurrency, setOutputCurrency] = useState("USD");
  const [result, setResult] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadData() {
      try {
        if (!value) {
          setResult(0);
          return;
        }

        if (inputCurrency === outputCurrency) {
          setResult(value);
          return;
        }

        const res = await fetch(
          `https://api.frankfurter.dev/v1/latest?amount=${value}&from=${inputCurrency}&to=${outputCurrency}`,
          { signal: controller.signal },
        );

        const data = await res.json();
        const newValue = data.rates[outputCurrency];

        setResult(newValue.toFixed(2));
      } catch (e) {
        console.log(e.message);
      }
    }

    loadData().then(() => {});
    return () => {
      controller.abort();
    };
  }, [value, inputCurrency, outputCurrency]);

  return (
    <div>
      <input
        value={value}
        type="text"
        onChange={(e) => setValue(Number(e.target.value))}
      />
      <select
        value={inputCurrency}
        onChange={(e) => setInputCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={outputCurrency}
        onChange={(e) => setOutputCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>{result}</p>
    </div>
  );
}
