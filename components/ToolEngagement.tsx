"use client";

import { useEffect, useState } from "react";

type Reaction = "like" | "love" | "fire" | "wow";
type Counts = { uses:number; shares:number; reactions:Record<Reaction,number> };

const EMPTY:Counts={uses:0,shares:0,reactions:{like:0,love:0,fire:0,wow:0}};
const REACTIONS:{key:Reaction;emoji:string}[]=[
  {key:"like",emoji:"👍🏻"},{key:"love",emoji:"😍"},{key:"fire",emoji:"🔥"},{key:"wow",emoji:"🤩"}
];

const copy:Record<string,{used:string;useful:string;share:string;native:string;copied:string;shareText:string}>={
  en:{used:"Used {n} times",useful:"Was this tool useful?",share:"Share this tool",native:"Share",copied:"Link copied",shareText:"Try this free tool on doo.tools"},
  it:{used:"Usato {n} volte",useful:"Ti è stato utile?",share:"Condividi questo tool",native:"Condividi",copied:"Link copiato",shareText:"Prova questo tool gratuito su doo.tools"},
  es:{used:"Usado {n} veces",useful:"¿Te ha sido útil?",share:"Comparte esta herramienta",native:"Compartir",copied:"Enlace copiado",shareText:"Prueba esta herramienta gratis en doo.tools"},
  fr:{used:"Utilisé {n} fois",useful:"Cet outil vous a-t-il été utile ?",share:"Partager cet outil",native:"Partager",copied:"Lien copié",shareText:"Essayez cet outil gratuit sur doo.tools"},
  de:{used:"{n} Mal verwendet",useful:"War dieses Tool hilfreich?",share:"Dieses Tool teilen",native:"Teilen",copied:"Link kopiert",shareText:"Teste dieses kostenlose Tool auf doo.tools"},
  pt:{used:"Usado {n} vezes",useful:"Esta ferramenta foi útil?",share:"Compartilhe esta ferramenta",native:"Compartilhar",copied:"Link copiado",shareText:"Experimente esta ferramenta grátis no doo.tools"},
  ja:{used:"{n}回使用",useful:"このツールは役に立ちましたか？",share:"このツールを共有",native:"共有",copied:"リンクをコピーしました",shareText:"doo.toolsの無料ツールを試してみてください"}
};

function fmt(n:number,locale:string){try{return new Intl.NumberFormat(locale).format(n)}catch{return String(n)}}

export default function ToolEngagement({tool,locale}:{tool:string;locale:string}){
  const t=copy[locale]||copy.en;
  const [counts,setCounts]=useState<Counts>(EMPTY);
  const [reaction,setReaction]=useState<Reaction|null>(null);
  const [copied,setCopied]=useState(false);
  const [online,setOnline]=useState(true);
  const storageKey=`doo:reaction:${tool}`;

  useEffect(()=>{
    const saved=localStorage.getItem(storageKey) as Reaction|null;
    if(saved&&REACTIONS.some(r=>r.key===saved))setReaction(saved);
    fetch(`/api/engagement?tool=${encodeURIComponent(tool)}`)
      .then(async r=>{if(!r.ok)throw new Error(); const d=await r.json(); if(d.counts)setCounts(d.counts); setOnline(d.persistent!==false)})
      .catch(()=>setOnline(false));
  },[tool,storageKey]);

  useEffect(()=>{
    const onUse=(e:Event)=>{
      const detail=(e as CustomEvent).detail as {slug?:string}|undefined;
      if(detail?.slug!==tool)return;
      setCounts(c=>({...c,uses:c.uses+1}));
      void fetch("/api/engagement",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({tool,action:"use"})}).catch(()=>{});
    };
    window.addEventListener("doo:tool-used",onUse);
    return()=>window.removeEventListener("doo:tool-used",onUse);
  },[tool]);

  async function react(next:Reaction){
    const old=reaction;
    const final=old===next?null:next;
    setReaction(final);
    setCounts(c=>{const reactions={...c.reactions};if(old)reactions[old]=Math.max(0,reactions[old]-1);if(final)reactions[final]+=1;return {...c,reactions}});
    if(final)localStorage.setItem(storageKey,final);else localStorage.removeItem(storageKey);
    await fetch("/api/engagement",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({tool,action:"reaction",reaction:final,oldReaction:old})}).catch(()=>{});
  }

  async function trackShare(platform:string){
    setCounts(c=>({...c,shares:c.shares+1}));
    await fetch("/api/engagement",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({tool,action:"share",platform})}).catch(()=>{});
  }


  function open(platform:string){
    const url=encodeURIComponent(window.location.href),text=encodeURIComponent(t.shareText);
    const links:Record<string,string>={
      whatsapp:`https://wa.me/?text=${text}%20${url}`,
      facebook:`https://www.facebook.com/sharer/sharer.php?u=${url}`,
      x:`https://x.com/intent/post?text=${text}&url=${url}`,
      telegram:`https://t.me/share/url?url=${url}&text=${text}`,
      linkedin:`https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      email:`mailto:?subject=${encodeURIComponent("doo.tools")}&body=${text}%0A${url}`
    };
    void trackShare(platform);
    window.open(links[platform],"_blank","noopener,noreferrer");
  }

  async function nativeShare(){
    if(navigator.share){try{await navigator.share({title:document.title,text:t.shareText,url:window.location.href});void trackShare("native");return}catch{}}
    await navigator.clipboard.writeText(window.location.href);setCopied(true);void trackShare("copy");setTimeout(()=>setCopied(false),1800);
  }
  async function copyLink(){await navigator.clipboard.writeText(window.location.href);setCopied(true);void trackShare("copy");setTimeout(()=>setCopied(false),1800)}

  return <section className="engagement" aria-label="Tool engagement">
    <div className="engagement-top">
      <div className="usage-count">🔥 <strong>{t.used.replace("{n}",fmt(counts.uses,locale))}</strong>{!online&&<span className="engagement-local" title="Persistent counter activates when Redis is configured">●</span>}</div>
      <div className="reaction-wrap"><span>{t.useful}</span><div className="reaction-row">{REACTIONS.map(r=><button key={r.key} type="button" className={`reaction-btn ${reaction===r.key?"active":""}`} onClick={()=>react(r.key)} aria-pressed={reaction===r.key}><span>{r.emoji}</span><b>{fmt(counts.reactions[r.key],locale)}</b></button>)}</div></div>
    </div>
    <div className="share-wrap"><span>{t.share}</span><div className="share-row">
      <button className="share-primary" type="button" onClick={nativeShare}>📤 {t.native}</button>
      <button type="button" onClick={()=>open("whatsapp")}>WhatsApp</button><button type="button" onClick={()=>open("facebook")}>Facebook</button><button type="button" onClick={()=>open("x")}>X</button><button type="button" onClick={()=>open("telegram")}>Telegram</button><button type="button" onClick={()=>open("linkedin")}>LinkedIn</button><button type="button" onClick={copyLink}>{copied?`✓ ${t.copied}`:"🔗 Link"}</button>
    </div></div>
  </section>
}
