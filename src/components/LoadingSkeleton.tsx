interface LoadingSkeletonProps {
  lines?: number;
}

const LoadingSkeleton = ({ lines = 3 }: LoadingSkeletonProps) => {
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: lines }).map((_, idx) => (
        <div key={idx} className="h-4 bg-slate-100 rounded" />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
