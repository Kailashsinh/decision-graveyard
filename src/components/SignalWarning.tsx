interface SignalWarningProps {
  matchingSignals: string[];
}

const SignalWarning = ({ matchingSignals }: SignalWarningProps) => {
  if (matchingSignals.length === 0) return null;

  return (
    <div className="warning-box animate-fade-in">
      <p className="text-foreground text-sm mb-2">
        This signal has appeared in past regretted decisions.
      </p>
      <p className="text-muted-foreground text-sm">
        You are not forced to change anything.
        <br />
        Just be aware.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {matchingSignals.map((signal) => (
          <span key={signal} className="text-xs text-regret">
            • {signal}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SignalWarning;
