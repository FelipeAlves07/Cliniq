export default function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="10" fill="#315C4C" />
        <path
          d="M10 22V10.5C10 9.67 10.67 9 11.5 9H14C16.21 9 18 10.79 18 13C18 15.21 16.21 17 14 17H12"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 17H14.5C16.43 17 18 18.57 18 20.5C18 21.33 17.33 22 16.5 22H14"
          stroke="#D6A86E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="11" r="2" fill="#D6A86E" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-[15px] font-bold tracking-[-0.02em] text-charcoal">CLINIQ</span>
        <span className="text-[9px] font-medium tracking-[0.08em] text-text-muted uppercase">Saúde & Bem-estar</span>
      </div>
    </div>
  );
}
