interface SpinnerProps {
  size?: number;
}

export default function Spinner({
  size = 32,
}: SpinnerProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
      }}
      className="animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"
    />
  );
}