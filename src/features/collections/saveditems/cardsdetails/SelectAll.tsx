export default function SelectAll({ disabled, onClick }: { disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="text-xs font-medium text-gold-soft transition hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
    >
      Select all
    </button>
  );
}
