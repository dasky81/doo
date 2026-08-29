import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET(req:NextRequest){
  const raw=req.nextUrl.searchParams.get("domain")||""; const domain=raw.trim().toLowerCase().replace(/^https?:\/\//,"").split("/")[0];
  if(!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) return NextResponse.json({error:"Dominio non valido"},{status:400});
  try{const r=await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`,{headers:{accept:"application/rdap+json"},next:{revalidate:300}});if(!r.ok)return NextResponse.json({error:"RDAP non disponibile",status:r.status},{status:r.status});const d=await r.json();return NextResponse.json({domain:d.ldhName||domain,status:d.status||[],registrar:d.entities?.find((e:any)=>e.roles?.includes("registrar"))?.vcardArray?.[1]?.find((x:any[])=>x[0]==="fn")?.[3]||null,events:d.events||[],nameservers:(d.nameservers||[]).map((n:any)=>n.ldhName),raw:d});}catch{return NextResponse.json({error:"Errore RDAP"},{status:502})}
}
