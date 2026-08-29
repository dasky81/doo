"use client";
import dynamic from "next/dynamic";
import { useRef } from "react";
const GenericTools = dynamic(()=>import("./tools/GenericTools"),{ssr:false});

export default function ToolRenderer({slug,locale}:{slug:string;locale:string}){
  const last=useRef(0);
  function used(){
    const now=Date.now();
    if(now-last.current<5000)return;
    last.current=now;
    window.dispatchEvent(new CustomEvent("doo:tool-used",{detail:{slug}}));
  }
  function onClick(e:React.MouseEvent<HTMLDivElement>){
    const target=e.target as HTMLElement;
    if(target.closest("button")||target.closest("a[download]"))used();
  }
  function onInput(e:React.FormEvent<HTMLDivElement>){
    const target=e.target as HTMLInputElement;
    // Tools that calculate live have no action button: count the first meaningful interaction.
    if(target.matches("input,textarea,select")&&!target.closest(".engagement"))used();
  }
  return <div onClick={onClick} onInput={onInput}><GenericTools slug={slug} locale={locale}/></div>;
}
