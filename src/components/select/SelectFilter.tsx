import { useState, useRef, useEffect } from 'react';
import { ReactSVG } from 'react-svg';
import icArrow from '../../assets/icons/common/arrowDown.svg';

interface SelectFilterProps {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SelectFilter({ options, value, onChange, className = '' }: SelectFilterProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative text-xs lg:text-sm ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-gray-700 shadow-sm transition focus:outline-none focus:ring-1 focus:ring-primary-500 min-w-36 w-full"
      >
        <span>{value}</span>
        <ReactSVG
          src={icArrow}
          beforeInjection={(svg) => {
            svg.setAttribute('width', '15px');
            svg.setAttribute('height', '15px');
          }}
          className={`ml-1 transition-transform duration-200 ${
            open ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>

      {/* Dropdown list */}
      <div
        className={`absolute right-0 z-10 mt-1 min-w-36 w-full rounded-lg border border-slate-200 bg-white shadow-lg transform transition-all duration-150 ease-out origin-top ${
          open
            ? 'scale-100 opacity-100 visible'
            : 'scale-95 opacity-0 invisible pointer-events-none'
        }`}
      >
        {options.map((opt) => (
          <div
            key={opt}
            onClick={() => {
              onChange(opt);
              setOpen(false);
            }}
            className={`px-3 py-2 cursor-pointer transition ${
              value === opt
                ? 'bg-primary-50 text-primary-700 font-medium'
                : 'hover:bg-slate-50 text-slate-700'
            }`}
          >
            {opt}
          </div>
        ))}
      </div>
    </div>
  );
}
