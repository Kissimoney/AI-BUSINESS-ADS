import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <div className="space-y-2">
                {label && <label className="block text-xs font-bold text-gray-500 uppercase">{label}</label>}
                <input
                    ref={ref}
                    className={cn(
                        "w-full bg-surface-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint focus:ring-1 focus:ring-mint outline-none transition-all placeholder:text-gray-600",
                        error && "border-red-500 focus:border-red-500 focus:ring-red-500",
                        className
                    )}
                    {...props}
                />
                {error && <p className="text-xs text-red-500">{error}</p>}
            </div>
        );
    }
);

Input.displayName = "Input";
