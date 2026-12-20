/** iPhone-style frame around a real app screenshot (393 x 852). */
export default function Phone({
  src,
  alt,
  className = '',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[17%/7.8%] bg-[#0B0B0D] p-[3.2%] shadow-[0_40px_80px_-30px_rgba(11,21,38,0.45),0_0_0_1px_rgba(255,255,255,0.06)_inset] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[14%/6.5%] bg-[#F2F2F7] [container-type:inline-size]">
        <img
          src={src}
          alt={alt}
          width={393}
          height={852}
          loading={priority ? 'eager' : 'lazy'}
          className="block aspect-[393/852] w-full object-cover"
        />
        {/* Status bar and Dynamic Island */}
        <div className="absolute inset-x-0 top-0 flex h-[6.3%] items-center justify-between px-[8%] pt-[1%] text-[#0B1526]">
          <span className="text-[4.2cqw] font-semibold tracking-[-0.01em]">9:41</span>
          <svg viewBox="0 0 68 12" className="h-[38%] w-auto" fill="currentColor" aria-hidden>
            <rect x="0" y="8" width="3" height="4" rx="1" />
            <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
            <rect x="10" y="3" width="3" height="9" rx="1" />
            <rect x="15" y="0.5" width="3" height="11.5" rx="1" />
            <path d="M30 3.2a10 10 0 0 1 13 0l-1.4 1.5a8 8 0 0 0-10.2 0zM32.6 6a6 6 0 0 1 7.8 0l-1.5 1.5a4 4 0 0 0-4.8 0zM36.5 11.5l-2-2a2.6 2.6 0 0 1 4 0z" />
            <rect x="48" y="1" width="17" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.4" />
            <rect x="50" y="3" width="13" height="6" rx="1.5" />
            <rect x="66" y="4" width="1.6" height="4" rx="0.8" fillOpacity="0.4" />
          </svg>
        </div>
        <span className="absolute left-1/2 top-[1.6%] h-[3.4%] w-[31%] -translate-x-1/2 rounded-full bg-[#0B0B0D]" />
      </div>
    </div>
  );
}
