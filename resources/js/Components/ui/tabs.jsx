import { cn } from '@/lib/utils';

export function SegmentedTabs({ options, value, onChange, compact = false, className }) {
    return (
        <div
            role="tablist"
            className={cn(
                'inline-flex items-center rounded-lg border border-[#43240F]/15 bg-[#FBF6EC] p-0.5',
                className
            )}
        >
            {options.map((opt) => {
                const active = opt.value === value;
                return (
                    <button
                        key={opt.value}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(opt.value)}
                        className={cn(
                            'rounded-md font-medium transition-all',
                            compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-xs',
                            active
                                ? 'bg-[#43240F] text-[#FBF6EC] shadow-2xs'
                                : 'text-[#43240F]/60 hover:text-[#43240F]'
                        )}
                    >
                        {opt.label}
                    </button>
                );
            })}
        </div>
    );
}
