// app/page.tsx
import Title from "@/components/Title";
import GrafikIAP3D from "@/components/GrafikIAP3D";
import GrafikPerSila from "@/components/GrafikPerSila";
import PerSilaTable from "@/components/PerSilaTable";

export default function Home() {
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/bg/bg1.jpg')" }}>
    <div className="px-4 py-8 lg:px-16 lg:py-10">
      
      <Title />

      {/* Grafik IAP dan Per Sila dalam 1 baris di layar besar */}
      <div className="flex flex-col lg:flex-row gap-8 justify-center">
        <GrafikIAP3D />
        <GrafikPerSila />
      </div>

      {/* Tabel diletakkan di bawah grafik */}
      <div className="mt-10 px-4">
        <PerSilaTable />
      </div>
      </div>
    </main>
  );
}
