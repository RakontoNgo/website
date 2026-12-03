'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

export default function EditorialHover({ active, title }: { active: boolean; title: string }) {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center lg:flex">
      <motion.div initial={false} animate={{ opacity: active ? 0.8 : 0 }} transition={{ duration: reduced ? 0 : 1 }} className="absolute inset-0 bg-background" />
      <motion.div initial={false} animate={active ? { rotate: [90, 90, 0, 0], width: ['50%', '50%', '50%', '100%'], height: ['50%', '50%', '50%', '100%'], opacity: [0, 1, 1, 1] } : { rotate: 90, width: '50%', height: '50%', opacity: 0 }} transition={{ duration: reduced ? 0 : 1 }} className="absolute flex items-center justify-center">
        <Image src="/patternTL3.svg" alt="" width={60} height={60} className="absolute left-0 top-0 h-auto w-[15%] max-w-[60px]" />
        <Image src="/patternTR3.svg" alt="" width={60} height={60} className="absolute right-0 top-0 h-auto w-[15%] max-w-[60px]" />
        <Image src="/patternBL3.svg" alt="" width={60} height={60} className="absolute bottom-0 left-0 h-auto w-[15%] max-w-[60px]" />
        <Image src="/patternBR3.svg" alt="" width={60} height={60} className="absolute bottom-0 right-0 h-auto w-[15%] max-w-[60px]" />
      </motion.div>
      <motion.span initial={false} animate={{ opacity: active ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.3, delay: active && !reduced ? 0.85 : 0 }} className="relative z-10 px-[12%] text-center font-francoisOne text-2xl uppercase leading-tight text-primary xl:text-3xl">{title}</motion.span>
    </div>
  );
}
