import { motion } from "framer-motion";

interface LotusWatermarkProps {
  className?: string;
  animate?: boolean;
}

/**
 * Abstract, minimalist lotus-inspired geometric line art
 * for subtle editorial elegance across the light BJP-inspired canvas.
 */
export function LotusWatermark({
  className = "h-72 w-72 text-saffron/15",
  animate = false,
}: LotusWatermarkProps) {
  const svg = (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
      <circle cx="120" cy="120" r="82" stroke="currentColor" strokeWidth="0.9" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 26C136 52 138 82 120 112C102 82 104 52 120 26Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M120 58C128 74 128 92 120 108C112 92 112 74 120 58Z"
            fill="currentColor"
            fillOpacity="0.08"
          />
        </g>
      ))}
      <circle cx="120" cy="120" r="16" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="120" cy="120" r="6" fill="currentColor" fillOpacity="0.35" />
    </svg>
  );

  if (!animate) return svg;

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      className="pointer-events-none select-none"
    >
      {svg}
    </motion.div>
  );
}
