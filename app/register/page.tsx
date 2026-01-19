"use client";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    try {
      const request = { username, phone, name, password };
      const url = `${process.env.NEXT_PUBLIC_API_URL}/admins`;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "App-Key": process.env.NEXT_PUBLIC_APP_KEY || "",
        },
        body: JSON.stringify(request),
      });

      const responseData = await response.json();

      if (!response.ok) {
        alert(responseData.message || "Register gagal");
        return;
      }

      alert(responseData.message || "Register berhasil");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan pada server");
    }
  }

  return (
    <div className="flex h-dvh w-full items-center justify-center">
      <form
        onSubmit={handleRegister}
        className="w-full bg-slate-100 p-5 md:w-1/2 lg:w-1/3"
      >
        <h1 className="mb-5 text-center text-2xl font-bold">Register</h1>

        <input
          type="text"
          placeholder="masukkan username"
          className="w-full p-2 border rounded-sm"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="number"
          placeholder="masukkan nomer"
          className="w-full p-2 border rounded-sm mt-7"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="masukkan nama"
          className="w-full p-2 border rounded-sm mt-7"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="password"
          placeholder="masukkan password"
          className="w-full p-2 border rounded-sm mt-7"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="mt-10 w-full rounded-sm bg-blue-500 p-2 text-white"
        >
          REGISTER
        </button>

        <Link href="/login" className="block text-center mt-4 text-blue-500">
          Sudah punya akun? Login
        </Link>
      </form>
    </div>
  );
}
