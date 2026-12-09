import { cn } from '@/lib/utils';

export function Checkbox({ className, checked, onChange, ...props }) {
    return (
        <input
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className={cn(
                'h-4 w-4 rounded border-[#43240F]/25 text-[#43240F] focus:ring-[#43240F]/20',
                className
            )}
            {...props}
        />
    );
}
