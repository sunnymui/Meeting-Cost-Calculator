import React from 'react';
import InformationCircleIcon from './icons/InformationCircleIcon';

interface TooltipProps {
  text: string;
}

const Tooltip: React.FC<TooltipProps> = ({ text }) => {
  return (
    <div className="relative group flex items-center">
      <InformationCircleIcon />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2.5 text-xs text-white bg-slate-700 border border-slate-600 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
        {text}
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-700 transform rotate-45 border-b border-r border-slate-600 -mt-1"></div>
      </div>
    </div>
  );
};

export default Tooltip;