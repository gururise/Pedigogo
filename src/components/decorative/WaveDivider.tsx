interface WaveDividerProps {
  flip?: boolean;
  className?: string;
  color?: string;
}

export default function WaveDivider({ flip = false, className = '', color = '#FDF8F0' }: WaveDividerProps) {
  return (
    <div className={`relative w-full overflow-hidden ${flip ? 'rotate-180' : ''} ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 60C240 20 480 100 720 60C960 20 1200 80 1440 50V120H0V60Z"
          fill={color}
        />
        <path
          d="M0 80C200 50 400 110 600 70C800 30 1000 90 1200 60C1300 45 1400 55 1440 50V120H0V80Z"
          fill={color}
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
