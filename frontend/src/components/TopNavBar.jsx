import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import defaultLogo from '../assets/logo.png';
import { useNotification } from '../hooks/useNotification.js';

const TopNavBar = ({ 
  title = "MISSION_CONTROL", 
  logo = defaultLogo,
  showVersion = false 
}) => {
  const { openDrawer } = useNotification();

  const navLinkStyles = ({ isActive }) => 
    isActive 
      ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(0,255,255,0.8)] transition-all" 
      : "text-slate-400 hover:text-cyan-400 transition-all";

  return (
    <header 
      className="fixed top-0 h-16 bg-[#050505]/40 backdrop-blur-md border-b border-cyan-500/10 flex items-center justify-between px-4 sm:px-6 md:px-8 z-40 transition-all duration-300"
      
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <h1 className="font-headline font-black italic text-cyan-400 tracking-tighter text-base sm:text-lg md:text-xl uppercase truncate max-w-[150px] sm:max-w-none">
          {title}
        </h1>
        
        {showVersion ? (
          <span className=" mr-2 px-2 py-0.5  bg-cyan-400/10 text-cyan-400 text-[10px] font-mono border border-cyan-400/20 whitespace-nowrap">
            V.2.0.4-BETA
          </span>
        ) : (
          <img src={logo} alt="sentinel logo" className="size-8 sm:size-10" />
        )}
      </div>
            
      <div className="hidden md:flex items-center gap-6 lg:gap-8 font-mono text-xs tracking-widest">
        <NavLink to="/diagnostic" className={navLinkStyles}>
          DIAGNOSTIC
        </NavLink>
        <NavLink to="/telemetry" className={navLinkStyles}>
          TELEMETRY
        </NavLink>
        <NavLink to="/networknodes" className={navLinkStyles}>
          ENTITY NODES
        </NavLink>
      </div>
      
      <div className="flex items-center gap-3 sm:gap-6">
        <div className="hidden sm:flex flex-col items-end">
          <div className="text-[10px] font-mono text-cyan-400/60 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            SYSTEM_UPTIME: 99.9%
          </div>
          <span className="text-slate-500 font-mono text-[9px]">ID: 0xFF12</span>
        </div>
        
        <div className="flex items-center gap-3 sm:gap-4">
          <button onClick={openDrawer} className="material-symbols-outlined text-cyan-400 text-xl cursor-pointer hover:brightness-125">
            notifications_active
          </button>
          <span className="material-symbols-outlined text-slate-400 text-xl cursor-pointer hover:brightness-125 hidden sm:inline-block">
            dns
          </span>
        </div>
      </div>
    </header>
  );
};

export default TopNavBar;