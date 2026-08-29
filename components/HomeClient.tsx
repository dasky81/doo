"use client";
import Link from "next/link";
import { useMemo,useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import { categoryKeys, categoryLabels, categorySlug, localizedTools } from "@/lib/tools";

export default function HomeClient({locale}:{locale:Locale}){
 const copy=ui[locale]; const list=localizedTools(locale); const [q,setQ]=useState("");
 const filtered=useMemo(()=>{const s=q.trim().toLowerCase(); if(!s)return list; return list.filter(t=>`${t.name} ${t.short} ${t.categoryLabel} ${t.keywords.join(" ")}`.toLowerCase().includes(s));},[q,list]);
 const popular=list.filter(t=>t.popular).slice(0,8);
 return <main>
  <section className="hero"><div className="shell hero-inner"><div className="eyebrow">{copy.tagline}</div><h1>{copy.heroTitle}<br/><span>{copy.heroAccent}</span></h1><p>{copy.heroText}</p><div className="searchbox"><span>⌕</span><input value={q} onChange={e=>setQ(e.target.value)} placeholder={copy.search}/></div><div className="trust-row"><span>✓ {copy.free}</span><span>✓ {copy.fast}</span><span>✓ {copy.browser}</span></div></div></section>
  {!q&&<section className="shell section"><div className="section-title"><div><span className="kicker">{copy.popular}</span><h2>{copy.popularTitle}</h2></div></div><div className="tool-grid">{popular.map(t=><Card key={t.id} locale={locale} tool={t}/>)}</div></section>}
  <section id="tools" className="shell section"><div className="section-title"><div><span className="kicker">{q?copy.results:copy.all}</span><h2>{q?`${filtered.length} ${copy.found}`:copy.allTitle}</h2></div><span className="count-pill">{list.length} {copy.tools}</span></div>
  {q?<div className="tool-grid">{filtered.map(t=><Card key={t.id} locale={locale} tool={t}/>)}</div>:categoryKeys.map(cat=><div className="category-block" key={cat}><div className="category-head"><Link href={`/${locale}/category/${categorySlug(cat,locale)}`}><h3>{categoryLabels[cat][locale]}</h3></Link><span>{list.filter(t=>t.category===cat).length}</span></div><div className="tool-grid">{list.filter(t=>t.category===cat).map(t=><Card key={t.id} locale={locale} tool={t}/>)}</div></div>)}</section>
  <section id="privacy" className="privacy"><div className="shell privacy-card"><div className="privacy-icon">🛡️</div><div><span className="kicker">{copy.privacy}</span><h2>{copy.privacyTitle}</h2><p>{copy.privacyText}</p></div></div></section>
 </main>
}
function Card({locale,tool}:{locale:Locale;tool:any}){return <Link href={`/${locale}/tools/${tool.slug}`} className="tool-card"><div className="tool-icon">{tool.icon}</div><div><h3>{tool.name}</h3><p>{tool.short}</p></div><span className="arrow">→</span></Link>}
