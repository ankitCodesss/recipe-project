import { useEffect } from 'react';

export default function CustomCursor() {
  useEffect(()=>{
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dot=document.createElement('span'); dot.className='cursor-dot'; const halo=document.createElement('span'); halo.className='cursor-halo'; document.body.append(dot,halo);
    let x=0,y=0,tx=0,ty=0,frame; const move=e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate3d(${x}px,${y}px,0)`; const target=e.target.closest?.('.recipe-card,button,a'); document.body.classList.toggle('cursor-active',!!target);};
    const sparkle=e=>{const mark=document.createElement('span');mark.className='cursor-sparkle';mark.textContent='✦';mark.style.left=`${e.clientX}px`;mark.style.top=`${e.clientY}px`;document.body.append(mark);mark.addEventListener('animationend',()=>mark.remove(),{once:true});};
    const follow=()=>{tx+=(x-tx)*.16;ty+=(y-ty)*.16;halo.style.transform=`translate3d(${tx}px,${ty}px,0)`;frame=requestAnimationFrame(follow);};
    window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerdown',sparkle,{passive:true}); frame=requestAnimationFrame(follow);
    return()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerdown',sparkle);cancelAnimationFrame(frame);dot.remove();halo.remove();document.body.classList.remove('cursor-active');};
  },[]);
  return null;
}
