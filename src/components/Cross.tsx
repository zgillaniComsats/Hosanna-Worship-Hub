type CrossProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
  glow?: boolean;
};

export function Cross({ size = 24, className = "", strokeWidth = 1.25, glow = false }: CrossProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={`${glow ? "glow-cross" : ""} ${className}`}
      aria-hidden="true"
    >
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="5" y1="8" x2="19" y2="8" />
    </svg>
  );
}
