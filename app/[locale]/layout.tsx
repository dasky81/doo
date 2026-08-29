import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localeNames, locales, ui, type Locale } from "@/lib/i18n";

export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();const loc=locale as Locale;const copy=ui[loc];
 return <><header className="topbar"><div className="shell nav"><Link className="logo" href={`/${loc}`}>doo<span>.tools</span></Link><nav><Link href={`/${loc}#tools`}>{copy.allTools}</Link><Link href={`/${loc}#privacy`}>{copy.privacyNav}</Link><div className="lang-menu"><span>🌐 {loc.toUpperCase()}</span><div className="lang-popover">{locales.map(l=><Link key={l} href={`/${l}`}>{localeNames[l]}</Link>)}</div></div></nav></div></header>{children}<footer><div className="shell footer-grid"><div><div className="logo">doo<span>.tools</span></div><p>{copy.footerText}</p></div><div><strong>{copy.principle}</strong><p>{copy.privacyText}</p></div></div></footer></>
}
