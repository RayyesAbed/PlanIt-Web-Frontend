const ProviderButton = ({
  ariaLabel,
  onClick,
  label,
}: {
  ariaLabel: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  label?: string;
}) => {
  return (
    <button
      aria-label={ariaLabel}
      className="flex h-[57px] flex-1 items-center justify-center gap-3 rounded-2xl border border-[#e4e0ea] bg-white font-semibold text-[#282440] transition hover:bg-[#faf9ff] cursor-pointer"
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default ProviderButton;
