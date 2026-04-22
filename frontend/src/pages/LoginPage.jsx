import React from 'react';
import LoginBackground from '../components/login/LoginBackground';
import LoginForm from '../components/login/LoginForm';

const LoginPage = () => {
  return (
    <div className="relative min-h-screen bg-surface_login text-on-surface-login overflow-hidden flex items-center justify-center">
      <LoginBackground />

      <div className="fixed top-8 left-8 flex flex-col space-y-2 opacity-30">
        <div className="w-16 h-[2px] bg-primary_login"></div>
        <div className="font-mono text-[8px] text-primary_login">SYS_VER: 2.0.4-BETA</div>
      </div>
      <div className="fixed top-8 right-8 flex flex-col items-end space-y-2 opacity-30">
        <div className="w-16 h-[2px] bg-secondary_login"></div>
        <div className="font-mono text-[8px] text-secondary_login">LOC: SECTOR_7G</div>
      </div>

      <main className="relative z-10 w-full max-w-[480px] px-6">
        <div className="text-center mb-10">
          <h1 
            className="font-bttf text-[1.5rem] md:text-[2rem] leading-none tracking-[-2px]
                      bg-gradient-to-r from-[#e30613] via-[#ff7f00] to-[#ffeb00] 
                      bg-clip-text text-transparent
                      [-webkit-text-stroke:.5px_#00a2e8] 
                      drop-shadow-[3px_3px_0_#003087]"
          >
            SENTINEL
          </h1>
          <p className="font-mono text-primary_login text-[10px] tracking-[0.3em] font-bold">
            OBSERVABILITY INTELLIGENCE HUB
          </p>
        </div>

        <LoginForm />

        <div className="mt-8 text-center">
          <p className="font-mono text-error_login/60 text-[9px] tracking-[0.2em] uppercase">
            UNAUTHORIZED ACCESS WILL BE LOGGED
          </p>
          <div className="flex justify-center space-x-4 mt-6">
            <div className="h-1 w-8 bg-primary_login/20"></div>
            <div className="h-1 w-1 bg-primary_login/40"></div>
            <div className="h-1 w-1 bg-primary_login/40"></div>
            <div className="h-1 w-8 bg-primary_login/20"></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;