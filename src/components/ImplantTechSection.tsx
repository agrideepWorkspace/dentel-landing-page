import React, {useRef, useState} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import {Plus} from 'lucide-react';
import {IMPLANT_METHODS, ImplantMethod, JAW_3D_MODEL_URL} from '../data/clinicData';

interface ImplantTechSectionProps {
  onSelectMethod: (method: ImplantMethod) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ImplantTechSection: React.FC<ImplantTechSectionProps> = ({onSelectMethod}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const jawScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.93, 1.03, 0.98]);
  const jawY = useTransform(scrollYProgress, [0, 1], [26, -24]);
  const ringsScale = useTransform(scrollYProgress, [0, 1], [0.94, 1.06]);

  const topLeft = IMPLANT_METHODS.find((m) => m.position === 'top-left')!;
  const topRight = IMPLANT_METHODS.find((m) => m.position === 'top-right')!;
  const bottomLeft = IMPLANT_METHODS.find((m) => m.position === 'bottom-left')!;
  const bottomRight = IMPLANT_METHODS.find((m) => m.position === 'bottom-right')!;

  const renderCallout = (method: ImplantMethod, index: number, compact = false) => {
    const isHovered = hoveredId === method.id;
    return (
      <motion.div
        initial={{opacity: 0, y: 18}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.2}}
        transition={{duration: 0.5, delay: index * 0.08, ease: EASE_OUT_EXPO}}
        whileHover={{y: -2}}
        onMouseEnter={() => setHoveredId(method.id)}
        onMouseLeave={() => setHoveredId(null)}
        onClick={() => onSelectMethod(method)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectMethod(method);
          }
        }}
        className={`relative group cursor-pointer rounded-2xl ${
          compact ? 'p-2' : 'p-3.5 -m-3.5'
        }`}
      >
        {/* Shared layoutId Morphing Highlight Pill */}
        {!compact && isHovered && (
          <motion.div
            layoutId="implantMethodHoverBg"
            transition={{type: 'spring', stiffness: 350, damping: 30}}
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl bg-[#F4F7F1] -z-10"
          />
        )}

        <div className="flex items-start gap-2">
          {/* Dark bullseye dot icon matching reference */}
          <motion.span
            animate={{scale: isHovered ? 1.2 : 1}}
            transition={{type: 'spring', stiffness: 400, damping: 22}}
            className={`mt-1.5 flex h-3 w-3 shrink-0 items-center justify-center rounded-full border transition-colors ${
              isHovered
                ? 'border-[#7BB828] bg-[#BEEA57]'
                : 'border-[#1D201E] bg-[#1D201E]'
            }`}
          >
            <span className="h-1 w-1 rounded-full bg-white" />
          </motion.span>

          <div>
            <h3 className="text-[13px] md:text-[14px] font-semibold leading-snug text-[#1D201E] group-hover:text-[#0F1210]">
              {method.title}
            </h3>
            <p className="mt-1.5 hidden md:block text-[11px] leading-[1.45] text-[#8A8F8C] max-w-[235px]">
              {method.shortDescription}
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#1D201E] group-hover:text-[#5F9718] transition-colors">
              <span>Learn more</span>
              <Plus className="h-3 w-3 text-[#7D827F] group-hover:text-[#5F9718] transition-transform duration-200 group-hover:rotate-90" />
            </span>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="technologies"
      aria-labelledby="technologies-heading"
      className="relative w-full overflow-hidden bg-white px-5 py-14 md:px-14 md:py-20"
    >
      {/* Concentric Subtle Orbital Rings with Scroll Expansion */}
      <motion.div
        style={{scale: ringsScale}}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        <div className="h-[340px] w-[340px] md:h-[480px] md:w-[480px] rounded-full border border-[#F0F2F0]" />
        <div className="absolute h-[490px] w-[490px] md:h-[680px] md:w-[680px] rounded-full border border-[#F3F4F3]" />
        <div className="absolute h-[640px] w-[640px] md:h-[880px] md:w-[880px] rounded-full border border-[#F6F7F6]" />
      </motion.div>

      {/* Section Title Top-Left — Fade & Slide */}
      <motion.div
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.55, ease: EASE_OUT_EXPO}}
        className="relative z-10 max-w-xl"
      >
        <div className="inline-block rounded-full bg-[#EFEFEF] px-3.5 py-1 text-[11px] font-medium text-[#6B706D] mb-4">
          Technologies
        </div>
        <h2
          id="technologies-heading"
          className="text-[28px] sm:text-[34px] md:text-[40px] font-medium leading-[1.1] tracking-[-0.025em] text-[#1D201E] [text-wrap:balance]"
        >
          Implant protocols for <span className="text-[#C2C6C4]">every</span>
          <br />
          clinical case
        </h2>
      </motion.div>

      {/* Desktop Orbital Layout */}
      <div className="relative z-10 hidden md:block mt-4 min-h-[540px]">
        {/* Top-Right Callout */}
        <div className="absolute right-[6%] top-2 z-20 max-w-[265px]">
          {renderCallout(topRight, 1)}
        </div>

        {/* Top-Left Callout */}
        <div className="absolute left-[4%] top-[105px] z-20 max-w-[265px]">
          {renderCallout(topLeft, 0)}
        </div>

        {/* Center 3D Anatomical Jaw Model — Scroll Parallax & Zoom */}
        <div className="mx-auto flex items-center justify-center pt-16 pb-12">
          <motion.div
            style={{y: jawY, scale: jawScale}}
            className="relative w-full max-w-[470px]"
          >
            {/* Ambient Lime Glow Underneath */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[78%] w-[88%] rounded-full bg-[radial-gradient(circle,rgba(190,234,87,0.42)_0%,rgba(190,234,87,0.14)_48%,rgba(255,255,255,0)_74%)] blur-xl"
            />
            <motion.img
              src={JAW_3D_MODEL_URL}
              alt="3D anatomical jaw model showing dental implant, abutment, and ceramic crown placement"
              referrerPolicy="no-referrer"
              whileHover={{scale: 1.03}}
              transition={{duration: 0.4, ease: EASE_OUT_EXPO}}
              className="relative z-10 w-full h-auto object-contain mix-blend-multiply select-none"
            />
          </motion.div>
        </div>

        {/* Bottom-Right Callout */}
        <div className="absolute right-[2%] bottom-[105px] z-20 max-w-[265px]">
          {renderCallout(bottomRight, 3)}
        </div>

        {/* Bottom-Left Callout */}
        <div className="absolute left-[10%] bottom-4 z-20 max-w-[265px]">
          {renderCallout(bottomLeft, 2)}
        </div>
      </div>

      {/* Mobile Layout Matching Reference Right Strip */}
      <div className="relative z-10 md:hidden mt-8">
        <div className="grid grid-cols-2 gap-3 mb-2">
          <div>{renderCallout(topLeft, 0, true)}</div>
          <div className="mt-4">{renderCallout(topRight, 1, true)}</div>
        </div>

        <motion.div style={{scale: jawScale}} className="relative mx-auto my-2 max-w-[300px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80%] w-[90%] rounded-full bg-[radial-gradient(circle,rgba(190,234,87,0.45)_0%,rgba(190,234,87,0.12)_55%,rgba(255,255,255,0)_75%)] blur-lg"
          />
          <img
            src={JAW_3D_MODEL_URL}
            alt="3D anatomical jaw model with dental implant restoration"
            referrerPolicy="no-referrer"
            className="relative z-10 w-full h-auto object-contain mix-blend-multiply"
          />
        </motion.div>

        <div className="grid grid-cols-2 gap-3 mt-2">
          <div>{renderCallout(bottomLeft, 2, true)}</div>
          <div className="mt-6">{renderCallout(bottomRight, 3, true)}</div>
        </div>
      </div>
    </section>
  );
};
