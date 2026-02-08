import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {

        // Variant styles
        const variants = {
            primary: "bg-mint text-white hover:bg-mint-hover shadow-glow border border-transparent",
            secondary: "bg-surface-light text-white hover:bg-surface-light/80 border border-white/10",
            outline: "border-2 border-white/10 text-gray-400 hover:text-white hover:border-mint",
            ghost: "text-gray-400 hover:text-white hover:bg-white/5",
        };

        // Size styles
        const sizes = {
            sm: "px-3 py-1.5 text-xs",
            md: "px-4 py-2 text-sm",
            lg: "px-6 py-3 text-base",
            icon: "p-2",
        };

        return (
            <button
                ref={ref}
                disabled={isLoading || props.disabled}
                className={cn(
                    "inline-flex items-center justify-center rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed gap-2",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {isLoading && <span className="material-symbols-rounded animate-spin text-lg">sync</span>}
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";
