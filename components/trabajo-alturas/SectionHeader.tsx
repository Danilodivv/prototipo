"use client";

interface SectionHeaderProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
}

export default function SectionHeader({
  icon,
  title,
  subtitle,
  badge,
}: SectionHeaderProps) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b border-green-100">
      <div className="w-10 h-10 rounded-2xl bg-green-500 flex items-center justify-center text-white flex-shrink-0 shadow-md shadow-green-200">
        {icon}
      </div>
      <div className="flex flex-col gap-0.5 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-gray-800 leading-tight">
            {title}
          </h3>
          {badge && (
            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-wide">
              {badge}
            </span>
          )}
        </div>
        {subtitle && (
          <p className="text-xs text-gray-500 leading-relaxed">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
