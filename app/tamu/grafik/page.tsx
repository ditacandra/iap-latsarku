"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { tahun: 2020, indeks: 67.4 },
  { tahun: 2021, indeks: 70.2 },
  { tahun: 2022, indeks: 72.1 },
  { tahun: 2023, indeks: 74.6 },
];

export default function GrafikPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Grafik Indeks Aktualisasi Pancasila</h1>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="tahun" />
          <YAxis domain={[60, 80]} />
          <Tooltip />
          <Line type="monotone" dataKey="indeks" stroke="#8884d8" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
