import { useEffect } from "react";

interface Props {
  onDone: () => void;
}

export function LaunchScreen({ onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="min-h-screen bg-animated pt-5 flex items-center justify-center px-6 text-center">
      <div className="max-w-xl animate-float-up">
        <div className="inline-flex items-center rounded-full border border-[#30363D] bg-[#111827]/70 px-4 py-2 text-[13px] text-[#D7DEEA]">
          <span
            className="h-2 w-2 mr-2 rounded-full bg-[#38A169] animate-pulse-soft"
            aria-hidden="true"
          ></span>
          <span>Local network launcher</span>
        </div>
        <h1 className="mt-6 font-heading text-5xl font-bold tracking-tight text-[#F8FAFC] sm:text-6xl">
          Home<span className="text-[#FF6B35]">Made</span>Deck
        </h1>
        <p className="mt-4 text-base leading-7 text-[#A8B3CF] sm:text-lg">
          One tap to launch your Mac apps and Shortcuts from an old iOS device.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3 text-[#7C879F]">
          <div className="h-px w-10 bg-[#30363D]"></div>
          <span className="text-[12px] font-medium uppercase tracking-[0.16em]">
            Loading deck
          </span>
          <div className="h-px w-10 bg-[#30363D]"></div>
        </div>
      </div>
    </div>
  );
}
