// components/PerSilaTable.tsx
export default function PerSilaTable() {
  const data = [
    {
      sila: "Ketuhanan yang Maha Esa",
      values: [73.06, 78.32, 83.68],
      delta21: 10.62,
      delta23: 5.36,
    },
    {
      sila: "Kemanusiaan yang Adil dan Beradab",
      values: [76.93, 81.46, 75.44],
      delta21: -1.50,
      delta23: -6.02,
    },
    {
      sila: "Persatuan Indonesia",
      values: [77.05, 81.18, 84.32],
      delta21: 7.27,
      delta23: 3.14,
    },
    {
      sila: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan Perwakilan",
      values: [72.51, 79.35, 74.27],
      delta21: 1.76,
      delta23: -5.08,
    },
    {
      sila: "Keadilan Sosial bagi Seluruh Rakyat Indonesia",
      values: [65.10, 68.33, 68.86],
      delta21: 3.76,
      delta23: 0.53,
    },
  ];

  const getDeltaColor = (value: number) =>
    value > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700";

  return (
    <div className="overflow-x-auto rounded-xl shadow mt-6">
      <table className="w-full text-sm text-black text-center border border-gray-300">
        <thead>
          <tr className="bg-red-800 text-white">
            <th className="py-2 px-3">Sila</th>
            <th className="py-2 px-3">2021</th>
            <th className="py-2 px-3">2023</th>
            <th className="py-2 px-3">2024</th>
            <th className="py-2 px-3">Delta<br />(2024 ke 2021)</th>
            <th className="py-2 px-3">Delta<br />(2024 ke 2023)</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-yellow-50" : "bg-yellow-100"}
            >
              <td className="py-2 px-3 text-left">{row.sila}</td>
              <td className="py-2 px-3">{row.values[0].toFixed(2)}</td>
              <td className="py-2 px-3">{row.values[1].toFixed(2)}</td>
              <td className="py-2 px-3">{row.values[2].toFixed(2)}</td>
              <td className={`py-2 px-3 ${getDeltaColor(row.delta21)}`}>
                {row.delta21.toFixed(2)}
              </td>
              <td className={`py-2 px-3 ${getDeltaColor(row.delta23)}`}>
                {row.delta23.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
       <p className="mt-4 px-2 text-justify text-sm text-gray-700">
        <ul className="list-disc pl-6">
  <li className=" [text-indent:-0.1rem] pl-3">
        Sila ke-1 merupakan Sila dengan kenaikan terbesar di tahun 2024, dimana naik sebesar 10,62 dibandingkan tahun 2023 dan naik sebesar 5,36 dibandingkan dengan tahun 2021.</li> 
         <li className=" [text-indent:-0.1rem] pl-3">
          Sila ke-2 mengalami penurunan paling signifikan.</li>
          <li className=" [text-indent:-0.1rem] pl-3">
            Sila ke-3 menunjukkan tren peningkatan sejak tahun 2022.</li>
      </ul>
      </p>
    </div>
  );
}
