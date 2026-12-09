import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export const Table = forwardRef(function Table({ className, ...props }, ref) {
    return (
        <div className="relative w-full overflow-x-auto">
            <table
                ref={ref}
                className={cn('w-full caption-bottom text-xs', className)}
                {...props}
            />
        </div>
    );
});

export const TableHeader = forwardRef(function TableHeader({ className, ...props }, ref) {
    return <thead ref={ref} className={cn('bg-[#FBF6EC]/80 [&_tr]:border-b [&_tr]:border-[#43240F]/10', className)} {...props} />;
});

export const TableBody = forwardRef(function TableBody({ className, ...props }, ref) {
    return <tbody ref={ref} className={cn('[&_tr:last-child]:border-0', className)} {...props} />;
});

export const TableRow = forwardRef(function TableRow({ className, ...props }, ref) {
    return (
        <tr
            ref={ref}
            className={cn('border-b border-[#43240F]/8 transition-colors hover:bg-[#FBF6EC]/60', className)}
            {...props}
        />
    );
});

export const TableHead = forwardRef(function TableHead({ className, ...props }, ref) {
    return (
        <th
            ref={ref}
            className={cn('h-10 px-4 text-left align-middle font-semibold text-[#43240F]/65 whitespace-nowrap', className)}
            {...props}
        />
    );
});

export const TableCell = forwardRef(function TableCell({ className, ...props }, ref) {
    return (
        <td
            ref={ref}
            className={cn('px-4 py-3 align-middle text-[#43240F]/85', className)}
            {...props}
        />
    );
});
