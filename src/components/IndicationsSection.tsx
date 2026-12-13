import React, {useRef} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import {Plus, Smile} from 'lucide-react';
import {ALL_ON_4_INDICATIONS} from '../data/clinicData';

interface IndicationsSectionProps {
  onOpenBooking: (presetTopic?: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const IndicationsSection: React.FC<IndicationsSectionProps> = ({onOpenBooking}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const watermarkY = useTransform(scrollYProgress, [0, 1], [32, -24]);
  const watermarkScale = useTransform(scrollYProgress, [0, 1], [0.97, 1.03]);

  return (
    <section
      ref={sectionRef}
      id="indications"
      aria-labelledby="indications-heading"
      className="relative w-full overflow-hidden bg-[#F2F3F2] pt-14 pb-10 md:pt-20 md:pb-12"
    >
      {/* Split Header — Fade & Slide */}
      <motion.div
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.55, ease: EASE_OUT_EXPO}}
        className="px-5 md:px-14 flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10"
      >
        <h2
          id="indications-heading"
          className="text-[26px] sm:text-[32px] md:text-[38px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1D201E] max-w-[660px] [text-wrap:balance]"
        >
          When full-arch restoration
          <br className="hidden sm:block" /> is the optimal clinical choice
        </h2>

        <p className="text-[12px] md:text-[13px] leading-[1.45] text-[#7D827F] max-w-[330px] lg:text-right shrink-0">
          Designed for patients ready to leave removable dentures behind and regain a natural,
          confident smile.
        </p>
      </motion.div>

      {/* Staggered Indication Cards */}
      <div
        ref={scrollContainerRef}
        className="mt-8 md:mt-10 flex xl:grid xl:grid-cols-5 gap-3.5 md:gap-4 overflow-x-auto no-scrollbar px-5 md:px-14 pb-4 snap-x snap-mandatory"
      >
        {ALL_ON_4_INDICATIONS.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{opacity: 0, y: 22}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, delay: idx * 0.07, ease: EASE_OUT_EXPO}}
            whileHover={{y: -4, scale: 1.015}}
            whileTap={{scale: 0.99}}
            onClick={() => onOpenBooking(`All-on-4 Consultation: ${item.title}`)}
            className="snap-start shrink-0 w-[238px] sm:w-[252px] md:w-[260px] xl:w-auto min-h-[154px] rounded-[20px] bg-white p-5 md:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.025)] border border-black/[0.03] hover:border-[#BEEA57] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] transition-colors duration-200 flex flex-col justify-between cursor-pointer"
          >
            <h3 className="text-[14px] md:text-[15px] font-semibold leading-[1.25] text-[#1D201E]">
              {item.title}
            </h3>
            <p className="mt-3 text-[11.5px] leading-[1.42] text-[#828784]">{item.description}</p>
          </motion.article>
        ))}
      </div>

      {/* Signature Architectural All-on-4® Backdrop & Floating Dark Consultation Capsule */}
      <div className="relative mt-2 md:mt-4 px-5 md:px-14">
        {/* Embossed All-on-4® Display Motif with Scroll Parallax */}
        <motion.div
          style={{y: watermarkY, scale: watermarkScale}}
          aria-hidden="true"
          className="select-none pointer-events-none text-center font-bold tracking-[-0.04em] text-white/85 leading-[0.82] text-[72px] sm:text-[128px] md:text-[185px] lg:text-[220px] pt-2 pb-8 md:pb-4"
        >
          All-on-4<sup className="text-[0.36em] align-super font-semibold ml-1">®</sup>
        </motion.div>

        {/* Desktop Floating Dark Capsule — Spring Scale Reveal */}
        <motion.div
          initial={{opacity: 0, y: 24, scale: 0.94}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{type: 'spring', stiffness: 280, damping: 24}}
          className="hidden md:flex justify-center relative z-20 -mt-20 pb-2"
        >
          <div className="inline-flex items-center gap-5 rounded-full bg-[#222522] p-2 pl-4 shadow-[0_14px_38px_rgba(0,0,0,0.22)] border border-white/10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                <Smile className="h-5 w-5 text-[#BEEA57]" />
              </span>
              <span className="text-[12px] leading-[1.35] text-white/90 pr-2">
                Find out if the All-on-4
                <br />
                protocol is right for you
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{scale: 1.03}}
              whileTap={{scale: 0.97}}
              onClick={() => onOpenBooking('All-on-4 Full-Arch Consultation')}
              className="inline-flex items-center gap-3 rounded-full bg-[#BEEA57] hover:bg-[#b2e244] px-6 py-3.5 text-[13px] font-medium text-[#1D201E] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Get a Consultation</span>
              <Plus className="h-3.5 w-3.5 text-[#1D201E]" />
            </motion.button>
          </div>
        </motion.div>

        {/* Mobile Floating Dark Rounded Card */}
        <motion.div
          initial={{opacity: 0, y: 20, scale: 0.96}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.5, ease: EASE_OUT_EXPO}}
          className="md:hidden relative z-20 -mt-8 rounded-[24px] bg-[#222522] p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.2)]"
        >
          <div className="flex items-center gap-3 px-1 pb-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Smile className="h-4 w-4 text-[#BEEA57]" />
            </span>
            <span className="text-[12px] leading-[1.35] text-white/90">
              Find out if the All-on-4
              <br />
              protocol is right for you
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking('All-on-4 Full-Arch Consultation')}
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#BEEA57] hover:bg-[#b2e244] active:scale-[0.98] px-5 py-3.5 text-[13px] font-medium text-[#1D201E] transition-all duration-200 cursor-pointer"
          >
            <span>Get a Consultation</span>
            <Plus className="h-3.5 w-3.5 text-[#1D201E]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
