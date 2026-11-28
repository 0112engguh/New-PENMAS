export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center rounded-xl border border-transparent bg-[#16213E] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition duration-150 ease-in-out hover:bg-[#1e2d52] focus:bg-[#1e2d52] focus:outline-none focus:ring-2 focus:ring-[#E63B2E] focus:ring-offset-2 active:bg-[#0f172a] ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
