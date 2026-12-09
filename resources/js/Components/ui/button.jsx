import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

const VARIANT_CLASSES = {
    default: 'bg-[#43240F] text-[#FBF6EC] hover:bg-[#5A3217] shadow-xs',
    secondary: 'bg-[#F5EFE2] text-[#43240F] hover:bg-[#EAE1CE]',
    outline: 'border border-[#43240F]/15 bg-white text-[#43240F] hover:bg-[#FBF6EC] shadow-2xs',
    ghost: 'text-[#43240F]/75 hover:bg-[#43240F]/5 hover:text-[#43240F]',
    destructive: 'bg-[#FA5C46] text-white hover:bg-[#E54B35] shadow-xs',
    link: 'text-[#43240F] underline-offset-4 hover:underline',
};

const SIZE_CLASSES = {
    default: 'h-9 px-4 py-2 text-xs',
    sm: 'h-8 rounded-lg px-3 text-xs',
    lg: 'h-10 rounded-lg px-5 text-sm',
    icon: 'h-8 w-8',
};

export const Button = forwardRef(function Button(
    { className, variant = 'default', size = 'default', type = 'button', ...props },
    ref
) {
    return (
        <button
            ref={ref}
            type={type}
            className={cn(
                'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/20 disabled:pointer-events-none disabled:opacity-50',
                VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default,
                SIZE_CLASSES[size] ?? SIZE_CLASSES.default,
                className
            )}
            {...props}
        />
    );
});
