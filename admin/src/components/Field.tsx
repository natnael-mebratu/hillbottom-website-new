// A persistent label above a field, so once it's filled in you can still
// tell what it is — a plain placeholder disappears the moment you type.
export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] uppercase tracking-widest text-white/35">{label}</span>
      {children}
    </label>
  );
}
