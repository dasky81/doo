import { NextRequest, NextResponse } from "next/server";

export const runtime="nodejs";
const reactions=new Set(["like","love","fire","wow"]);
const toolRx=/^[a-z0-9-]{2,80}$/;

function cfg(){
  return {
    url:process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL||"",
    token:process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN||""
  };
}
async function redis(command:(string|number)[]){
  const {url,token}=cfg();if(!url||!token)return null;
  const r=await fetch(url,{method:"POST",headers:{authorization:`Bearer ${token}`,"content-type":"application/json"},body:JSON.stringify(command),cache:"no-store"});
  if(!r.ok)throw new Error("Redis error");return (await r.json()).result;
}
function countsFromHash(arr:unknown):{uses:number;shares:number;reactions:Record<string,number>}{
  const m:Record<string,string>={};if(Array.isArray(arr))for(let i=0;i<arr.length;i+=2)m[String(arr[i])]=String(arr[i+1]??"0");
  return {uses:+(m.uses||0),shares:+(m.shares||0),reactions:{like:+(m["reaction:like"]||0),love:+(m["reaction:love"]||0),fire:+(m["reaction:fire"]||0),wow:+(m["reaction:wow"]||0)}};
}
export async function GET(req:NextRequest){
  const tool=(req.nextUrl.searchParams.get("tool")||"").trim();if(!toolRx.test(tool))return NextResponse.json({error:"Invalid tool"},{status:400});
  const {url,token}=cfg();if(!url||!token)return NextResponse.json({persistent:false,counts:countsFromHash([])});
  try{return NextResponse.json({persistent:true,counts:countsFromHash(await redis(["HGETALL",`doo:engagement:${tool}`]))});}
  catch{return NextResponse.json({error:"Storage unavailable"},{status:503});}
}
export async function POST(req:NextRequest){
  let body:any;try{body=await req.json()}catch{return NextResponse.json({error:"Invalid JSON"},{status:400})}
  const tool=String(body.tool||"");const action=String(body.action||"");if(!toolRx.test(tool)||!["use","reaction","share"].includes(action))return NextResponse.json({error:"Invalid request"},{status:400});
  const {url,token}=cfg();if(!url||!token)return NextResponse.json({ok:true,persistent:false});
  const key=`doo:engagement:${tool}`;
  try{
    if(action==="use")await redis(["HINCRBY",key,"uses",1]);
    if(action==="share")await redis(["HINCRBY",key,"shares",1]);
    if(action==="reaction"){
      const old=body.oldReaction?String(body.oldReaction):null;const next=body.reaction?String(body.reaction):null;
      if(old&&reactions.has(old))await redis(["HINCRBY",key,`reaction:${old}`,-1]);
      if(next&&reactions.has(next))await redis(["HINCRBY",key,`reaction:${next}`,1]);
    }
    await redis(["HSET",key,"last_used_at",new Date().toISOString()]);
    return NextResponse.json({ok:true,persistent:true});
  }catch{return NextResponse.json({error:"Storage unavailable"},{status:503})}
}
