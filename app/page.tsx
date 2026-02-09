"use client";

import { useState } from "react";

export default function Home() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(5);
  const [tipTotal, setTipTotal] = useState(0);
  const [billTotal, setBillTotal] = useState(0);

  const calculateTip = () => {
    const billAmount = parseFloat(bill) || 0;
    const tip = (billAmount * tipPercent) / 100;
    setTipTotal(tip);
    setBillTotal(billAmount + tip);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        
        <h1 className="text-2xl font-semibold text-center text-red-600 mb-6">
          Tip Calculator
        </h1>

        
        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Bill Amount</label>
          <input
            type="number"
            placeholder="Enter bill amount"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
          />
        </div>

        
        <div className="mb-6">
          <label className="block text-gray-600 mb-2">Tip</label>
          <button
            onClick={() => setTipPercent(tipPercent === 5 ? 0 : 5)}
            className={`px-4 py-2 rounded-lg font-medium
              ${tipPercent === 5
              ? "bg-red-500 text-white"
              : "bg-red-100 text-red-700"
            }`}
              >
             5%
          </button>
        </div>

       
        <button
          onClick={calculateTip}
          className="w-full py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition"
        >
          Calculate
        </button>

        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-red-50 rounded-xl p-4 text-center">
            <p className="text-gray-500 text-sm">Tip Total</p>
            <p className="text-xl font-semibold text-red-600">
              ฿{tipTotal.toFixed(2)}
            </p>
          </div>

          <div className="bg-red-50 rounded-xl p-4 text-center">
            <p className="text-gray-500 text-sm">Bill Total</p>
            <p className="text-xl font-semibold text-red-600">
              ฿{billTotal.toFixed(2)}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
