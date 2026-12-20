import React from 'react';
import { LucideIcon } from 'lucide-react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', noPadding = false }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${noPadding ? '' : 'p-6'} ${className}`}>
    {children}
  </div>
);

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'neutral' | 'primary';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', className = '' }) => {
  const styles = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    danger: 'bg-red-50 text-red-700 border-red-100',
    neutral: 'bg-slate-100 text-slate-600 border-slate-200',
    primary: 'bg-blue-50 text-blue-700 border-blue-100',
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', size = 'md', icon: Icon, className = '', ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg';
  
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-600',
    secondary: 'bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-500',
    outline: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-500',
    ghost: 'text-slate-600 hover:bg-slate-100 focus:ring-slate-500',
    danger: 'bg-white border border-red-200 text-red-600 hover:bg-red-50 focus:ring-red-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button 
      type="button"
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {Icon && <Icon className={`w-4 h-4 ${children ? 'mr-2' : ''}`} />}
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, error, fullWidth = true, className = '', ...props }) => {
  const baseStyles = "px-3 py-2 rounded-lg outline-none transition-all duration-200";
  const stateStyles = error
    ? "bg-red-900/10 border border-red-500 text-red-900 placeholder-red-400 focus:ring-2 focus:ring-red-500"
    : "bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:bg-slate-800 focus:ring-2 focus:ring-blue-600 focus:border-transparent";

  return (
    <div className={`mb-4 ${fullWidth ? 'w-full' : ''}`}>
      {label && <label className={`block text-sm font-medium mb-1 ${error ? 'text-red-600' : 'text-slate-700'}`}>{label}</label>}
      <input
        className={`${fullWidth ? 'w-full' : ''} ${baseStyles} ${stateStyles} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>}
    </div>
  );
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Textarea: React.FC<TextareaProps> = ({ label, error, fullWidth = true, className = '', ...props }) => {
  const baseStyles = "px-3 py-2 rounded-lg outline-none transition-all duration-200";
  const stateStyles = error
    ? "bg-red-900/10 border border-red-500 text-red-900 placeholder-red-400 focus:ring-2 focus:ring-red-500"
    : "bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:bg-slate-800 focus:ring-2 focus:ring-blue-600 focus:border-transparent";

  return (
    <div className={`mb-4 ${fullWidth ? 'w-full' : ''}`}>
      {label && <label className={`block text-sm font-medium mb-1 ${error ? 'text-red-600' : 'text-slate-700'}`}>{label}</label>}
      <textarea
        className={`${fullWidth ? 'w-full' : ''} ${baseStyles} ${stateStyles} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>}
    </div>
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  error?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, error, className = '', ...props }) => {
  const baseStyles = "w-full px-3 py-2 rounded-lg outline-none appearance-none transition-all duration-200";
  const stateStyles = error
    ? "bg-red-900/10 border border-red-500 text-red-900 focus:ring-2 focus:ring-red-500"
    : "bg-slate-700 border border-slate-600 text-white focus:bg-slate-800 focus:ring-2 focus:ring-blue-600 focus:border-transparent";

  return (
    <div className="mb-4 w-full">
      {label && <label className={`block text-sm font-medium mb-1 ${error ? 'text-red-600' : 'text-slate-700'}`}>{label}</label>}
      <div className="relative">
        <select
          className={`${baseStyles} ${stateStyles} ${className}`}
          {...props}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
          </svg>
        </div>
      </div>
      {error && <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>}
    </div>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, footer }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-slate-900 opacity-50" onClick={onClose}></div>
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
        <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-500">
              <span className="text-2xl">&times;</span>
            </button>
          </div>
          <div className="px-6 py-6">
            {children}
          </div>
          {footer && (
            <div className="px-6 py-4 bg-slate-50 flex justify-end gap-3">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  type?: 'success' | 'error';
}

export const Toast: React.FC<ToastProps> = ({ message, isVisible, onClose, type = 'success' }) => {
  if (!isVisible) return null;
  
  const bgColors = {
    success: 'bg-slate-800',
    error: 'bg-red-600'
  };

  return (
    <div className={`fixed bottom-6 right-6 ${bgColors[type]} text-white px-6 py-4 rounded-xl shadow-2xl flex items-center z-[60] transform transition-all duration-300 animate-bounce-in`}>
      <span className="mr-6 font-medium text-sm">{message}</span>
      <button type="button" onClick={onClose} className="text-white/70 hover:text-white transition-colors">
        <span className="text-xl font-bold">&times;</span>
      </button>
    </div>
  );
};