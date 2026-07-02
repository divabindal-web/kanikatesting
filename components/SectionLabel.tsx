type SectionLabelProps = {
  index?: string;
  children: React.ReactNode;
};

export default function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <div className="flex items-baseline gap-4">
      {index && (
        <span className="font-serif text-4xl leading-none text-gold tabular-nums">
          {index}
        </span>
      )}
      <span className="font-sans text-[0.7rem] uppercase tracking-[0.3em] text-ink-soft">
        {children}
      </span>
    </div>
  );
}
