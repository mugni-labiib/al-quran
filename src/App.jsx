import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  const [tabAktif, setTabAktif] = useState("surat");

  return (
    <div className="min-h-screen bg-[#02162b] text-white">
      <Navbar tabAktif={tabAktif} setTabAktif={setTabAktif} />
      <main className="container mx-auto px-6 pt-10 pb-20">
        <Outlet context={[tabAktif, setTabAktif]} />
      </main>
    </div>
  );
}