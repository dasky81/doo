import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomeClient from "@/components/HomeClient";
import { isLocale, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams(){return locales.map(locale=>({locale}));}
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params; if(!isLocale(locale))return {};
 const titles:Record<Locale,string>={en:"Free Online Tools for PDF, QR, Domains & More",it:"Strumenti Online Gratis: PDF, QR Code, Domini e Utility",es:"Herramientas Online Gratis: PDF, QR, Dominios y Más",fr:"Outils en Ligne Gratuits : PDF, QR, Domaines et Plus",de:"Kostenlose Online-Tools: PDF, QR, Domains & Mehr",pt:"Ferramentas Online Grátis: PDF, QR, Domínios e Mais",ja:"無料オンラインツール：PDF・QR・ドメインなど"};
 const desc:Record<Locale,string>={en:"Free browser-first tools for PDF, images, QR codes, domains, DNS, security, text and developers.",it:"Tool online gratuiti per PDF, immagini, QR Code, domini, DNS, sicurezza, testo e developer.",es:"Herramientas gratuitas para PDF, imágenes, QR, dominios, DNS, seguridad, texto y desarrollo.",fr:"Outils gratuits pour PDF, images, QR, domaines, DNS, sécurité, texte et développement.",de:"Kostenlose Tools für PDF, Bilder, QR, Domains, DNS, Sicherheit, Text und Entwickler.",pt:"Ferramentas grátis para PDF, imagens, QR, domínios, DNS, segurança, texto e desenvolvimento.",ja:"PDF、画像、QR、ドメイン、DNS、セキュリティ、テキスト向け無料ツール。"};
 return {title:titles[locale],description:desc[locale],alternates:{canonical:`/${locale}`,languages:Object.fromEntries(locales.map(l=>[l,`/${l}`]))},openGraph:{title:titles[locale],description:desc[locale],url:`https://doo.tools/${locale}`,siteName:"doo.tools",type:"website"}};
}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <HomeClient locale={locale as Locale}/>}
