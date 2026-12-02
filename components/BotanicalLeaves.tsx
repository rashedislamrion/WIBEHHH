interface BotanicalLeavesProps {
  className?: string;
}

function LeafShape({ className = '' }: { className?: string }) {
  return (
    <span
      className={`block rounded-tl-[88%] rounded-br-[88%] rounded-tr-[14%] rounded-bl-[14%] bg-gradient-to-br from-[#78be3e] via-[#3c7f22] to-[#13350d] shadow-[0_6px_18px_rgba(0,0,0,0.55),inset_0_1px_2px_rgba(210,255,165,0.35)] ${className}`}
    >
      <span className="block h-full w-full rounded-tl-[88%] rounded-br-[88%] bg-[linear-gradient(135deg,transparent_47%,rgba(195,245,145,0.32)_49.5%,transparent_52%)]" />
    </span>
  );
}

export default function BotanicalLeaves({
  className = '',
}: BotanicalLeavesProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-x-0 flex items-center justify-between overflow-x-clip ${className}`}
    >
      {/* Left botanical cluster */}
      <div className="relative -ml-6 h-28 w-24 sm:-ml-4 sm:h-32 sm:w-28">
        <LeafShape className="absolute top-2 left-1 h-10 w-16 -rotate-[18deg] opacity-90" />
        <LeafShape className="absolute top-8 left-3 h-12 w-20 rotate-[14deg]" />
        <LeafShape className="absolute top-16 -left-1 h-10 w-16 rotate-[48deg] opacity-85" />
        <LeafShape className="absolute top-0 -left-3 h-8 w-12 -rotate-[46deg] opacity-75" />
      </div>

      {/* Right botanical cluster (mirrored) */}
      <div className="relative -mr-6 h-28 w-24 -scale-x-100 sm:-mr-4 sm:h-32 sm:w-28">
        <LeafShape className="absolute top-2 left-1 h-10 w-16 -rotate-[18deg] opacity-90" />
        <LeafShape className="absolute top-8 left-3 h-12 w-20 rotate-[14deg]" />
        <LeafShape className="absolute top-16 -left-1 h-10 w-16 rotate-[48deg] opacity-85" />
        <LeafShape className="absolute top-0 -left-3 h-8 w-12 -rotate-[46deg] opacity-75" />
      </div>
    </div>
  );
}
