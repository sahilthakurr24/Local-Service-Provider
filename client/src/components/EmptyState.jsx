export default function EmptyState() {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-neutral-200">
        <div className="w-14 h-14 border border-neutral-200 flex items-center justify-center mb-5">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ccc"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        </div>
        <p className="text-[13px] text-neutral-400 font-semibold">
          No bookings yet
        </p>
        <p className="text-[12px] text-neutral-300 mt-1">
          Your service requests will appear here
        </p>
      </div>
    );
  }
  