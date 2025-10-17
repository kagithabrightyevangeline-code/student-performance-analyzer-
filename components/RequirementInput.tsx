
import React from 'react';

interface RequirementInputProps {
  value: string;
  onChange: (value: string) => void;
}

const RequirementInput: React.FC<RequirementInputProps> = ({ value, onChange }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <label htmlFor="requirement" className="block text-xl font-bold text-slate-700 mb-3">
        Daily Requirement
      </label>
      <textarea
        id="requirement"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g., 'Write a Python function to find the factorial of a number...'"
        rows={6}
        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200"
      />
    </div>
  );
};

export default RequirementInput;
