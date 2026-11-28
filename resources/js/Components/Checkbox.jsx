export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'rounded border-gray-300 text-[#E63B2E] shadow-sm focus:ring-[#E63B2E] ' +
                className
            }
        />
    );
}
