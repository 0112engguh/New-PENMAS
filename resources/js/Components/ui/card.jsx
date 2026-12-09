import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export const Card = forwardRef(function Card({ className, ...props }, ref) {
    return (
        <div
            ref={ref}
            className={cn('rounded-2xl border border-[#43240F]/10 bg-white text-[#43240F] shadow-2xs', className)}
            {...props}
        />
    );
});

export const CardHeader = forwardRef(function CardHeader({ className, ...props }, ref) {
    return (
        <div
            ref={ref}
            className={cn('flex flex-col space-y-1 p-5', className)}
            {...props}
        />
    );
});

export const CardTitle = forwardRef(function CardTitle({ className, ...props }, ref) {
    return (
        <h3
            ref={ref}
            className={cn('text-sm font-bold leading-none tracking-tight text-[#43240F]', className)}
            {...props}
        />
    );
});

export const CardDescription = forwardRef(function CardDescription({ className, ...props }, ref) {
    return (
        <p
            ref={ref}
            className={cn('text-xs text-[#43240F]/60', className)}
            {...props}
        />
    );
});

export const CardContent = forwardRef(function CardContent({ className, ...props }, ref) {
    return <div ref={ref} className={cn('p-5 pt-0', className)} {...props} />;
});

export const CardFooter = forwardRef(function CardFooter({ className, ...props }, ref) {
    return (
        <div
            ref={ref}
            className={cn('flex items-center p-5 pt-0', className)}
            {...props}
        />
    );
});
