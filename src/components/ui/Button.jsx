import React from 'react';

/**
 * Reusable Button component
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {function} props.onClick
 * @param {'primary' | 'secondary' | 'outline' | 'danger'} [props.variant='primary']
 * @param {string} [props.className='']
 * @param {boolean} [props.disabled=false]
 * @param {'sm' | 'md' | 'lg'} [props.size='md']
 */
const Button = ({ children, onClick, variant = "primary", className = "", disabled = false, size = "md" }) => {
    const baseStyles = "rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2";
    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3",
        lg: "px-8 py-4 text-lg"
    };
    const variants = {
        primary: "bg-gradient-to-r from-cyan-400 to-teal-400 text-gray-900 hover:from-cyan-500 hover:to-teal-500 shadow-lg hover:shadow-xl",
        secondary: "bg-gray-800 text-white hover:bg-gray-700 border border-gray-700",
        outline: "border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900",
        danger: "bg-red-500 text-white hover:bg-red-600"
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
