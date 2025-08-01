// app/page.tsx
"use client";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/bg/bg.png')" }}
    >
      <div className="flex min-h-screen flex-col items-center text-center px-4 bg-black/60 pt-12 md:pt-20">
        {/* Judul utama */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
          INDEKS AKTUALISASI PANCASILA
        </h1>

        {/* Subjudul */}
        <div className="mb-8">
          <p className="text-lg md:text-xl text-white mb-1">
            Deputi Bidang Pengendalian & Evaluasi
          </p>
          <p className="text-sm md:text-base text-white">
            Direktorat Pengukuran Pelembagaan Pancasila
          </p>
        </div>

        {/* Logo */}
        <Image
          src="/logo/bpip.png"
          alt="Logo BPIP"
          width={100}
          height={100}
          className="mb-6"
        />

        {/* Selamat Datang */}
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
          Selamat Datang
        </h2>

        {/* Tombol pilihan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link href="/tamu">
            <div className="bg-blue-500 text-white p-6 rounded-2xl shadow-md cursor-pointer hover:bg-blue-600">
              <h2 className="text-xl font-semibold">Tamu</h2>
            </div>
          </Link>

          <Link href="/pengguna">
            <div className="bg-green-500 text-white p-6 rounded-2xl shadow-md cursor-pointer hover:bg-green-600">
              <h2 className="text-xl font-semibold">Pengguna Tervalidasi</h2>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
