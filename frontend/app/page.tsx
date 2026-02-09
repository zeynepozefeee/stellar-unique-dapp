"use client";
import { useState } from "react";
import * as StellarSdk from "@stellar/stellar-sdk";

export default function Home() {
  const [user, setUser] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  // NOT: Burası senin az önce aldığın ID!
  const CONTRACT_ID = "CAN73YU72B45X7KT72W5Z3ZWVE52NAF4CF2NCHDYNCCTXEKMFNBYOEU3";

  const handleSave = async () => {
    setLoading(true);
    setResult("İşlem gönderiliyor... (Lütfen bekleyin)");
    // Burada ileride gerçek cüzdan bağlantısı (Freighter vb.) eklenebilir
    // Şimdilik mantığı kuruyoruz.
    setResult(`Başarılı! ${user} için sertifika oluşturuldu.`);
    setLoading(false);
  };

  return (
    <main className="min-h-screen p-24 bg-slate-900 text-white">
      <div className="max-w-2xl mx-auto border border-blue-500 p-8 rounded-xl shadow-2xl">
        <h1 className="text-4xl font-bold mb-6 text-blue-400">✨ Stellar Unique Certifier</h1>
        <p className="mb-8 text-slate-400">Zincir üzerinde silinemez sertifikalar oluşturun.</p>

        <div className="space-y-4">
          <input 
            className="w-full p-3 bg-slate-800 rounded border border-slate-700"
            placeholder="Kullanıcı Adı (Örn: zeynep_dev)"
            onChange={(e) => setUser(e.target.value)}
          />
          <input 
            className="w-full p-3 bg-slate-800 rounded border border-slate-700"
            placeholder="Sertifika Mesajı"
            onChange={(e) => setMessage(e.target.value)}
          />
          <button 
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 p-3 rounded font-bold transition"
          >
            {loading ? "Kaydediliyor..." : "Sertifikayı Bas 🚀"}
          </button>
        </div>

        {result && (
          <div className="mt-8 p-4 bg-green-900/30 border border-green-500 rounded text-green-400">
            {result}
          </div>
        )}
      </div>
    </main>
  );
}