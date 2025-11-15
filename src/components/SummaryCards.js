import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const SummaryCards = ({ cards }) => {
    return (_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4", children: cards.map((card) => (_jsxs("div", { className: "bg-brand-card rounded-2xl p-5 border border-white/5 card-glow", children: [_jsx("p", { className: "text-sm uppercase tracking-wide text-white/50", children: card.title }), _jsx("p", { className: "text-3xl font-semibold mt-3 text-white", children: card.value }), card.subtitle && (_jsx("p", { className: "text-xs text-white/60 mt-1", children: card.subtitle })), card.hint && _jsx("p", { className: "text-xs text-brand-accent mt-2", children: card.hint })] }, card.title))) }));
};
export default SummaryCards;
