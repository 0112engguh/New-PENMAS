import { cn } from '@/lib/utils';

const BADGE_VARIANTS = {
    default: 'border-transparent bg-[#43240F] text-[#FBF6EC]',
    secondary: 'border-transparent bg-[#F5EFE2] text-[#43240F]',
    outline: 'border-[#43240F]/15 bg-white text-[#43240F]/80',
    success: 'border-[#4E5D1A]/20 bg-[#DDF146]/45 text-[#43240F]',
    warning: 'border-amber-300/60 bg-[#FCDCC3]/70 text-[#43240F]',
    info: 'border-teal-300/60 bg-[#CCE6D0]/70 text-[#43240F]',
    violet: 'border-purple-200 bg-purple-50 text-purple-800',
    destructive: 'border-[#FA5C46]/30 bg-[#FDC7C0]/70 text-[#43240F]',
};

export function Badge({ className, variant = 'default', ...props }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors',
                BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.default,
                className
            )}
            {...props}
        />
    );
}
