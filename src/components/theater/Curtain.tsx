import { motion, Variants } from "framer-motion";

interface CurtainProps {
  isOpen: boolean;
}

export default function Curtain({ isOpen }: CurtainProps) {
  // Animation settings for gathering effect
  const panelVariants: Variants = {
    openLeft: {
      x: "-100%",
      skewY: 2,
      transition: { duration: 1.8, ease: [0.4, 0, 0.2, 1] },
    },
    closedLeft: {
      x: "0%",
      skewY: 0,
      transition: { duration: 1.5, ease: [0.4, 0, 0.2, 1] },
    },
    openRight: {
      x: "100%",
      skewY: -2,
      transition: { duration: 1.8, ease: [0.4, 0, 0.2, 1] },
    },
    closedRight: {
      x: "0%",
      skewY: 0,
      transition: { duration: 1.5, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <div className="absolute inset-0 z-[100] pointer-events-none flex overflow-hidden">
      {/* Left Curtain */}
      <motion.div
        variants={panelVariants}
        initial="closedLeft"
        animate={isOpen ? "openLeft" : "closedLeft"}
        className="w-1/2 h-full bg-linear-to-r from-velvet-dark via-velvet to-velvet-dark relative border-r border-velvet-dark/50 shadow-[15px_0_40px_rgba(0,0,0,0.8)]"
      >
        {/* Fabric Folds Effect - Linear shadow/highlight for depth */}
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[repeating-linear-gradient(90deg,transparent,rgba(0,0,0,0.4)_5%,rgba(255,255,255,0.05)_10%,transparent_15%)]" />

        {/* Fine Creases - Distant noise for texture */}
        <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

        {/* Bottom Gold Trim */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gold shadow-[0_-5px_15px_rgba(255,215,0,0.3)] opacity-50" />
      </motion.div>

      {/* Right Curtain */}
      <motion.div
        variants={panelVariants}
        initial="closedRight"
        animate={isOpen ? "openRight" : "closedRight"}
        className="w-1/2 h-full bg-linear-to-l from-velvet-dark via-velvet to-velvet-dark relative border-l border-velvet-dark/50 shadow-[-15px_0_40px_rgba(0,0,0,0.8)]"
      >
        {/* Fabric Folds Effect - Linear shadow/highlight for depth */}
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[repeating-linear-gradient(-90deg,transparent,rgba(0,0,0,0.4)_5%,rgba(255,255,255,0.05)_10%,transparent_15%)]" />

        {/* Fine Creases - Distant noise for texture */}
        <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

        {/* Bottom Gold Trim */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gold shadow-[0_-5px_15px_rgba(255,215,0,0.3)] opacity-50" />
      </motion.div>
    </div>
  );
}
