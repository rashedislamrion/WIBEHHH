export default function StarfieldBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#0b0620] via-[#210d4b] via-50% to-[#0b0620]"
    >
      {/* Subtle mystical violet radial nebulae */}
      <div className="absolute -top-24 left-1/2 h-[560px] w-[780px] -translate-x-1/2 rounded-full bg-[#4c1d95]/32 blur-[130px]" />
      <div className="absolute top-[34%] left-1/2 h-[680px] w-[860px] -translate-x-1/2 rounded-full bg-[#3b1580]/50 blur-[140px]" />
      <div className="absolute bottom-[8%] left-1/2 h-[560px] w-[760px] -translate-x-1/2 rounded-full bg-[#341472]/42 blur-[130px]" />

      {/* Crisp multi-layer cosmic dust starfield using pure CSS radial gradients */}
      <div
        className="absolute inset-0 opacity-60 bg-[radial-gradient(1px_1px_at_12%_8%,rgba(255,255,255,0.65),transparent),radial-gradient(1.5px_1.5px_at_28%_19%,rgba(196,181,253,0.55),transparent),radial-gradient(1px_1px_at_74%_11%,rgba(255,255,255,0.55),transparent),radial-gradient(2px_2px_at_88%_26%,rgba(196,181,253,0.45),transparent),radial-gradient(1px_1px_at_18%_42%,rgba(255,255,255,0.5),transparent),radial-gradient(1.5px_1.5px_at_81%_48%,rgba(253,230,138,0.4),transparent),radial-gradient(1px_1px_at_35%_62%,rgba(255,255,255,0.45),transparent),radial-gradient(2px_2px_at_67%_71%,rgba(196,181,253,0.45),transparent),radial-gradient(1px_1px_at_22%_84%,rgba(255,255,255,0.5),transparent),radial-gradient(1.5px_1.5px_at_79%_89%,rgba(196,181,253,0.5),transparent)] bg-[length:480px_680px]"
      />
      <div
        className="absolute inset-0 opacity-45 bg-[radial-gradient(1px_1px_at_45%_14%,rgba(255,255,255,0.5),transparent),radial-gradient(1px_1px_at_92%_37%,rgba(196,181,253,0.5),transparent),radial-gradient(1.5px_1.5px_at_8%_55%,rgba(253,230,138,0.35),transparent),radial-gradient(1px_1px_at_58%_79%,rgba(255,255,255,0.45),transparent),radial-gradient(1.5px_1.5px_at_41%_93%,rgba(196,181,253,0.45),transparent)] bg-[length:620px_760px]"
      />
    </div>
  );
}
