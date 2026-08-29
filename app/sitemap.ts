import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { categoryKeys, categorySlug, tools } from "@/lib/tools";
export default function sitemap():MetadataRoute.Sitemap{const base="https://doo.tools";const now=new Date();const pages:MetadataRoute.Sitemap=[];for(const locale of locales){pages.push({url:`${base}/${locale}`,lastModified:now,changeFrequency:"weekly",priority:1});for(const c of categoryKeys)pages.push({url:`${base}/${locale}/category/${categorySlug(c,locale)}`,lastModified:now,changeFrequency:"weekly",priority:.8});for(const tool of tools)pages.push({url:`${base}/${locale}/tools/${tool.i18n[locale].slug}`,lastModified:now,changeFrequency:"monthly",priority:.9});}return pages;}
