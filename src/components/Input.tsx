import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
    return (
        <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
                className={`w-full px-4 py-3 rounded-xl border bg-white/50 focus:bg-white transition-colors duration-200 outline-none focus:ring-2 focus:ring-primary-500/20 ${error ? 'border-red-500' : 'border-gray-200 focus:border-primary-500'
                    } ${className}`}
                {...props}
            />
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
};
