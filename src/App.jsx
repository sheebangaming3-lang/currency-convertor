import { useState } from "react";
import useCurrencyInfo from "./hooks/useCurrencyinfo";
import InputBox from "./components/InputBox";

function App() {
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState("");

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo || {});

  const convert = () => {
    if (!currencyInfo || !currencyInfo[to]) return;

    const rate = currencyInfo[to];
    const result = (Number(amount) * rate).toFixed(2);

    setConvertedAmount(result);
  };

  const swap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
    setConvertedAmount("");
  };

  const clearFields = () => {
    setAmount("");
    setConvertedAmount("");
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1518546305927-5a555bb7020d')",
      }}
    >
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/30">

        <h1 className="text-2xl font-bold text-center text-white mb-6">
          Currency Converter
        </h1>

        <InputBox
          label="From"
          amount={amount}
          currencyOptions={options}
          selectCurrency={from}
          onCurrencyChange={setFrom}
          onAmountChange={setAmount}
        />

        <div className="flex justify-center my-4">
          <button
            onClick={swap}
            className="bg-yellow-400 text-black px-4 py-1 rounded-md font-semibold hover:bg-yellow-500 transition"
          >
            Swap
          </button>
        </div>

        <InputBox
          label="To"
          amount={convertedAmount}
          currencyOptions={options}
          selectCurrency={to}
          onCurrencyChange={setTo}
          amountDisable
        />

        <button
          onClick={convert}
          className="w-full bg-blue-600 text-white py-2 mt-5 rounded-md font-semibold hover:bg-blue-700 transition"
        >
          Convert {from} to {to}
        </button>

        <button
          onClick={clearFields}
          className="w-full bg-red-500 text-white py-2 mt-3 rounded-md font-semibold hover:bg-red-600 transition"
        >
          Clear
        </button>

      </div>
    </div>
  );
}

export default App;