"use client";
// components/GrafikPerSila.tsx

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Warna berbeda untuk tiap sila
const barColors = ["#a6afc8ff", "#646d81ff", "#4b5d85ff", "#25458aff", "#052468ff"];

const rawData = {
  "2021": [72, 73, 71, 75, 70],
  "2022": [75, 76, 74, 78, 73],
  "2023": [77, 78, 76, 80, 75],
  "2024": [77, 78, 76, 81, 76],
};

const labels = ["Sila 1", "Sila 2", "Sila 3", "Sila 4", "Sila 5"];

const GrafikPerSila = () => {
  const [tahun, setTahun] = useState<keyof typeof rawData>("2024");

  // Ubah data jadi format array of objects untuk Recharts
  const chartData = labels.map((label, idx) => ({
    sila: label,
    Indeks: rawData[tahun][idx],
     fill: barColors[idx],
  }));

  return (
    <div className="w-full max-w-xl">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-center text-blue-800">
          Indeks Sila Penyusun IAP
        </h2>
         <div className="flex justify-left">
        <select
          className="border px-2 py-1 rounded text-black"
          value={tahun}
          onChange={(e) => setTahun(e.target.value as keyof typeof rawData)}
        >
          {Object.keys(rawData).map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="sila" />
          <YAxis domain={[0, 100]} />
          <Tooltip 
          contentStyle={{ backgroundColor: "white", border: "1px solid #174793ff" }}
            labelStyle={{ color: "#1e3a8a" }}
            itemStyle={{ color: "#1e3a8a" }}/>
          <Bar dataKey="Indeks" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GrafikPerSila;
