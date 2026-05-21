interface SpinningStarProps {
  size?: number;
  className?: string;
}

export function SpinningStar({ size = 32, className = "" }: SpinningStarProps) {
  const id = "star-grad";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`animate-spin-slow drop-shadow-[0_0_8px_var(--user-accent)] ${className}`}
      aria-label="RealNet Work Flow logo"
      role="img"
    >
      <defs>
        <linearGradient
          id={id}
          x1="0"
          y1="0"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--user-accent)" />
          <stop offset="100%" stopColor="var(--user-accent-secondary)" />
        </linearGradient>
      </defs>
      {/* 6-pointed star via two overlaid triangles */}
      <polygon
        points="16,2 19.5,12 30,12 21.5,18.5 24.5,29 16,23 7.5,29 10.5,18.5 2,12 12.5,12"
        fill={`url(#${id})`}
        opacity="0.95"
      />
    </svg>
  );
}
