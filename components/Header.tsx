"use client";
import { useState } from "react";
import { CONTACT } from "@/app/site";
const links = [["Services","#services"],["Work","#work"],["Approach","#approach"],["Contact","#contact"]];
export default function Header() {
 const [open,setOpen]=useState(false);
 return <header className="site-header"><nav aria-label="Main navigation" className="nav-inner">
  <a href="#top" className="brand-mark" aria-label="ANURAGXNOTHING home">ANURAG<span>X</span>NOTHING<span className="brand-period">.</span></a>
  <div className="nav-links">{links.map(([label,href])=><a key={href} href={href}>{label}</a>)}<a href={CONTACT} target="_blank" rel="noopener noreferrer" className="nav-cta">Let&apos;s talk <span>↗</span></a></div>
  <button className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?"Close −":"Menu +"}</button>
 </nav>{open&&<div id="mobile-navigation" className="mobile-navigation">{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}<span>↗</span></a>)}<a href={CONTACT} target="_blank" rel="noopener noreferrer" className="mobile-contact">Start a conversation ↗</a></div>}</header>;
}