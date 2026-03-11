import { motion } from "framer-motion";

interface CurtainProps {
  isOpen: boolean;
}

export default function Curtain({ isOpen }: CurtainProps) {
  // SVG Path constants for animation
  // Closed state: Full rectangles
  const leftClosedPath = "M 0 0 L 100 0 L 100 100 L 0 100 Z";
  const rightClosedPath = "M 0 0 L 100 0 L 100 100 L 0 100 Z";

  // Open state: Cinched/Draped paths
  // Left: Cinched at x=10, y=60
  const leftOpenPath = "M 0 0 L 100 0 Q 30 20 10 60 Q 30 80 100 100 L 0 100 Z";
  // Right: Cinched at x=90, y=60 (mirrored)
  const rightOpenPath = "M 100 0 L 0 0 Q 70 20 90 60 Q 70 80 0 100 L 100 100 Z";

  const transition = { duration: 2, ease: [0.4, 0, 0.2, 1] as const };

  return (
    <div className="absolute inset-0 z-[100] pointer-events-none flex overflow-hidden translate-y-[-2px]">
      {/* Left Curtain */}
      <div className="w-1/2 h-full relative overflow-visible">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full drop-shadow-[15px_0_30px_rgba(0,0,0,0.6)]"
        >
          <defs>
            <linearGradient id="velvet-left" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-velvet-dark)" />
              <stop offset="50%" stopColor="var(--color-velvet)" />
              <stop offset="100%" stopColor="var(--color-velvet-dark)" />
            </linearGradient>
            <pattern
              id="folds-left"
              x="0"
              y="0"
              width="20"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <rect width="10" height="100" fill="rgba(0,0,0,0.1)" />
              <rect
                x="10"
                width="10"
                height="100"
                fill="rgba(255,255,255,0.03)"
              />
            </pattern>
          </defs>
          <motion.path
            initial={false}
            animate={{ d: isOpen ? leftOpenPath : leftClosedPath }}
            transition={transition}
            fill="url(#velvet-left)"
          />
          <motion.path
            initial={false}
            animate={{ d: isOpen ? leftOpenPath : leftClosedPath }}
            transition={transition}
            fill="url(#folds-left)"
            style={{ mixBlendMode: "overlay" }}
          />
        </svg>

        {/* Tie-back Cord */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, scaleX: isOpen ? 1 : 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute left-[-5px] top-[60%] w-[25%] h-2 bg-gold shadow-[0_2px_10px_rgba(0,0,0,0.5)] rounded-full origin-left"
        />
      </div>

      {/* Right Curtain */}
      <div className="w-1/2 h-full relative overflow-visible">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full drop-shadow-[-15px_0_30px_rgba(0,0,0,0.6)]"
        >
          <defs>
            <linearGradient id="velvet-right" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="var(--color-velvet-dark)" />
              <stop offset="50%" stopColor="var(--color-velvet)" />
              <stop offset="100%" stopColor="var(--color-velvet-dark)" />
            </linearGradient>
            <pattern
              id="folds-right"
              x="0"
              y="0"
              width="20"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <rect width="10" height="100" fill="rgba(0,0,0,0.1)" />
              <rect
                x="10"
                width="10"
                height="100"
                fill="rgba(255,255,255,0.03)"
              />
            </pattern>
          </defs>
          <motion.path
            initial={false}
            animate={{ d: isOpen ? rightOpenPath : rightClosedPath }}
            transition={transition}
            fill="url(#velvet-right)"
          />
          <motion.path
            initial={false}
            animate={{ d: isOpen ? rightOpenPath : rightClosedPath }}
            transition={transition}
            fill="url(#folds-right)"
            style={{ mixBlendMode: "overlay" }}
          />
        </svg>

        {/* Tie-back Cord */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, scaleX: isOpen ? 1 : 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute right-[-5px] top-[60%] w-[25%] h-2 bg-gold shadow-[0_2px_10px_rgba(0,0,0,0.5)] rounded-full origin-right"
        />
      </div>

      {/* Rod at the top */}
      <div className="absolute top-0 inset-x-0 h-4 bg-linear-to-b from-amber-500 via-yellow-600 to-amber-800 shadow-lg z-101" />
    </div>
  );
}
