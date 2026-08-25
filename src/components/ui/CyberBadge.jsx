import React from 'react';

export const CyberBadge = ({ text, color = 'cyan', size = 'sm', className = '' }) => {
  const colorStyles = {
    green: 'border-[#39ff14]/50 bg-[#39ff14]/10 text-[#39ff14] shadow-[0_0_8px_rgba(57,255,20,0.3)]',
    cyan: 'border-[#00f0ff]/50 bg-[#00f0ff]/10 text-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,0.3)]',
    pink: 'border-[#ff007f]/50 bg-[#ff007f]/10 text-[#ff007f] shadow-[0_0_8px_rgba(255,0,127,0.3)]',
    yellow: 'border-[#ffe600]/50 bg-[#ffe600]/10 text-[#ffe600] shadow-[0_0_8px_rgba(255,230,0,0.3)]',
    red: 'border-[#ff2a2a]/50 bg-[#ff2a2a]/10 text-[#ff2a2a] shadow-[0_0_8px_rgba(255,42,42,0.3)]',
  };

  const sizeStyles = {
    xs: 'px-1.5 py-0.5 text-[10px]',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm font-semibold',
  };

  return (
    <span className={`inline-flex items-center uppercase tracking-wider font-mono border rounded-xs cyber-clip-sm ${colorStyles[color] || colorStyles.cyan} ${sizeStyles[size]} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
      {text}
    </span>
  );
};
