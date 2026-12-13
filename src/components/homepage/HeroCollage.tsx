'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

const inks = ['#febe10', '#91c98c', '#dd6d48', '#fffff8'];
type Point = { x: number; y: number; time: number; ink: string; start: boolean };

function OrbitPhoto({ src, angle, phase }: { src: string; angle: number; phase: ReturnType<typeof useMotionValue<number>> }) {
  const reduced = useReducedMotion();
  const left = useTransform(phase, value => `${50 + Math.cos(angle + value) * 40 - Math.sin(angle + value) * 5}%`);
  const top = useTransform(phase, value => `${50 + Math.sin(angle + value) * 33 + Math.cos(angle + value) * 13}%`);
  const depth = useTransform(phase, value => Math.sin(angle + value));
  const scale = useTransform(depth, value => 0.78 + (value + 1) * 0.22);
  const rotateY = useTransform(phase, value => Math.cos(angle + value) * -32);
  const rotateZ = useTransform(phase, value => Math.sin(angle * 2 + value * 2) * 9 + Math.cos(angle * 3) * 4);
  const rotateX = useTransform(phase, value => Math.sin(angle + value) * 12);
  const zIndex = useTransform(depth, value => value > 0.45 ? 30 + Math.round(value * 10) : 2 + Math.round((value + 1) * 5));
  return <motion.div className="absolute hidden h-[17%] w-[11%] lg:block" style={{left,top,x:'-50%',y:'-50%',scale,rotateY,rotateZ,rotateX,zIndex,transformPerspective:1000}}>
    <motion.div className="relative h-full w-full shadow-xl" initial={reduced ? false : {scale:0.18,rotateZ:-24,z:-160}} animate={{scale:1,rotateZ:0,z:0}} whileHover={reduced ? undefined : {scale:1.15,rotateY:0}} transition={{type:'spring',stiffness:85,damping:19,delay:reduced ? 0 : (angle+0.35)*0.12}}>
      <Image src={src} alt="" fill sizes="14vw" className="object-cover"/>
    </motion.div>
  </motion.div>;
}

export default function HeroCollage({ photos, headline }: { photos: string[]; headline: string[] }) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const points = useRef<Point[]>([]);
  const last = useRef(0);
  const wakeCanvas = useRef<() => void>(() => {});
  const raw = useMotionValue(0);
  const pointer = useSpring(raw,{stiffness:35,damping:18});
  const orbit = useMotionValue(0);
  const opening = useMotionValue(0);
  const entrance = useSpring(opening,{stiffness:38,damping:17});
  useEffect(() => {
    opening.set(reduced ? 0 : -1.4);
    const frame = requestAnimationFrame(() => opening.set(0));
    return () => cancelAnimationFrame(frame);
  }, [opening, reduced]);
  const phase = useTransform([pointer, orbit, entrance], values => Number(values[0]) + Number(values[1]) + Number(values[2]));
  useEffect(() => {
    if (reduced) return undefined;
    let frame = 0;
    let previous = 0;
    const tick = (now: number) => {
      if (previous && !document.hidden) orbit.set(orbit.get() + Math.min(now - previous, 50) * 2 * Math.PI / 85000);
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [orbit, reduced]);
  const textX = useTransform(pointer,value=>value * -18);
  const images = photos.slice(0,12);
  useEffect(()=>{
    const el = canvas.current;
    const host = root.current;
    if (!el || !host || reduced) return undefined;
    const ctx = el.getContext('2d');
    if (!ctx) return undefined;
    let frame = 0;
    let width = 0;
    let height = 0;
    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1,2);
      el.width = width*dpr;
      el.height = height*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      points.current = [];
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    const draw = (now:number) => {
      ctx.clearRect(0,0,width,height);
      points.current = points.current.filter(point=>now-point.time<1800);
      ctx.lineCap='round';
      ctx.lineJoin='round';
      points.current.forEach((point,index)=>{
        const prev=points.current[index-1];
        if (!prev || point.start) return;
        ctx.globalAlpha=Math.max(0,1-(now-point.time)/1800);
        ctx.strokeStyle=point.ink;
        ctx.lineWidth=2.5;
        ctx.beginPath();
        ctx.moveTo(prev.x,prev.y);
        ctx.lineTo(point.x,point.y);
        ctx.stroke();
      });
      ctx.globalAlpha=1;
      frame = points.current.length ? requestAnimationFrame(draw) : 0;
    };
    wakeCanvas.current = () => { if (!frame) frame = requestAnimationFrame(draw); };
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();wakeCanvas.current = () => {};};
  },[reduced]);
  return <div ref={root} className="relative isolate" onPointerMove={event=>{
    if(reduced || event.pointerType!=='mouse') return;
    const rect=event.currentTarget.getBoundingClientRect();
    const x=event.clientX-rect.left;
    const y=event.clientY-rect.top;
    raw.set((x/rect.width-0.5)*1.9);
    const now=performance.now();
    points.current.push({x,y,time:now,ink:inks[Math.floor(now/350)%inks.length],start:now-last.current>120});
    last.current=now;
    if(points.current.length>600) points.current.shift();
    wakeCanvas.current();
  }} onPointerLeave={()=>{raw.set(0);last.current=0;}}>
    <div className="relative min-h-[clamp(420px,125vw,600px)] lg:min-h-[clamp(440px,39vw,600px)]">
      <svg aria-hidden="true" viewBox="0 0 1200 650" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M92 170 Q108 144 119 166 T151 159" stroke="#febe10" strokeWidth="3"/>
        <path d="M1030 76 L1041 96 L1063 85 M1041 96 L1035 116" stroke="#91c98c" strokeWidth="3"/>
        <path d="M1050 488 C1082 462 1100 494 1075 505 C1052 515 1041 494 1064 480" stroke="#dd6d48" strokeWidth="3"/>
        <path d="M160 490 L172 477 M178 496 L192 482 M190 510 L203 496" stroke="#f7eb67" strokeWidth="3"/>
        <path d="M845 565 Q865 550 885 564 Q905 578 922 559" stroke="#91c98c" strokeWidth="2.5"/>
        <path d="M350 65 L356 79 M340 76 L369 69" stroke="#dd6d48" strokeWidth="3"/>
      </svg>
      {images.map((src,index)=><OrbitPhoto key={src} src={src} angle={index*2*Math.PI/images.length-0.35} phase={phase}/>)}
      <motion.h1 style={{x:reduced?0:textX}} className="pointer-events-none relative z-20 flex min-h-[clamp(420px,125vw,600px)] flex-col items-center justify-center text-center font-francoisOne text-[clamp(2.5rem,10.5vw,5.5rem)] lg:text-[clamp(2.8rem,6.5vw,7rem)] font-bold leading-[0.94] tracking-[-0.045em] lg:min-h-[clamp(440px,39vw,600px)]">
        {headline.map((line,index)=><motion.span key={line} className="pointer-events-auto block" initial={reduced ? false : {y:42,rotateX:-28,scale:0.94}} animate={{y:0,rotateX:0,scale:1}} transition={{type:'spring',stiffness:95,damping:20,delay:reduced ? 0 : index*0.13}} whileHover={reduced?undefined:{scale:1.035,color:'#febe10'}} style={{textShadow:'0 2px 12px rgba(19,121,95,.8)'}}>{line}{index===headline.length-1&&!line.endsWith('.')&&<span className="text-tertiary">.</span>}</motion.span>)}
      </motion.h1>
      <div className="pointer-events-none absolute inset-0 lg:hidden">{images.slice(0,8).map((src,index)=>{ const angle=index*2*Math.PI/Math.min(images.length,8); return <motion.div key={src} className="absolute h-[16%] w-[26%]" style={{left:`${50+Math.cos(angle)*35}%`,top:`${50+Math.sin(angle)*40}%`,x:"-50%",y:"-50%",rotate:index%2===0?-9:8}} initial={reduced?false:{opacity:0,scale:0.5}} animate={reduced?{opacity:1,scale:1}:{opacity:1,scale:1,y:["-50%","-56%","-50%"]}} transition={{opacity:{duration:0.5,delay:index*0.08},scale:{duration:0.6,delay:index*0.08},y:{duration:4+index*0.3,repeat:Infinity,ease:"easeInOut"}}}><Image src={src} alt="" fill sizes="26vw" className="object-cover shadow-lg"/></motion.div>;})}</div>
    </div>
    <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full"/>
  </div>;
}
