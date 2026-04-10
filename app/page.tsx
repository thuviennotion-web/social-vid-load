"use client";
import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Nhớ đổi IP này thành IP VPS thật của bạn nhé
      const response = await fetch("http://103.82.195.239:8000/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url }),
      });

      if (!response.ok) throw new Error("Không thể bóc link, vui lòng kiểm tra lại URL!");
      
      const data = await response.json();
      setResult(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center p-10">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-xl">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Tải Video TikTok / Facebook (Không Logo)
        </h1>
        
        <input
          type="text"
          placeholder="Dán đường link video vào đây..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
        
        <button 
          onClick={handleDownload} 
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:bg-gray-400"
        >
          {loading ? "Đang xử lý..." : "Bắt Đầu Tải"}
        </button>

        {error && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-center">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 border-t pt-6 flex flex-col items-center">
            <h3 className="font-semibold text-gray-700 text-center mb-3 line-clamp-2">{result.title}</h3>
            {result.thumbnail && (
              <img src={result.thumbnail} alt="Thumbnail" className="w-48 rounded-lg shadow-md mb-4" />
            )}
            
            <a 
              href={result.direct_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-green-500 hover:bg-green-600 text-white text-center font-bold py-3 px-4 rounded-lg shadow transition-all"
            >
              📥 Tải Video Về Máy (.mp4)
            </a>
          </div>
        )}
      </div>
    </main>
  );
}