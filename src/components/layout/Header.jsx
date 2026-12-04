'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
export default function Header({links}){
 const pathname=usePathname(); const [open,setOpen]=useState(false);
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{const close=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[]);
 return <header className="header"><nav className="nav wrap" aria-label="Main navigation"><Link href="/" className="brand"><span className="mark" aria-hidden="true">◒</span><span>VERDANT<small>LANDS & ESTATES</small></span></Link><button className="menu-toggle" aria-expanded={open} aria-controls="primary-links" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'☰'}</span></button><div id="primary-links" className={`navlinks ${open?'is-open':''}`}>{links.map(([name,url])=><Link key={url} href={url} aria-current={pathname===url?'page':undefined} onClick={()=>setOpen(false)}>{name}</Link>)}<Link className="button mobile-cta" href="/contact-us" onClick={()=>setOpen(false)}>Make an inquiry ↗</Link></div><Link className="button navcta" href="/contact-us">Make an inquiry ↗</Link></nav></header>
}
