"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ progress }: { progress: MotionValue<number> }) {
  // Section 1: 0% to 20%
  const opacity1 = useTransform(progress, [0, 0.15], [1, 0]);
  const y1 = useTransform(progress, [0, 0.2], [0, -100]);

  // Section 2: 30% to 50%
  const opacity2 = useTransform(progress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.2, 0.3, 0.55], [100, 0, -100]);

  // Section 3: 60% to 80%
  const opacity3 = useTransform(progress, [0.5, 0.6, 0.75, 0.85], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.5, 0.6, 0.85], [100, 0, -100]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none w-full h-full">
      
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-white">
          Yash Rajput.
        </h1>
        <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide uppercase text-sm font-mono">
          Computer Science Student
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col items-start justify-center p-8 md:p-24"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white max-w-xl">
          Passionate about <span className="text-white/60 italic">building.</span>
        </h2>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col items-end justify-center p-8 md:p-24 text-right"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white max-w-xl">
          Delivering <span className="text-white/60">value</span> through code.
        </h2>
      </motion.div>

    </div>
  );
}
