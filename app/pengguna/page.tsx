'use client';

import { useState } from 'react';

export default function PenggunaTervalidasiPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = () => {
    // Simulasi validasi login
    if (username === 'admin' && password === '1234') {
      setLoggedIn(true);
    } else {
      alert('Username atau password salah!');
    }
  };

  if (loggedIn) {
    return (
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-2">Halo, {username}!</h1>
        <p>Selamat datang sebagai pengguna tervalidasi.</p>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-sm mx-auto">
      <h1 className="text-xl font-semibold mb-4">Login Pengguna Tervalidasi</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />

      <button
        onClick={handleLogin}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
      >
        Login
      </button>
    </div>
  );
}
