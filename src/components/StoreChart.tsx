import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface StoreChartProps {
  data: Array<{ name: string; value: number }>;
}

const StoreChart = ({ data }: StoreChartProps) => {
  return (
    <div className="glass-panel border border-slate-100 rounded-2xl p-6 h-96 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-transparent opacity-70 pointer-events-none" />
      <div className="relative z-10 h-full">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Mağaza Bazlı Girişler</h3>
          <span className="chip bg-slate-100 text-slate-600">{data.length} mağaza</span>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap={18}>
            <defs>
              <linearGradient id="barColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffb347" />
                <stop offset="100%" stopColor="#ff7a18" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5f540" />
            <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
            <YAxis stroke="#94a3b8" allowDecimals={false} tick={{ fill: '#94a3b8' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255,255,255,0.95)',
                borderRadius: '14px',
                border: '1px solid rgba(148,163,184,0.25)',
                color: '#0f172a',
                boxShadow: '0 15px 30px rgba(15,23,42,0.1)',
              }}
            />
            <Bar dataKey="value" fill="url(#barColor)" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StoreChart;
