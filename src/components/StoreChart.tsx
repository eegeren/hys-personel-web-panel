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
    <div className="bg-brand-card border border-white/5 rounded-2xl p-4 h-96">
      <h3 className="text-lg font-semibold mb-4">Mağaza Bazlı Girişler</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap={20}>
          <defs>
            <linearGradient id="barColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff9a45" />
              <stop offset="100%" stopColor="#ff7a18" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
          <XAxis dataKey="name" stroke="#ffffff60" />
          <YAxis stroke="#ffffff60" allowDecimals={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a1f',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
            }}
          />
          <Bar dataKey="value" fill="url(#barColor)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StoreChart;
