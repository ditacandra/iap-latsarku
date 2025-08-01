// components/GrafikIAP3D.tsx
"use client";

import { useState } from "react";

const data = [
  { tahun: "2021", nilai: 72.93, warna: "bg-yellow-300", delta: null },
  { tahun: "2022", nilai: 75.53, warna: "bg-yellow-400", delta: 2.6 },
  { tahun: "2023", nilai: 77.73, warna: "bg-orange-400", delta: 2.2 },
  { tahun: "2024", nilai: 77.31, warna: "bg-red-400", delta: -0.42 },
];

const GrafikIAP3D = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full max-w-xl">
      <h2 className="text-lg font-bold text-red-600 mb-4">
        Tren Capaian IAP Nasional 2021–2024
      </h2>
      <div className="space-y-3">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-1 group"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div
              className={`flex items-center justify-between px-4 py-2 w-full rounded-full transition-all duration-300 ease-in-out ${item.warna} ${
                hoveredIndex === i ? "scale-105 shadow-lg" : ""
              }`}
              style={{ width: `${item.nilai}%`, maxWidth: "100%" }}
            >
              <span className="font-semibold">{item.tahun}</span>
              <span className="font-bold">{item.nilai.toFixed(2)}</span>
            </div>
            {item.delta !== null && (
              <span
                className={`text-sm font-medium flex items-center whitespace-nowrap transition-all duration-300 ease-in-out ${
                  item.delta > 0 ? "text-green-600" : "text-red-600"
                } ${hoveredIndex === i ? "translate-x-0" : "translate-x-1"}`}
              >
                {item.delta > 0 ? "▲" : "▼"} {Math.abs(item.delta).toFixed(2)}
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-700">
      Capaian IAP pada tahun 2024 mengalami penurunan dibandingkan tahun 2023, 
      namun naik jika dibandingkan dengan tahun 2021.
    </p>
    </div>
    
  );
};


export default GrafikIAP3D;
