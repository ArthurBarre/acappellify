interface FormatBadgeProps {
  children: React.ReactNode;
}

export default function FormatBadge({ children }: FormatBadgeProps) {
  return (
    <span className="bg-[#1a1a24] px-[12px] py-[4px] rounded-[6px] font-medium border border-2 border-gray-800 uppercase">
      {children}
    </span>
  );
}
