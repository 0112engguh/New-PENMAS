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

export default function PengaduanFilter({ filters = {}, onFilter, theme = 'default' }) {
  const isWarm = theme === 'public';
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

  const s = isWarm
    ? {
        card: 'bg-white rounded-2xl p-3.5 sm:p-4 border border-[#43240F]/12 mb-5 shadow-2xs',
        icon: 'text-[#43240F]/45',
        input: 'w-full h-10 pl-10 pr-4 text-sm text-[#43240F] placeholder:text-[#43240F]/45 border border-[#43240F]/15 rounded-xl bg-[#FBF6EC]/45 focus:bg-white focus:border-[#43240F] focus:ring-1 focus:ring-[#43240F] focus:outline-none transition-colors',
        button: 'w-full h-10 px-3.5 text-sm font-medium text-[#43240F] border border-[#43240F]/15 rounded-xl flex justify-between items-center bg-[#FBF6EC]/45 hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#43240F]/20 transition-colors',
        chevron: 'text-[#43240F]/55',
        options: 'absolute z-20 mt-1.5 w-full bg-white border border-[#43240F]/12 rounded-xl shadow-lg py-1 overflow-hidden focus:outline-none',
        optionSelected: 'bg-[#43240F] text-[#FBF6EC] font-semibold',
        optionActive: 'bg-[#FBF6EC] text-[#43240F]',
        optionIdle: 'text-[#43240F]/80',
        reset: 'h-10 px-3.5 rounded-xl border border-[#43240F]/15 text-xs font-semibold text-[#43240F]/75 hover:text-[#43240F] hover:border-[#43240F]/30 hover:bg-[#FBF6EC] flex items-center gap-1.5 transition-colors flex-shrink-0',
      }
    : {
        card: 'bg-white rounded-2xl p-3.5 sm:p-4 border border-[#18181B]/10 mb-5',
        icon: 'text-[#18181B]/40',
        input: 'w-full h-10 pl-10 pr-4 text-sm text-[#18181B] placeholder:text-[#18181B]/40 border border-[#18181B]/15 rounded-xl bg-[#FFFFFF] focus:bg-white focus:border-[#18181B] focus:ring-1 focus:ring-[#18181B] focus:outline-none transition-colors',
        button: 'w-full h-10 px-3.5 text-sm font-medium text-[#18181B] border border-[#18181B]/15 rounded-xl flex justify-between items-center bg-[#FFFFFF] hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#18181B]/20 transition-colors',
        chevron: 'text-[#18181B]/50',
        options: 'absolute z-20 mt-1.5 w-full bg-white border border-[#18181B]/10 rounded-xl shadow-lg py-1 overflow-hidden focus:outline-none',
        optionSelected: 'bg-[#18181B] text-white font-semibold',
        optionActive: 'bg-[#FAFAFA] text-[#18181B]',
        optionIdle: 'text-[#18181B]/80',
        reset: 'h-10 px-3.5 rounded-xl border border-[#18181B]/15 text-xs font-semibold text-[#18181B]/70 hover:text-[#18181B] hover:border-[#18181B]/30 hover:bg-[#18181B]/5 flex items-center gap-1.5 transition-colors flex-shrink-0',
      };

  const renderSelect = (value, onChange, selectedOption, options) => (
    <Listbox value={value} onChange={onChange}>
      <div className="relative flex-1 sm:w-44">
        <Listbox.Button className={s.button}>
          <span className="truncate">{selectedOption.label}</span>
          <ChevronDown className={`w-4 h-4 flex-shrink-0 ml-2 ${s.chevron}`} />
        </Listbox.Button>

        <Listbox.Options className={s.options}>
          {options.map((option) => (
            <Listbox.Option
              key={option.value}
              value={option.value}
              className={({ active, selected }) =>
                `px-3.5 py-2 text-sm cursor-pointer transition-colors ${
                  selected ? s.optionSelected : active ? s.optionActive : s.optionIdle
                }`
              }
            >
              {option.label}
            </Listbox.Option>
          ))}
        </Listbox.Options>
      </div>
    </Listbox>
  );

  return (
    <div className={s.card}>
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${s.icon}`} />
          <input
            type="search"
            aria-label="Cari pengaduan"
            placeholder="Cari judul, kode aduan, atau lokasi..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={s.input}
          />
        </div>

        <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
          {renderSelect(status, setStatus, selectedStatus, STATUS_OPTIONS)}
          {renderSelect(kategori, setKategori, selectedKategori, KATEGORI_OPTIONS)}

          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleReset}
              className={s.reset}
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
