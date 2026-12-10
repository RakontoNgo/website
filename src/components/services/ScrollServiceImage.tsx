'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface Props {
  src: string;
  alt: string;
}

export default function ScrollServiceImage({ src, alt }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.04, 1.08]);
  const y = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);

  return (
    <div ref={ref} className="relative aspect-[4/5] md:aspect-[5/6] overflow-hidden bg-primary/10">
      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { scale, y }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          quality={90}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
    </div>
  );
}
