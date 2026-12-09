import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export const Input = forwardRef(function Input({ className, type = 'text', ...props }, ref) {
    return (
        <input
            type={type}
            ref={ref}
            className={cn(
                'flex h-9 w-full rounded-lg border border-[#43240F]/15 bg-white px-3 py-1.5 text-xs text-[#43240F] shadow-2xs transition-colors placeholder:text-[#43240F]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43240F]/15 focus-visible:border-[#43240F]/40 disabled:cursor-not-allowed disabled:opacity-50',
                className
            )}
            {...props}
        />
    );
});
