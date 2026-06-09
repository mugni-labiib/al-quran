import { useNavigate } from "react-router-dom";

export default function Navbar({ tabAktif, setTabAktif }) {
  const navigate = useNavigate();

  const handleKlik = (pilihan) => {
    setTabAktif(pilihan);
    navigate("/"); 
  }

  return (
    <nav className="flex justify-between items-center px-10 py-5 sticky top-0 bg-[#02162b]/95 backdrop-blur-md z-50 border-b border-white/5">
      <div className="text-2xl font-bold cursor-pointer" onClick={() => navigate("/")}>
        AI <span className="text-emerald-400">. QURAN</span>
      </div>
      
      <div className="bg-[#0b2b4d] rounded-full p-1 flex gap-1 border border-white/10">
        <button 
          onClick={() => handleKlik("surat")}
          className={`px-6 py-1.5 rounded-full text-sm transition-all ${tabAktif === "surat" ? "bg-emerald-600 text-white" : "text-gray-400"}`}
        >
          Surat
        </button>
        <button 
          onClick={() => handleKlik("juz")}
          className={`px-6 py-1.5 rounded-full text-sm transition-all ${tabAktif === "juz" ? "bg-emerald-600 text-white" : "text-gray-400"}`}
        >
          Juz
        </button>
      </div>
    </nav>
  );
}


//jadi yang petama yang paling atas itu navigate intu untuk pindah ke halaman jadi tabaktif itu buat buat cek kita di halama juzz atau surat