import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Surat({ listSurat, tabAktif }) {
  const [cari, setCari] = useState("");
  const [juzDipilih, setJuzDipilih] = useState(null);
  const navigate = useNavigate();

  
  if (!listSurat || listSurat.length === 0) {
    return <div className="text-center py-20 text-emerald-400">Memuat data...</div>;
  }

  
  const suratDifilter = listSurat.filter((s) =>
    s.namaLatin.toLowerCase().includes(cari.toLowerCase())//1
  );

  //tam[ilan jzzz]
  if (tabAktif === "juz") {
    if (!juzDipilih) {
      return (
        <div className="flex flex-col gap-4 max-w-5xl mx-auto animate-in fade-in">
          {[...Array(30)].map((_, i) => (
            <div 
              key={i} 
              onClick={() => setJuzDipilih(i + 1)}
              className="bg-[#0b2b4d]/40 p-6 rounded-xl flex justify-between items-center border border-white/5 cursor-pointer hover:border-emerald-500 transition-all group"
            >
              <div className="flex items-center gap-4 text-white">
                <span className="bg-emerald-600 px-3 py-1 rounded-lg font-bold group-hover:scale-110 transition-transform">
                  {i + 1}
                </span>
                <span className="text-xl font-bold">Juz {i + 1}</span>
              </div>
              <span className="text-2xl font-serif text-white/80 italic">الجزء {i + 1}</span>
            </div>
          ))}
        </div>
      );
    }

    
    const suratDiJuz = listSurat.filter((s) => {
      if (juzDipilih === 1) return s.nomor <= 2;
      if (juzDipilih === 30) return s.nomor >= 78;
      
      return s.nomor >= (juzDipilih * 3) && s.nomor <= (juzDipilih * 3 + 3);
    });

    return (
      <div className="animate-in slide-in-from-bottom-5">
        <button 
          onClick={() => setJuzDipilih(null)} 
          className="mb-8 text-emerald-400 hover:text-emerald-300 flex items-center gap-2"
        >
          ← Kembali ke Daftar Juz
        </button>
        <h2 className="text-2xl font-bold mb-6 text-white">Daftar Surat di Juz {juzDipilih}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {suratDiJuz.map((s) => (
            <div 
              key={s.nomor} 
              onClick={() => navigate(`/surat/${s.nomor}`)}
              className="bg-[#0b2b4d]/60 p-5 rounded-2xl flex items-center gap-4 border border-white/5 cursor-pointer hover:border-emerald-500"
            >
              <div className="bg-emerald-600 w-10 h-10 flex items-center justify-center rounded-lg font-bold text-white">{s.nomor}</div>
              <div className="flex-1 flex justify-between items-center text-white">
                <h3 className="font-bold">{s.namaLatin}</h3>
                <div className="text-xl font-bold">{s.nama}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  
  return (
    <div className="animate-in fade-in duration-700">
      <div className="mb-10 max-w-md mx-auto">
        <input 
          type="text"
          placeholder="Cari nama surat..."
          className="w-full bg-[#0b2b4d]/50 border border-white/10 px-6 py-4 rounded-full outline-none focus:border-emerald-500 text-white text-center shadow-xl transition-all"
          onChange={(e) => setCari(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {suratDifilter.map((s) => (
          <div 
            key={s.nomor} 
            onClick={() => navigate(`/surat/${s.nomor}`)}
            className="bg-[#0b2b4d]/60 p-5 rounded-2xl flex items-center gap-4 border border-white/5 cursor-pointer hover:border-emerald-500 transition-all group"
          >
          
            <div className="bg-emerald-600 w-10 h-10 flex items-center justify-center rounded-lg font-bold text-white group-hover:rotate-12 transition-transform">
              {s.nomor}
            </div>
            <div className="flex-1 flex justify-between items-center text-white">
              <div>
                <h3 className="font-bold text-lg group-hover:text-emerald-400 transition-colors">{s.namaLatin}</h3>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">{s.arti}</p>
              </div>
              <div className="text-2xl font-serif">{s.nama}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}