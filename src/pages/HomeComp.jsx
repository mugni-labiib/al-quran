import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import Surat from "../components/Surat";

export default function HomeComp() {
  const [listSurat, setListSurat] = useState([]);
  const [tabAktif] = useOutletContext(); 

  useEffect(() => {
    fetch("https://equran.id/api/v2/surat")
      .then((res) => res.json())
      .then((hasil) => setListSurat(hasil.data));
  }, []);

  return (
    <div className="container">
      <Surat listSurat={listSurat} tabAktif={tabAktif} />
    </div>
  );
}