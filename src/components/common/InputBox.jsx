import React from 'react';

const InputBox = ({ 
  label, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  name, 
  error, 
  required = false, 
  className = '', 
  disabled = false,
  size = 'medium'
}) => {
  const containerStyles = "flex flex-col gap-1 w-full";
  const labelStyles = "text-sm font-medium text-gray-300";
  const errorStyles = "text-xs text-red-500 mt-1";
  
  const baseInputStyles = "w-full bg-neutral-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  
  const inputSizes = {
    small: "px-2 py-1.5 text-sm",
    medium: "px-4 py-2.5 text-base",
    large: "px-6 py-3.5 text-lg"
  };

  const borderStyles = error ? "border-red-500" : "border-gray-700 hover:border-gray-600";

  return (
    <div className={`${containerStyles} ${className}`}>
      {label && (
        <label htmlFor={name} className={labelStyles}>
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`${baseInputStyles} ${inputSizes[size]} ${borderStyles}`}
      />
      {error && <span className={errorStyles}>{error}</span>}
    </div>
  );
};

export default InputBox;
