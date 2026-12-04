'use client';
import {useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export default function HomeMotion({children}){
 const root=useRef(null);
 useLayoutEffect(()=>{
 gsap.registerPlugin(ScrollTrigger);
 const mm=gsap.matchMedia();
 mm.add({desktop:'(min-width: 901px)',mobile:'(max-width: 900px)',motion:'(prefers-reduced-motion: no-preference)'},({conditions})=>{
 if(!conditions.motion)return;
 const q=gsap.utils.selector(root);
 const one=s=>q(s)[0];
 gsap.timeline().from(q('[data-hero-line]'),{yPercent:105,duration:1.15,stagger:.13,ease:'power4.out'}).from(q('[data-hero]'),{y:18,opacity:0,stagger:.12,duration:.7},'-.65');
 gsap.to(one('.cinema-image'),{scale:1.18,yPercent:12,ease:'none',scrollTrigger:{trigger:one('.cinema-hero'),start:'top top',end:'bottom top',scrub:.65}});
 gsap.to(one('.hero-inner'),{yPercent:-16,ease:'none',scrollTrigger:{trigger:one('.cinema-hero'),start:'top top',end:'bottom top',scrub:true}});
 q('[data-reveal]').forEach(el=>gsap.from(el,{y:conditions.desktop?45:22,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
 if(conditions.desktop){
 root.current.classList.add('desktop-motion');
 const frame=one('.vision-frame');
 gsap.timeline({scrollTrigger:{trigger:one('.vision-stage'),start:'top top+=76',end:'+=105%',pin:true,scrub:.8,invalidateOnRefresh:true}}).fromTo(frame,{clipPath:'inset(12% 15% 12% 15% round 28px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',duration:1}).from(q('.vision-copy'),{y:60,opacity:0,duration:.55},'.45');
 const track=one('.showcase-track'), viewport=one('.showcase-viewport');
 const distance=()=>Math.max(0,track.scrollWidth-viewport.clientWidth);
 const horizontal=gsap.to(track,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:viewport,start:'top top+=76',end:()=>`+=${Math.max(1,distance())}`,pin:true,scrub:.7,invalidateOnRefresh:true}});
 const onFocus=e=>{const card=e.target.closest('.showcase-card');if(!card)return;const st=horizontal.scrollTrigger;const progress=gsap.utils.clamp(0,1,(card.offsetLeft-viewport.clientWidth*.15)/Math.max(1,distance()));st.scroll(st.start+(st.end-st.start)*progress);};
 track.addEventListener('focusin',onFocus);
 return()=>{root.current?.classList.remove('desktop-motion');track.removeEventListener('focusin',onFocus)};
 }else{
 gsap.from(q('.vision-copy'),{y:25,opacity:0,duration:.7,scrollTrigger:{trigger:one('.vision-frame'),start:'top 80%',once:true}});
 q('.showcase-card').forEach(el=>gsap.from(el,{y:24,opacity:0,duration:.65,scrollTrigger:{trigger:el,start:'top 93%',once:true}}));
 }
 },root);
 return()=>mm.revert();
 },[]);
 return <div ref={root} className="home-cinema">{children}</div>;
}
