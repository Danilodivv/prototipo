"use client";

interface ProgressBarProps {
  step: number;
  totalSteps: number;
  stepLabels: string[];
}

export default function ProgressBar({
  step,
  totalSteps,
  stepLabels,
}: ProgressBarProps) {
  const progress = ((step) / (totalSteps - 1)) * 100;

  return (
    <div className="flex flex-col gap-2">
      {/* Bar */}
      <div className="relative h-1.5 bg-green-100 rounded-full overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-green-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step indicators */}
      <div className="flex items-center justify-between px-0.5">
        {stepLabels.map((label, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1">
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx <= step
                  ? "bg-green-500"
                  : "bg-green-100"
              }`}
            />
            <span
              className={`text-[9px] font-medium leading-none text-center max-w-[40px] ${
                idx === step ? "text-green-700 font-bold" : "text-gray-400"
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
