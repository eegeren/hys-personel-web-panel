interface SummaryCard {
  title: string;
  value: number | string;
  subtitle?: string;
  hint?: string;
}

interface SummaryCardsProps {
  cards: SummaryCard[];
}

const gradientVariants = [
  'from-brand-accent/40 via-brand-accent/10 to-transparent',
  'from-emerald-400/40 via-emerald-300/10 to-transparent',
  'from-sky-400/40 via-sky-300/10 to-transparent',
  'from-pink-400/40 via-pink-300/10 to-transparent',
];

const SummaryCards = ({ cards }: SummaryCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className="glass-panel rounded-2xl p-5 border border-slate-100 card-glow relative overflow-hidden group transition hover:-translate-y-1"
        >
          <div
            className={`absolute inset-0 opacity-80 bg-gradient-to-br ${gradientVariants[index % gradientVariants.length]}`}
          />
          <div className="relative z-10 space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              {card.title}
            </p>
            <p className="text-4xl font-semibold text-slate-900">{card.value}</p>
            {card.subtitle && (
              <p className="text-xs text-slate-500">{card.subtitle}</p>
            )}
            {card.hint && <span className="chip bg-brand-accent/10 text-brand-accent">{card.hint}</span>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
