import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import { Check, X } from 'lucide-react';

interface SwipeFeedbackProps {
  x: MotionValue<number>;
}

export function SwipeFeedback({ x }: SwipeFeedbackProps) {
  // Right swipe -> INVITE (violet/cyan glow, per design system accent)
  const inviteOpacity = useTransform(x, [20, 100], [0, 1]);
  const inviteScale = useTransform(x, [20, 100], [0.8, 1.05]);
  const inviteRotate = useTransform(x, [0, 150], [-10, -15]);

  // Left swipe -> PASS (elegant, muted dismissal)
  const passOpacity = useTransform(x, [-20, -100], [0, 1]);
  const passScale = useTransform(x, [-20, -100], [0.8, 1.05]);
  const passRotate = useTransform(x, [0, -150], [10, 15]);

  return (
    <>
      {/* INVITE STAMP (Appears on drag right) */}
      <motion.div
        style={{ opacity: inviteOpacity, scale: inviteScale, rotate: inviteRotate }}
        className="pointer-events-none absolute top-8 left-8 z-30 px-5 py-2 rounded-2xl border-2 border-violet-400 bg-white/90 backdrop-blur-md text-violet-700 font-extrabold tracking-widest text-2xl uppercase shadow-[0_0_34px_rgba(124,58,237,0.45)] flex items-center gap-2"
      >
        <Check className="w-7 h-7 stroke-[3] text-cyan-600" />
        INVITE
      </motion.div>

      {/* PASS STAMP (Appears on drag left) */}
      <motion.div
        style={{ opacity: passOpacity, scale: passScale, rotate: passRotate }}
        className="pointer-events-none absolute top-8 right-8 z-30 px-5 py-2 rounded-2xl border-2 border-rose-300 bg-white/90 backdrop-blur-md text-rose-500 font-extrabold tracking-widest text-2xl uppercase shadow-[0_0_24px_rgba(244,63,94,0.25)] flex items-center gap-2"
      >
        <X className="w-7 h-7 stroke-[3]" />
        PASS
      </motion.div>
    </>
  );
}
