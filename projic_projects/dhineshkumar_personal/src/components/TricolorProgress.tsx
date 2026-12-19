import { motion, useScroll, useSpring } from "framer-motion";

export function TricolorProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="tricolor-bar fixed left-0 right-0 top-0 z-50 h-[3px] origin-left"
      style={{ scaleX }}
    />
  );
}
