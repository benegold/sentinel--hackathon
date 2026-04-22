import React from 'react';

const LoginBackground = () => {
  return (
    <div className="fixed inset-0 z-0">
      {/* Star Field (Upper 60%) */}
      <div className="absolute top-0 left-0 w-full h-[60%]">
        <div className="star w-0.5 h-0.5 top-[10%] left-[20%]"></div>
        <div className="star w-[1px] h-[1px] top-[15%] left-[45%] opacity-40"></div>
        <div className="star w-0.5 h-0.5 top-[25%] left-[80%]"></div>
        <div className="star w-[1px] h-[1px] top-[40%] left-[10%] opacity-60"></div>
        <div className="star w-1 h-1 top-[35%] left-[65%] blur-[1px]"></div>
        <div className="star w-0.5 h-0.5 top-[5%] left-[90%]"></div>
        <div className="star w-[1px] h-[1px] top-[50%] left-[30%]"></div>
        <div className="star w-0.5 h-0.5 top-[22%] left-[12%]"></div>
        <div className="star w-1 h-1 top-[48%] left-[88%] blur-[1.5px]"></div>
        <div className="star w-[1px] h-[1px] top-[55%] left-[5%] opacity-50"></div>
        <div className="star w-0.5 h-0.5 top-[12%] left-[72%]"></div>
      </div>

      {/* Perspective Grid (Lower 40%) */}
      <div className="absolute bottom-0 left-0 w-full h-[40%] perspective-grid overflow-hidden">
        <div className="grid-plane absolute bottom-[-50%] left-[-50%] w-[200%] h-full bg-[image:linear-gradient(to_right,rgba(0,255,255,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,255,255,0.2)_1px,transparent_1px)] bg-[size:60px_60px] transform rotateX(60deg)"></div>
      </div>

      {/* Decorative Hexagons */}
      <div className="absolute bottom-4 left-4 opacity-10">
        <svg className="stroke-primary_login fill-none" height="200" viewBox="0 0 100 100" width="200">
          <path d="M50 5 L90 25 L90 75 L50 95 L10 75 L10 25 Z" strokeWidth="0.5"></path>
          <path d="M50 15 L82 31 L82 69 L50 85 L18 69 L18 31 Z" strokeWidth="0.3"></path>
        </svg>
      </div>
      <div className="absolute bottom-4 right-4 opacity-10 scale-x-[-1]">
        <svg className="stroke-primary_login fill-none" height="240" viewBox="0 0 100 100" width="240">
          <path d="M50 5 L90 25 L90 75 L50 95 L10 75 L10 25 Z" strokeWidth="0.5"></path>
          <path d="M50 20 L75 35 L75 65 L50 80 L25 65 L25 35 Z" strokeWidth="0.2"></path>
        </svg>
      </div>
    </div>
  );
};

export default LoginBackground;