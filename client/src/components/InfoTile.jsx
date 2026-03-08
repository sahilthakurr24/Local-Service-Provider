 export default function InfoTile({ icon, label, value }) {
    return (
      <div className="bg-neutral-50 border border-neutral-100 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 text-neutral-400 mb-1">
          {icon}
          <span
            className="text-[10px] font-semibold tracking-widest uppercase"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {label}
          </span>
        </div>
        <p className="text-[13px] font-semibold text-black truncate">{value}</p>
      </div>
    );
  }
  