import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSidebar } from '../context/SidebarContext';


const Sidebar = () => {
  const { isExpanded, toggleSidebar } = useSidebar();

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('auth');
    navigate('/login');
  };

  const navItems = [
    { icon: 'dashboard', label: 'Overview', to: '/' },
    { icon: 'hub', label: 'Network Nodes', to: '/nodes' },
    { icon: 'security', label: 'Security Logs', to: '/securitylogs' },
    { icon: 'history', label: 'Archive', to: '/archive' },
    { icon: 'settings', label: 'Settings', to: '/settings' },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-[#050505]/60 backdrop-blur-xl border-r border-cyan-500/20 flex flex-col z-50 shadow-[10px_0_30px_-15px_rgba(0,255,255,0.1)] transition-all duration-300 ${
        isExpanded ? 'w-64' : 'w-20'
      }`}
    >
      {/* Logo + Toggle */}
      <div className={`flex items-center px-4 py-6 ${isExpanded ? 'justify-between' : 'justify-center'}`}>
        {isExpanded ? (
          <div>
            <h1 
            className="font-bttf text-[1.5rem] md:text-[2rem] leading-none tracking-[-2px]
                      bg-gradient-to-r from-[#e30613] via-[#ff7f00] to-[#ffeb00] 
                      bg-clip-text text-transparent
                      [-webkit-text-stroke:.5px_#00a2e8] 
                      drop-shadow-[3px_3px_0_#003087]"
          >
            SENTINEL
          </h1>
            <div className="text-slate-500 font-headline uppercase tracking-[0.15em] text-[10px] font-bold mt-1">
              V.2.0.4-BETA
            </div>
          </div>
        ) : (

          <h1 
            className="font-bttf text-[1.5rem] md:text-[2rem] leading-none tracking-[-2px]
                      bg-gradient-to-r from-[#e30613] via-[#ff7f00] to-[#ffeb00] 
                      bg-clip-text text-transparent
                      [-webkit-text-stroke:.5px_#00a2e8] 
                      drop-shadow-[3px_3px_0_#003087]"
          >
            S
          </h1>
        )}
        <button onClick={toggleSidebar} className="text-slate-400 hover:text-cyan-400 transition-colors">
          <span className="material-symbols-outlined">{isExpanded ? 'chevron_left' : 'chevron_right'}</span>
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 mt-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 transition-all duration-300 group cursor-pointer hover:bg-white/5 font-headline uppercase tracking-[0.15em] text-xs font-bold ${
                isActive
                  ? 'text-cyan-400 bg-cyan-400/10 border-r-2 border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.3)]'
                  : 'text-slate-500 hover:text-cyan-200'
              } ${!isExpanded && 'justify-center'}`
            }
          >
            <span className="material-symbols-outlined text-lg">{item.icon}</span>
            {isExpanded && <span className="ml-3">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="mt-auto space-y-4 pt-4 border-t border-cyan-500/10 pb-6">
        {isExpanded ? (
          <>
            <button className="w-full mx-auto px-4 py-3 bg-cyan-400/10 border border-cyan-400/40 text-cyan-400 font-bold font-headline tracking-widest text-xs uppercase hover:bg-cyan-400/20 active:scale-[0.98] transition-all">
              INITIATE SCAN
            </button>
            <div className="flex items-center px-4 py-2 text-slate-500 hover:text-cyan-200 transition-colors duration-300 cursor-pointer font-headline uppercase tracking-[0.15em] text-xs font-bold">
              <span className="material-symbols-outlined mr-3">terminal</span>
              Terminal
            </div>
            <div onClick={handleLogout} className="flex items-center px-4 py-2 text-slate-500 hover:text-cyan-200 transition-colors duration-300 cursor-pointer font-headline uppercase tracking-[0.15em] text-xs font-bold">
              <span className="material-symbols-outlined mr-3">logout</span>
              Sign Out
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <NavLink
              to="/terminal"
              className={({ isActive }) =>
                `flex items-center px-4 py-2 transition-colors duration-300 font-headline uppercase tracking-[0.15em] text-xs font-bold ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-400/10 border-r-2 border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.3)]'
                    : 'text-slate-500 hover:text-cyan-200'
                }`
              }
            >
              <span className="material-symbols-outlined mr-3">terminal</span>
              {isExpanded && "Terminal"}
          </NavLink>
            <button onClick={handleLogout} className="text-slate-500 hover:text-rose-500 transition-colors">
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;