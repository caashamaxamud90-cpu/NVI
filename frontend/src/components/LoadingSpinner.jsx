const LoadingSpinner = ({ label = 'Waa la rarayaa...' }) => (
  <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3">
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-nvi-blue/20 border-t-nvi-blue" />
    <p className="text-sm text-nvi-muted">{label}</p>
  </div>
);

export default LoadingSpinner;
