import { useState } from "react";

export default function App() {
  const [pair, setPair] = useState("GBPUSD");
  const [risk, setRisk] = useState("");
  const [sl, setSl] = useState("");
  const [lotSize, setLotSize] = useState(null);

  const pipValues = {
    GBPUSD: 10,
    EURUSD: 10,
    NAS100: 10,
    US30: 1,
  };

  const calculateLot = () => {
    if (!risk || !sl) return;

    const pipValue = pipValues[pair];
    const lot = risk / (sl * pipValue);

    setLotSize(lot.toFixed(2));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white px-4">
      <div className="bg-gray-900 shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">
          Lot Size Calculator
        </h1>

        {/* Pair Selection */}
        <div className="mb-4">
          <label className="block mb-2 text-sm text-gray-400">
            Select Instrument
          </label>
          <select
            value={pair}
            onChange={(e) => setPair(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>GBPUSD</option>
            <option>EURUSD</option>
            <option>NAS100</option>
            <option>US30</option>
          </select>
        </div>

        {/* Risk Amount */}
        <div className="mb-4">
          <label className="block mb-2 text-sm text-gray-400">
            Risk Amount ($)
          </label>
          <input
            type="number"
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
            placeholder="Enter risk amount"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Stop Loss */}
        <div className="mb-6">
          <label className="block mb-2 text-sm text-gray-400">
            Stop Loss ({pair === "GBPUSD" || pair === "EURUSD" ? "Pips" : "Points"})
          </label>
          <input
            type="number"
            value={sl}
            onChange={(e) => setSl(e.target.value)}
            placeholder="Enter stop loss"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <button
          onClick={calculateLot}
          className="w-full bg-blue-600 hover:bg-blue-700 transition duration-200 p-3 rounded-lg font-semibold"
        >
          Calculate Lot Size
        </button>

        {/* Result */}
        {lotSize && (
          <div className="mt-6 text-center bg-gray-800 p-4 rounded-lg">
            <p className="text-gray-400 text-sm">Recommended Lot Size</p>
            <p className="text-2xl font-bold text-green-400">
              {lotSize} Lots
            </p>
          </div>
        )}
      </div>
    </div>
  );
}