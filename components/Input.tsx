import React, { ReactNode } from 'react';
import Tooltip from './Tooltip';

interface InputProps {
  id: string;
  label: string;
  type: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  icon: ReactNode;
  tooltip?: string;
}

const Input: React.FC<InputProps> = ({ id, label, type, value, onChange, placeholder, icon, tooltip }) => {
  return (
    <div>
      <div className="flex items-center space-x-2 mb-2">
        <label htmlFor={id} className="block text-md font-medium text-slate-300">
          {label}
        </label>
        {tooltip && <Tooltip text={tooltip} />}
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          {icon}
        </div>
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-slate-900/70 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
          min="0"
        />
      </div>
    </div>
  );
};

export default Input;