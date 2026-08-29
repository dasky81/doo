import { redirect } from "next/navigation";
import { tools } from "@/lib/tools";
export default async function Legacy({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const tool=tools.find(t=>t.i18n.it.slug===slug||t.id===slug);redirect(tool?`/it/tools/${tool.i18n.it.slug}`:"/it");}
