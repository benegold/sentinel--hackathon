import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = ({ onLogin }) => {
  const [operatorId, setOperatorId] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (operatorId.trim() && accessCode.trim()) {
      localStorage.setItem('auth', 'true');
      if (onLogin) onLogin();
      navigate('/');
    }
  };

  return (
    <div className="glass-card glow-border p-10 relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-1 bg-primary_login/20 blur-sm pointer-events-none"></div>
      <form className="space-y-12" onSubmit={handleSubmit}>
        
        <div className="relative group">
          <input
            id="operator_id"
            type="text"
            value={operatorId}
            onChange={(e) => setOperatorId(e.target.value)}
            className="peer w-full bg-transparent border-0 border-b-2 border-primary_login/20 py-3 font-mono text-primary_login focus:ring-0 focus:border-primary_login transition-all duration-300"
            placeholder=" "
            required
          />
          <label
            htmlFor="operator_id"
            className="absolute left-0 top-3 font-mono text-primary_login/50 text-xs tracking-widest uppercase transition-all duration-300 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-primary_login peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-primary_login"
          >
            OPERATOR ID
          </label>
          <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary_login group-hover:w-full transition-all duration-500 shadow-[0_0_8px_#00FFFF]"></div>
        </div>

        
        <div className="relative group">
          <input
            id="access_code"
            type="password"
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            className="peer w-full bg-transparent border-0 border-b-2 border-primary_login/20 py-3 font-mono text-primary_login focus:ring-0 focus:border-primary_login transition-all duration-300"
            placeholder=" "
            required
          />
          <label
            htmlFor="access_code"
            className="absolute left-0 top-3 font-mono text-primary_login/50 text-xs tracking-widest uppercase transition-all duration-300 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-primary_login peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-primary_login"
          >
            ACCESS CODE
          </label>
          <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary_login group-hover:w-full transition-all duration-500 shadow-[0_0_8px_#00FFFF]"></div>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          className="btn-sequence w-full py-4 px-6 text-white font-mono font-bold text-sm tracking-[0.15em] flex items-center justify-center space-x-2 active:scale-[0.98] transition-transform hover:brightness-110"
          style={{ background: 'linear-gradient(45deg, #FF00FF, #7C3AED)' }}
        >
          <span>INITIATE SEQUENCE</span>
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
      </form>

      
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-primary_login/40 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-primary_login/40 pointer-events-none"></div>
    </div>
  );
};

export default LoginForm;