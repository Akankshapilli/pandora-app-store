import { useState, useEffect } from "react";
import AppGrid from "../../components/generic/AppGrid";
import { FaDownload } from "react-icons/fa";

export default function Downloads() {
  const [downloads, setDownloads] = useState([]);

  useEffect(() => {
    const user = localStorage.getItem("userEmail");
    const allDownloads = JSON.parse(localStorage.getItem("downloads")) || {};
    setDownloads(allDownloads[user] || []);
  }, []);

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-6xl rounded-3xl p-10 space-y-10">
        {/* PAGE HEADER */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
          >
            <FaDownload />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">My Downloads</h1>
        </div>

        {/* HIDE INSTALL BUTTON ONLY ON THIS PAGE */}
        <style>
          {`
            .downloads-page button {
              display: none;
            }
          `}
        </style>

        <div className="downloads-page">
          {downloads.length > 0 ? (
            <AppGrid apps={downloads} />
          ) : (
            <div
              className="p-12 text-center rounded-2xl"
              style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
            >
              <p className="text-slate-400">
                You haven't installed any apps yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
