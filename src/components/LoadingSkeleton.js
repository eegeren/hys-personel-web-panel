import { jsx as _jsx } from "react/jsx-runtime";
const LoadingSkeleton = ({ lines = 3 }) => {
    return (_jsx("div", { className: "space-y-2 animate-pulse", children: Array.from({ length: lines }).map((_, idx) => (_jsx("div", { className: "h-4 bg-white/10 rounded" }, idx))) }));
};
export default LoadingSkeleton;
