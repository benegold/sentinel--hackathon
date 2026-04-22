import React from 'react'

const FloatingActionButton = () => {
  return (
    <button className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#ffabf3] to-[#7C3AED] flex items-center justify-center shadow-[0_0_20px_rgba(255,0,255,0.4)] hover:scale-105 active:scale-95 transition-all group z-50">
      <span className="material-symbols-outlined text-white text-2xl sm:text-3xl group-hover:rotate-90 transition-transform">
        add
      </span>
      <span className="absolute -top-12 right-0 bg-[#ffabf3] text-[#5b005b] px-3 py-1 text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        INITIATE SCAN
      </span>
    </button>
  );
};

export default FloatingActionButton