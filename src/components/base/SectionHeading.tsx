export function SectionHeading({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2.5">
        <span>{index}</span>
        <span className="text-slate-400 dark:text-slate-600">{"//"}</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">{title}</h2>
    </div>
  );
}
