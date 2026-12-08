'use client';

import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

const placements = [
  { position: 'left-[43%] top-[2%] w-[36%] h-[47%]', mobile: 'left-[39%] top-[4%] w-[58%] h-[38%]', angle: -7, depth: 1.3 },
  { position: 'right-[1%] top-[29%] w-[28%] h-[55%]', mobile: 'right-0 top-[48%] w-[45%] h-[43%]', angle: 8, depth: 2 },
  { position: 'left-[4%] bottom-[3%] w-[23%] h-[35%]', mobile: 'left-[2%] bottom-[2%] w-[43%] h-[32%]', angle: -5, depth: 0.8 },
  { position: 'left-[48%] bottom-[1%] w-[25%] h-[32%]', mobile: 'hidden', angle: 5, depth: 2.6 },
];

function FloatingPhoto({ src, index, px, py }: { src: string; index: number; px: ReturnType<typeof useSpring>; py: ReturnType<typeof useSpring> }) {
  const item = placements[index];
  const reduced = useReducedMotion();
  const x = useTransform(px, value => value * 34 * item.depth);
  const y = useTransform(py, value => value * 24 * item.depth);
  const rotateY = useTransform(px, value => value * 11 * item.depth);
  const rotateX = useTransform(py, value => -value * 8 * item.depth);
  return <motion.div className={`absolute hidden lg:block ${item.position}`} style={{ x: reduced ? 0 : x, y: reduced ? 0 : y, rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, rotateZ: item.angle, transformStyle: 'preserve-3d' }}>
    <motion.div className="relative h-full w-full shadow-xl" whileHover={reduced ? undefined : { scale: 1.09, rotateZ: -item.angle, z: 65 }} transition={{type:'spring',stiffness:130,damping:18}}>
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 36vw, 60vw" className="object-cover"/>
    </motion.div>
  </motion.div>;
}

export default function HeroCollage({ photos, headline, subtitle }: { photos: string[]; headline: string[]; subtitle: string }) {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 65, damping: 22 });
  const py = useSpring(rawY, { stiffness: 65, damping: 22 });
  const textX = useTransform(px, value => -value * 24);
  const textY = useTransform(py, value => -value * 16);
  const textTilt = useTransform(px, value => value * -4);
  const reset = () => { rawX.set(0); rawY.set(0); };
  return <div className="relative" style={{perspective:1200}} onPointerMove={event => {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(Math.max(-1,Math.min(1,2*(event.clientX-rect.left)/rect.width-1)));
    rawY.set(Math.max(-1,Math.min(1,2*(event.clientY-rect.top)/rect.height-1)));
  }} onPointerLeave={reset}>
    <div className="relative min-h-[420px] lg:min-h-[clamp(480px,46vw,720px)]">
      {photos.slice(0,4).map((src,index)=><FloatingPhoto key={src} src={src} index={index} px={px} py={py}/>)}
      <motion.h1 style={{x:reduced?0:textX,y:reduced?0:textY,rotateY:reduced?0:textTilt}} className="pointer-events-none relative z-10 flex min-h-[280px] flex-col justify-center font-francoisOne text-[clamp(2.8rem,8.5vw,9rem)] font-bold leading-[0.94] tracking-[-0.045em] lg:min-h-[clamp(480px,46vw,720px)]">
        {headline.map((line,index)=><motion.span key={line} className="pointer-events-auto block w-fit" whileHover={reduced?undefined:{x:12,scale:1.025,color:'#febe10'}} transition={{type:'spring',stiffness:150,damping:20}} style={{marginLeft:index===1?'8%':index===2?'3%':0,textShadow:'0 2px 12px rgba(24,79,57,.65)'}}>{line}{index===headline.length-1&&!line.endsWith('.')&&<span className="text-tertiary">.</span>}</motion.span>)}
      </motion.h1>
      <div className="relative -mt-8 h-[270px] lg:hidden">
        {photos.slice(0,3).map((src,index)=><div key={src} className={`absolute ${placements[index].mobile}`} style={{transform:`rotate(${placements[index].angle}deg)`}}><Image src={src} alt="" fill sizes="60vw" className="object-cover"/></div>)}
      </div>
    </div>
    <p className="relative z-20 mt-5 max-w-xl text-lg font-bold md:text-2xl">{subtitle}</p>
  </div>;
}
