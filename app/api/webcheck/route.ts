import { NextRequest, NextResponse } from "next/server";
import tls from "node:tls";

function normalize(raw:string){return /^https?:\/\//i.test(raw)?raw:`https://${raw}`}
export async function GET(req:NextRequest){
 const mode=req.nextUrl.searchParams.get("mode")||"status"; const raw=req.nextUrl.searchParams.get("url")||"";
 if(!raw)return NextResponse.json({error:"Missing url"},{status:400});
 try{
   const url=normalize(raw); const u=new URL(url);
   if(mode==="ssl"){
     const data=await new Promise<any>((resolve,reject)=>{const socket=tls.connect({host:u.hostname,port:443,servername:u.hostname,rejectUnauthorized:false},()=>{const c=socket.getPeerCertificate();resolve({host:u.hostname,authorized:socket.authorized,authorizationError:socket.authorizationError||null,subject:c.subject||null,issuer:c.issuer||null,valid_from:c.valid_from||null,valid_to:c.valid_to||null,fingerprint256:c.fingerprint256||null});socket.end()});socket.setTimeout(7000,()=>{socket.destroy();reject(new Error("timeout"))});socket.on("error",reject)}); return NextResponse.json(data);
   }
   const started=Date.now(); const res=await fetch(url,{redirect:"manual",headers:{"user-agent":"doo.tools/1.0"},signal:AbortSignal.timeout(8000)});
   if(mode==="headers")return NextResponse.json({url,status:res.status,headers:Object.fromEntries(res.headers.entries())});
   return NextResponse.json({url,status:res.status,ok:res.ok,responseTimeMs:Date.now()-started,location:res.headers.get("location")});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Request failed"},{status:502})}
}
