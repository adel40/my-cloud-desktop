import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={cn("bg-slate-900/50 border border-slate-800 rounded-xl p-6 backdrop-blur-sm", className)}>
        {children}
    </div>
);

export const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'danger' }>(
    ({ className, variant = 'primary', ...props }, ref) => {
        const variants = {
            primary: "bg-purple-600 hover:bg-purple-700 text-white",
            secondary: "bg-slate-800 hover:bg-slate-700 text-white",
            outline: "border border-slate-700 hover:bg-slate-800 text-slate-300",
            danger: "bg-red-600/20 border border-red-600/50 hover:bg-red-600/30 text-red-500",
        };
        return (
            <button
                ref={ref}
                className={cn("px-4 py-2 rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none", variants[variant], className)}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { label?: string, error?: string }>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <div className="space-y-1.5">
                {label && <label className="text-sm font-medium text-slate-400">{label}</label>}
                <input
                    ref={ref}
                    className={cn(
                        "w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all",
                        error && "border-red-500 focus:ring-red-500/50",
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
