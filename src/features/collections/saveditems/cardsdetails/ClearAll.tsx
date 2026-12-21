export default function ClearAll({ disabled, onClick }: { disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="text-xs font-medium text-[var(--theme-muted)] transition hover:text-[var(--theme-danger-text)] disabled:cursor-not-allowed disabled:opacity-40"
    >
      Clear all
    </button>
  );
}
