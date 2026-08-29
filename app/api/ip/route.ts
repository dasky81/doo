import { NextRequest, NextResponse } from "next/server";
export async function GET(req:NextRequest){
 const forwarded=req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
 return NextResponse.json({ip:forwarded||req.headers.get("x-real-ip")||"unknown",userAgent:req.headers.get("user-agent")||null});
}
