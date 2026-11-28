import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-[#F8F4EA] pt-6 sm:justify-center sm:pt-0 text-[#16213E]">
            <div className="mb-2">
                <Link href="/">
                    <ApplicationLogo variant="horizontal" className="h-10 w-auto" />
                </Link>
            </div>

            <div className="mt-4 w-full overflow-hidden bg-white px-6 py-6 shadow-sm border border-[#16213E]/10 sm:max-w-md sm:rounded-2xl">
                {children}
            </div>
        </div>
    );
}
