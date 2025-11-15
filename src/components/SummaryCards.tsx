interface SummaryCard {
  title: string;
  value: number | string;
  subtitle?: string;
  hint?: string;
}

interface SummaryCardsProps {
  cards: SummaryCard[];
}

const SummaryCards = ({ cards }: SummaryCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-brand-card rounded-2xl p-5 border border-white/5 card-glow"
        >
          <p className="text-sm uppercase tracking-wide text-white/50">{card.title}</p>
          <p className="text-3xl font-semibold mt-3 text-white">{card.value}</p>
          {card.subtitle && (
            <p className="text-xs text-white/60 mt-1">{card.subtitle}</p>
          )}
          {card.hint && <p className="text-xs text-brand-accent mt-2">{card.hint}</p>}
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
