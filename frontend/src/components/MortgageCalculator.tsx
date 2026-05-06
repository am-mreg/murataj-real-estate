import React, { useState } from 'react'

export default function MortgageCalculator({ price }: { price: number }) {
  const [down, setDown] = useState(20)
  const [years, setYears] = useState(20)
  const [rate, setRate] = useState(6.5)

  const principal = price * (1 - down / 100)
  const monthlyRate = rate / 100 / 12
  const n = years * 12
  const monthly = principal * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1) || 0

  return (
    <div className="bg-white p-4 rounded border">
      <h4 className="font-semibold">Kalkulator Hipotekor</h4>
      <div className="mt-3 text-sm">
        <label className="block">Paraqitja fillestare: {down}%</label>
        <input type="range" min="0" max="50" value={down} onChange={(e)=>setDown(Number(e.target.value))} className="w-full" />
        <label className="block mt-2">Vjetërsia: {years} vjet</label>
        <input type="range" min="1" max="30" value={years} onChange={(e)=>setYears(Number(e.target.value))} className="w-full" />
        <label className="block mt-2">Norma vjetore: {rate}%</label>
        <input type="range" min="1" max="15" step="0.1" value={rate} onChange={(e)=>setRate(Number(e.target.value))} className="w-full" />
      </div>

      <div className="mt-4">
        <div className="text-sm text-gray-500">Pagesa mujore (vlerë afatshme)</div>
        <div className="text-xl font-semibold">{monthly ? monthly.toFixed(2) : '—'} €</div>
      </div>
    </div>
  )
}
