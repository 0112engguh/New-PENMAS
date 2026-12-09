import { Link } from '@inertiajs/react';
import { Layers } from 'lucide-react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-zinc-50 pt-6 sm:justify-center sm:pt-0 text-zinc-950">
            <div className="mb-2">
                <Link href="/" className="flex items-center gap-2.5">
                    <img src="/images/logo/lapor-warga-symbol.svg" alt="Lapor Warga" className="w-8 h-8 rounded-lg shadow-xs" />
                    <span className="font-extrabold text-base tracking-tight text-[#43240F] uppercase">
                        LAPOR WARGA
                    </span>
                </Link>
            </div>

            <div className="mt-4 w-full overflow-hidden bg-white px-6 py-6 shadow-2xs border border-zinc-200 sm:max-w-md sm:rounded-xl">
                {children}
            </div>
        </div>
    );
}
