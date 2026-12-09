import { useState, useEffect, useRef } from 'react';
import { Listbox } from '@headlessui/react';
import { Search, ChevronDown, X } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '', label: 'Semua Status' },
  { value: 'menunggu', label: 'Menunggu' },
  { value: 'diproses', label: 'Diproses' },
  { value: 'selesai', label: 'Selesai' },
  { value: 'ditolak', label: 'Ditolak' },
];

const KATEGORI_OPTIONS = [
  { value: '', label: 'Semua Kategori' },
  { value: 'infrastruktur', label: 'Infrastruktur' },
  { value: 'pelayanan', label: 'Pelayanan' },
  { value: 'keamanan', label: 'Keamanan' },
  { value: 'lingkungan', label: 'Lingkungan' },
  { value: 'lainnya', label: 'Lainnya' },
];

export default function PengaduanFilter({ filters = {}, onFilter }) {
  const [search, setSearch] = useState(filters.search || '');
  const [status, setStatus] = useState(filters.status || '');
  const [kategori, setKategori] = useState(filters.kategori || '');

  const selectedStatus =
    STATUS_OPTIONS.find(o => o.value === status) || STATUS_OPTIONS[0];

  const selectedKategori =
    KATEGORI_OPTIONS.find(o => o.value === kategori) || KATEGORI_OPTIONS[0];

  const hasActiveFilter = Boolean(search || status || kategori);

  const firstRender = useRef(true);

  useEffect(() => {
    setSearch(filters.search || '');
    setStatus(filters.status || '');
    setKategori(filters.kategori || '');
  }, [filters.search, filters.status, filters.kategori]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const delay = setTimeout(() => {
      onFilter({ search, status, kategori });
    }, 350);

    return () => clearTimeout(delay);
  }, [search, status, kategori]);

  const handleReset = () => {
    setSearch('');
    setStatus('');
    setKategori('');
  };

  return (
    <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#18181B]/10 mb-5">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#18181B]/40 pointer-events-none" />
          <input
            type="search"
            aria-label="Cari pengaduan"
            placeholder="Cari judul, kode aduan, atau lokasi..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-10 pr-4 text-sm text-[#18181B] placeholder:text-[#18181B]/40 border border-[#18181B]/15 rounded-xl bg-[#FFFFFF] focus:bg-white focus:border-[#18181B] focus:ring-1 focus:ring-[#18181B] focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
          <Listbox value={status} onChange={setStatus}>
            <div className="relative flex-1 sm:w-44">
              <Listbox.Button className="w-full h-10 px-3.5 text-sm font-medium text-[#18181B] border border-[#18181B]/15 rounded-xl flex justify-between items-center bg-[#FFFFFF] hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#18181B]/20 transition-colors">
                <span className="truncate">{selectedStatus.label}</span>
                <ChevronDown className="w-4 h-4 text-[#18181B]/50 flex-shrink-0 ml-2" />
              </Listbox.Button>

              <Listbox.Options className="absolute z-20 mt-1.5 w-full bg-white border border-[#18181B]/10 rounded-xl shadow-lg py-1 overflow-hidden focus:outline-none">
                {STATUS_OPTIONS.map((option) => (
                  <Listbox.Option
                    key={option.value}
                    value={option.value}
                    className={({ active, selected }) =>
                      `px-3.5 py-2 text-sm cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[#18181B] text-white font-semibold'
                          : active
                          ? 'bg-[#FAFAFA] text-[#18181B]'
                          : 'text-[#18181B]/80'
                      }`
                    }
                  >
                    {option.label}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </div>
          </Listbox>

          <Listbox value={kategori} onChange={setKategori}>
            <div className="relative flex-1 sm:w-44">
              <Listbox.Button className="w-full h-10 px-3.5 text-sm font-medium text-[#18181B] border border-[#18181B]/15 rounded-xl flex justify-between items-center bg-[#FFFFFF] hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#18181B]/20 transition-colors">
                <span className="truncate">{selectedKategori.label}</span>
                <ChevronDown className="w-4 h-4 text-[#18181B]/50 flex-shrink-0 ml-2" />
              </Listbox.Button>

              <Listbox.Options className="absolute z-20 mt-1.5 w-full bg-white border border-[#18181B]/10 rounded-xl shadow-lg py-1 overflow-hidden focus:outline-none">
                {KATEGORI_OPTIONS.map((option) => (
                  <Listbox.Option
                    key={option.value}
                    value={option.value}
                    className={({ active, selected }) =>
                      `px-3.5 py-2 text-sm cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[#18181B] text-white font-semibold'
                          : active
                          ? 'bg-[#FAFAFA] text-[#18181B]'
                          : 'text-[#18181B]/80'
                      }`
                    }
                  >
                    {option.label}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </div>
          </Listbox>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleReset}
              className="h-10 px-3.5 rounded-xl border border-[#18181B]/15 text-xs font-semibold text-[#18181B]/70 hover:text-[#18181B] hover:border-[#18181B]/30 hover:bg-[#18181B]/5 flex items-center gap-1.5 transition-colors flex-shrink-0"
              title="Reset filter"
            >
              <X className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
