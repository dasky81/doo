import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ToolRenderer from "@/components/ToolRenderer";
import ToolEngagement from "@/components/ToolEngagement";
import { isLocale, locales, ui, type Locale } from "@/lib/i18n";
import { categoryLabels, categorySlug, getLocalizedTool, getToolBySlug, localizeTool, tools } from "@/lib/tools";

export function generateStaticParams(){return locales.flatMap(locale=>tools.map(tool=>({locale,slug:tool.i18n[locale].slug})));}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
 const {locale,slug}=await params;if(!isLocale(locale))return {};const loc=locale as Locale;const base=getToolBySlug(loc,slug);if(!base)return {};const tool=localizeTool(base,loc);
 const title=`${tool.name} — ${loc==="it"?"Gratis Online":"Free Online"}`;
 const languages=Object.fromEntries(locales.map(l=>[l,`/${l}/tools/${base.i18n[l].slug}`]));
 return {title,description:tool.description,keywords:tool.keywords,alternates:{canonical:`/${loc}/tools/${tool.slug}`,languages},openGraph:{title,description:tool.description,url:`https://doo.tools/${loc}/tools/${tool.slug}`,siteName:"doo.tools",type:"website"},twitter:{card:"summary",title,description:tool.description}};
}
export default async function ToolPage({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale,slug}=await params;if(!isLocale(locale))notFound();const loc=locale as Locale;const base=getToolBySlug(loc,slug);if(!base)notFound();const safeBase=base!;const tool=localizeTool(safeBase,loc);const copy=ui[loc];const related=tools.filter(t=>t.category===safeBase.category&&t.id!==safeBase.id).slice(0,4).map(t=>localizeTool(t,loc));
 const softwareJsonLd={"@context":"https://schema.org","@type":"WebApplication",name:tool.name,url:`https://doo.tools/${loc}/tools/${tool.slug}`,applicationCategory:"UtilitiesApplication",operatingSystem:"Any",isAccessibleForFree:true,offers:{"@type":"Offer",price:"0",priceCurrency:"EUR"},description:tool.description};
 const breadcrumbJsonLd={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:copy.home,item:`https://doo.tools/${loc}`},{"@type":"ListItem",position:2,name:tool.categoryLabel,item:`https://doo.tools/${loc}/category/${categorySlug(safeBase.category,loc)}`},{"@type":"ListItem",position:3,name:tool.name,item:`https://doo.tools/${loc}/tools/${tool.slug}`}]};
 return <main className="tool-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(softwareJsonLd)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd)}}/><div className="shell"><div className="breadcrumbs"><Link href={`/${loc}`}>{copy.home}</Link><span>›</span><Link href={`/${loc}/category/${categorySlug(safeBase.category,loc)}`}>{tool.categoryLabel}</Link><span>›</span><strong>{tool.name}</strong></div><div className="tool-title"><div className="tool-icon big">{tool.icon}</div><div><span className="kicker">{tool.categoryLabel.toUpperCase()}</span><h1>{tool.name}</h1><p>{tool.description}</p></div></div><ToolRenderer slug={safeBase.id} locale={loc}/><ToolEngagement tool={safeBase.id} locale={loc}/><section className="info-panel"><h2>{copy.how}</h2><p>{copy.howText}</p></section>{related.length>0&&<section className="related"><h2>{copy.related}</h2><div className="tool-grid">{related.map(r=><Link className="tool-card" href={`/${loc}/tools/${r.slug}`} key={r.id}><div className="tool-icon">{r.icon}</div><div><h3>{r.name}</h3><p>{r.short}</p></div><span className="arrow">→</span></Link>)}</div></section>}</div></main>
}
