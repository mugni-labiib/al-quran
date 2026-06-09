import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function DetailSurat() {
  const { nomor } = useParams();
  const navigate = useNavigate();
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    fetch(`https://equran.id/api/v2/surat/${nomor}`)
      .then(res => res.json())
      .then(json => setDetail(json.data));
  }, [nomor]);

  if (!detail) return <div className="text-center py-20 text-emerald-400">Memuat Ayat...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <button 
        onClick={() => navigate("/")} 
        className="mb-8 text-emerald-400 flex items-center gap-2"
      >
        ← Kembali ke Daftar Surat
      </button>

    
      <div className="text-center mb-12 bg-[#0b2b4d]/40 p-10 rounded-3xl border border-white/5">
        <h1 className="text-4xl font-bold mb-2">{detail.namaLatin}</h1>
        <p className="text-emerald-400">{detail.arti} • {detail.jumlahAyat} Ayat</p>
      </div>

    
      <div className="flex flex-col gap-10">
        {detail.ayat.map((ayat) => (
          <div key={ayat.nomorAyat} className="border-b border-white/5 pb-10 text-right">
            <p className="text-4xl leading-[4.5rem] font-serif mb-6">{ayat.teksArab}</p>
            <p className="text-gray-400 text-left">{ayat.nomorAyat}. {ayat.teksIndonesia}</p>
          </div>
        ))}
      </div>
    </div>
  );
}