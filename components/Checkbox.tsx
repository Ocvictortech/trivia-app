
import React from 'react';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  return (
    <label className="flex items-center space-x-4 cursor-pointer p-3 border-2 border-zinc-700 rounded-md hover:bg-zinc-800 hover:border-green-600 transition-colors duration-150">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          className="appearance-none h-8 w-8 border-4 border-green-600 rounded-md bg-zinc-900 checked:bg-green-500 transition-colors duration-150 focus:outline-none"
        />
        {checked && (
          <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-zinc-900 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className="text-xl text-green-400 select-none">{label}</span>
    </label>
  );
};

export default Checkbox;
