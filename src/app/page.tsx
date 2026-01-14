"use client";

import { useState } from "react";

export default function Home() {
  const [showOverlay, setShowOverlay] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-8 bg-[#ff0000] text-[#ffff00]">
      <main className="flex flex-col items-center justify-between h-full gap-16 font-black uppercase italic tracking-tighter">
        <h1 className="text-6xl md:text-9xl animate-bounce drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]">
          I CAN CODE!
        </h1>

        <button
          onClick={() => setShowOverlay(true)}
          className="group relative inline-flex items-center justify-center px-12 py-8 text-4xl font-bold transition-transform hover:scale-125 focus:scale-125 active:scale-95 cursor-pointer"
        >
          <div className="absolute inset-0 bg-[#ffff00] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"></div>
          <span className="relative text-[#ff0000] z-10">CLICK ME!</span>
        </button>

        <h2 className="text-6xl md:text-9xl animate-pulse drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]">
          IN YOUR FACE!
        </h2>
      </main>

      {showOverlay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setShowOverlay(false)}>
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border-4 border-[#ffff00]" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowOverlay(false)}
              className="absolute top-4 right-4 z-10 text-[#ffff00] hover:text-white bg-black/50 hover:bg-black/80 rounded-full p-2 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/0O1H0jcyNsk?autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
