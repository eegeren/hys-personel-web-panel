import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, } from 'recharts';
const StoreChart = ({ data }) => {
    return (_jsxs("div", { className: "bg-brand-card border border-white/5 rounded-2xl p-4 h-96", children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Ma\u011Faza Bazl\u0131 Giri\u015Fler" }), _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(BarChart, { data: data, barCategoryGap: 20, children: [_jsx("defs", { children: _jsxs("linearGradient", { id: "barColor", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: "#ff9a45" }), _jsx("stop", { offset: "100%", stopColor: "#ff7a18" })] }) }), _jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#ffffff10" }), _jsx(XAxis, { dataKey: "name", stroke: "#ffffff60" }), _jsx(YAxis, { stroke: "#ffffff60", allowDecimals: false }), _jsx(Tooltip, { contentStyle: {
                                backgroundColor: '#1a1a1f',
                                borderRadius: '12px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: '#fff',
                            } }), _jsx(Bar, { dataKey: "value", fill: "url(#barColor)", radius: [8, 8, 0, 0] })] }) })] }));
};
export default StoreChart;
