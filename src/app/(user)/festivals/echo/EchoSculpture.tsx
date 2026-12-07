'use client';

import { useEffect, useRef } from 'react';

export default function EchoSculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return undefined;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let visible = true;
    const pointer = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      mx = (e.clientX - rect.left) / rect.width - 0.5;
      my = (e.clientY - rect.top) / rect.height - 0.5;
    };
    const reset = () => { mx = 0; my = 0; };
    const draw = (ms: number) => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const d = Math.min(window.devicePixelRatio, 1.5);
      if (el.width !== Math.round(w*d) || el.height !== Math.round(h*d)) {
        el.width = Math.round(w*d); el.height = Math.round(h*d);
      }
      ctx.setTransform(d,0,0,d,0,0);
      ctx.fillStyle = '#283225';
      ctx.fillRect(0,0,w,h);
      const t = preference.matches ? 1 : ms*0.00055;
      rx += (mx-rx)*0.035;
      ry += (my-ry)*0.035;
      const s = Math.min(w,h)*0.29;
      const point = (u:number,v:number) => {
        const radius = 1+0.19*Math.cos(3*u+t)+0.1*Math.sin(5*u-t);
        const x = (radius+0.19*Math.cos(v))*Math.cos(u);
        const y = (radius+0.19*Math.cos(v))*Math.sin(u);
        const z = 0.42*Math.sin(3*u+t)+0.19*Math.sin(v);
        const a = 0.75+ry*1.6;
        const b = t*0.5+rx*2;
        const yy = y*Math.cos(a)-z*Math.sin(a);
        const zz = y*Math.sin(a)+z*Math.cos(a);
        const xx = x*Math.cos(b)+zz*Math.sin(b);
        const depth = -x*Math.sin(b)+zz*Math.cos(b);
        const p = 4/(4-depth);
        return {x:w/2+xx*s*p,y:h/2+yy*s*p,z:depth};
      };
      const faces = [];
      const nu = w < 600 ? 64 : 96;
      const nv = 12;
      const du = Math.PI*2/nu;
      const dv = Math.PI*2/nv;
      for(let i=0;i<nu;i+=1) {
        for(let j=0;j<nv;j+=1) {
          const u=i*du;
          const v=j*dv;
          const ps=[point(u,v),point(u+du,v),point(u+du,v+dv),point(u,v+dv)];
          faces.push({ps,z:ps.reduce((sum,p)=>sum+p.z,0)/4,i,j});
        }
      }
      faces.sort((a,b)=>a.z-b.z);
      faces.forEach(f=>{
        const light=0.56+0.32*Math.cos(f.j/nv*Math.PI*2-0.7)+0.12*Math.sin(f.i*0.14+t);
        ctx.fillStyle=`rgb(${Math.round(247*light)},${Math.round(235*light)},${Math.round(120*light)})`;
        ctx.beginPath();
        f.ps.forEach((p,i)=>{if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);});
        ctx.closePath();ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=0.7;ctx.stroke();
      });
    };
    const tick = (ms:number) => { if(visible) draw(ms); if(visible && !preference.matches) frame=requestAnimationFrame(tick); };
    const restart = () => {cancelAnimationFrame(frame);if(visible)frame=requestAnimationFrame(tick);};
    const observer = new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;restart();});
    observer.observe(el);
    const resize = new ResizeObserver(restart);
    resize.observe(el);
    el.addEventListener('pointermove',pointer);
    el.addEventListener('pointerleave',reset);
    preference.addEventListener('change',restart);
    restart();
    return () => {cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();el.removeEventListener('pointermove',pointer);el.removeEventListener('pointerleave',reset);preference.removeEventListener('change',restart);};
  },[]);
  return <div className="relative overflow-hidden bg-[#283225] text-[#f7eb78]"><canvas ref={canvas} aria-hidden="true" className="block h-[420px] w-full md:h-[560px]" /><p className="pointer-events-none absolute left-6 top-6 text-xs uppercase tracking-widest">EC(H)O / Motion study 001</p><p className="pointer-events-none absolute bottom-6 left-6 text-xs uppercase tracking-widest">Form — Movement — Resonance</p></div>;
}
