const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-BWXfC3ZQ.js","./sprites-DM_wtkQ-.js","./shared-CnYv_Vva.js","./skillingPanel-BUmm9xsk.js","./atlasPanel-D1DOgvBD.js"])))=>i.map(i=>d[i]);
import{F as $e,G as F,l as ha,n as ya,C as $a,D as ka,i as Sa}from"./sprites-DM_wtkQ-.js";import{a9 as ue,ae as he,S as ea,aI as ta,ej as sa,bb as aa,eA as oa,bp as gs,bc as fs,aY as _a,aZ as Ss,eB as wa,C as $t,eC as qa,dA as La,w as xt,x as Ce,F as Te,cc as Ca,bw as la,eD as We,eE as tt,cM as Ma,bd as na,el as Ea,eF as Yt,b0 as qs,bn as Ls,y as De,eG as Ta,aK as ra,eH as Ba,eI as Ia,eJ as xa,U as Aa,d8 as Pa,eK as vs,aL as Ra,aP as Cs,bF as Xt,aJ as Zt,eL as St,bG as Ms,bq as Ha,eM as Oa,bt as es,bv as Na,br as Da,bs as ts,af as Es,bJ as ia,dS as ja,dR as ms,dW as Ts,dT as za,eN as ca,bQ as Et,bP as Tt,a8 as Bs,eO as Ft,dU as hs,dX as Qt,dY as At,bS as Fa,dM as Qa,eP as Va,dV as Ua,dP as Pt,a$ as Is,bR as xs,i as Ga,a_ as _t,eq as Wa,eQ as Ka,eR as Ja,aO as Ya,f as Xa,t as da,az as pa,ay as Gt,aA as Wt,eS as ua,eT as Za,eU as ys,eV as As,eW as Ps,eX as eo,by as ss,bx as Rs,bz as ht,eY as to,eZ as so,e_ as Hs,bm as as,an as os,bA as Je,bE as Ye,au as Xe,bD as wt,aU as qt,bB as Os,e$ as ao,cZ as oo,f0 as lo,f1 as ls,f2 as no,bC as ro,f3 as io,f4 as co,f5 as po,dz as uo,f6 as bo,f7 as Rt,f8 as ns,f9 as rs,fa as go,fb as fo,fc as is,fd as vo,fe as cs,ff as mo,fg as ds,fh as Ns,fi as ho,fj as Ds,D as Pe,fk as js,fl as yo,A as $o,fm as ps,at as zs,aD as Ht,fn as ko,a2 as So}from"./shared-CnYv_Vva.js";const _o="modulepreload",wo=function(e,s){return new URL(e,s).href},Fs={},_s=function(s,t,o){let i=Promise.resolve();if(t&&t.length>0){let p=function(_){return Promise.all(_.map(B=>Promise.resolve(B).then(O=>({status:"fulfilled",value:O}),O=>({status:"rejected",reason:O}))))};const d=document.getElementsByTagName("link"),$=document.querySelector("meta[property=csp-nonce]"),T=$?.nonce||$?.getAttribute("nonce");i=p(t.map(_=>{if(_=wo(_,o),_ in Fs)return;Fs[_]=!0;const B=_.endsWith(".css"),O=B?'[rel="stylesheet"]':"";if(!!o)for(let K=d.length-1;K>=0;K--){const Z=d[K];if(Z.href===_&&(!B||Z.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${O}`))return;const ee=document.createElement("link");if(ee.rel=B?"stylesheet":_o,B||(ee.as="script"),ee.crossOrigin="",ee.href=_,T&&ee.setAttribute("nonce",T),document.head.appendChild(ee),B)return new Promise((K,Z)=>{ee.addEventListener("load",K),ee.addEventListener("error",()=>Z(new Error(`Unable to preload CSS for ${_}`)))})}))}function b(p){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=p,window.dispatchEvent(d),!d.defaultPrevented)throw p}return i.then(p=>{for(const d of p||[])d.status==="rejected"&&b(d.reason);return s().catch(b)})},m={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L11.5 12L14 10.5L19.2 4.8"/><path d="M11.2 12L9.8 7.6" stroke-width="2.1"/><path d="M14.4 10.2L17.4 11.2" stroke-width="1.9"/><path d="M5.5 16.5l2 2M7.6 14.4l2 2" stroke-width="1.8"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},ba={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:m.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:m.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:m.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:m.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:m.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:m.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:m.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:m.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:m.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:m.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:m.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:m.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:m.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:m.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:m.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:m.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:m.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:m.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:m.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:m.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:m.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:m.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:m.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:m.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:m.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:m.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:m.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:m.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:m.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:m.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:m.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:m.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:m.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:m.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:m.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:m.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:m.leaf}};function el(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${$e(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:m.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:m.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:m.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:m.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:m.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:m.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:m.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:m.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const o=ba[e.id];if(o)return{svgHtml:o.iconSvg,color:o.rim,bg:o.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:m.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:m.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:m.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:m.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:m.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:m.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:m.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:m.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:m.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:m.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:m.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:m.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:m.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:m.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:m.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:m.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:m.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:m.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:m.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:m.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:m.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const i=m[t];return i?{svgHtml:i,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:m.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function Qs(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function tl(e,s){return[...e].sort((t,o)=>{const i=Qs(t)-Qs(o);return i!==0?i:t.id.localeCompare(o.id)})}function qo(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=ue[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function Lo(){const e=[];for(const s of Object.values(ue)){if(s.kind!=="consumable")continue;const t=Ve(`item:${s.id}`);t&&e.push(t)}return e}function sl(e){return e==="knight"?m.sword:e==="wizard"?m.fireball:m.bow}function Ve(e){if(!e)return null;if(e.startsWith("item:")){const o=e.slice(5),i=ue[o];if(!i||i.kind!=="consumable")return null;const b=qo(o),p=$e(o),d=i.name.split(" "),$=o==="health_potion"?"HP Pot":o==="mana_potion"?"MP Pot":d[d.length-1].slice(0,7),T=i.defaultRarity?he[i.defaultRarity].color:b.rim;return{id:e,name:i.name,short:$,bg:b.bg,bg2:b.bg2,rim:o==="health_potion"||o==="mana_potion"?b.rim:T,fg:b.fg,iconSvg:`<img src="${p}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:o}}const s=ea[e];if(!s)return null;const t=ba[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:m.bolt}}function Co(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function us(e,s){let t=0;for(const o of e.inventory)o.templateId===s&&(t+=o.quantity);return t}const P={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Mo={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:m.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:m.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:P.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:m.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:m.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:m.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:P.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:m.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:m.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:m.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:m.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:P.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:m.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:P.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:P.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:m.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:P.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:m.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:P.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:P.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:m.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:m.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:m.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:P.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:P.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:P.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:m.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:P.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:m.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:m.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:m.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:P.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:m.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:P.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:m.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:P.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:P.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:P.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:m.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:P.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:P.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:P.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:m.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:P.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:P.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:P.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:m.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:P.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:m.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:P.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:m.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:P.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:m.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:m.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:P.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:m.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:P.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:m.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:m.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:P.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:P.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:P.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:P.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:m.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:m.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:m.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:P.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:m.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:P.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:m.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:m.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:P.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:P.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:m.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:P.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:m.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:m.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:m.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:P.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:P.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:m.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:P.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:P.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:P.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:P.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:m.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:m.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:m.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:P.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:P.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:m.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:P.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:m.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:P.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:m.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:m.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:P.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:P.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:P.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:m.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:P.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:m.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:m.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:m.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:P.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:m.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:m.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:m.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:P.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:m.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:m.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:m.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:P.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:m.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:m.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:P.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:m.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.quicksilver_draw},pg_warlord_might:{short:"Apex Might",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:m.sword},pg_warlord_crit:{short:"Execution",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.bloodletter},pg_warlord_ferocity:{short:"Ferocity",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:P.titans_might},pg_bastion_vit:{short:"Titan Heart",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:m.shield},pg_bastion_ward:{short:"Sanctum",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:P.sanctuary_ward},pg_bastion_fort:{short:"Bulwark",bg:"#172554",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:m.shrine_aegis},pg_conduit_focus:{short:"Leyfont",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:m.arcane_brilliance},pg_conduit_tempo:{short:"Alacrity",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:P.astral_manafont},pg_conduit_leech:{short:"Siphon",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:P.astral_focus},pg_strider_edge:{short:"Deadeye",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:m.hawk_eye},pg_strider_agility:{short:"Zephyr",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:m.wind_haste},pg_strider_reach:{short:"Horizon",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:P.railshot}};function ct(e){const s=ta[e],t={fist:m.fist,stick:m.stick,wand:m.wand,slingshot:m.slingshot,sword:m.sword,fireball:m.fireball,bow:m.bow,cleave:m.cleave,meteor:m.meteor,frost:m.frost,arrow:m.arrow,volley:m.volley},i={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...i,iconSvg:t[s?.icon??"sword"]??m.sword}}function Ot(e,s="#f2c15a"){const t=Mo[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:m.arcane_brilliance}}function Eo(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function al(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function ol(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function ll(e){return e.replace(/👑/g,F("crown","px-icon-xs")).replace(/🔥/g,F("flame","px-icon-xs")).replace(/🚩/g,F("flag","px-icon-xs")).replace(/🏆/g,F("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,F("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,F("sword_cross","px-icon-xs")).replace(/🪙|💰/g,F("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,F("hammer","px-icon-xs")).replace(/🍀/g,F("clover","px-icon-xs")).replace(/🧭/g,F("compass","px-icon-xs")).replace(/🍃/g,F("leaf","px-icon-xs")).replace(/📜/g,F("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,F("biome_skull","px-icon-xs")).replace(/✨/g,F("sparkle","px-icon-xs")).replace(/⭐|🌟/g,F("star","px-icon-xs")).replace(/🐾|🐶/g,F("paw","px-icon-xs")).replace(/🔔/g,F("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,F("node_pickaxe","px-icon-xs")).replace(/🐟/g,F("node_fish","px-icon-xs")).replace(/🌿/g,F("node_herb","px-icon-xs")).replace(/🪵|🌲/g,F("node_axe","px-icon-xs")).replace(/💎|🔮/g,F("node_rune","px-icon-xs")).replace(/📦/g,F("crate","px-icon-xs")).replace(/🏦/g,F("npc_banker","px-icon-xs"))}const Le=new Set,Ee=new Set;function To(){Le.clear(),Ee.clear(),x("bank"),x("inventory")}const Bo={weapon:"WPN",offhand:"OFF",helm:"HLM",eyewear:"EYE",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},Io={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},xo=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function a(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Re(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const Fe={helm:"Helm",eyewear:"Eyewear",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},ga={helm:"iron_coif",eyewear:"cracked_astrolabe_spectacles",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},$s=["helm","eyewear","armor","gloves","boots"],Vs=["weapon","offhand","cape","amulet","ring"];function ut(e,s,t,o=!1){if(!t||!s)return"";const i=e.equipment[t],b=wa(s,i);if(!i){const B=b.map(O=>`<span class="cmp-chip cmp-up">${a(O.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${o?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${Fe[t]}:</span>
        ${B||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const p=`${i.name}${i.upgradeLevel>0?` +${i.upgradeLevel}`:""}`,d=b.filter(B=>B.delta>0).length,$=b.filter(B=>B.delta<0).length,T=d>0&&$===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':$>0&&d===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':d>0&&$>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",_=b.length>0?b.map(B=>`<span class="cmp-chip ${B.delta>0?"cmp-up":"cmp-down"}">${a(B.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${o?" is-compact":""}">
      ${T}
      <span class="compare-label">vs ${a(p)}:</span>
      ${_}
    </div>`}let Ne=0,Bt=null;function ot(){Bt!==null&&(window.clearTimeout(Bt),Bt=null)}function dt(e,s=!1,t=""){const o=_a(e),i=Ss(e),b=i.count>0&&Date.now()<Ne,p=s?`Junk (${o.totalGold}g)`:o.count>0?`Sell Junk (${o.count} • ${o.totalGold}g)`:"No Junk",d=b?`Confirm? (${i.totalGold}g)`:s?"Sell All":i.count>0?`Sell All (${i.count} • ${i.totalGold}g)`:"Sell All",$=!s||o.count>0;return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class and compact stacks">⇅ Sort</button>
      ${$?`<button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${o.count>0?" has-junk":""}" ${o.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${p}</button>`:""}
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${i.count>0?" has-items":""}${b?" is-confirming":""}" ${i.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${d}</button>
      ${t}
    </div>`}function pt(e){const s=Ss(e);if(!(s.count>0&&Date.now()<Ne)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const i=[];s.toolCount>0&&i.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&i.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&i.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const b=s.notableNames.length>0?` (${s.notableNames.map(p=>a(p)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${F("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${i.join(" &amp; ")}${b}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${F("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function yt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Ne=0,ot(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Ne=0,ot(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Ne=0,ot(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Ne=0,ot(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Ne=0,ot(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const o=Date.now();if(o<Ne)Ne=0,ot(),s.send({type:"sell_all_bag"});else{const i=Ss(s.player),p=i.toolCount>0||i.rareOrHigherCount>0||i.upgradedCount>0?9e3:4500;Ne=o+p,ot(),Bt=window.setTimeout(()=>{Bt=null,e.isConnected&&t()},p+60),t()}})}function gt(e){let s;return typeof e=="string"?s=ue[e]?.classRestriction:"templateId"in e?s=e.classRestriction??ue[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Qe(e,s,t={}){const o=typeof s=="string"?s:s?.classId,i=typeof s=="object"&&s?s:void 0,b=gt(e),p=!!(o&&b.classId&&b.classId!==o),d=p&&o?`${b.label} only (your hero is ${$t[o]?.name??o})`:b.title,$=t.mini?b.short:b.label,T=`<span class="item-class-pill ${b.cssMod}${p?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${b.classId??"all"}" title="${a(d)}">${a($)}</span>`,_=typeof e=="string"?ue[e]:"templateId"in e?ue[e.templateId]:ue[e.id],B=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,O=typeof e=="string"?_?.kind:e.kind??_?.kind,J=typeof e=="string"?_?.slot:e.slot??_?.slot;if(!J||O!=="equipment"&&O!=="tool")return T;const ee=typeof e=="string"?_?.requiredJobTier:e.requiredJobTier??_?.requiredJobTier,K=qa({templateId:B,kind:O,slot:J,classRestriction:b.classId??void 0,requiredJobTier:ee}),Z=Math.max(1,typeof e=="string"?_?.minLevel??1:e.minLevel??_?.minLevel??1);if(O==="tool"){const c=_?.toolKind,g=c?La[c]:null,r=Math.max(1,_?.reqSkillLevel??1),l=g?g[0].toUpperCase()+g.slice(1):"Skill",f=i&&g?i.skills[g]?.level??1:null,q=f!==null&&f<r,h=q?" is-req-unmet":f!==null?" is-req-met":"";if(t.mini)return`${T}<span class="item-req-pill is-lvl is-mini${h}" title="${a(`${l} Lv.${r} required`)}">Lv.${r}</span>`;const v='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',X=`<span class="item-req-pill is-lvl${h}" title="${a(q?`Requires ${l} Lv.${r} (you are Lv.${f})`:`Requires ${l} Lv.${r}`)}">${a(`${l} Lv.${r}`)}</span>`;return`${T}${v}${X}`}const z=i?xt(i):null,L=z!==null&&z<K,Q=i!==void 0&&i.level<Z,Y=L?" is-req-unmet":"",w=Q?" is-req-unmet":i?" is-req-met":"";if(t.mini){const c=K>0?`<span class="item-req-pill is-job is-job-${K} is-mini${Y}" title="${K===1?"1st Job required":"2nd Job required"}">${K===1?"1st":"2nd"}</span>`:"",g=`<span class="item-req-pill is-lvl is-mini${w}" title="Character Level ${Z} required">Lv.${Z}</span>`;return`${T}${c}${g}`}const S=K===2?"2nd Job":K===1?"1st Job":"Beginner+",M=K===2?`Requires 2nd Job (Lv.${Ce}+)`:K===1?`Requires 1st Job (${b.classId?b.label:"Class"}, Lv.${Te}+)`:"Usable by Beginner (Lv.1+) and higher jobs",u=Q?`Requires Character Level ${Z} (you are Level ${i?.level??1})`:`Requires Character Level ${Z}`,y=`<span class="item-req-pill is-job is-job-${K}${Y}" title="${a(M)}">${S}</span>`,C=`<span class="item-req-pill is-lvl${w}" title="${a(u)}">Lv.${Z}</span>`;return`${T}${y}${C}`}function Ao(){document.getElementById("equip-error-popup")?.remove()}function Us(e,s){Ao();const t=s.filter(T=>T.trim().length>0);if(t.length===0)return;const o=document.createElement("div");o.id="equip-error-popup",o.className="equip-error-overlay",o.setAttribute("role","alertdialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","Cannot Equip Item");const i=e?he[e.rarity].color:"#fca5a5",b=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",p=e?`
      <div class="equip-error-item-row">
        ${Ae(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${i}">${a(e.name)}${b}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";o.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${p}
      <ul class="equip-error-reasons">
        ${t.map(T=>`<li>${a(T)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const d=()=>{window.removeEventListener("keydown",$),o.remove()},$=T=>{(T.key==="Escape"||T.key==="Enter")&&(T.preventDefault(),d())};o.addEventListener("click",T=>{T.target===o&&d()}),o.querySelectorAll("[data-close-equip-err]").forEach(T=>{T.addEventListener("click",d)}),window.addEventListener("keydown",$),document.body.appendChild(o)}function st(e,s,t=""){const o=gt(e);if(!o.classId)return"";const i=!!(s&&o.classId!==s);return`<span class="item-tile-cls-pip ${o.cssMod}${i?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${o.short}</span>`}function Ae(e,s,t={}){const o=he[s].color,i=$e(e),b=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",p=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",d=st(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${o}88; box-shadow: inset 0 0 12px ${o}24;">
      <img src="${i}" alt="" class="item-sprite-img" draggable="false" />
      ${d}
      ${b}
      ${p}
    </div>`}function Nt(e,s){const t=e.getContext("2d");if(!t)return;const o=e.width,i=e.height;t.clearRect(0,0,o,i);const b=s.equipment.weapon?.upgradeLevel??0,p=b>=8?"rgba(255, 213, 79, 0.34)":b>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",d=t.createRadialGradient(o*.5,i*.48,8,o*.5,i*.48,o*.46);d.addColorStop(0,p),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.fillRect(0,0,o,i),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(o*.5,i*.87,o*.31,i*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(o*.5,i*.86,o*.29,i*.075,0,0,Math.PI*2),t.stroke();const $=ha(s.equipment),T=ya(s.classId,Ze.pose,$,s.cosmetics),_=Math.round(o*.78),B=Math.round(_*($a/ka)),O=_+B*2,J=Math.round((o-_)/2),ee=Math.round(i*.86-_+4);t.save(),t.imageSmoothingEnabled=!1,Ze.flip&&(t.translate(o,0),t.scale(-1,1)),t.drawImage(T,J-B,ee-B,O,O),t.restore()}const Ze={pose:"idle",flip:!1};function Po(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function Gs(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const n={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedPouchItemKey:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,confirmDeleteBarIdx:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,gearBrowserTab:"sets",gearSetsFilter:"all",selectedBestiaryId:null,selectedWorldMapZoneId:null,selectedWorldMapRegionId:null,pendingFocusWorldMapTooltip:!1,worldMapLayer:null,worldMapRegionId:null,worldMapZoneViewId:null,locatedFriendName:null,worldMapSearchOpen:!1,worldMapSearchQuery:"",worldMapSubAreaHighlight:null,worldMapZoom:1,worldMapFocusX:.5,worldMapFocusY:.5,worldMapLegendCollapsed:null,worldMapScrollLeft:0,worldMapScrollTop:0,worldMapInteracting:!1,worldMapLastTransitionAt:0,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",activePouchDrawer:"auto",bagSearchOpen:!1,bagSearchQuery:"",questSearchOpen:!1,bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:Ma[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function Kt(e){if(e.kind!=="equipment")return"";const s=ue[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?la(s):5,o=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${o>0?` • +${o} Scrolled`:""}</span>`}function bt(e,s=!1){if(!e.legendaryAspect)return"";const t=Ca[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${a(t.description)}"><strong>★ ${a(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${a(t.name)}</strong>
      <span>${a(t.description)}</span>
    </div>`:""}function Ws(e,s){const t=e.equipment[s];if(!t){const d=$e(ga[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${d}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${Fe[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${Fe[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const o=he[t.rarity],i=We(t),b=t.setId??ue[t.templateId]?.setId,p=b?`<span class="set-tag-pill" style="color:${tt[b].color}">${a(tt[b].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${o.color}66">
      ${Ae(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${o.color}">${a(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${Fe[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?a(t.description):Re(i)}</div>
        ${bt(t,!0)}
        <div class="item-meta-pills">${Qe(t,e)}${Kt(t)}${p}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let ze=null,Ks=!1;function nl(){return!!(ze&&ze.isConnected)}function x(e){if(e&&n.activeEquipTooltipOwner&&n.activeEquipTooltipOwner!==e)return;const s=e??n.activeEquipTooltipOwner;ze&&(ze.remove(),ze=null),(!e||e==="character")&&(n.inspectedEquipSlot=null,n.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(n.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(n.inspectedBagItemId=null,n.inspectedPouchItemKey=null,n.inspectedQuestPouchId=null),(!e||e==="spells")&&(n.inspectedSpellEntryId=null),(!e||e==="skills")&&(n.inspectedSkillKey=null,n.inspectedCollectionEntryId=null),(!e||e==="forge")&&(n.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(n.inspectedShopOfferId=null),(!e||e==="codex")&&(n.selectedBestiaryId=null),(!e||e==="world_map")&&(n.selectedWorldMapZoneId=null,n.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(n.selectedSellItemId=null,n.inspectedMarketListingId=null),(!e||e==="talents")&&(n.inspectedTreeNodeId=null),n.activeEquipTooltipOwner=null,n.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(o=>{o.classList.remove("is-selected");const i=o.dataset.baseBorderColor;i?o.style.borderColor=i:(o.classList.contains("equip-icon-btn")||o.classList.contains("compact-slot-tile"))&&o.style.removeProperty("border-color")})}function Ro(){Ks||(Ks=!0,document.addEventListener("pointerdown",e=>{if(!ze)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||x()}),window.addEventListener("resize",()=>x()))}function Ho(e,s,t){const o=s.getBoundingClientRect(),i=window.innerWidth,b=window.innerHeight,p=8,d=8,$=s.closest(".rpg-window");let T=p;$&&$.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(Y=>{const w=Y.getBoundingClientRect();w.width>0&&w.height>0&&w.bottom>T&&w.bottom<b*.68&&(T=Math.max(T,w.bottom+4))});const _=Math.max(160,b-p*2);e.style.maxHeight=`${_}px`,e.classList.toggle("is-scrollable",e.scrollHeight>_+2);const B=e.offsetWidth,O=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const J=o.right+d+B<=i-p,ee=o.left-d-B>=p,K=$?.getBoundingClientRect()??null;let Z=t;if(t==="right"){const Q=K?o.right+d<K.right-8:!1,Y=K?o.left-d-B<=K.left+8:!1,w=T>p+20&&o.top-4<T;ee&&w&&Q&&Y?Z="left":Z=J?"right":ee?"left":"vertical"}else t==="left"&&(Z=ee?"left":J?"right":"vertical");let z=p,L=p;if(Z==="right"||Z==="left"){z=Z==="right"?o.right+d:o.left-d-B,z=Math.max(p,Math.min(i-B-p,z));const Y=(K?z<K.right-4&&z+B>K.left+4:!1)&&b-O-p>=T?T:p;L=Math.max(Y,Math.min(b-O-p,o.top-4));const w=Math.max(14,Math.min(O-14,o.top+o.height/2-L));e.classList.add(Z==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(w)}px`)}else{const Q=o.bottom+d+O<=b-p,Y=o.top-d-O>=T,w=Q||!Y;L=w?o.bottom+d:o.top-d-O;const S=b-O-p>=T?T:p;L=Math.max(S,Math.min(b-O-p,L)),z=Math.max(p,Math.min(i-B-p,o.left+o.width/2-B/2));const M=Math.max(14,Math.min(B-14,o.left+o.width/2-z));e.classList.add(w?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(M)}px`)}e.style.left=`${Math.round(z)}px`,e.style.top=`${Math.round(L)}px`}function He(e){Ro();const s=new Set([e.owner]);n.activeEquipTooltipOwner&&s.add(n.activeEquipTooltipOwner),s.forEach(d=>{document.querySelectorAll(`[data-tt-owner="${d}"].is-selected`).forEach($=>{$.classList.remove("is-selected"),$.dataset.baseBorderColor&&($.style.borderColor=$.dataset.baseBorderColor)})}),ze&&(ze.remove(),ze=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,o=document.createElement("div");o.id="equip-stat-tooltip",o.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,o.setAttribute("role","dialog"),o.setAttribute("aria-label",e.ariaLabel??"Details"),o.dataset.tooltipOwner=e.owner,o.style.borderColor=e.borderColor,o.innerHTML=e.html;const i=e.anchorEl.closest(".rpg-window"),b=Array.from(document.querySelectorAll(".rpg-window")).reduce((d,$)=>Math.max(d,parseInt($.style.zIndex||"50",10)||50),50),p=i&&parseInt(i.style.zIndex||"50",10)||50;o.style.zIndex=String(Math.max(b,p)+25),o.style.visibility="hidden",o.style.left="8px",o.style.top="8px",t.appendChild(o),Ho(o,e.anchorEl,e.preferredSide??"right"),o.style.visibility="visible",e.bindEvents?.(o),ze=o,n.activeEquipTooltipOwner=e.owner,n.activeEquipTooltipKey=e.key}function Oo(e,s,t,o,i,b){He({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:o,preferredSide:i,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:b})}function Oe(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{n.activeEquipTooltipOwner===s&&x(s)},{passive:!0}))}function No(e,s,t,o,i,b,p=!1){const{player:d}=s,$=(_,B)=>{const O=ue[_.templateId];if(!O)return;n.inspectedShopOfferId=_.templateId;const J=O.defaultRarity??(_.templateId==="safe_charm"?"rare":_.templateId==="starlight_stone"?"uncommon":"common"),ee=he[J],K=p&&d.inventory.some(w=>w.templateId===_.templateId),Z=gs(_.templateId),z=!!(Z&&!fs(d,Z)),L=Z?na[Z]:null,Q=O.kind==="equipment"&&O.slot&&O.baseStats?ut(d,O.baseStats,O.slot,!0):"",Y=`
      <div class="equip-tooltip-head">
        ${Ae(_.templateId,J,{compact:!0,viewerClassId:d.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${ee.color}">${a(O.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Qe(O,d)}
            <span class="gold-pill">${_.price}g</span>
            ${K?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${a(O.description)}</div>
      ${Q}
      ${z&&L?`<div class="quest-lock-note">${F("lock","px-icon-xs")} Complete <strong>${a(L.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${_.templateId}" ${z||d.gold<_.price?"disabled":""}>
          ${z?`${F("lock","px-icon-xs")} Quest Locked`:`Buy (${_.price}g)`}
        </button>
      </div>`;He({owner:t,key:`shop:${_.templateId}`,anchorEl:B,html:Y,borderColor:ee.color,preferredSide:"right",ariaLabel:O.name,bindEvents:w=>{w.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x(t)}),w.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:_.templateId})})}})},T=o.map(_=>{const B=ue[_.templateId];if(!B)return"";const O=B.defaultRarity??(_.templateId==="safe_charm"?"rare":_.templateId==="starlight_stone"?"uncommon":"common"),J=he[O],ee=gs(_.templateId),K=!!(ee&&!fs(d,ee)),Z=p&&d.inventory.some(Q=>Q.templateId===_.templateId),z=n.activeEquipTooltipOwner===t&&n.inspectedShopOfferId===_.templateId,L=gt(B);return`
        <button
          type="button"
          class="compact-shop-tile${z?" is-selected":""}${K?" is-dimmed":""}"
          data-inspect-shop="${_.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${J.color}"
          style="border-color:${z?"#ffe07d":J.color};"
          title="${a(B.name)} • ${a(L.label)} (${_.price}g)"
        >
          <img src="${$e(_.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${K?`<span class="compact-tile-warn">${F("lock","px-icon-xs")}</span>`:Z?'<span class="compact-tile-key">✓</span>':""}
          ${st(B,d.classId,"is-tr")}
          <span class="compact-shop-price">${_.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${i}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${T}</div>
  `,Oe(e,t),yt(e,s,b),e.querySelectorAll("[data-inspect-shop]").forEach(_=>{_.addEventListener("click",()=>{const B=_.dataset.inspectShop,O=o.find(J=>J.templateId===B);O&&(n.activeEquipTooltipOwner===t&&n.activeEquipTooltipKey===`shop:${B}`?x(t):$(O,_))})}),n.activeEquipTooltipOwner===t&&n.inspectedShopOfferId){const _=o.find(O=>O.templateId===n.inspectedShopOfferId),B=_?e.querySelector(`[data-inspect-shop="${n.inspectedShopOfferId}"]`):null;_&&B?$(_,B):x(t)}}function rl(e){const s=sa(e);if(aa[s]){const t=oa(s);n.worldMapLayer="region",n.worldMapRegionId=t.id,n.worldMapZoneViewId=s,n.selectedWorldMapZoneId=s,n.selectedWorldMapRegionId=null,n.pendingFocusWorldMapTooltip=!0,n.worldMapSubAreaHighlight=null,n.worldMapSearchOpen=!1}}function il(e,s){n.locatedFriendName=e,n.selectedWorldMapRegionId=null,n.worldMapSearchOpen=!1,n.worldMapSubAreaHighlight=null,n.worldMapZoom=1,n.worldMapFocusX=.5,n.worldMapFocusY=.5,n.worldMapScrollLeft=0,n.worldMapScrollTop=0;const t=s?sa(s):null,o=t?Ea[t]:void 0;if(t&&aa[t]&&o&&!o.isInterior){const i=oa(t);n.worldMapRegionId=i.id,n.worldMapZoneViewId=t,n.worldMapLayer="zone",n.selectedWorldMapZoneId=t,n.pendingFocusWorldMapTooltip=!1}else n.worldMapRegionId="heartland_valleys",n.worldMapZoneViewId="valenhold",n.worldMapLayer="region",n.selectedWorldMapZoneId=null,n.pendingFocusWorldMapTooltip=!1}function cl(){n.worldMapLayer=null,n.worldMapRegionId=null,n.worldMapZoneViewId=null,n.selectedWorldMapRegionId=null,n.selectedWorldMapZoneId=null,n.pendingFocusWorldMapTooltip=!1,n.locatedFriendName=null,n.worldMapSearchOpen=!1,n.worldMapSearchQuery="",n.worldMapSubAreaHighlight=null,n.worldMapZoom=1,n.worldMapFocusX=.5,n.worldMapFocusY=.5,n.worldMapScrollLeft=0,n.worldMapScrollTop=0,n.worldMapInteracting=!1,n.worldMapLastTransitionAt=0}const je=new Map;function Do(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(o=>o.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function fa(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${Do(e).map(o=>`<button type="button" class="bank-split-chip${s===o.qty?" active":""}" data-split-qty="${o.qty}">${o.label}</button>`).join("")}
    </div>`}function jo(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const zo={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let Lt="stock",lt=null,vt=null,Js=null,Ue=null,Ge=null,et=null,Dt=null,jt=null,zt=null,Ys=!1;const Vt=new WeakMap;function rt(){return Ue?Promise.resolve(Ue):(Dt||(Dt=_s(()=>import("./socialPanel-BWXfC3ZQ.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(Ue=e,e)).catch(e=>{throw Dt=null,e})),Dt)}function it(){return Ge?Promise.resolve(Ge):(jt||(jt=_s(()=>import("./skillingPanel-BUmm9xsk.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(Ge=e,e)).catch(e=>{throw jt=null,e})),jt)}function Ct(){return et?Promise.resolve(et):(zt||(zt=_s(()=>import("./atlasPanel-D1DOgvBD.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(et=e,e)).catch(e=>{throw zt=null,e})),zt)}function dl(){if(Ys||typeof window>"u")return;Ys=!0;const e=()=>{rt().catch(()=>{}),it().catch(()=>{})},s=window;typeof s.requestIdleCallback=="function"?s.requestIdleCallback(e,{timeout:4e3}):window.setTimeout(e,1800)}function Me(e,s,t,o,i,b){if(Vt.set(e,{modal:s,ctx:t}),o){b(o,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${a(Xs(s))}…</div>`),i().then(p=>{delete e.dataset.lazyLoading;const d=Vt.get(e);!e.isConnected||!d||d.modal!==s||b(p,e,d.ctx)}).catch(()=>{delete e.dataset.lazyLoading;const p=Vt.get(e);!e.isConnected||!p||p.modal!==s||(e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Could not load ${a(Xs(s))}. Re-open to retry.</div>`)})}function Xs(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"quest_board":return"Town Quest Board";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function pl(e,s,t){switch(Vt.set(e,{modal:s,ctx:t}),s){case"character":Qo(e,t);break;case"inventory":qe(e,t);break;case"bank":mt(e,t);break;case"market":Me(e,s,t,et,Ct,(o,i,b)=>o.renderMarket(i,b));break;case"talents":ks(e,t);break;case"jobs":Ko(e,t);break;case"quests":Ut(e,t);break;case"quest_board":Yo(e,t);break;case"dialogue":Uo(e,t);break;case"quest_complete":Go(e,t);break;case"forge":va(e,t);break;case"spells":It(e,t);break;case"skills":Me(e,s,t,Ge,it,(o,i,b)=>o.renderSkills(i,b));break;case"slayer":Me(e,s,t,et,Ct,(o,i,b)=>o.renderSlayer(i,b));break;case"world_map":Me(e,s,t,et,Ct,(o,i,b)=>o.renderWorldMap(i,b));break;case"pets":Me(e,s,t,et,Ct,(o,i,b)=>o.renderPets(i,b));break;case"cooking":Me(e,s,t,Ge,it,(o,i,b)=>o.renderCooking(i,b));break;case"smithing":Me(e,s,t,Ge,it,(o,i,b)=>o.renderSmithing(i,b));break;case"herblore":Me(e,s,t,Ge,it,(o,i,b)=>o.renderHerblore(i,b));break;case"runecrafting":Me(e,s,t,Ge,it,(o,i,b)=>o.renderRunecrafting(i,b));break;case"skilling_vendor":Me(e,s,t,Ge,it,(o,i,b)=>o.renderSkillingVendor(i,b));break;case"party":Me(e,s,t,Ue,rt,(o,i,b)=>o.renderPartyAndPq(i,b));break;case"guild":Me(e,s,t,Ue,rt,(o,i,b)=>o.renderGuild(i,b));break;case"friends":Me(e,s,t,Ue,rt,(o,i,b)=>o.renderFriends(i,b));break;case"inspect":Me(e,s,t,Ue,rt,(o,i,b)=>o.renderInspect(i,b));break;case"trade":Me(e,s,t,Ue,rt,(o,i,b)=>o.renderTrade(i,b));break;case"codex":Me(e,s,t,et,Ct,(o,i,b)=>o.renderCodex(i,b));break;case"chat":Me(e,s,t,Ue,rt,(o,i,b)=>o.renderChat(i,b));break;case"merchant":Mt(e,t);break;case"settings":ma(e,t);break}}function Zs(e,s,t){const o=e.equipment[s];if(!o){const p=$e(ga[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${Fe[s]} (Empty)"
        aria-label="${Fe[s]} Empty"
      >
        <img src="${p}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Bo[s]}</span>
      </button>`}const i=he[o.rarity],b=gt(o);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${i.color}"
      style="border-color: ${t?"#ffe07d":i.color};"
      title="${a(o.name)}${o.upgradeLevel>0?` +${o.upgradeLevel}`:""} • ${a(b.label)}"
      aria-label="${a(o.name)} (${a(b.label)})"
    >
      <img src="${$e(o.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${st(o,e.classId)}
      ${o.upgradeLevel>0?`<span class="compact-tile-upg">+${o.upgradeLevel}</span>`:""}
    </button>`}function Fo(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${Fe[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${Fe[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const o=he[t.rarity],i=We(t),b=t.setId??ue[t.templateId]?.setId,p=b?tt[b]:null,d=p?ys[p.difficulty]:null,$=p?`<span class="set-tag-pill" style="color:${p.color}">${a(p.name)}</span>${d&&p.difficulty!=="accessible"?`<span class="gear-tier-pill" style="border-color:${d.color}77; color:${d.color}">${a(d.shortLabel)}</span>`:""}`:"";return{borderColor:o.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${o.color}99;">
          <img src="${$e(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${st(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${o.color}">${a(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${o.color}">${o.label}</span>
            ${Qe(t,e)}
            <span class="equip-slot-tag">${Fe[s]}</span>
            ${t.kind==="equipment"?(()=>{const T=Math.max(1,t.minLevel??1),_=ko(T);return`<span class="gear-tier-pill" style="border-color:${_.accentColor}77; color:${_.accentColor}">Era ${_.era} · Lv.${T}</span>`})():""}
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?a(t.description):Re(i)}</div>
      ${bt(t,!0)}
      <div class="item-meta-pills">${Kt(t)}${$}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function bs(e,s,t,o){const{html:i,borderColor:b}=Fo(s.player,t),p=$s.includes(t)?"right":"left";Oo("character",o,i,b,p,d=>{d.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{x("character")}),d.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("inventory")}),d.querySelector("[data-unequip]")?.addEventListener("click",()=>{x("character"),s.send({type:"unequip_slot",slot:t})})}),Oe(e,"character")}function Qo(e,s){const{player:t,compactPhone:o,characterSubTab:i}=s,b=da(t),p=$t[t.classId],d=t.subClass?De[t.subClass]:null,$=pa(t),T=ao(t).length,_=oo(t),B=lo(t.toolBelt).length,O=`
    <div class="talents-tabs char-tabs-3" role="tablist">
      <button type="button" role="tab" aria-selected="${i==="gear"?"true":"false"}" class="talents-tab-btn${i==="gear"?" active":""}" data-char-subtab="gear">${F("sword_cross","px-icon-xs")} Gear</button>
      <button type="button" role="tab" aria-selected="${i==="belt"?"true":"false"}" class="talents-tab-btn${i==="belt"?" active":""}" data-char-subtab="belt">${F("node_anvil","px-icon-xs")} Belt (${B}/7)</button>
      <button type="button" role="tab" aria-selected="${i==="style"?"true":"false"}" class="talents-tab-btn${i==="style"?" active":""}" data-char-subtab="style">${F("sparkle","px-icon-xs")} Style (${T}/${ls.length})</button>
    </div>
  `;if(i==="belt"){n.activeEquipTooltipOwner==="character"&&x("character");const S=no.map(M=>{const u=ro[M],y=t.toolBelt?.[M],C=y?he[y.rarity]:null,c=y?ue[y.templateId]?.toolTier??1:0;return`
        <div class="belt-slot-card" style="border-color:${y?`${C.color}66`:"rgba(255,255,255,0.1)"}; background:${y?"rgba(28,22,16,0.9)":"rgba(18,14,12,0.52)"};">
          <div class="belt-slot-top">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${y?C.color:"#475569"}; opacity:${y?1:.42}; flex-shrink:0;">
              <img src="${$e(y?y.templateId:u.placeholderIcon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="belt-slot-meta">
              <div class="belt-slot-name" style="color:${y?C.color:"var(--ink-muted)"};" title="${a(y?y.name:u.shortLabel)}">
                ${a(y?y.name:u.shortLabel)}
              </div>
              <div class="belt-slot-sub">
                ${y?`${u.skillName} · Tier ${c}`:`Empty ${u.shortLabel} slot`}
              </div>
            </div>
          </div>
          ${y?`<div class="belt-slot-foot">
                   <span style="font-size:0.6rem; color:#86efac; font-weight:700;">Auto-drawn ✓</span>
                   <button type="button" class="btn-secondary btn-xs" data-belt-remove="${M}" title="Move back to Backpack">To Bag</button>
                 </div>`:""}
        </div>`}).join("");e.innerHTML=`
      ${O}
      <div style="font-size:0.68rem; color:var(--ink-muted); margin-bottom:6px; line-height:1.3;">
        Equipped gathering tools auto-draw while skilling — your combat weapon stays equipped. Tap any tool in <strong>Bag</strong> → <strong>To Tool Belt</strong>.
      </div>
      <div class="belt-slot-grid">${S}</div>
    `,e.querySelectorAll("[data-char-subtab]").forEach(M=>{M.addEventListener("click",()=>{s.onSetCharacterSubTab(M.dataset.charSubtab)})}),e.querySelectorAll("[data-belt-remove]").forEach(M=>{M.addEventListener("click",()=>{const u=M.dataset.beltRemove;u&&s.send({type:"tool_belt_remove",slot:u})})});return}if(i==="style"){n.activeEquipTooltipOwner==="character"&&x("character");const S=t.cosmetics?.hairStyle??"classic",M=t.cosmetics?.hairColor??"",u=t.cosmetics?.cloakTint??null,y=t.cosmetics?.titleId??null,C=io.map(f=>`<button type="button" class="style-chip-btn${S===f.id?" active":""}" data-cosmetic-hair-style="${f.id}">${a(f.label)}</button>`).join(""),c=co.map(f=>`<button type="button" class="style-swatch-btn${M===f.hex?" active":""}" data-cosmetic-hair-color="${f.hex??""}" style="background:${f.hex??"#666"};" title="Hair: ${a(f.label)}" aria-label="${a(f.label)}"></button>`).join(""),g=po.map(f=>`<button type="button" class="style-swatch-btn${(u??"")===(f.hex??"")?" active":""}${f.hex?"":" is-reset"}" data-cosmetic-cloak="${f.hex??""}" style="${f.hex?`background:${f.hex};`:""}" title="Cloak Dye: ${a(f.label)}" aria-label="${a(f.label)}">${f.hex?"":"↺"}</button>`).join(""),r=[`<button type="button" class="title-badge-btn${y?"":" active"}" data-cosmetic-title="">No Title</button>`,...ls.map(f=>{const q=f.isUnlocked(t),h=y===f.id;return`
          <button
            type="button"
            class="title-badge-btn${h?" active":""}${q?"":" is-locked"}"
            data-cosmetic-title="${f.id}"
            ${q?"":"disabled"}
            style="${q?`border-color:${f.badgeColor}66;`:""}"
            title="${a(q?`${f.label} — Tap to display above your hero`:`Locked: ${f.unlockHint}`)}"
          >
            <span style="color:${q?f.badgeColor:"var(--ink-muted)"}; font-weight:700;">${q?`«${a(f.label)}»`:`${F("lock","px-icon-xs")} ${a(f.label)}`}</span>
            <small>${q?h?"Equipped ✓":"Equip":a(f.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${O}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${a(t.name)}</strong>
          <div class="item-stats-line">${_?`<span style="color:${_.badgeColor}; font-weight:700;">«${a(_.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${C}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${c}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${g}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${T}/${ls.length})</h3>
        <div class="titles-grid">${r}</div>
      </div>
    `;const l=e.querySelector("#paper-doll-canvas");l&&Nt(l,t),e.querySelectorAll("[data-char-subtab]").forEach(f=>{f.addEventListener("click",()=>{s.onSetCharacterSubTab(f.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(f=>{f.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:f.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(f=>{f.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:f.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(f=>{f.addEventListener("click",()=>{const q=f.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:q||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(f=>{f.addEventListener("click",()=>{const q=f.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:q||null})})});return}!o&&n.activeEquipTooltipOwner==="character"&&x("character");const J=o?$s.map(S=>Zs(t,S,n.inspectedEquipSlot===S)).join(""):$s.map(S=>Ws(t,S)).join(""),ee=o?Vs.map(S=>Zs(t,S,n.inspectedEquipSlot===S)).join(""):Vs.map(S=>Ws(t,S)).join(""),K=b.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${b.activeSets.map(S=>{const u=tt[S.id].tiers.map(y=>`<span class="set-tier-chip ${S.equippedCount>=y.pieces?"active":"inactive"}">(${y.pieces}pc) ${a(y.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${S.color}">${a(S.name)} (${S.equippedCount}/${S.totalPieces})</strong>
                    <div class="set-tier-chips">${u}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",Z=Gt.map(S=>`<div class="stat-box"><span>${Wt[S].label}</span><strong>${$[S]}</strong></div>`).join(""),z=["Bossing","Farming","Skilling"],L=(S,M)=>{const u=t.loadouts?.[S]??null,y=u?.name??z[S]??`Set ${S+1}`;n.inspectedLoadoutSlot=S;const C=u?.equipmentNames?Object.entries(u.equipmentNames).filter(([,l])=>!!l):[],c=C.length>0?C.map(([l,f])=>`<div class="loadout-tt-row"><span>${a(Fe[l]??l)}</span><strong>${a(f)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',g=u?.actionBars?.length??0,r=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${S+1}: ${a(y)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${c}</div>
      ${g>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${g} action bar${g===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${a(y)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${u?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${u?"Save &amp; Rename":"Save Current"}</button>
        ${u?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;He({owner:"character",key:`loadout:${S}`,anchorEl:M,html:r,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${S+1}`,bindEvents:l=>{l.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("character")}),l.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{x("character"),s.send({type:"apply_loadout",slot:S})});const f=l.querySelector("#btn-loadout-tt-save");f?.addEventListener("click",()=>{const h=l.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(u&&f.dataset.confirmed!=="1"){f.dataset.confirmed="1",f.textContent="Confirm Overwrite?",f.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:S,name:h||void 0})});const q=l.querySelector("#btn-loadout-tt-delete");q?.addEventListener("click",()=>{if(q.dataset.confirmed!=="1"){q.dataset.confirmed="1",q.textContent="Confirm Delete?";return}x("character"),s.send({type:"delete_loadout",slot:S})})}})},Q=Array.from({length:uo},(S,M)=>{const u=t.loadouts?.[M]??null,y=u?.name??z[M]??`Set ${M+1}`,C=u?Object.keys(u.equipmentIds??{}).length:0,c=n.activeEquipTooltipOwner==="character"&&n.inspectedLoadoutSlot===M;return`
      <div class="loadout-slot-card${u?" is-saved":""}${c?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${M}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${M+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${M+1}</span>
            <strong class="loadout-slot-name">${a(y)}</strong>
          </div>
          <div class="loadout-slot-count">${u?`${C} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${M}" ${u?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${M}" data-has-preset="${u?"1":"0"}" title="${u?"Overwrite saved gear & action bars in slot "+(M+1):"Save current worn gear & action bars into slot "+(M+1)}">Save</button>
        </div>
      </div>`}).join(""),Y=ua(t);e.innerHTML=`
    ${O}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${o?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${J}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${a(t.guildTag)}]</span> `:""}${a(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level}<span style="opacity:0.65;">/${bo}</span> ${d?`<span style="color:${d.color}; font-weight:700;">${a(d.name)}</span>`:xt(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${a(p.name)} path)</span>`:a(p.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
              <div class="char-era-strip">
                <span class="char-era-pill" style="border-color:${Y.era.color}66; color:${Y.era.color};">Era ${Y.era.era} · ${a(Y.era.name)}</span>
                <span class="char-era-pill">Total Lv.${Y.totalLevel}/${Y.maxTotalLevel}</span>
              </div>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${Gs(Ze.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${ee}</div>
        </div>
      </div>
      <div class="char-landscape-right">
        ${K}
        <div>
          <div class="stats-summary">
            <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?b.magicPower:b.attackPower}</strong></div>
            <div class="stat-box"><span>DEFENSE</span><strong>${b.defense}</strong></div>
            <div class="stat-box"><span>CRIT</span><strong>${b.critChance}%</strong></div>
            <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${b.primarySkillLevel}</strong></div>
          </div>
        </div>
        <div class="char-core-strip">
          <div class="stats-summary">${Z}</div>
          ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
        </div>
        <div class="loadout-presets-card">
          <div class="loadout-presets-head">
            <strong>Gear Loadout Presets</strong>
            <span>Tap preset to preview, rename, or delete</span>
          </div>
          <div class="loadout-presets-grid">${Q}</div>
        </div>
      </div>
    </div>
  `;const w=e.querySelector("#paper-doll-canvas");if(w&&Nt(w,t),e.querySelectorAll("[data-char-subtab]").forEach(S=>{S.addEventListener("click",()=>{s.onSetCharacterSubTab(S.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",S=>{const M=Po(t.classId),u=M.indexOf(Ze.pose);Ze.pose=M[(u+1)%M.length],S.currentTarget.textContent=`Pose: ${Gs(Ze.pose)}`,w&&Nt(w,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Ze.flip=!Ze.flip,w&&Nt(w,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(S=>{S.addEventListener("click",M=>{M.stopPropagation();const u=S.dataset.inspectSlot;if(n.inspectedEquipSlot===u&&n.activeEquipTooltipOwner==="character"){x("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(y=>{const C=y===S;y.classList.toggle("is-selected",C),C?y.style.borderColor="#ffe07d":y.dataset.baseBorderColor?y.style.borderColor=y.dataset.baseBorderColor:y.style.removeProperty("border-color")}),n.inspectedEquipSlot=u,bs(e,s,u,S)})}),o&&n.inspectedEquipSlot&&n.activeEquipTooltipOwner==="character"){const S=e.querySelector(`[data-inspect-slot="${n.inspectedEquipSlot}"]`);if(S){const M=S.getBoundingClientRect();M.width>0&&M.height>0?bs(e,s,n.inspectedEquipSlot,S):requestAnimationFrame(()=>{n.inspectedEquipSlot&&S.isConnected&&bs(e,s,n.inspectedEquipSlot,S)})}else x("character")}e.querySelectorAll("[data-unequip]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"unequip_slot",slot:S.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(S=>{S.addEventListener("click",()=>{const M=Number(S.dataset.inspectLoadout);Number.isFinite(M)&&(n.activeEquipTooltipOwner==="character"&&n.activeEquipTooltipKey===`loadout:${M}`?x("character"):L(M,S))})}),e.querySelectorAll("[data-save-loadout]").forEach(S=>{S.addEventListener("click",()=>{const M=Number(S.dataset.saveLoadout);if(Number.isFinite(M)){if(S.dataset.hasPreset==="1"&&S.dataset.confirmed!=="1"){S.dataset.confirmed="1",S.textContent="Overwrite?",S.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:M})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(S=>{S.addEventListener("click",()=>{const M=Number(S.dataset.applyLoadout);Number.isFinite(M)&&(x("character"),s.send({type:"apply_loadout",slot:M}))})})}function qe(e,s){const{player:t,compactPhone:o,isBankOpen:i}=s,[b,p]=as(t),d=t.questItems??[],$=n.bagSearchQuery.trim().toLowerCase(),T=n.bagSubTab,_=t.inventory.length>=os,B=Je.reduce((c,g)=>c+Ye(t.resourcePouches,g),0),O=Je.reduce((c,g)=>{const r=Xe[g],l=t.skills?.[r.skillKey]?.level??1;return c+wt(l).capacity},0),J=Je.some(c=>{const g=Xe[c],r=t.skills?.[g.skillKey]?.level??1,{capacity:l}=wt(r);return l>0&&Ye(t.resourcePouches,c)>=l}),ee=`
    <div class="bag-inventory-tabs is-2col" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${T==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${T==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Bag</span>
        <span class="bag-inv-tab-pill" style="${_?"color:#fca5a5; border-color:rgba(248,113,113,0.6);":""}">${t.inventory.length}/${os}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${T==="pouches"?"true":"false"}"
        class="bag-inv-tab-btn${T==="pouches"?" active":""}"
        data-bag-subtab="pouches"
      >
        <span>Pouches</span>
        <span class="bag-inv-tab-pill" style="${J?"color:#fde68a; border-color:rgba(250,204,21,0.58);":""}">${B}/${O}</span>
      </button>
    </div>
  `,K=`
    <button
      type="button"
      id="btn-bag-quest-toggle"
      class="btn-secondary btn-xs bag-quest-btn${T==="quest"?" is-active":""}"
      data-bag-quest-toggle="1"
      aria-pressed="${T==="quest"?"true":"false"}"
      title="View Quest Items (separate from Bag — cannot be banked, sold, or traded)"
    >${d.length>0?`Quest (${d.length})`:"Quest"}</button>
  `,Z=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.bagSubtab;!g||g===n.bagSubTab||(n.bagSubTab=g,x("inventory"),qe(e,s))})}),e.querySelectorAll("[data-bag-quest-toggle]").forEach(c=>{c.addEventListener("click",()=>{n.bagSubTab=n.bagSubTab==="quest"?"backpack":"quest",x("inventory"),qe(e,s)})})},z=c=>Object.entries(t.resourcePouches?.[c]??{}).filter(([,r])=>r>0).map(([r,l])=>{const q=ue[r]?.defaultRarity??"common";return{tplId:r,qty:l,rarityIdx:ps.indexOf(q)}}).sort((r,l)=>l.rarityIdx-r.rarityIdx||l.qty-r.qty||r.tplId.localeCompare(l.tplId)),Q=n.activePouchDrawer&&n.activePouchDrawer!=="auto"?n.activePouchDrawer:t.activeSkill==="fishing"?"fish":t.activeSkill==="mining"?"ore":t.activeSkill==="woodcutting"?"log":Je.find(g=>Ye(t.resourcePouches,g)>0)??Je[0],Y=(c,g,r)=>{const l=Xe[c],f=ue[g],q=t.resourcePouches?.[c]?.[g]??0;if(!l||!f||q<=0){x("inventory");return}const h=f.defaultRarity??"common",v=he[h],X=So(t,"valenhold_sell_bonus")?1.15:1,ae=Math.max(1,Math.round(Math.max(1,f.sellValue)*X)),k=ae*q,j=Math.max(0,os-t.inventory.length)<=0,V=i?`
          <button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-tt-deposit="${c}:${g}:${q}">
            ${q>1?`Deposit All (×${q})`:"Deposit to Bank"}
          </button>
          ${q>1?`<button type="button" class="btn-secondary btn-xs" data-pouch-tt-deposit="${c}:${g}:1">Deposit ×1</button>`:""}
          <button type="button" class="btn-secondary btn-xs" data-pouch-tt-withdraw="${c}:${g}:1" ${j?'disabled title="Backpack is full"':""}>To Bag ×1</button>
        `:`
          <button type="button" class="btn-primary btn-xs" data-pouch-tt-withdraw="${c}:${g}:1" ${j?'disabled title="Backpack is full"':""}>To Bag ×1</button>
          ${q>1?`<button type="button" class="btn-secondary btn-xs" data-pouch-tt-withdraw="${c}:${g}:${q}" ${j?'disabled title="Backpack is full"':""}>To Bag All</button>`:""}
          <button type="button" class="btn-danger btn-xs" data-pouch-tt-sell="${c}:${g}:1">Sell ×1 (${ae}g)</button>
          ${q>1?`<button type="button" class="btn-danger btn-xs" data-pouch-tt-sell="${c}:${g}:${q}">Sell All (${k}g)</button>`:""}
        `,R=`
      <div class="equip-tooltip-head">
        ${Ae(g,h,{quantity:q,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${v.color}">${a(f.name)} ×${q}</strong>
            <button type="button" class="equip-tooltip-close" data-close-pouch-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${v.color}">${v.label}</span>
            <span class="item-rarity-pill" style="color:${l.color}; border-color:${l.color}55;">In ${a(l.shortName)}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${a(f.description)}</div>
      <div class="pouch-tt-meta">Value: <strong>${ae}g</strong> each${q>1?` · Stack: <strong>${k}g</strong>`:""}</div>
      <div class="equip-tooltip-actions">${V}</div>
    `;n.inspectedBagItemId=null,n.inspectedQuestPouchId=null,n.inspectedPouchItemKey=`${c}:${g}`,He({owner:"inventory",key:`pouch:${c}:${g}`,anchorEl:r,html:R,borderColor:v.color,preferredSide:i?"vertical":"left",ariaLabel:f.name,bindEvents:D=>{D.querySelector("[data-close-pouch-inspect]")?.addEventListener("click",()=>{x("inventory")}),D.querySelectorAll("[data-pouch-tt-withdraw]").forEach(A=>{A.addEventListener("click",()=>{const[G,te,ne]=A.dataset.pouchTtWithdraw.split(":");s.send({type:"pouch_withdraw_item",pouch:G,templateId:te,quantity:Number(ne)||1})})}),D.querySelectorAll("[data-pouch-tt-sell]").forEach(A=>{A.addEventListener("click",()=>{const[G,te,ne]=A.dataset.pouchTtSell.split(":");s.send({type:"pouch_sell_item",pouch:G,templateId:te,quantity:Number(ne)||1})})}),D.querySelectorAll("[data-pouch-tt-deposit]").forEach(A=>{A.addEventListener("click",()=>{const[G,te,ne]=A.dataset.pouchTtDeposit.split(":");s.send({type:"pouch_deposit_item",pouch:G,templateId:te,quantity:Number(ne)||1})})})}})},w=()=>{const g=[...Je].sort((D,A)=>{const G=Ye(t.resourcePouches,D),te=Ye(t.resourcePouches,A);return G>0!=te>0?te>0?1:-1:te!==G?te-G:Je.indexOf(D)-Je.indexOf(A)}).map(D=>{const A=Xe[D],G=t.skills?.[A.skillKey]?.level??1,{capacity:te}=wt(G),ne=Ye(t.resourcePouches,D),re=Math.min(100,Math.round(ne/Math.max(1,te)*100)),ge=Q===D,fe=ne>=te&&te>0,ve=z(D),we=ve.length>0?ve.slice(0,2).map(ce=>`<img src="${$e(ce.tplId)}" alt="" class="bag-pouch-mini-icon" draggable="false" />`).join(""):`<img src="${$e(A.iconTemplateId)}" alt="" class="bag-pouch-mini-icon is-empty" draggable="false" />`,ke=$&&ve.some(ce=>{const Se=ue[ce.tplId];return Se?Se.name.toLowerCase().includes($)||Se.description.toLowerCase().includes($):!1});return`
          <button
            type="button"
            class="bag-pouch-pill${ge?" is-open":""}${ne===0?" is-empty":""}${fe?" is-full":""}${ke?" is-search-hit":""}"
            style="--pouch-accent:${A.color};"
            data-pouch-toggle="${D}"
            aria-pressed="${ge?"true":"false"}"
            title="${a(A.name)} (${ne}/${te}) — Tap to view items"
          >
            <span class="bag-pouch-pill-icons">${we}</span>
            <span class="bag-pouch-pill-name">${a(A.shortName)}</span>
            <span class="bag-pouch-pill-count">${ne}/${te}${fe?" ✓":""}</span>
            <span class="bag-pouch-pill-bar"><span style="width:${re}%;"></span></span>
          </button>`}).join(""),r=Xe[Q],l=t.skills?.[r.skillKey]?.level??1,{capacity:f,nextTierLevel:q,nextCapacity:h}=wt(l),v=Ye(t.resourcePouches,Q),X=z(Q),ae=$?X.filter(D=>{const A=ue[D.tplId];return A?A.name.toLowerCase().includes($)||A.description.toLowerCase().includes($)||(A.defaultRarity??"common").toLowerCase().includes($):!1}):X,k=t.inventory.reduce((D,A)=>!A.locked&&zs(A.templateId)===Q?D+A.quantity:D,0),oe=k>0&&v<f,j=Math.min(k,Math.max(0,f-v)),V=X.length===0?`<div class="bag-pouch-empty-note">Empty — auto-fills while ${r.skillLabel.toLowerCase()}${k>0?", or tap Pack to store from Bag":""}.</div>`:ae.length===0?`<div class="bag-pouch-empty-note">No items in ${a(r.shortName)} match "${a(n.bagSearchQuery)}".</div>`:`<div class="compact-icon-grid pouch-tile-grid">${ae.map(({tplId:D,qty:A})=>{const G=ue[D],te=G?.defaultRarity??"common",ne=he[te],re=`${Q}:${D}`,ge=n.inspectedPouchItemKey===re&&n.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile pouch-item-tile${ge?" is-selected":""}"
                    data-inspect-pouch="${re}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${ne.color}"
                    style="border-color:${ge?"#ffe07d":ne.color};"
                    title="${a(G?.name??D)} ×${A} (${a(r.name)})"
                    aria-label="${a(G?.name??D)} ×${A}"
                  >
                    <img src="${$e(D)}" alt="" class="item-sprite-img" draggable="false" />
                    <span class="compact-tile-qty">×${A}</span>
                  </button>`}).join("")}</div>`,R=`
      <div class="bag-pouch-drawer" style="--pouch-accent:${r.color};">
        <div class="bag-pouch-drawer-head">
          <div class="bag-pouch-drawer-title">
            <strong style="color:${r.color};">${a(r.name)}</strong>
            <span class="bag-pouch-drawer-cap">${v}/${f}</span>
            ${q?`<span class="bag-pouch-drawer-next">Lv.${q}→${h}</span>`:'<span class="bag-pouch-drawer-next">MAX</span>'}
          </div>
          <div class="bag-pouch-drawer-actions">
            ${oe?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-pack="${Q}" title="Pack matching items from Backpack into ${a(r.shortName)}">Pack +${j}</button>`:""}
            ${i&&v>0?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-bank="${Q}">Bank (${v})</button>`:""}
            ${v>0?`<button type="button" class="btn-secondary btn-xs" data-pouch-empty="${Q}" ${_?'disabled title="Backpack is full"':""}>Empty</button>`:""}
          </div>
        </div>
        ${V}
      </div>
    `;return`
      <div class="bag-pouch-section">
        <div class="bag-pouch-dock" role="group" aria-label="Skill Pouches">${g}</div>
        ${R}
      </div>
    `},S=()=>{if(e.querySelectorAll("[data-pouch-toggle]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.pouchToggle;!g||g===Q||(n.activePouchDrawer=g,x("inventory"),qe(e,s))})}),e.querySelectorAll("[data-pouch-pack]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.pouchPack;g&&s.send({type:"pouch_pack_from_bag",pouch:g})})}),e.querySelectorAll("[data-pouch-empty]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.pouchEmpty;g&&(x("inventory"),s.send({type:"pouch_empty_to_bag",pouch:g}))})}),e.querySelectorAll("[data-pouch-bank]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.pouchBank;g&&(x("inventory"),s.send({type:"pouch_deposit_bank",pouch:g}))})}),e.querySelectorAll("[data-inspect-pouch]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.inspectPouch;if(n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey===`pouch:${g}`){x("inventory");return}const[r,l]=g.split(":");Y(r,l,c)})}),n.activeEquipTooltipOwner==="inventory"&&n.inspectedPouchItemKey){const[c,g]=n.inspectedPouchItemKey.split(":"),r=c,l=t.resourcePouches?.[r]?.[g]??0,f=l>0?e.querySelector(`[data-inspect-pouch="${n.inspectedPouchItemKey}"]`):null;l>0&&f?Y(r,g,f):x("inventory")}},M=c=>{if(c.locked)return null;const g=zs(c.templateId);if(!g)return null;const r=Xe[g],l=t.skills?.[r.skillKey]?.level??1,{capacity:f}=wt(l);return Ye(t.resourcePouches,g)<f?g:null},u='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';if(T==="pouches"){const c=n.bagSearchOpen||!!$,g=s.bankVaultTab==="shared";e.innerHTML=`
      ${ee}
      ${i?`<div class="bank-mode-strip">
               <span class="bank-mode-pill">${g?"Shared Vault":"Banking"}</span>
               <span class="bank-mode-meta">${B}/${O} stored</span>
               <div class="bag-toolbar-right">
                 ${K}
                 <button type="button" id="btn-bag-search-toggle" class="bag-search-toggle-btn${c?" is-active":""}" title="${c?"Hide search":"Search pouches"}" aria-label="Search Pouches" aria-expanded="${c?"true":"false"}">
                   ${u}${$?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
                 </button>
               </div>
             </div>`:`<div class="bag-toolbar-row">
               ${dt(t,o,K)}
               <div class="bag-toolbar-right">
                 <span class="gold-pill">${t.gold}g</span>
                 <button
                   type="button"
                   id="btn-bag-search-toggle"
                   class="bag-search-toggle-btn${c?" is-active":""}"
                   title="${c?"Hide search":"Search pouches"}"
                   aria-label="Search Pouches"
                   aria-expanded="${c?"true":"false"}"
                 >
                   ${u}${$?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
                 </button>
               </div>
             </div>`}
      ${c?`<div class="bag-search-bar">
               <input
                 id="bag-search-input"
                 class="bag-search-input"
                 type="text"
                 placeholder="Search pouches..."
                 value="${a(n.bagSearchQuery)}"
                 aria-label="Search Pouches"
               />
               ${n.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
             </div>`:""}
      ${pt(t)}
      ${w()}
    `,Z(),S(),Oe(e,"inventory"),i||yt(e,s,()=>qe(e,s)),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{c?(n.bagSearchOpen=!1,n.bagSearchQuery=""):n.bagSearchOpen=!0,x("inventory"),qe(e,s),n.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const r=e.querySelector("#bag-search-input");r?.addEventListener("input",()=>{const l=r.selectionStart??r.value.length;n.bagSearchQuery=r.value,x("inventory"),qe(e,s);const f=e.querySelector("#bag-search-input");f&&(f.focus(),f.setSelectionRange(l,l))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{n.bagSearchQuery="",x("inventory"),qe(e,s)});return}if(T==="quest"){const c=(l,f)=>{const q=l.quantity>1?` ×${l.quantity}`:"",h=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${$e(l.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${a(l.name)}${q}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${a(l.description)}</div>
      `;n.inspectedBagItemId=null,n.inspectedPouchItemKey=null,n.inspectedQuestPouchId=l.id,He({owner:"inventory",key:`qp:${l.id}`,anchorEl:f,html:h,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:l.name,bindEvents:v=>{v.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")})}})},g=d.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:o||i?`<div class="compact-icon-grid">${d.map(l=>{const f=n.inspectedQuestPouchId===l.id&&n.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${f?" is-selected":""}"
                    data-inspect-qp="${l.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="#d6a84c"
                    style="border-color:${f?"#ffe07d":"#d6a84c"};"
                    title="${a(l.name)} • Quest Item (Cannot be banked)"
                    aria-label="${a(l.name)} (Quest Item)"
                  >
                    <img src="${$e(l.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    ${l.quantity>1?`<span class="compact-tile-qty">×${l.quantity}</span>`:""}
                  </button>`}).join("")}</div>`:`<div class="quest-inv-list">${d.map(l=>`
                  <div class="quest-inv-card" title="${a(l.description)}">
                    <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                      <img src="${$e(l.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    </div>
                    <div class="quest-inv-card-body">
                      <div class="quest-inv-card-head">
                        <strong>${a(l.name)}${l.quantity>1?` ×${l.quantity}`:""}</strong>
                        <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                      </div>
                      <div class="quest-inv-card-desc">${a(l.description)}</div>
                    </div>
                  </div>`).join("")}</div>`,r=s.bankVaultTab==="shared";if(e.innerHTML=`
      ${ee}
      ${i?`<div class="bank-mode-strip">
               <span class="bank-mode-pill">${r?"Shared Vault":"Banking"}</span>
               <span class="bank-mode-meta">${F("lock","px-icon-xs")} Quest items stay with you</span>
               <div class="bag-toolbar-right">${K}</div>
             </div>`:`<div class="bag-toolbar-row">
               ${dt(t,o,K)}
               <div class="bag-toolbar-right">
                 <span class="gold-pill">${t.gold}g</span>
               </div>
             </div>`}
      ${pt(t)}
      ${i?`<div class="quest-inv-nonbank-banner" role="status">
               ${F("lock","px-icon-xs")}
               <span>Quest items stay in your Quest pouch and cannot be banked.</span>
             </div>`:`<div class="quest-inv-header">
               <h3 class="section-heading" style="margin:0;">Quest Items</h3>
               <span class="quest-inv-note">Separate from Bag • Cannot be banked, sold, or traded</span>
             </div>`}
      ${g}
    `,Z(),Oe(e,"inventory"),i||yt(e,s,()=>qe(e,s)),e.querySelectorAll("[data-inspect-qp]").forEach(l=>{l.addEventListener("click",()=>{const f=l.dataset.inspectQp;if(n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey===`qp:${f}`){x("inventory");return}const q=d.find(h=>h.id===f);q&&c(q,l)})}),n.activeEquipTooltipOwner==="inventory"&&n.inspectedQuestPouchId){const l=d.find(q=>q.id===n.inspectedQuestPouchId),f=l?e.querySelector(`[data-inspect-qp="${l.id}"]`):null;l&&f?c(l,f):x("inventory")}return}const y=(c,g)=>{if(c.kind==="quest")return!1;if(g&&n.bagRarityFilter!=="all"){const r=ps.indexOf(n.bagRarityFilter);if(ps.indexOf(c.rarity)<r)return!1}return $?c.name.toLowerCase().includes($)||c.description.toLowerCase().includes($)||c.rarity.toLowerCase().includes($):!0};if(i){const c=s.bankVaultTab==="shared",g=new Set(t.inventory.filter(k=>!k.locked&&k.kind!=="quest").map(k=>k.id));for(const k of Array.from(Le))g.has(k)||Le.delete(k);const r=(k,oe)=>{const j=he[k.rarity],V=k.kind==="equipment"?We(k):{},R=k.kind==="equipment"?Re(V):a(k.description),D=k.quantity>1?` ×${k.quantity}`:"",A=k.upgradeLevel>0?` +${k.upgradeLevel}`:"",G=k.kind==="equipment"&&k.slot?ut(t,V,k.slot,!0):"",te=Math.max(1,Math.min(k.quantity,je.get(`bag:${k.id}`)??k.quantity));je.set(`bag:${k.id}`,te);const ne=c?ht(k,te):0,re=!c||t.gold>=ne,ge=`
        <div class="equip-tooltip-head">
          ${Ae(k.templateId,k.rarity,{upgradeLevel:k.upgradeLevel,quantity:k.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${j.color}">${k.locked?`${F("lock","px-icon-xs")} `:""}${a(k.name)}${A}${D}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Qe(k,t)}
              <span class="item-rarity-pill" style="color:${j.color}">${j.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${R}</div>
        ${G}
        ${bt(k,!0)}
        ${k.locked?"":fa(k.quantity,te)}
        ${c&&!k.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${re?"#fde68a":"#fca5a5"}; margin-top:4px;">${F("coin","px-icon-xs")} Account Transfer Fee: <strong>${ne}g</strong>${re?"":` (Have ${t.gold}g)`}</div>`:""}
        ${k.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${k.id}">${F("unlock","px-icon-xs")} Unlock</button>
               </div>`:c?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${k.id}" ${re?"":"disabled"}>
                     Send${k.quantity>1?` ×${te}`:""} to Shared Vault (-${ne}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${k.id}">Deposit${k.quantity>1?` ×${te}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${k.id}" title="Lock item so Deposit All keeps it safe">${F("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;n.inspectedPouchItemKey=null,He({owner:"inventory",key:`bank-bag:${k.id}`,anchorEl:oe,html:ge,borderColor:j.color,preferredSide:"vertical",ariaLabel:k.name,highlightAnchor:!!(k.locked||c),bindEvents:fe=>{let ve=te;const we=ke=>{if(ve=Math.max(1,Math.min(k.quantity,ke)),je.set(`bag:${k.id}`,ve),fe.querySelectorAll("[data-split-qty]").forEach(ce=>{ce.classList.toggle("active",Number(ce.dataset.splitQty)===ve)}),c){const ce=ht(k,ve),Se=t.gold>=ce,E=fe.querySelector("[data-tt-fee-line]");E&&(E.style.color=Se?"#fde68a":"#fca5a5",E.innerHTML=`${F("coin","px-icon-xs")} Account Transfer Fee: <strong>${ce}g</strong>${Se?"":` (Have ${t.gold}g)`}`);const I=fe.querySelector("[data-tt-shared-deposit]");I&&(I.disabled=!Se,I.textContent=`Send${k.quantity>1?` ×${ve}`:""} to Shared Vault (-${ce}g)`)}else{const ce=fe.querySelector("[data-tt-deposit]");ce&&(ce.textContent=`Deposit${k.quantity>1?` ×${ve}`:""}`)}};fe.querySelectorAll("[data-split-qty]").forEach(ke=>{ke.addEventListener("click",()=>{we(Number(ke.dataset.splitQty))})}),fe.querySelector("[data-close-tt]")?.addEventListener("click",()=>{Le.delete(k.id),x("inventory"),qe(e,s)}),fe.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{Le.delete(k.id),je.delete(`bag:${k.id}`),x("inventory"),s.send({type:"bank_deposit",itemId:k.id,quantity:ve})}),fe.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{Le.delete(k.id),je.delete(`bag:${k.id}`),x("inventory"),s.send({type:"shared_bank_deposit",itemId:k.id,quantity:ve})}),fe.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{Le.delete(k.id),x("inventory"),s.send({type:"toggle_lock_item",itemId:k.id})})}})},l=t.inventory.filter(k=>y(k,!1)),f=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':l.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${a(n.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${l.map(k=>{const oe=he[k.rarity],j=gt(k),V=!c&&Le.has(k.id),R=c?` • Transfer Fee ${ht(k,k.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${V?" is-bank-picked":""}${k.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${k.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${oe.color}"
                    style="border-color:${V?"#4ade80":oe.color};"
                    title="${a(k.name)} • ${a(j.label)}${R}${k.locked?" (Locked)":""}"
                    aria-label="${a(k.name)} (${a(j.label)})"
                  >
                    <img src="${$e(k.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${V?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${k.locked?`<span class="compact-tile-lock" aria-hidden="true">${F("lock","px-icon-xs")}</span>`:""}
                    ${k.upgradeLevel>0?`<span class="compact-tile-upg">+${k.upgradeLevel}</span>`:""}
                    ${k.quantity>1?`<span class="compact-tile-qty">×${k.quantity}</span>`:st(k,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,q=Le.size,h=g.size,v=!!$,X=n.bagSearchOpen||v;e.innerHTML=`
      ${ee}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${c?"Shared Vault":"Banking"}</span>
        <span class="bank-mode-meta">${c?`${F("coin","px-icon-xs")} ${t.gold}g`:`${F("lock","px-icon-xs")} Locked safe`}</span>
        <div class="bag-toolbar-right">
          ${K}
          <button type="button" id="btn-bag-search-toggle" class="bag-search-toggle-btn${X?" is-active":""}" title="${X?"Hide search":"Search bag"}" aria-label="Search Backpack" aria-expanded="${X?"true":"false"}">
            ${u}${v?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${X?`<div class="bag-search-bar">
               <input
                 id="bag-search-input"
                 class="bag-search-input"
                 type="text"
                 placeholder="Search bag..."
                 value="${a(n.bagSearchQuery)}"
                 aria-label="Search Backpack"
               />
               ${n.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
             </div>`:""}
      ${f}
      ${c?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${q>0?`<strong>${q}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${q>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${q===0?"disabled":""}>
                   ${q>0?`Deposit (${q})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${h===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${h})
                 </button>
               </div>
             </div>`}
    `,Z(),Oe(e,"inventory"),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{X?(n.bagSearchOpen=!1,n.bagSearchQuery=""):n.bagSearchOpen=!0,x("inventory"),qe(e,s),n.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const ae=e.querySelector("#bag-search-input");if(ae?.addEventListener("input",()=>{const k=ae.selectionStart??ae.value.length;n.bagSearchQuery=ae.value,x("inventory"),qe(e,s);const oe=e.querySelector("#bag-search-input");oe&&(oe.focus(),oe.setSelectionRange(k,k))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{n.bagSearchQuery="",x("inventory"),qe(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(k=>{k.addEventListener("click",()=>{const oe=k.dataset.bankBagTile,j=t.inventory.find(D=>D.id===oe);if(!j)return;if(c||j.locked){n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey===`bank-bag:${oe}`?x("inventory"):r(j,k);return}Le.has(oe)?Le.delete(oe):Le.add(oe);const V=e.closest(".rpg-window-scroll"),R=V?.scrollTop??0;if(qe(e,s),V&&(V.scrollTop=R),Le.size===1){const[D]=Array.from(Le),A=t.inventory.find(te=>te.id===D),G=e.querySelector(`[data-bank-bag-tile="${D}"]`);A&&G&&r(A,G)}else x("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{Le.clear(),x("inventory"),qe(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const k=Array.from(Le);k.length!==0&&(Le.clear(),x("inventory"),k.length===1?s.send({type:"bank_deposit",itemId:k[0]}):s.send({type:"bank_deposit_batch",itemIds:k}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{Le.clear(),x("inventory"),s.send({type:"bank_deposit_all"})}),n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey?.startsWith("bank-bag:")){const k=n.activeEquipTooltipKey.slice(9),oe=t.inventory.find(V=>V.id===k),j=oe?e.querySelector(`[data-bank-bag-tile="${k}"]`):null;oe&&j&&(c||oe.locked||Le.size===1)?r(oe,j):x("inventory")}return}if(o){const c=(v,X)=>{const ae=he[v.rarity],k=v.kind==="equipment"?We(v):{},oe=v.kind==="equipment"?Re(k):a(v.description),j=v.quantity>1?` ×${v.quantity}`:"",V=v.upgradeLevel>0?` +${v.upgradeLevel}`:"",R=v.kind==="tool"?"Tool • Weapon":ae.label,D=ue[v.templateId],A=v.kind==="consumable"&&!!(D?.healHp||D?.healMp||D?.foodBuff),G=A&&b===v.templateId,te=A&&p===v.templateId,ne=v.reqStats??D?.reqStats,re=qt(t,v),ge=re.ok&&v.kind==="equipment"&&ne?`<div class="item-req-line met">Req: ${Gt.filter(I=>(ne[I]??0)>0).map(I=>`${ne[I]} ${Wt[I].label}`).join(" • ")} ✓</div>`:"",fe=re.ok?ge:re.reasons.map(I=>`<div class="item-req-line unmet">! ${a(I)}</div>`).join(""),ve=v.setId??D?.setId,we=ve?`<span class="set-tag-pill" style="color:${tt[ve].color}">${a(tt[ve].name)} Set</span>`:"",ke=Kt(v),ce=v.kind==="equipment"&&v.slot?ut(t,k,v.slot,!0):"",Se=re.isEquippable,E=`
        <div class="equip-tooltip-head">
          ${Ae(v.templateId,v.rarity,{upgradeLevel:v.upgradeLevel,quantity:v.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${ae.color}">${v.locked?`${F("lock","px-icon-xs")} `:""}${a(v.name)}${V}${j}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Qe(v,t)}
              <span class="item-rarity-pill" style="color:${ae.color}">${R}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${oe}</div>
        ${ce}
        ${bt(v,!1)}
        ${fe}
        ${ke||we?`<div class="item-meta-pills">${ke}${we}</div>`:""}
        <div class="equip-tooltip-actions">
          ${(()=>{const I=M(v);return I?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pack-bag-item="${I}:${v.id}">To ${a(Xe[I].shortName)}</button>`:""})()}
          ${Os(v.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${v.id}">To Tool Belt</button>`:""}
          ${Se?`<button type="button" class="btn-primary btn-xs${re.ok?"":" is-equip-blocked"}" data-equip="${v.id}">Equip</button>`:""}
          ${v.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${v.id}">Use</button>`:""}
          ${A?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${G?" is-bound":""}" data-bind-quick="0:${v.templateId}">${G?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${A?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${te?" is-bound":""}" data-bind-quick="1:${v.templateId}">${te?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${v.locked?" is-locked":""}" data-toggle-lock="${v.id}" title="${v.locked?"Unlock item":"Lock item to prevent selling or trading"}">${v.locked?`${F("lock","px-icon-xs")} Locked`:`${F("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${v.id}" ${v.locked?'disabled title="Unlock item first"':""}>Sell (${v.sellValue+v.upgradeLevel*15}g)</button>
        </div>
      `;n.inspectedQuestPouchId=null,n.inspectedPouchItemKey=null,n.inspectedBagItemId=v.id,He({owner:"inventory",key:`bag:${v.id}`,anchorEl:X,html:E,borderColor:ae.color,preferredSide:"left",ariaLabel:v.name,bindEvents:I=>{I.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")}),I.querySelector("[data-pack-bag-item]")?.addEventListener("click",()=>{const[H,U]=I.querySelector("[data-pack-bag-item]").dataset.packBagItem.split(":");x("inventory"),s.send({type:"pouch_pack_from_bag",pouch:H,itemId:U})}),I.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"tool_belt_stow",itemId:v.id})}),I.querySelector("[data-equip]")?.addEventListener("click",()=>{const H=qt(t,v);if(!H.ok){Us(v,H.reasons);return}x("inventory"),s.send({type:"equip_item",itemId:v.id})}),I.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:v.id})}),I.querySelectorAll("[data-bind-quick]").forEach(H=>{H.addEventListener("click",()=>{const[U,ie]=H.dataset.bindQuick.split(":"),N=Number(U),W=[...as(t)];(N===0||N===1)&&(W[N]=ie,s.send({type:"set_quick_consumables",slots:W}))})}),I.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:v.id})}),I.querySelector("[data-sell]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"sell_item",itemId:v.id})})}})},g=!!($||n.bagRarityFilter!=="all"),r=n.bagSearchOpen||g,l='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',f=r?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${a(n.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${n.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(v=>{const X=v==="all"?"All":`${he[v].label}+`;return`<button type="button" class="bag-rarity-pill${n.bagRarityFilter===v?" active":""}" data-bag-rarity-filter="${v}">${X}</button>`}).join("")}
        </div>
      </div>
    `:"",q=t.inventory.filter(v=>y(v,!0)),h=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':q.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${q.map(v=>{const X=he[v.rarity],ae=ue[v.templateId],k=gt(v),oe=v.kind==="consumable"&&!!(ae?.healHp||ae?.healMp||ae?.foodBuff),j=oe&&b===v.templateId?"Q":oe&&p===v.templateId?"E":"",V=qt(t,v),R=V.isEquippable&&!V.ok,D=n.inspectedBagItemId===v.id&&n.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${D?" is-selected":""}${v.locked?" is-item-locked":""}"
                    data-inspect-bag="${v.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${X.color}"
                    style="border-color:${D?"#ffe07d":X.color};"
                    title="${a(v.name)} • ${a(k.label)}${v.locked?" (Locked)":""}"
                    aria-label="${a(v.name)} (${a(k.label)})"
                  >
                    <img src="${$e(v.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${j?`<span class="compact-tile-key">${j}</span>`:R?'<span class="compact-tile-warn">!</span>':""}
                    ${v.locked?`<span class="compact-tile-lock" aria-hidden="true">${F("lock","px-icon-xs")}</span>`:""}
                    ${v.upgradeLevel>0?`<span class="compact-tile-upg">+${v.upgradeLevel}</span>`:""}
                    ${v.quantity>1?`<span class="compact-tile-qty">×${v.quantity}</span>`:st(v,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${ee}
      <div class="bag-toolbar-row">
        ${dt(t,!0,K)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${r?" is-active":""}"
            title="${r?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${r?"true":"false"}"
          >
            ${l}${g?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${f}
      ${pt(t)}
      ${h}
    `,Oe(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(v=>{v.addEventListener("click",()=>{const X=v.dataset.inspectBag;if(n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey===`bag:${X}`){x("inventory");return}const ae=t.inventory.find(k=>k.id===X);ae&&c(ae,v)})}),n.activeEquipTooltipOwner==="inventory"&&n.inspectedBagItemId){const v=t.inventory.find(ae=>ae.id===n.inspectedBagItemId),X=v?e.querySelector(`[data-inspect-bag="${v.id}"]`):null;v&&X?c(v,X):x("inventory")}}else{const c=!!($||n.bagRarityFilter!=="all"),g=n.bagSearchOpen||c,r='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',l=g?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${a(n.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${n.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(h=>{const v=h==="all"?"All":`${he[h].label}+`;return`<button type="button" class="bag-rarity-pill${n.bagRarityFilter===h?" active":""}" data-bag-rarity-filter="${h}">${v}</button>`}).join("")}
        </div>
      </div>
    `:"",f=t.inventory.filter(h=>y(h,!0)),q=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':f.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':f.map(h=>{const v=he[h.rarity],X=h.kind==="equipment"?We(h):{},ae=h.kind==="equipment"?Re(X):a(h.description),k=h.quantity>1?` ×${h.quantity}`:"",oe=h.upgradeLevel>0?` +${h.upgradeLevel}`:"",j=h.kind==="tool"?"Tool • Belt":v.label,V=ue[h.templateId],R=h.kind==="consumable"&&!!(V?.healHp||V?.healMp||V?.foodBuff),D=R&&b===h.templateId,A=R&&p===h.templateId,G=h.reqStats??V?.reqStats,te=qt(t,h),ne=te.ok&&h.kind==="equipment"&&G?`<div class="item-req-line met">Req: ${Gt.filter(ce=>(G[ce]??0)>0).map(ce=>`${G[ce]} ${Wt[ce].label}`).join(" • ")} ✓</div>`:"",re=te.ok?ne:te.reasons.map(ce=>`<div class="item-req-line unmet">! ${a(ce)}</div>`).join(""),ge=h.setId??V?.setId,fe=ge?`<span class="set-tag-pill" style="color:${tt[ge].color}">${a(tt[ge].name)} Set</span>`:"",ve=Kt(h),we=h.kind==="equipment"&&h.slot?ut(t,X,h.slot,!1):"",ke=te.isEquippable;return`
                  <div class="item-card item-card-with-sprite${h.locked?" item-card-locked":""}" style="border-color: ${v.color}44">
                    ${Ae(h.templateId,h.rarity,{upgradeLevel:h.upgradeLevel,quantity:h.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${v.color}">${h.locked?`${F("lock","px-icon-xs")} `:""}${a(h.name)}${oe}${k}</span>
                        <span class="item-card-pills">
                          ${Qe(h,t)}
                          <span class="item-rarity-pill" style="color: ${v.color}">${j}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${ae}</div>
                      ${we}
                      ${bt(h)}
                      ${re}
                      ${ve||fe?`<div class="item-meta-pills">${ve}${fe}</div>`:""}
                      <div class="item-actions">
                        ${(()=>{const ce=M(h);return ce?`<button type="button" class="btn-primary bank-btn-emerald" data-pack-bag-item="${ce}:${h.id}">To ${a(Xe[ce].shortName)}</button>`:""})()}
                        ${Os(h.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${h.id}">To Tool Belt</button>`:""}
                        ${ke?`<button type="button" class="btn-secondary${te.ok?"":" is-equip-blocked"}" data-equip="${h.id}">Equip</button>`:""}
                        ${h.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${h.id}">Use</button>`:""}
                        ${R?`<button type="button" class="btn-secondary btn-bind-slot${D?" is-bound":""}" data-bind-quick="0:${h.templateId}">${D?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${R?`<button type="button" class="btn-secondary btn-bind-slot${A?" is-bound":""}" data-bind-quick="1:${h.templateId}">${A?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${h.locked?" is-locked":""}" data-toggle-lock="${h.id}" title="${h.locked?"Unlock item":"Lock item to protect from selling & trading"}">${h.locked?`${F("lock","px-icon-xs")} Locked`:`${F("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${h.id}" ${h.locked?'disabled title="Unlock item first"':""}>Sell (${h.sellValue+h.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${ee}
      <div class="bag-toolbar-row">
        ${dt(t,!1,K)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${g?" is-active":""}"
            title="${g?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${g?"true":"false"}"
          >
            ${r}${c?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${l}
      ${pt(t)}
      <div style="display:flex; flex-direction:column; gap:7px;">${q}</div>
    `,Oe(e,"inventory")}Z(),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{n.bagSearchOpen||!!(n.bagSearchQuery.trim()||n.bagRarityFilter!=="all")?(n.bagSearchOpen=!1,n.bagSearchQuery="",n.bagRarityFilter="all"):n.bagSearchOpen=!0,x("inventory"),qe(e,s),n.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const C=e.querySelector("#bag-search-input");C?.addEventListener("input",()=>{const c=C.selectionStart??C.value.length;n.bagSearchQuery=C.value,x("inventory"),qe(e,s);const g=e.querySelector("#bag-search-input");g&&(g.focus(),g.setSelectionRange(c,c))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{n.bagSearchQuery="",x("inventory"),qe(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.bagRarityFilter;g&&(n.bagRarityFilter=g,x("inventory"),qe(e,s))})}),yt(e,s,()=>qe(e,s)),e.querySelectorAll("[data-pack-bag-item]").forEach(c=>{c.addEventListener("click",()=>{const[g,r]=c.dataset.packBagItem.split(":");s.send({type:"pouch_pack_from_bag",pouch:g,itemId:r})})}),e.querySelectorAll("[data-stow-tool]").forEach(c=>{c.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:c.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(c=>{c.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:c.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.equip,r=t.inventory.find(l=>l.id===g);if(r){const l=qt(t,r);if(!l.ok){Us(r,l.reasons);return}}s.send({type:"equip_item",itemId:g})})}),e.querySelectorAll("[data-use]").forEach(c=>{c.addEventListener("click",()=>s.send({type:"use_item",itemId:c.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(c=>{c.addEventListener("click",()=>{const[g,r]=c.dataset.bindQuick.split(":"),l=Number(g),f=[...as(t)];(l===0||l===1)&&(f[l]=r,s.send({type:"set_quick_consumables",slots:f}))})}),e.querySelectorAll("[data-sell]").forEach(c=>{c.addEventListener("click",()=>s.send({type:"sell_item",itemId:c.dataset.sell}))})}function va(e,s){const{player:t,compactPhone:o}=s,i=[];for(const z of Object.values(t.equipment))z&&i.push({item:z,equipped:!0});for(const z of t.inventory)z.kind==="equipment"&&i.push({item:z,equipped:!1});const b=t.inventory.find(z=>z.templateId==="starlight_stone")?.quantity??0,p=t.inventory.find(z=>z.templateId==="safe_charm")?.quantity??0,d=i.find(z=>z.item.id===s.selectedForgeItemId)?.item??i[0]?.item??null,$=d?Ha(d.upgradeLevel):null,T=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${a(s.lastUpgradeResult.message)}</div>`:"",_=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${a(s.lastScrollResult.message)}</div>`:"";let B='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',O="";if(d){const z=he[d.rarity],L=We(d),Q=$?We({...d,upgradeLevel:d.upgradeLevel+1}):L,Y=ue[d.templateId],w=typeof d.scrollSlotsRemaining=="number"?d.scrollSlotsRemaining:Y?la(Y):5,S=d.scrollSuccesses??0,M=$!==null&&t.gold>=$.goldCost&&b>=$.stoneCost;B=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${Ae(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,compact:o,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${z.color}; font-size:${o?"0.84rem":"0.95rem"};">
                ${a(d.name)} +${d.upgradeLevel} ${$?`→ +${$.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${Qe(d,t)}
                <span class="item-rarity-pill" style="color:${z.color}">${z.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${Re(L)}</div>
            ${$?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${$.targetLevel}):</strong> ${Re(Q)}</div>`:""}
            ${d.slot&&t.equipment[d.slot]?.id!==d.id?ut(t,L,d.slot,o):""}
            ${bt(d,o)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${w}${S>0?` • Passed ×${S}`:""}</span>
              ${d.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${d.imbuedRune.color}; color:${d.imbuedRune.color};">◆ ${a(d.imbuedRune.name)} (${Re(d.imbuedRune.stats)})</span>`:""}
            </div>
          </div>
        </div>
        ${$?`
          <div class="forge-odds-row">
            <div class="stat-box"><span>SUCCESS</span><strong>${Math.round($.successRate*100)}%</strong></div>
            <div class="stat-box"><span>GOLD</span><strong>${$.goldCost}g</strong></div>
            <div class="stat-box"><span>STONES</span><strong>${$.stoneCost} / ${b}</strong></div>
          </div>
          ${$.downgradeOnFail?`<label class="forge-checkbox">
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${p<1?"disabled":""} />
                  Use Warding Charm (${p} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${M?"":"disabled"}>
            Temper to +${$.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${Oa}) Achieved!</div>`}
        ${(()=>{const y=d.slot?t.equipment[d.slot]?.id===d.id:!1,C=d.rarity==="rare"||d.rarity==="epic"||d.rarity==="mythic",c=C&&t.gold>=es&&b>=1,g=y?null:Na(d),r=!!(g&&!d.locked),l=lt===d.id,f=t.skills?.runecrafting?.level??1,q=Object.values(Da).map(v=>{const X=t.inventory.find(k=>k.templateId===v.templateId)?.quantity??0,ae=X>0&&f>=v.reqRunecraftingLevel&&t.gold>=ts;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${v.templateId}" ${ae?"":"disabled"} title="${a(v.summary)} • Requires Runecrafting Lv.${v.reqRunecraftingLevel} & ${ts}g">
                ◆ ${a(v.name)} (×${X})
              </button>`}).join(""),h=g?`+${g.stones} Stone${g.stones===1?"":"s"}, +${g.essence} Essence, +${g.gold}g`:y?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${c?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${es}g (+35 Smithing XP)">
                  ${F("hammer","px-icon-xs")} Reforge (${es}g + 1 Stone)
                </button>
                <button type="button" class="${l?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${r?"":"disabled"} title="${a(h)}${d.locked?" (Unlock item first)":""}">
                  ${F("sparkle","px-icon-xs")} ${d.locked?"Locked (Salvage)":l&&g?`Confirm Salvage (${g.stones}S / ${g.essence}E / ${g.gold}g)`:g?`Salvage (+${g.stones} Stone, +${g.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${q}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${C?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${a(h)}. Rune Imbues cost ${ts}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const u=(y,C)=>{const c=ue[y],g=c?.scrollSpec;if(!c||!g)return;const r=t.inventory.find(v=>v.templateId===y)?.quantity??0,l=!g.targetSlots||(d.slot?g.targetSlots.includes(d.slot):!1),f=l&&w>0&&r>0,q=he[c.defaultRarity??"common"];n.inspectedForgeScrollId=y;const h=`
        <div class="equip-tooltip-head">
          ${Ae(c.id,c.defaultRarity??"common",{quantity:r>0?r:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${q.color}">${a(c.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(g.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${r}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${Re(g.stats)}${g.destroyOnFailChance?` • ${F("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${l?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${g.targetSlots?.join("/")}</div>`}
        ${w<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${c.id}" ${f?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;He({owner:"forge",key:`forge-scroll:${y}`,anchorEl:C,html:h,borderColor:q.color,preferredSide:"right",ariaLabel:c.name,bindEvents:v=>{v.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("forge")}),v.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const X=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:y,useSafeCharm:!!(X?.checked??s.useSafeCharm)})})}})};if(o){const y=Es.map(C=>{const c=ue[C],g=c?.scrollSpec;if(!c||!g)return"";const r=t.inventory.find(h=>h.templateId===C)?.quantity??0,l=!g.targetSlots||(d.slot?g.targetSlots.includes(d.slot):!1),f=he[c.defaultRarity??"common"],q=n.activeEquipTooltipOwner==="forge"&&n.inspectedForgeScrollId===C;return`
          <button
            type="button"
            class="compact-icon-tile${q?" is-selected":""}${!l||r===0?" is-dimmed":""}"
            data-inspect-scroll="${C}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${f.color}"
            style="border-color:${q?"#ffe07d":f.color};"
            title="${a(c.name)}"
          >
            <img src="${$e(c.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(g.successRate*100)}%</span>
            <span class="compact-tile-qty">×${r}</span>
          </button>`}).join("");O=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${w} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${p>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${p})
                </label>`:""}
          <div class="compact-icon-grid">${y}</div>
        </div>`}else{const y=Es.map(C=>{const c=ue[C],g=c?.scrollSpec;if(!c||!g)return"";const r=t.inventory.find(h=>h.templateId===C)?.quantity??0,l=!g.targetSlots||(d.slot?g.targetSlots.includes(d.slot):!1),f=l&&w>0&&r>0,q=he[c.defaultRarity??"common"];return`
          <div class="scroll-apply-card${l?"":" scroll-incompatible"}" style="border-color:${q.color}44;">
            ${Ae(c.id,c.defaultRarity??"common",{quantity:r>0?r:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${q.color}; font-size:0.77rem;">${a(c.name)}</strong>
                <span class="item-rarity-pill">${Math.round(g.successRate*100)}% • ×${r}</span>
              </div>
              <div class="item-stats-line">${Re(g.stats)}${g.destroyOnFailChance?` • ${F("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${l?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${g.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${C}" ${f?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");O=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${w} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${p>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${p} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${y}</div>
        </div>`}e.__openForgeScrollTooltip=u}const J=`
    <div>
      <h3 class="section-heading">${o?`Pick Gear (${i.length})`:`Select Equipment (${i.length})`}</h3>
      <div class="compact-icon-grid">
        ${i.map(({item:z,equipped:L})=>{const Q=he[z.rarity],Y=d?.id===z.id;return`
              <button
                type="button"
                class="compact-icon-tile${Y?" is-selected":""}"
                data-pick-forge="${z.id}"
                style="border-color:${Y?"#ffe07d":Q.color};"
                title="${a(z.name)}${z.upgradeLevel>0?` +${z.upgradeLevel}`:""}${L?" (Equipped)":" (Bag)"}"
              >
                <img src="${$e(z.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${L?'<span class="compact-tile-key">EQ</span>':""}
                ${z.upgradeLevel>0?`<span class="compact-tile-upg">+${z.upgradeLevel}</span>`:""}
                ${st(z,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${b}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${p}</strong></span>
    </div>
    ${T}
    ${_}
    ${J}
    ${B}
    ${O}
  `,Oe(e,"forge");const ee=e.querySelector("#forge-charm-toggle"),K=e.querySelector("#scroll-charm-toggle");ee?.addEventListener("change",()=>s.onToggleSafeCharm(ee.checked)),K?.addEventListener("change",()=>s.onToggleSafeCharm(K.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{d&&s.send({type:"upgrade_item",itemId:d.id,useSafeCharm:!!(ee?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{d&&(lt=null,s.send({type:"forge_reforge_item",itemId:d.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(d){if(lt!==d.id){lt=d.id,va(e,s);return}lt=null,s.send({type:"forge_salvage_item",itemId:d.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(z=>{z.addEventListener("click",()=>{if(!d)return;lt=null;const L=z.dataset.forgeImbue;L&&s.send({type:"forge_imbue_rune",itemId:d.id,runeTemplateId:L})})});const Z=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(z=>{z.addEventListener("click",()=>{const L=z.dataset.inspectScroll;n.activeEquipTooltipOwner==="forge"&&n.activeEquipTooltipKey===`forge-scroll:${L}`?x("forge"):Z?.(L,z)})}),e.querySelectorAll("[data-apply-scroll]").forEach(z=>{z.addEventListener("click",()=>{if(!d)return;const L=z.dataset.applyScroll;L&&s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:L,useSafeCharm:!!(K?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(z=>{z.addEventListener("click",()=>{lt=null,x("forge"),s.onSelectForgeItem(z.dataset.pickForge)})}),o&&n.activeEquipTooltipOwner==="forge"&&n.inspectedForgeScrollId&&Z){const z=e.querySelector(`[data-inspect-scroll="${n.inspectedForgeScrollId}"]`);z?Z(n.inspectedForgeScrollId,z):x("forge")}}const Jt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},nt='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function It(e,s){const{player:t,compactPhone:o,abilitiesTab:i}=s,b=$t[t.classId],p=Jt[t.classId],d=xt(t),$=t.subClass?De[t.subClass]:null,T=Math.max(0,Math.floor(t.unspentSp??0)),_=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${i==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Action Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${i==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Skill Tree${T>0?` <span class="tab-badge">${T}</span>`:""}
      </button>
    </div>
  `;if(i==="tree"){Vo(e,s,_);return}n.activeEquipTooltipOwner==="spells"&&n.activeEquipTooltipKey?.startsWith("tree-node:")&&x("spells");const B=Ta(),O=ra(t.classId),J=Ba(t.classId,t.subClass),ee=[...B,...O,...J],K=Ia(t),Z=xa(t),z=Aa(t),L=Pa(t),Q=Z?Z.id:K.id,Y=L?Ve(L.id)??ct(z.id):ct(z.id),w=L?L.name:z.name,S=vs(t.classId,t.subClass),M=Co(t),u=Math.max(0,Math.min(M.length-1,t.activeActionBar??0)),y=Math.max(0,Math.min(M.length-1,s.selectedActionBarIdx)),C=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),c=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:Ra(t.classId,t.level,t.subClass,d),g=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,r=g!==null,l=!r&&!!n.selectingMainAttackSlot,f=r?c[g]:M[y]?.[C]??"",q=E=>{const I=E.jobTier??(E.classId==="beginner"?0:E.requiredSubClass?2:1);return I===1&&d<1?`1st Job (${b.name}) • Lv.${E.unlockLevel}`:I===2&&!t.subClass?`2nd Job • Lv.${Ce}`:E.requiredSubClass&&E.requiredSubClass!==t.subClass?`${De[E.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${E.unlockLevel}`},h=E=>E.jobTier===1&&d<1?`1st Job (${b.name}) • Lv.${E.unlockLevel}`:E.jobTier===2&&!t.subClass?`2nd Job • Lv.${Ce}`:E.requiredSubClass&&E.requiredSubClass!==t.subClass?`${De[E.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${E.unlockLevel}`,v=E=>E===0?"Starter":E===1?"1st Job":"2nd Job",X=E=>St(E)?'<span class="spell-role-tag tag-move">Dodge / Move</span>':E.isSpammable?'<span class="spell-role-tag tag-spam">Main OK</span>':E.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':E.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':E.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",ae=E=>E.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${De[E.requiredSubClass].color}88; color:${De[E.requiredSubClass].color}">${a(De[E.requiredSubClass].name)}</span>`:"",k=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:S.filter(E=>E.jobTier===0),spells:B},{key:"job1",title:`1st Job — ${b.name}`,subtitle:`Lv.${Te}–29`,accent:b.accentColor,statusHtml:d>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=Te?`<span class="ab-job-pill is-ready-instructor" title="Visit ${a(p.name)} inside Valenhold's ${a(p.hall)} to advance!">Visit ${a(p.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${Te} Required</span>`,basicAttacks:S.filter(E=>E.jobTier===1),spells:O},{key:"job2",title:`2nd Job — ${$?$.name:"Specialization"}`,subtitle:`Lv.${Ce}+`,accent:$?$.color:"#facc15",statusHtml:$?'<span class="ab-job-pill is-unlocked">Mastered</span>':d>=1&&t.level>=Ce?`<span class="ab-job-pill is-ready-instructor" title="Visit ${a(p.name)} inside Valenhold's ${a(p.hall)} to choose your 2nd Job!">Visit ${a(p.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${Ce} Required</span>`,basicAttacks:S.filter(E=>E.jobTier===2),spells:J}],oe=M.map((E,I)=>{const H=!r&&I===y,U=I===u,ie=(s.actionBarNames?.[I]??"").trim(),N=ie?`${I+1}·${ie}`:`Bar ${I+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${H?" is-selected":""}"
          data-select-bar-tab="${I}"
          title="${U?"Currently active in combat":`Edit Bar ${I+1}`}"
        >
          ${U?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${a(N)}</span>
        </button>`}).join(""),j=M[y]??["","",""],V=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${l?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to change your main spammable attack"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${a(Y.short)}</strong>
      </span>
    </button>
  `,R=["←","↖","↑"],D=[0,1,2].map(E=>{const I=j[E]??"",H=Ve(I),U=!l&&!r&&E===C,ie=H?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${H.bg2}, ${H.bg} 82%); border-color:${H.rim}; color:${H.fg};">${H.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${m.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${U?" selected":""}"
          data-select-slot="${y}:${E}"
        >
          ${ie}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Slot ${E+1} ${R[E]}</span>
            <strong class="ab-dock-slot-name">${H?a(H.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),A=["↓","↑"],G=[0,1].map(E=>{const I=c[E]??"",H=Ve(I),U=g===E,ie=H?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${H.bg2}, ${H.bg} 82%); border-color:${H.rim}; color:${H.fg};">${H.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${m.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${U?" selected":""}"
          data-select-move-slot="${E}"
          title="Always ready next to Main Attack across all bars"
        >
          ${ie}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Move ${E+1} ${A[E]}</span>
            <strong class="ab-dock-slot-name">${H?a(H.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),te=(s.actionBarNames?.[y]??"").trim(),ne=n.confirmDeleteBarIdx===y,re=`
    <div class="ab-bars-dock">
      <div class="ab-dock-bar-tabs">
        ${oe}
        ${M.length<Cs?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Create another action bar">+ Add Bar</button>':""}
        <span class="ab-dock-tab-actions">
          ${!r&&y!==u?`<button type="button" class="ab-dock-action-activate" data-activate-bar="${y}">Set Active</button>`:""}
          ${!r&&M.length>1?`<button type="button" class="ab-dock-action-del${ne?" is-confirm":""}" data-remove-bar="${y}" title="Delete Bar ${y+1}">${ne?"Confirm Del?":"Del Bar"}</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row" aria-label="Main Attack and Combat Bar Slots">
        ${V}
        ${D}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Dodge and Movement Slots">
        <span class="ab-dock-move-label" title="Always stays active next to Main Attack when you switch bars">DODGE</span>
        ${G}
      </div>
    </div>
  `,ge=r?"is-move":l?"is-main":"is-slot",fe=r?`Move ${g+1}`:l?"MAIN":`Bar ${y+1} · Slot ${C+1}`,ve=r?"Tap a Dodge skill":l?"Tap a Main Attack":"Tap ability below",we=r&&f?`<button type="button" class="ab-sticky-clear-btn" data-clear-move-slot="${g}">Clear Move ${g+1}</button>`:!l&&!r&&f?`<button type="button" class="ab-sticky-clear-btn" data-bind-entry="">Clear Slot ${C+1}</button>`:"",ke=`
    <div class="ab-target-sticky">
      <span class="ab-target-pill ${ge}">${a(fe)}</span>
      <span class="ab-target-text">${a(ve)}</span>
      <span class="ab-target-actions">
        ${we}
        <button type="button" class="ab-sticky-top-btn" id="btn-scroll-bars-top" title="Scroll back up to Action Bars">↑ Bars</button>
      </span>
    </div>
  `,ce=Lo();if(o){const E=(U,ie)=>{const N=U.startsWith("basic:")?ta[U.slice(6)]??null:null,W=N?null:ee.find(de=>de.id===U)??null,le=!N&&!W?ce.find(de=>de.id===U)??null:null;if(!N&&!W&&!le)return;n.inspectedSpellEntryId=U;let pe="",me="#e5b864",ye="Ability Details";if(N){const de=Xt(t,N),se=ct(N.id),be=Q===N.id,Be=N.range<=2.2?"Melee":`Ranged (${N.range})`;me=be?"#4ade80":se.rim,ye=N.name,pe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${se.bg2}, ${se.bg} 82%); border-color:${se.rim}; color:${se.fg};">${se.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${de?se.rim:"var(--ink-muted)"}">${a(N.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">${Be} • ${Math.round(N.powerMultiplier*100)}% dmg</span>
                ${ae(N)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${a(N.description)}</div>
          <div class="equip-tooltip-actions">
            ${be?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':de?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${N.id}">Set as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${a(h(N))}</span>`}
          </div>`}else if(W){const de=Zt(t,W),se=Ve(W.id),be=$o(t,W),Be=be.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${a(be.shortBadge)}</span>`:`<span class="spell-role-tag ${be.ok?"tag-weapon":"tag-weapon-missing"}">${be.ok?a(be.shortBadge):`Needs ${a(be.shortBadge)}`}</span>`,_e=!l&&!r&&f===W.id,Ie=Ms(W),Ke=St(W),at=Q===W.id,xe=g!==null?g:c[0]&&!c[1]?1:0,ft=c[xe]===W.id;me=at?"#4ade80":ft?"#5eead4":se.rim,ye=W.name;const ws=W.cooldownMs<1e3?`${(W.cooldownMs/1e3).toFixed(2)}s`:`${(W.cooldownMs/1e3).toFixed(1)}s`,kt=W.mpCost>0?`${W.mpCost} MP`:"No MP";pe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${se.bg2}, ${se.bg} 82%); border-color:${se.rim}; color:${se.fg};">${se.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${de?se.rim:"var(--ink-muted)"}">${a(W.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${kt} • ${ws} CD</span>
                ${Be}${ae(W)}${X(W)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${a(W.description)}${!be.ok&&be.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${a(be.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${de?`${Ke?`<button type="button" class="${r?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${xe}:${W.id}">
                           ${ft?`In Move ${xe+1} ✓`:`Put in Move ${xe+1}`}
                         </button>`:r?'<span class="item-rarity-pill" style="color:#99f6e4;">Dodge / Move skills only for Move 1 &amp; 2</span>':""}${Ie?at?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="${l?"btn-primary":"btn-secondary"} btn-xs" data-tt-set-basic="${W.id}">${l?"Set as Main Attack":"Set as Main"}</button>`:""}${r?"":`<button type="button" class="${Ie&&l?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${W.id}">
                           ${_e?`In Slot ${C+1} ✓`:`Put in Slot ${C+1}`}
                         </button>`}`:`<span class="item-rarity-pill" style="color:#fca5a5;">${a(q(W))}</span>`}
          </div>`}else if(le){const de=le.itemId?us(t,le.itemId):0,se=le.itemId?ue[le.itemId]:void 0,be=!r&&f===le.id;me=le.rim,ye=le.name,pe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${le.bg2}, ${le.bg} 82%); border-color:${le.rim}; color:${le.fg};">${le.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${le.rim}">${a(le.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${de}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${a(se?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${le.id}">
              ${be?`In Slot ${C+1} ✓`:`Put in Slot ${C+1}`}
            </button>
          </div>`}He({owner:"spells",key:`spell:${U}`,anchorEl:ie,html:pe,borderColor:me,preferredSide:"right",ariaLabel:ye,bindEvents:de=>{de.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),de.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const se=de.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;se&&(n.confirmDeleteBarIdx=null,s.send({type:"set_basic_attack",attackId:se}),x("spells"))}),de.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const se=de.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[be,Be]=se.split(":"),_e=Number(be)===1?1:0;if(Be){n.confirmDeleteBarIdx=null;const Ie=[c[0],c[1]];Ie[_e]=Be,s.send({type:"set_movement_slots",movementSlots:Ie}),x("spells")}}),de.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const se=M.map(be=>[...be]);if(se[y][C]=U,s.send({type:"set_action_bars",actionBars:se,activeActionBar:u}),x("spells"),U){const be=se[y].findIndex((Be,_e)=>!Be&&_e!==C);be!==-1&&s.onSelectActionSlot(y,be)}})}})},I=k.map(U=>{const ie=U.basicAttacks.map(W=>{const le=Xt(t,W),pe=ct(W.id),me=Q===W.id,ye=`basic:${W.id}`,de=n.activeEquipTooltipOwner==="spells"&&n.inspectedSpellEntryId===ye,se=W.range<=2.2?"Melee":"Ranged";return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${de?" is-selected":""}${me?" is-bound":""}${!le||r?" is-dimmed":""}"
                data-inspect-spell="${ye}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${a(W.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">${me?"MAIN ✓":"MAIN"}</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${pe.bg2}, ${pe.bg} 82%); border-color:${pe.rim}; color:${pe.fg};">${pe.iconSvg}</span>
                <span class="compact-orb-label">${a(pe.short)}</span>
                <span class="compact-orb-sub">${me?"Active":le?se:`Lv.${W.unlockLevel}`}</span>
              </button>`}).join(""),N=U.spells.map(W=>{const le=Zt(t,W),pe=Ve(W.id),me=Q===W.id,ye=c.indexOf(W.id),de=j.indexOf(W.id),se=me||ye!==-1||de!==-1,be=n.activeEquipTooltipOwner==="spells"&&n.inspectedSpellEntryId===W.id,Be=!le||r&&!St(W),_e=me?'<span class="compact-orb-main-tag">MAIN</span>':ye!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">MOVE ${ye+1}</span>`:de!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${de+1}</span>`:St(W)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">DODGE</span>':W.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">MAIN OK</span>':"",Ie=le?me?"Main":ye!==-1?`Move ${ye+1}`:W.mpCost>0?`${W.mpCost} MP`:"Free":`Lv.${W.unlockLevel}`;return`
              <button
                type="button"
                class="compact-orb-tile${be?" is-selected":""}${se?" is-bound":""}${Be?" is-dimmed":""}"
                data-inspect-spell="${W.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${a(W.name)}"
              >
                ${_e}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${pe.bg2}, ${pe.bg} 82%); border-color:${pe.rim}; color:${pe.fg};">${pe.iconSvg}</span>
                <span class="compact-orb-label">${a(pe.short)}</span>
                <span class="compact-orb-sub">${Ie}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${U.key}">
            <div class="ab-job-section-head" style="border-left-color:${U.accent};">
              <div>
                <strong style="color:${U.accent}">${a(U.title)}</strong>
                <span class="ab-job-section-sub">${a(U.subtitle)}</span>
              </div>
              ${U.statusHtml}
            </div>
            <div class="compact-orb-grid">${ie}${N}</div>
          </div>`}).join(""),H=ce.map(U=>{const ie=U.itemId?us(t,U.itemId):0,N=j.indexOf(U.id);return`
          <button
            type="button"
            class="compact-orb-tile${n.activeEquipTooltipOwner==="spells"&&n.inspectedSpellEntryId===U.id?" is-selected":""}${N!==-1?" is-bound":""}${ie===0||r?" is-dimmed":""}"
            data-inspect-spell="${U.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${a(U.name)}"
          >
            ${N!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${N+1}</span>`:""}
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${U.bg2}, ${U.bg} 82%); border-color:${U.rim}; color:${U.fg};">${U.iconSvg}</span>
            <span class="compact-orb-label">${a(U.short)}</span>
            <span class="compact-orb-sub">×${ie}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${_}
      ${re}
      ${ke}
      ${I}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${H}</div>
      </div>
    `,Oe(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(U=>{U.addEventListener("click",()=>{const ie=U.dataset.inspectSpell;n.activeEquipTooltipOwner==="spells"&&n.activeEquipTooltipKey===`spell:${ie}`?x("spells"):E(ie,U)})}),n.activeEquipTooltipOwner==="spells"&&n.inspectedSpellEntryId){const U=e.querySelector(`[data-inspect-spell="${n.inspectedSpellEntryId}"]`);U?E(n.inspectedSpellEntryId,U):x("spells")}}else{const E=k.map(H=>{const U=H.basicAttacks.map(N=>{const W=Xt(t,N),le=ct(N.id),pe=Q===N.id,me=W?pe?"Active Main Button ✓":`Set Main • Range ${N.range}t`:h(N);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${pe?" bound-here":""}${!W||r?" locked":""}"
                data-set-basic-attack="${N.id}"
                ${W&&!pe&&!r?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${le.bg2}, ${le.bg} 82%); border-color:${le.rim}; color:${le.fg};">${le.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${W?le.rim:"var(--ink-muted)"}">${a(N.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${ae(N)}</strong>
                    <span class="item-rarity-pill">${a(me)}</span>
                  </span>
                  <span class="ab-palette-desc">${a(N.description)}</span>
                </span>
              </button>
            `}).join(""),ie=H.spells.map(N=>{const W=Zt(t,N),le=Ve(N.id),pe=!l&&!r&&f===N.id,me=Q===N.id,ye=Ms(N),de=St(N),se=c.indexOf(N.id),be=g??0,Be=r&&c[g]===N.id,_e=!pe&&M.some(ft=>ft.includes(N.id)),Ie=N.cooldownMs<1e3?`${(N.cooldownMs/1e3).toFixed(2)}s`:`${(N.cooldownMs/1e3).toFixed(1)}s`,Ke=W?me?"On Main Button ✓":se!==-1?`On Move ${se+1} ✓`:pe?"Bound Here":_e?"Bound":`${N.mpCost} MP • ${Ie}`:q(N),at=r&&de?`data-bind-move-entry="${g}:${N.id}"`:l&&ye?`data-set-basic-attack="${N.id}"`:`data-bind-entry="${N.id}"`,xe=!W||r&&!de;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${pe||Be||l&&me?" bound-here":""}${xe?" locked":""}"
                  ${at}
                  ${xe?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${le.bg2}, ${le.bg} 82%); border-color:${le.rim}; color:${le.fg};">${le.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${W?le.rim:"var(--ink-muted)"}">${a(N.name)} ${ae(N)}${X(N)}</strong>
                      <span class="item-rarity-pill">${a(Ke)}</span>
                    </span>
                    <span class="ab-palette-desc">${a(N.description)}</span>
                  </span>
                </button>
                ${W&&de?`<button type="button" class="ab-set-main-mini${c[be]===N.id?" is-active":""}" data-bind-move-entry="${be}:${N.id}" ${c[be]===N.id?"disabled":""}>${c[be]===N.id?`M${be+1} ✓`:`Set M${be+1}`}</button>`:W&&ye?`<button type="button" class="ab-set-main-mini${me?" is-active":""}" data-set-basic-attack="${N.id}" ${me?"disabled":""}>${me?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${H.key}">
            <div class="ab-job-section-head" style="border-left-color:${H.accent};">
              <div>
                <strong style="color:${H.accent}">${a(H.title)}</strong>
                <span class="ab-job-section-sub">${a(H.subtitle)}</span>
              </div>
              ${H.statusHtml}
            </div>
            <div class="ab-palette-list">${U}${ie}</div>
          </div>`}).join(""),I=ce.map(H=>{const U=H.itemId?us(t,H.itemId):0,ie=H.itemId?ue[H.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!l&&!r&&f===H.id?" bound-here":""}${r?" locked":""}"
            data-bind-entry="${H.id}"
            ${r?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${H.bg2}, ${H.bg} 82%); border-color:${H.rim}; color:${H.fg};">${H.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${H.rim}">${a(H.name)}</strong>
                <span class="item-rarity-pill">×${U}</span>
              </span>
              <span class="ab-palette-desc">${a(ie?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${_}
      ${re}
      ${ke}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${r?`Put in Move ${g+1} (Dodge / Move Skills Only)`:l?`Set Main Attack Button (Active: ${a(w)} • ${v(K.jobTier)})`:`Put in Bar ${y+1} · Slot ${C+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${y}"
              maxlength="12"
              placeholder="Name Bar ${y+1}..."
              value="${a(te)}"
              aria-label="Label for Action Bar ${y+1}"
            />
          </div>
        </div>
        ${E}
        <div class="ab-job-section" data-job-section="consumables" style="margin-top:8px;">
          <div class="ab-job-section-head" style="border-left-color:#f5b041;">
            <div>
              <strong style="color:#f5b041">Consumables</strong>
              <span class="ab-job-section-sub">Optional Bar Bind</span>
            </div>
          </div>
          <div class="ab-palette-grid">${I}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(E=>{E.addEventListener("click",()=>{n.confirmDeleteBarIdx=null,x("spells");const I=E.dataset.abilitiesTab;I&&s.onSetAbilitiesTab(I)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(E=>{E.addEventListener("click",()=>{const I=Number(E.dataset.selectBarTab);n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,s.onSelectActionSlot(I,C)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{n.selectingMainAttackSlot=!0,n.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null),x("spells"),It(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(E=>{E.addEventListener("click",()=>{n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null;const[I,H]=E.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(I,H)})}),e.querySelectorAll("[data-select-move-slot]").forEach(E=>{E.addEventListener("click",()=>{n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,x("spells");const I=Number(E.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(I)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(E=>{E.addEventListener("click",()=>{n.confirmDeleteBarIdx=null;const I=Number(E.dataset.clearMoveSlot)===1?1:0,H=[c[0],c[1]];H[I]="",s.send({type:"set_movement_slots",movementSlots:H})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(E=>{E.addEventListener("click",()=>{n.confirmDeleteBarIdx=null;const I=E.dataset.bindMoveEntry??"",[H,U]=I.split(":"),ie=Number(H)===1?1:0;if(U){const N=[c[0],c[1]];N[ie]=U,s.send({type:"set_movement_slots",movementSlots:N})}})}),e.querySelectorAll("[data-activate-bar]").forEach(E=>{E.addEventListener("click",()=>{const I=Number(E.dataset.activateBar);n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,s.onSelectActionSlot(I,0),s.send({type:"set_active_action_bar",index:I})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(M.length>=Cs)return;n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null;const E=[...M.map(H=>[...H]),["","",""]],I=E.length-1;s.onSelectActionSlot(I,0),s.send({type:"set_action_bars",actionBars:E,activeActionBar:u})}),e.querySelector("#btn-scroll-bars-top")?.addEventListener("click",()=>{(e.closest(".rpg-window-scroll")??e).scrollTo({top:0,behavior:"smooth"})}),e.querySelectorAll("[data-remove-bar]").forEach(E=>{E.addEventListener("click",()=>{if(M.length<=1)return;const I=Number(E.dataset.removeBar);if(n.confirmDeleteBarIdx!==I){n.confirmDeleteBarIdx=I,It(e,s);return}n.confirmDeleteBarIdx=null;const H=M.map(ie=>[...ie]).filter((ie,N)=>N!==I),U=Math.min(u,H.length-1);s.onSelectActionSlot(Math.min(y,H.length-1),C),s.send({type:"set_action_bars",actionBars:H,activeActionBar:U})})}),e.querySelectorAll("[data-bind-entry]").forEach(E=>{E.addEventListener("click",()=>{n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const I=E.dataset.bindEntry??"",H=M.map(U=>[...U]);if(H[y][C]=I,s.send({type:"set_action_bars",actionBars:H,activeActionBar:u}),I){const U=H[y].findIndex((ie,N)=>!ie&&N!==C);U!==-1&&s.onSelectActionSlot(y,U)}})});const Se=new Map;e.querySelectorAll("[data-bar-name]").forEach(E=>{const I=()=>{const H=Number(E.dataset.barName);Number.isFinite(H)&&s.onRenameActionBar(H,E.value.trim().slice(0,12))};E.addEventListener("input",()=>{const H=Number(E.dataset.barName);if(!Number.isFinite(H))return;const U=Se.get(H);U&&window.clearTimeout(U),Se.set(H,window.setTimeout(()=>{Se.delete(H),I()},350))}),E.addEventListener("change",()=>{const H=Number(E.dataset.barName),U=Se.get(H);U&&(window.clearTimeout(U),Se.delete(H)),I()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(E=>{E.addEventListener("click",()=>{const I=E.dataset.setBasicAttack;I&&s.send({type:"set_basic_attack",attackId:I})})})}function Vo(e,s,t){const{player:o}=s,i=$t[o.classId],b=Jt[o.classId],p=Math.max(0,Math.floor(o.unspentSp??0)),d=xt(o),$=o.subClass?De[o.subClass]:null,T=o.inventory.find(R=>R.templateId==="sp_reset_scroll");Js!==o.id&&(Js=o.id,vt=null);const _=d<1,B=d<2||!$,O=B||o.level<Rt,J=B?_?0:1:2,ee=ns(o,0),K=rs(o.classId,0),Z=ns(o,1),z=rs(o.classId,1),L=ns(o,2),Q=$?rs(o.classId,2,$.id):21,Y=go(o),w=fo(),S=_?{blocked:!1}:is(o,1),M=B?{blocked:!1}:is(o,2),u=O?{blocked:!1}:vo(o),y=!O&&!u.blocked?"paragon":J;let C=vt??y;(C==="paragon"&&O||typeof C=="number"&&C>J)&&(C=J,vt=J);const c=C==="paragon",g=C==="paragon"?u:is(o,C);n.activeEquipTooltipOwner==="spells"&&n.activeEquipTooltipKey&&!n.activeEquipTooltipKey.startsWith("tree-node:")&&x("spells");const r=cs(o.classId,0),l=cs(o.classId,1),f=cs(o.classId,2,o.subClass),q=[...r,...l,...f],h=C===0?r:C===1?l:f,v=mo(o.classId,o.subClass),X=(R,D)=>{const A=Ds.find(N=>N.id===R);if(A){const N=ds.find(_e=>_e.id===A.branchId),W=N?.accent??"#c084fc",le=Ot(A.id,W),pe=Pe(o,A.id),me=Ht(o,A.id),ye=pe>=A.maxRank,de=Ns(o,A.branchId),se=Math.min(100,Math.round(pe/Math.max(1,A.maxRank)*100)),be=me.ok&&!ye&&p>=5&&pe+5<=A.maxRank;n.inspectedTreeNodeId=R;const Be=`
        <div class="equip-tooltip-head">
          <span class="tree-node-socket tree-tt-socket is-passive" style="--node-bg:${le.bg}; --node-bg2:${le.bg2}; --node-rim:${le.rim}; --node-fg:${le.fg};">
            ${le.iconSvg}
          </span>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${W}">${a(A.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#d8b4fe;">PARAGON</span>
              <span class="item-rarity-pill">Rank ${pe}/${A.maxRank}</span>
              ${N?`<span class="item-rarity-pill">${a(N.name)}</span>`:""}
            </div>
          </div>
        </div>
        <div class="tree-tt-pips-row">
          <div class="paragon-rank-bar" aria-hidden="true"><div class="paragon-rank-bar-fill" style="width:${se}%; background:${W};"></div></div>
          <span class="tree-tt-req${de>=A.reqBranchPoints?" is-met":""}">${A.reqBranchPoints>0?`1 pt/rank • Req ${A.reqBranchPoints} pts (${de}/${A.reqBranchPoints})`:"1 pt/rank • Paragon Root"}</span>
        </div>
        <div class="equip-tooltip-stats">${a(A.description)}</div>
        <div class="equip-tooltip-actions">
          ${ye?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':me.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${A.id}" data-alloc-amt="1">+1 Rank (${p} left)</button>${be?` <button type="button" class="btn-secondary btn-xs" data-alloc-sp="${A.id}" data-alloc-amt="5">+5 Ranks</button>`:""}`:`<span class="tree-tt-lock-reason">${a(me.reason??"Requirements not met")}</span>`}
        </div>`;He({owner:"spells",key:`tree-node:${R}`,anchorEl:D,html:Be,borderColor:ye?"#4ade80":W,preferredSide:"right",ariaLabel:A.name,bindEvents:_e=>{_e.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),_e.querySelectorAll("[data-alloc-sp]").forEach(Ie=>{Ie.addEventListener("click",()=>{const Ke=Number(Ie.dataset.allocAmt??"1");s.send({type:"allocate_sp",nodeId:A.id,amount:Ke})})})}});return}const G=v.find(N=>N.id===R);if(!G)return;const te=q.find(N=>N.id===G.branchId),ne=te?.accent??"#f2c15a",re=Ot(G.id,ne),ge=Pe(o,G.id),fe=Ht(o,G.id),ve=ge>=G.maxRank,we=G.exclusiveGroup?v.find(N=>N.id!==G.id&&N.exclusiveGroup===G.exclusiveGroup):void 0,ke=!!(we&&ge===0&&Pe(o,we.id)>0),ce=js(o,G.branchId),Se=G.kind==="mutator"?"MUTATOR RUNE":G.kind==="passive"?"PASSIVE":"MASTERY",E=Array.from({length:G.maxRank},(N,W)=>`<span class="rank-pip${W<ge?" filled":""}"></span>`).join(""),H=G.kind==="mastery"||G.reqBranchPoints===0?ea[G.spellId??te?.spellId??""]??null:null,U=H?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${H.mpCost>0?`${H.mpCost} MP`:"0 MP"} • ${(H.cooldownMs/1e3).toFixed(1)}s CD${H.range>0?` • ${H.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${a(H.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";n.inspectedTreeNodeId=R;const ie=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${G.kind}" style="--node-bg:${re.bg}; --node-bg2:${re.bg2}; --node-rim:${re.rim}; --node-fg:${re.fg};">
          ${re.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${ne}">${a(G.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${G.kind==="mutator"?"#f4b860":G.kind==="passive"?"#7dd3fc":"#fde68a"};">${Se}</span>
            <span class="item-rarity-pill">Rank ${ge}/${G.maxRank}</span>
            ${te?`<span class="item-rarity-pill">${a(te.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${E}</div>
        <span class="tree-tt-req${ce>=G.reqBranchPoints?" is-met":""}">${G.reqBranchPoints>0?`1 pt/rank • Req ${G.reqBranchPoints} pt${G.reqBranchPoints===1?"":"s"} (${ce}/${G.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${U}
      <div class="equip-tooltip-stats">${a(G.description)}</div>
      ${we?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${a(we.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${ve?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':ke?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':fe.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${G.id}">${G.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${p} left)`}</button>`:`<span class="tree-tt-lock-reason">${a(fe.reason??"Requirements not met")}</span>`}
      </div>`;He({owner:"spells",key:`tree-node:${R}`,anchorEl:D,html:ie,borderColor:ve?"#4ade80":ne,preferredSide:"right",ariaLabel:G.name,bindEvents:N=>{N.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),N.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:G.id})})}})},ae=c?ds.map(R=>{const D=Ns(o,R.id),A=ho(R.id),G=Ds.filter(I=>I.branchId===R.id),te=G.find(I=>I.slot==="root"),ne=G.find(I=>I.slot==="left"),re=G.find(I=>I.slot==="right"),ge=O||g.blocked,fe=te?Pe(o,te.id):0,ve=ne?Pe(o,ne.id):0,we=re?Pe(o,re.id):0,ke=fe>0?"is-active":"is-locked",ce=ve>0?"is-active":D>=10?"is-ready":"is-locked",Se=we>0?"is-active":D>=25?"is-ready":"is-locked",E=(I,H,U)=>{const ie=Pe(o,I.id),N=Ht(o,I.id),W=ie>=I.maxRank,le=Ot(I.id,R.accent),pe=n.activeEquipTooltipOwner==="spells"&&n.inspectedTreeNodeId===I.id;return`
            <button
              type="button"
              class="tree-node-btn ${W?"is-maxed":ie>0?N.ok?"is-invested is-available":"is-invested":N.ok?"is-available":"is-locked"}${pe?" is-selected":""}"
              data-tree-node="${I.id}"
              data-node-kind="passive"
              data-tt-anchor="1"
              data-tt-owner="spells"
              style="left:${H}%; top:${U}%; --node-bg:${le.bg}; --node-bg2:${le.bg2}; --node-rim:${le.rim}; --node-fg:${le.fg}; --branch-accent:${R.accent};"
              title="${a(I.name)} (${ie}/${I.maxRank})"
              aria-label="${a(I.name)} (${ie}/${I.maxRank})"
              ${g.blocked?'tabindex="-1" aria-disabled="true"':""}
            >
              <span class="tree-node-socket is-passive">
                ${le.iconSvg}
                ${N.ok&&!W?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
                <span class="tree-node-rank-pill">${ie}/${I.maxRank}</span>
              </span>
              <span class="tree-node-label">${a(le.short)}</span>
            </button>`};return`
          <div class="ability-tree-branch${ge?" is-branch-locked":""}" style="--branch-accent:${R.accent};">
            <div class="ability-tree-branch-head">
              <strong class="ability-tree-branch-title" style="color:${R.accent}">${a(R.name)}</strong>
              <span class="branch-pts-pill${D>=A?" is-maxed":""}">${D}/${A}</span>
            </div>
            <div class="ability-tree-stage is-paragon-stage">
              <svg class="ability-tree-edges" viewBox="0 0 160 190" preserveAspectRatio="none" aria-hidden="true">
                <path class="tree-edge ${ke}" d="M 80 34 L 80 80" />
                <path class="tree-edge ${ce}" d="M 80 80 C 80 100, 42 94, 42 126" />
                <path class="tree-edge ${Se}" d="M 80 80 C 80 100, 118 94, 118 126" />
              </svg>
              ${te?E(te,50,22):""}
              ${ne?E(ne,26,70):""}
              ${re?E(re,74,70):""}
            </div>
          </div>`}).join(""):h.map(R=>{const D=js(o,R.id),A=yo(R.id),G=v.filter(se=>se.branchId===R.id),te=G.find(se=>se.kind==="mastery"),ne=G.filter(se=>se.kind==="mutator"),re=ne[0],ge=ne[1],fe=G.find(se=>se.kind==="passive"),ve=R.jobTier>d,we=!!(R.requiredSubClass&&R.requiredSubClass!==o.subClass),ke=(R.unlockLevel??1)>o.level,ce=ve||we||ke||g.blocked,Se=ve?`<span class="branch-pts-pill is-locked">${R.jobTier===1?"1st Job":"2nd Job"}</span>`:we&&R.requiredSubClass?`<span class="branch-pts-pill is-locked">${a(De[R.requiredSubClass].badge)}</span>`:ke?`<span class="branch-pts-pill is-locked">Lv.${R.unlockLevel}</span>`:`<span class="branch-pts-pill${D>=A?" is-maxed":""}">${D}/${A}</span>`,E=te?Pe(o,te.id):0,I=re?Pe(o,re.id):0,H=ge?Pe(o,ge.id):0,U=fe?Pe(o,fe.id):0,ie=E>0?"is-active":"is-locked",N=I>0?"is-active":H>0?"is-rival":D>=1?"is-ready":"is-locked",W=H>0?"is-active":I>0?"is-rival":D>=1?"is-ready":"is-locked",le=I>0&&U>0?"is-active":I>0&&D>=2?"is-ready":H>0?"is-rival":"is-locked",pe=H>0&&U>0?"is-active":H>0&&D>=2?"is-ready":I>0?"is-rival":"is-locked",me=D>=2&&I===0&&H===0?U>0?"is-active":"is-ready":"is-hidden",ye=U>0?"is-active":D>=2?"is-ready":"is-locked",de=(se,be,Be)=>{const _e=Pe(o,se.id),Ie=Ht(o,se.id),Ke=_e>=se.maxRank,at=!!se.exclusiveGroup&&_e===0&&v.some(kt=>kt.id!==se.id&&kt.exclusiveGroup===se.exclusiveGroup&&Pe(o,kt.id)>0),xe=Ot(se.id,R.accent),ft=n.activeEquipTooltipOwner==="spells"&&n.inspectedTreeNodeId===se.id;return`
              <button
                type="button"
                class="tree-node-btn ${Ke?"is-maxed":at?"is-rival-locked":_e>0?Ie.ok?"is-invested is-available":"is-invested":Ie.ok?"is-available":"is-locked"}${ft?" is-selected":""}"
                data-tree-node="${se.id}"
                data-node-kind="${se.kind}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                style="left:${be}%; top:${Be}%; --node-bg:${xe.bg}; --node-bg2:${xe.bg2}; --node-rim:${xe.rim}; --node-fg:${xe.fg}; --branch-accent:${R.accent};"
                title="${a(se.name)} (${_e}/${se.maxRank})"
                aria-label="${a(se.name)} (${_e}/${se.maxRank})"
                ${g.blocked?'tabindex="-1" aria-disabled="true"':""}
              >
                <span class="tree-node-socket is-${se.kind}">
                  ${xe.iconSvg}
                  ${Ie.ok&&!Ke?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
                  ${at?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
                  <span class="tree-node-rank-pill">${_e}/${se.maxRank}</span>
                </span>
                <span class="tree-node-label">${a(xe.short)}</span>
              </button>`};return`
            <div class="ability-tree-branch${ce?" is-branch-locked":""}" style="--branch-accent:${R.accent};">
              <div class="ability-tree-branch-head">
                <strong class="ability-tree-branch-title" style="color:${R.accent}">${a(R.name)}</strong>
                ${Se}
              </div>
              <div class="ability-tree-stage">
                <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
                  <path class="tree-edge ${ie}" d="M 80 29 L 80 72" />
                  <path class="tree-edge ${N}" d="M 80 72 C 80 86, 40 78, 40 100" />
                  <path class="tree-edge ${W}" d="M 80 72 C 80 86, 120 78, 120 100" />
                  <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
                  <path class="tree-edge tree-edge-bypass ${me}" d="M 80 72 L 80 138" />
                  <path class="tree-edge ${le}" d="M 40 100 C 40 126, 80 122, 80 138" />
                  <path class="tree-edge ${pe}" d="M 120 100 C 120 126, 80 122, 80 138" />
                  <path class="tree-edge ${ye}" d="M 80 138 L 80 170" />
                </svg>
                <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
                ${te?de(te,50,16.5):""}
                ${re?de(re,25,49):""}
                ${ge?de(ge,75,49):""}
                ${fe?de(fe,50,81):""}
              </div>
            </div>`}).join(""),k=c?ds.length:h.length,oe=k<=2||k===4?" is-cols-2":"",j=c?`Paragon Mastery (Lv.${Rt}–200) • ${Y}/${w} pts`:C===0?"Starter Trees (Lv.1–9) • 20 pts max":C===1?`${i.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${$?$.name:"2nd Job"} Trees (Lv.30–39) • ${Q} pts max`,V=g.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${nt}</div>
          <div class="ability-tree-gate-title">${a(g.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${a(g.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${g.requiredTier??0}">
            Go to ${a(g.requiredTierLabel??"Beginner")} Abilities${typeof g.remaining=="number"?` (${g.remaining} left)`:""}
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${p}</strong></div>
          <div class="talents-banner-sub">${a(j)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${T?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${T.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${C===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${ee}/${K}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${C===1?" active":""}${_?" is-tier-locked":S.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${_?`disabled aria-disabled="true" title="Unlock 1st Job (${a(i.name)}) at Lv.${Te} via ${a(b.shortName)} in ${a(b.hall)}"`:S.blocked?`title="${a(S.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${_?`${nt}Lv.${Te}`:S.blocked?`${nt}${Z}/${z}`:`${Z}/${z}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${C===2?" active":""}${B?" is-tier-locked":M.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${B?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${Ce} via ${a(b.shortName)} in ${a(b.hall)}"`:M.blocked?`title="${a(M.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${B?`${nt}Lv.${Ce}`:M.blocked?`${nt}${L}/${Q}`:`${L}/${Q}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${c?" active":""}${O?" is-tier-locked":u.blocked?" is-tier-point-gated":""}"
          data-tree-tier="paragon"
          ${O?`disabled aria-disabled="true" title="Unlock Paragon Mastery at Lv.${Rt} after claiming 2nd Job"`:u.blocked?`title="${a(u.message??"")}"`:""}
        >
          <span>Paragon</span>
          <span class="ability-tree-tier-count">${O?`${nt}Lv.${Rt}`:u.blocked?`${nt}${Y}/${w}`:`${Y}/${w}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${g.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${oe}"${g.blocked?' aria-hidden="true"':""}>${ae}</div>
        ${V}
      </div>
    </div>
  `,Oe(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(R=>{R.addEventListener("click",()=>{x("spells");const D=R.dataset.abilitiesTab;D&&s.onSetAbilitiesTab(D)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(R=>{R.addEventListener("click",()=>{if(R.disabled)return;const D=R.dataset.treeTier??R.dataset.gotoTreeTier;if(D==="paragon"){if(O)return;x("spells"),vt="paragon",It(e,s);return}const A=Number(D);A>J||(x("spells"),(A===0||A===1||A===2)&&(vt=A,It(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{T&&(x("spells"),s.send({type:"use_item",itemId:T.id}))}),g.blocked){x("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(R=>{R.addEventListener("click",()=>{const D=R.dataset.treeNode;D&&(n.activeEquipTooltipOwner==="spells"&&n.activeEquipTooltipKey===`tree-node:${D}`?x("spells"):X(D,R))})}),n.activeEquipTooltipOwner==="spells"&&n.inspectedTreeNodeId){const R=e.querySelector(`[data-tree-node="${n.inspectedTreeNodeId}"]`);R?X(n.inspectedTreeNodeId,R):x("spells")}}function Mt(e,s){const{player:t,compactPhone:o}=s,i=t.buybackItems??[],b=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${Lt==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${Lt==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${i.length})</button>
    </div>`,p=()=>{e.querySelectorAll("[data-merchant-tab]").forEach($=>{$.addEventListener("click",()=>{const T=$.dataset.merchantTab==="buyback"?"buyback":"stock";T!==Lt&&(Lt=T,x("merchant"),Mt(e,s))})})};if(Lt==="buyback"){const $=i.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:i.map(T=>{const _=T.item,B=he[_.rarity],O=t.gold>=T.soldPrice,J=_.kind==="equipment"?We(_):{},ee=_.kind==="equipment"?Re(J):a(_.description),K=_.upgradeLevel>0?` +${_.upgradeLevel}`:"",Z=_.quantity>1?` ×${_.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${B.color}66;">
                  ${Ae(_.templateId,_.rarity,{upgradeLevel:_.upgradeLevel,quantity:_.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${B.color};">${a(_.name)}${K}${Z}</span>
                      <span class="item-card-pills">
                        ${Qe(_,t)}
                        <span class="gold-pill">${T.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${ee}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${_.id}" ${O?"":"disabled"}>
                        Buy Back (${T.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${b}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${dt(t,o)}
      </div>
      ${pt(t)}
      <div class="shop-grid">${$}</div>
    `,p(),yt(e,s,()=>Mt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(T=>{T.addEventListener("click",()=>{const _=T.dataset.buybackId;_&&s.send({type:"buyback_item",itemId:_})})});return}if(o){No(e,s,"merchant",Ls,`${b}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${dt(t,!0)}
      </div>${pt(t)}`,()=>Mt(e,s),!1),p();return}const d=Ls.map($=>{const T=ue[$.templateId],_=$.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common",B=gs($.templateId),O=!!(B&&!fs(t,B)),J=B?na[B]:null,ee=T.kind==="equipment"&&T.slot&&T.baseStats?ut(t,T.baseStats,T.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${O?" shop-item-locked":""}">
        ${Ae($.templateId,_,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${a(T.name)}</span>
            <span class="item-card-pills">
              ${Qe(T,t)}
              <span class="gold-pill">${$.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${a(T.description)}</div>
          ${ee}
          ${O&&J?`<div class="quest-lock-note">${F("lock","px-icon-xs")} Quest Required: <strong>${a(J.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${$.templateId}" ${O||t.gold<$.price?"disabled":""}>
              ${O?`${F("lock","px-icon-xs")} Quest Locked`:`Buy (${$.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${b}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${dt(t,!1)}
    </div>
    ${pt(t)}
    <div class="shop-grid">${d}</div>
  `,p(),yt(e,s,()=>Mt(e,s)),e.querySelectorAll("[data-buy]").forEach($=>{$.addEventListener("click",()=>s.send({type:"buy_item",templateId:$.dataset.buy}))})}function ma(e,s){const t=Math.round(s.minimapScale*100),o=Math.round(s.musicVolume*100),i=Math.round(s.sfxVolume*100),p=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(r=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-r.scale)<.03?" active":""}" data-minimap-preset="${r.scale}" ${s.showMinimap?"":"disabled"}>${r.label}</button>`).join(""),$=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(r=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-r.vol)<.04?" active":""}" data-music-preset="${r.vol}" ${s.musicEnabled?"":"disabled"}>${r.label}</button>`).join(""),_=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(r=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-r.vol)<.04?" active":""}" data-sfx-preset="${r.vol}" ${s.soundEnabled?"":"disabled"}>${r.label}</button>`).join("");e.innerHTML=`
    <div class="settings-summary-card">
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Zone Background Music</strong>
          <span class="settings-toggle-desc">Whimsical area-themed music that crossfades as you travel between towns, lakes, forests, mines, ruins, and dungeons.</span>
          <span class="music-now-playing-pill">♪ Now Playing: <strong>${a(s.currentTrackTitle)}</strong> — ${a(s.currentTrackVibe)}</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Background Music">
          <input id="modal-toggle-music" type="checkbox" ${s.musicEnabled?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div id="modal-music-vol-row" class="settings-range-row${s.musicEnabled?"":" settings-row-disabled"}">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Music Volume</strong>
            <span class="settings-toggle-desc">Balance background melodies beneath combat &amp; skilling SFX.</span>
          </div>
          <span id="modal-music-vol-value" class="settings-range-value">${o}%</span>
        </div>
        <input
          id="modal-music-vol-slider"
          class="settings-range-slider"
          type="range"
          min="10"
          max="100"
          step="5"
          value="${o}"
          aria-label="Music Volume Percentage"
          ${s.musicEnabled?"":"disabled"}
        />
        <div class="settings-size-presets" role="group" aria-label="Music Volume Presets">
          ${$}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Sound Effects (SFX)</strong>
          <span class="settings-toggle-desc">Play spatialized retro combat, ability, loot, pet, and terrain footstep audio.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Sound Effects">
          <input id="modal-toggle-sound" type="checkbox" ${s.soundEnabled?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div id="modal-sfx-vol-row" class="settings-range-row${s.soundEnabled?"":" settings-row-disabled"}">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>SFX Volume</strong>
            <span class="settings-toggle-desc">Master gain for combat hits, crits, chimes, and footsteps (0%–100%).</span>
          </div>
          <span id="modal-sfx-vol-value" class="settings-range-value">${i}%</span>
        </div>
        <input
          id="modal-sfx-vol-slider"
          class="settings-range-slider"
          type="range"
          min="0"
          max="100"
          step="5"
          value="${i}"
          aria-label="SFX Volume Percentage"
          ${s.soundEnabled?"":"disabled"}
        />
        <div class="settings-size-presets" role="group" aria-label="SFX Volume Presets">
          ${_}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Minimap Overlay</strong>
          <span class="settings-toggle-desc">Show the top-right radar minimap with portals, allies, and nearby enemies.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Minimap Overlay">
          <input id="modal-toggle-minimap" type="checkbox" ${s.showMinimap?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div id="modal-minimap-size-row" class="settings-range-row${s.showMinimap?"":" settings-row-disabled"}">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Minimap Size</strong>
            <span class="settings-toggle-desc">Scale the minimap from compact (60%) to extra large (180%).</span>
          </div>
          <span id="modal-minimap-size-value" class="settings-range-value">${t}%</span>
        </div>
        <input
          id="modal-minimap-size-slider"
          class="settings-range-slider"
          type="range"
          min="60"
          max="180"
          step="5"
          value="${t}"
          aria-label="Minimap Size Percentage"
          ${s.showMinimap?"":"disabled"}
        />
        <div class="settings-size-presets" role="group" aria-label="Minimap Size Presets">
          ${p}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Biome Weather Particles</strong>
          <span class="settings-toggle-desc">Snowflakes, desert sand wisps, volcanic embers, falling petals, and lake sparkles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Weather Particles">
          <input id="modal-toggle-weather" type="checkbox" ${s.showWeather?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Proximity Sign Labels</strong>
          <span class="settings-toggle-desc">Show concise, semi-transparent tooltips when walking near town shops and roadside signs.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Proximity Sign Labels">
          <input id="modal-toggle-proximity-signs" type="checkbox" ${s.showProximitySigns?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Day / Night Atmosphere</strong>
          <span class="settings-toggle-desc">Optional 24-minute outdoor dawn, golden dusk, and starlit twilight lighting with glowing lanterns &amp; fireflies.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Day/Night Atmosphere">
          <input id="modal-toggle-day-night" type="checkbox" ${s.dayNightCycle?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Auto-Pickup Gold Coins</strong>
          <span class="settings-toggle-desc">Automatically vacuum nearby gold coins dropped by monsters within 1.5 tiles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Auto-Pickup Gold">
          <input id="modal-toggle-auto-gold" type="checkbox" ${s.player.lootSettings?.autoGoldPickup!==!1?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-range-row">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Loot Display &amp; Auto-Loot Filter</strong>
            <span class="settings-toggle-desc">Hide ground beams &amp; skip pet auto-loot below your chosen item rarity.</span>
          </div>
        </div>
        <div class="settings-size-presets" role="group" aria-label="Minimum Loot Filter Rarity">
          ${["common","uncommon","rare","epic"].map(r=>{const l=s.player.lootSettings?.minLootRarity??"common",f=r==="common"?"All":`${he[r].label}+`;return`<button type="button" class="settings-preset-btn${l===r?" active":""}" data-loot-filter="${r}">${f}</button>`}).join("")}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Camera Zoom</strong>
          <span class="settings-toggle-desc">Adjust battlefield camera scale (100%, 125%, 82%).</span>
        </div>
        <button id="modal-btn-zoom" type="button" class="btn-secondary">${a(s.zoomLabel)}</button>
      </div>
      <div class="settings-range-row">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Interface Layout</strong>
            <span class="settings-toggle-desc">Auto matches iPad &amp; touch tablets to the streamlined horizontal iPhone HUD and menus.</span>
          </div>
        </div>
        <div class="settings-size-presets" role="group" aria-label="Interface Layout Mode">
          <button type="button" class="settings-preset-btn${s.hudLayoutPref==="auto"?" active":""}" data-hud-layout="auto">Auto</button>
          <button type="button" class="settings-preset-btn${s.hudLayoutPref==="compact"?" active":""}" data-hud-layout="compact">Mobile &amp; iPad</button>
          <button type="button" class="settings-preset-btn${s.hudLayoutPref==="desktop"?" active":""}" data-hud-layout="desktop">Desktop</button>
        </div>
      </div>
      <div class="settings-range-row">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>UI Font Scale</strong>
            <span class="settings-toggle-desc">Increase menu, tooltip, and chat text legibility across screens.</span>
          </div>
        </div>
        <div class="settings-size-presets" role="group" aria-label="UI Font Scale">
          <button type="button" class="settings-preset-btn${s.uiFontScale===1?" active":""}" data-ui-font-scale="1">100%</button>
          <button type="button" class="settings-preset-btn${s.uiFontScale===1.15?" active":""}" data-ui-font-scale="1.15">115%</button>
          <button type="button" class="settings-preset-btn${s.uiFontScale===1.3?" active":""}" data-ui-font-scale="1.3">130%</button>
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Reduced Screen Shake</strong>
          <span class="settings-toggle-desc">Dampen heavy critical hit and boss-slam camera shake.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Reduced Screen Shake">
          <input id="modal-toggle-reduced-shake" type="checkbox" ${s.reducedScreenShake?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-range-row">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Floating Damage Text Size</strong>
            <span class="settings-toggle-desc">Scale floating damage numbers and combat callouts on the battlefield.</span>
          </div>
        </div>
        <div class="settings-size-presets" role="group" aria-label="Floating Damage Text Size">
          <button type="button" class="settings-preset-btn${s.damageTextScale==="compact"?" active":""}" data-dmg-text-scale="compact">Compact</button>
          <button type="button" class="settings-preset-btn${s.damageTextScale==="normal"?" active":""}" data-dmg-text-scale="normal">Normal</button>
          <button type="button" class="settings-preset-btn${s.damageTextScale==="large"?" active":""}" data-dmg-text-scale="large">Large</button>
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Colorblind-Friendly Aggro &amp; Telegraphs</strong>
          <span class="settings-toggle-desc">Use high-contrast amber, vermilion, and sky-blue hues for boss telegraphs, aggro rings, and status tags.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Colorblind-Friendly Palette">
          <input id="modal-toggle-colorblind" type="checkbox" ${s.colorblindMode?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Left-Handed Touch Layout</strong>
          <span class="settings-toggle-desc">Mirror the touch movement stick to the bottom-right and combat buttons to the bottom-left.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Left-Handed Touch Layout">
          <input id="modal-toggle-left-handed" type="checkbox" ${s.leftHandedHud?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Live Combat Meter (DPS / HPS)</strong>
          <span class="settings-toggle-desc">Off by default (Advanced): show a compact tappable DPS, HPS &amp; ability breakdown pill during combat and Training Dummy parses.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Live Combat Meter">
          <input id="modal-toggle-combat-meter" type="checkbox" ${s.showCombatMeter?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Tap Ground to Walk</strong>
          <span class="settings-toggle-desc">Tap open ground tiles to auto-path there (tapping NPCs, resource nodes &amp; loot always auto-approaches; press R to cycle targets).</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Tap Ground to Walk">
          <input id="modal-toggle-tap-ground-walk" type="checkbox" ${s.tapGroundToWalk?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
    </div>

    <div class="settings-summary-card damage-skin-card">
      <div class="damage-skin-header">
        <div>
          <strong>Combat Damage Skins</strong>
          <div class="settings-toggle-desc">Customize your floating combat hits &amp; critical strikes.</div>
        </div>
        <span class="item-rarity-pill" style="color:var(--gold-bright);">
          ${Yt.filter(r=>qs(s.player,r.id)).length} / ${Yt.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${Yt.map(r=>{const l=qs(s.player,r.id),f=(s.player.damageSkin??"classic")===r.id;return`
            <button
              type="button"
              class="damage-skin-tile${f?" is-active":""}${l?"":" is-locked"}"
              data-damage-skin="${r.id}"
              ${l?"":"disabled"}
              title="${a(l?r.tagline:`Locked: ${r.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${r.hitColor}; font-family:${r.fontFamily}; text-shadow: 0 1px 0 ${r.critOutline}, 1px 0 0 ${r.critOutline}, -1px 0 0 ${r.critOutline}, 0 -1px 0 ${r.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${r.critColor}; font-family:${r.fontFamily}; text-shadow: 0 2px 0 ${r.critOutline}, 1px 0 0 ${r.critOutline}, -1px 0 0 ${r.critOutline}, 0 -1px 0 ${r.critOutline};">${a(r.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${a(r.name)}</strong>
                <span>${l?f?"Equipped ✓":"Tap to Equip":`${F("lock","px-icon-xs")} ${a(r.unlockLabel)}`}</span>
              </div>
            </button>`}).join("")}
      </div>
    </div>

    <div class="settings-summary-card keybinds-card">
      <div class="damage-skin-header">
        <div>
          <strong>Keyboard Shortcuts</strong>
          <div class="settings-toggle-desc">Tap any shortcut to assign a new key (Esc cancels).</div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-reset-keybinds">Reset Defaults</button>
      </div>
      <div class="keybinds-grid">
        ${xo.map(r=>{const l=n.capturingKeybindAction===r.id,f=s.keybinds[r.id]??Io[r.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${a(r.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${l?" is-capturing":""}"
                data-rebind-action="${r.id}"
                aria-label="Rebind ${a(r.label)}"
              >${l?"Press key...":a(jo(f))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const B=e.querySelector("#modal-minimap-size-row"),O=e.querySelector("#modal-minimap-size-value"),J=e.querySelector("#modal-minimap-size-slider"),ee=Array.from(e.querySelectorAll("[data-minimap-preset]")),K=(r,l)=>{const f=Math.round(r*100);O&&(O.textContent=`${f}%`),J&&(J.value=String(f),J.disabled=!l),B&&B.classList.toggle("settings-row-disabled",!l),ee.forEach(q=>{const h=Number(q.dataset.minimapPreset);q.classList.toggle("active",Math.abs(r-h)<.03),q.disabled=!l})},Z=e.querySelector("#modal-music-vol-row"),z=e.querySelector("#modal-music-vol-value"),L=e.querySelector("#modal-music-vol-slider"),Q=Array.from(e.querySelectorAll("[data-music-preset]")),Y=(r,l)=>{const f=Math.round(r*100);z&&(z.textContent=`${f}%`),L&&(L.value=String(f),L.disabled=!l),Z&&Z.classList.toggle("settings-row-disabled",!l),Q.forEach(q=>{const h=Number(q.dataset.musicPreset);q.classList.toggle("active",Math.abs(r-h)<.04),q.disabled=!l})},w=e.querySelector("#modal-sfx-vol-row"),S=e.querySelector("#modal-sfx-vol-value"),M=e.querySelector("#modal-sfx-vol-slider"),u=Array.from(e.querySelectorAll("[data-sfx-preset]")),y=(r,l)=>{const f=Math.round(r*100);S&&(S.textContent=`${f}%`),M&&(M.value=String(f),M.disabled=!l),w&&w.classList.toggle("settings-row-disabled",!l),u.forEach(q=>{const h=Number(q.dataset.sfxPreset);q.classList.toggle("active",Math.abs(r-h)<.04),q.disabled=!l})};e.querySelector("#modal-toggle-music")?.addEventListener("change",r=>{const l=r.currentTarget.checked;s.onToggleMusic(l);const f=L?Number(L.value)/100:s.musicVolume;Y(f,l)}),L?.addEventListener("input",()=>{const r=Number(L.value)/100;s.onChangeMusicVolume(r),Y(r,!0)}),Q.forEach(r=>{r.addEventListener("click",()=>{const l=Number(r.dataset.musicPreset);s.onChangeMusicVolume(l),Y(l,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",r=>{const l=r.currentTarget.checked;s.onToggleMinimap(l);const f=J?Number(J.value)/100:s.minimapScale;K(f,l)}),J?.addEventListener("input",()=>{const r=Number(J.value)/100;s.onChangeMinimapScale(r),K(r,!0)}),ee.forEach(r=>{r.addEventListener("click",()=>{const l=Number(r.dataset.minimapPreset);s.onChangeMinimapScale(l),K(l,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",r=>{const l=r.currentTarget.checked;s.onToggleSound(l);const f=M?Number(M.value)/100:s.sfxVolume;y(f,l)}),M?.addEventListener("input",()=>{const r=Number(M.value)/100;s.onChangeSfxVolume(r),y(r,!0)}),u.forEach(r=>{r.addEventListener("click",()=>{const l=Number(r.dataset.sfxPreset);s.onChangeSfxVolume(l),y(l,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",r=>{s.onToggleWeather(r.currentTarget.checked)}),e.querySelector("#modal-toggle-proximity-signs")?.addEventListener("change",r=>{s.onToggleProximitySigns(r.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",r=>{s.onToggleDayNightCycle(r.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",r=>{s.send({type:"set_loot_settings",autoGoldPickup:r.currentTarget.checked})});const C=Array.from(e.querySelectorAll("[data-loot-filter]"));C.forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.lootFilter;l&&(C.forEach(f=>f.classList.toggle("active",f===r)),s.send({type:"set_loot_settings",minLootRarity:l}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.hudLayout;l&&s.onChangeHudLayout(l)})});const c=Array.from(e.querySelectorAll("[data-ui-font-scale]"));c.forEach(r=>{r.addEventListener("click",()=>{const l=Number(r.dataset.uiFontScale),f=l===1.3?1.3:l===1.15?1.15:1;c.forEach(q=>q.classList.toggle("active",q===r)),s.onChangeUiFontScale(f)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",r=>{s.onToggleReducedShake(r.currentTarget.checked)});const g=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));g.forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.dmgTextScale;l&&(g.forEach(f=>f.classList.toggle("active",f===r)),s.onChangeDamageTextScale(l))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",r=>{s.onToggleColorblindMode(r.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",r=>{s.onToggleLeftHandedHud(r.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",r=>{s.onToggleCombatMeter(r.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",r=>{s.onToggleTapGroundToWalk(r.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.damageSkin;l&&s.send({type:"set_damage_skin",skinId:l})})}),e.querySelectorAll("[data-rebind-action]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.rebindAction;l&&(n.capturingKeybindAction=n.capturingKeybindAction===l?null:l,ma(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{n.capturingKeybindAction=null,s.onResetKeybinds()})}function Ut(e,s){const{player:t,questsTab:o,miniEvent:i,serverNow:b}=s,p=Fa(t),d=p.totalCount>0?Math.round(p.completedCount/p.totalCount*100):0,$=Qa(t.dailyBounties,b),T=Va($),_='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',B=n.questSearchOpen||!!s.questSearch,O=l=>`
    <div class="quest-top-bar">
      <div class="quest-seg-tabs" role="tablist" aria-label="Quests and Daily Bounties">
        <button type="button" role="tab" class="quest-seg-btn${o==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
          Quests
        </button>
        <button type="button" role="tab" class="quest-seg-btn${o==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
          Bounties${T>0?` <span class="tab-badge tab-badge-gold">${T}</span>`:""}
        </button>
      </div>
      <div class="quest-top-right">
        <div
          class="quest-progress-chip"
          title="Quest Points: ${p.earned}/${p.total} • Completed ${p.completedCount} of ${p.totalCount} Quests (${d}%) • Red = Open • Yellow = Active • Green = Done"
        >
          <span class="quest-progress-chip-qp">${p.earned}/${p.total} QP</span>
          <span class="quest-progress-chip-sep" aria-hidden="true">·</span>
          <span class="quest-progress-chip-done">${p.completedCount}/${p.totalCount}</span>
          <span class="quest-progress-chip-track" aria-hidden="true">
            <span class="quest-progress-chip-fill" style="width:${d}%;"></span>
          </span>
        </div>
        ${l?`<button
                 type="button"
                 id="btn-quest-search-toggle"
                 class="bag-search-toggle-btn${B?" is-active":""}"
                 title="${B?"Hide quest search":"Search quests, NPCs, or unlocks"}"
                 aria-label="Search Quests"
                 aria-expanded="${B?"true":"false"}"
               >
                 ${_}${s.questSearch?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
               </button>`:""}
      </div>
    </div>`;if(o==="bounties"){const l=$.tasks.every(j=>j.progress>=j.target),f=$.tasks.filter(j=>j.progress>=j.target).length,q={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let h="";if(i){const j=i.state==="active"?Math.max(0,Math.ceil((i.endsAt-b)/1e3)):Math.max(0,Math.ceil((i.nextStartsAt-b)/1e3)),V=Math.floor(j/60),R=String(j%60).padStart(2,"0");h=`
        <div class="mini-event-card${i.state==="active"?" is-live":""}" style="--event-accent:${i.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${i.accentColor};">
              ${F(Eo(i.skill),"px-icon-sm")} ${a(i.name)}
            </strong>
            <span class="mini-event-timer">${i.state==="active"?`LIVE • ${V}:${R}`:`Next in ${V}:${R}`}</span>
          </div>
          <div class="mini-event-desc">${a(i.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${F("pin","px-icon-xs")} ${a(i.zoneName)} • +${i.bonusXpPct}% ${a(i.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const v=$.tasks.map(j=>{const V=q[j.category]??{name:"BOUNTY",color:"#facc15"},R=Math.min(100,Math.round(j.progress/Math.max(1,j.target)*100)),D=j.progress>=j.target&&!j.claimed;return`
          <div class="bounty-card${j.claimed?" is-claimed":D?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${V.color}; border-color:${V.color}66;">${V.name}</span>
              <strong class="bounty-title">${a(j.title)}</strong>
              <span class="bounty-reward-pill">+${j.rewardGold}g • +${j.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${a(j.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${R}%; background:${j.claimed||D?"#4ade80":V.color};"></div>
                </div>
                <span class="bounty-prog-text">${j.progress} / ${j.target}</span>
              </div>
              <button
                type="button"
                class="${D?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${a(j.id)}"
                ${D?"":"disabled"}
              >
                ${j.claimed?"Claimed ✓":D?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join(""),X=ia(t.townBoard,b),ae=X.activeContracts.filter(j=>!j.claimed),k=!X.dailyChestClaimed&&X.completedToday>=Qt,oe=ae.length>0||k?`
          <div class="tqb-active-strip">
            <div class="tqb-section-head" style="border-bottom-color:rgba(180,134,72,0.28);">
              <span class="tqb-section-title">${F("npc_quest_board","px-icon-xs")} Active Town Board Contracts (${ae.length}/${hs})</span>
              <span class="tqb-section-hint">${Math.min(X.completedToday,Qt)}/${Qt} Daily Chest</span>
            </div>
            ${ae.map(j=>{const V=Ua[j.templateId],R=ms[j.boardId];if(!V)return"";const D=Math.min(100,Math.round(j.progress/Math.max(1,j.target)*100)),A=j.progress>=j.target;return`
                  <div class="bounty-card${A?" is-ready":""}">
                    <div class="bounty-card-top">
                      <span class="bounty-cat-pill" style="color:#fde047; border-color:#facc1566;">${a(R?.townName??"TOWN BOARD")}</span>
                      <strong class="bounty-title">${a(V.title)}</strong>
                      <span class="bounty-reward-pill">${a(V.areaHint)}</span>
                    </div>
                    <div class="bounty-desc">${a(V.description)}</div>
                    <div class="bounty-bottom-row">
                      <div class="bounty-prog-wrap">
                        <div class="skill-xp-track" style="height:7px;">
                          <div class="skill-xp-fill" style="width:${D}%; background:${A?"#4ade80":"#f59e0b"};"></div>
                        </div>
                        <span class="bounty-prog-text">${j.progress} / ${j.target}</span>
                      </div>
                      ${A?`<span class="tqb-stat-chip is-gold">Return to ${a(R?.name??"Board")}</span>`:`<button type="button" class="btn-secondary btn-xs" data-bounty-abandon-board="${a(j.id)}">Abandon</button>`}
                    </div>
                  </div>`}).join("")}
            ${k?'<button type="button" class="btn-primary btn-xs" id="btn-bounty-claim-board-chest">🏆 Claim 3/3 Town Board Bonus Chest!</button>':""}
          </div>`:`<div class="bounty-reset-sub" style="margin-bottom:8px;">${F("npc_quest_board","px-icon-xs")} Visit any Town or Frontier Quest Board (Valenhold, Meadows, Briarwood, Dunes, Frostpeak, Caldera) for local daily contracts & Hunt Warrants!</div>`;e.innerHTML=`
      ${O(!1)}
      ${h}
      ${oe}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${f}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${a($.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${F("node_fire","px-icon-xs")} Streak: ${$.streak}d</span>
      </div>
      <div class="bounty-list">${v}</div>
      <div class="bounty-bonus-chest${l&&!$.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${F("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${Pt.gold}g • +${Pt.xp} XP • ${Pt.starlightStones}× Starlight Stone • ${Pt.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${l&&!$.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${l&&!$.bonusClaimed?"":"disabled"}
        >
          ${$.bonusClaimed?"Bonus Claimed ✓":l?"Claim Bonus Chest!":`${f}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(j=>{j.addEventListener("click",()=>s.onSetQuestsTab(j.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{i&&(n.selectedWorldMapZoneId=i.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(j=>{j.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:j.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})}),e.querySelectorAll("[data-bounty-abandon-board]").forEach(j=>{j.addEventListener("click",()=>{s.send({type:"board_abandon_contract",contractId:j.dataset.bountyAbandonBoard})})}),e.querySelector("#btn-bounty-claim-board-chest")?.addEventListener("click",()=>{s.send({type:"board_claim_daily_chest"})});return}if(s.selectedQuestId&&Is[s.selectedQuestId]){const l=Is[s.selectedQuestId],f=Et(t,l.id),q=f.status,h=Tt(t,l),v=q==="completed"?"Completed":q==="in_progress"?"In Progress":"Not Started";let X="";if(q==="not_started")X=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${a(l.startHint)}</p>
          <p class="quest-journal-sub">${a(l.shortSummary)}</p>
        </div>`;else{const A=l.stages.map((te,ne)=>{if(q==="completed"||ne<f.stage)return`<li class="quest-log-done"><s>${a(te.journalEntry)}</s></li>`;if(ne===f.stage){const re=Ft(t,l,ne),ge=re?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(re.current/Math.max(1,re.target)*100)}%"></div>
                   </div>
                   <span>${re.current} / ${re.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${a(te.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${a(te.journalEntry)}</div>
                ${ge}
              </li>`}return""}).join(""),G=q==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${a(l.completionSummary)}</p>
             </div>`:"";X=`<ul class="quest-journal-list">${A}</ul>${G}`}const ae=h.checks.length>0?h.checks.map(A=>`<span class="quest-req-chip${A.met?" met":" unmet"}">${A.met?"✓":"✗"} ${a(A.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',k=(l.rewards.items??[]).map(A=>{const G=ue[A.templateId];if(!G)return"";const te=A.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${$e(G.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${te>1?`${te}× `:""}${a(G.name)}
          </span>`}).join(""),oe=(l.rewards.unlocks??[]).map(A=>`<div class="quest-unlock-pill">${F("unlock","px-icon-xs")} ${a(xs(A))}</div>`).join(""),j=t.pinnedQuestId===l.id,R=q==="in_progress"||q==="not_started"&&l.storyLine==="main"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${j?" is-pinned":""}" data-pin-quest="${l.id}">${j?`${F("pin","px-icon-xs")} Pinned ✓`:`${F("pin","px-icon-xs")} Track on HUD`}</button>`:"",D=l.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${a(l.chapterLabel??"STORY")}</span>`:l.isGrindHunt?'<span class="quest-hunt-tag">HUNT BOUNTY</span>':"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${R}
          <span class="quest-qp-pill">${l.questPoints} QP • ${zo[l.difficulty]??l.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${q}">
        <div class="quest-detail-title-row">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${D}
            <h3 class="quest-title-${q}">${a(l.name)}</h3>
          </div>
          <span class="quest-status-badge status-${q}">${v}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${a(l.startNpcName)}</strong></span>
          <span>•</span>
          <span>${a(l.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${ae}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${X}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${l.rewards.summaryLines.map(A=>`<li>${a(A)}</li>`).join("")}
        </ul>
        ${k?`<div class="quest-reward-items-row">${k}</div>`:""}
        ${oe?`<div class="quest-unlocks-col">${oe}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",A=>{const te=A.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:te})});return}const J=s.questSearch.trim().toLowerCase(),ee=Ga(t.zoneId),K=ca.filter(l=>ee?!!l.isTutorialQuest:!l.isTutorialQuest),Z=K.filter(l=>l.storyLine==="main"),z=Z.filter(l=>_t(t,l.id)==="completed").length,L=K.length-Z.length,Q=K.filter(l=>{const f=_t(t,l.id);if(s.questFilter==="main"){if(l.storyLine!=="main")return!1}else if(s.questFilter==="side"){if(l.storyLine==="main")return!1}else if(s.questFilter!=="all"&&f!==s.questFilter)return!1;return J?l.name.toLowerCase().includes(J)||l.startNpcName.toLowerCase().includes(J)||l.startLocationHint.toLowerCase().includes(J)||l.shortSummary.toLowerCase().includes(J)||l.rewards.summaryLines.some(q=>q.toLowerCase().includes(J)):!0}),Y=s.questFilter==="all"||s.questFilter==="side"?[...Q].sort((l,f)=>{const q=v=>{const X=_t(t,v);return X==="in_progress"?0:X==="not_started"?1:2},h=q(l.id)-q(f.id);return h!==0?h:l.order-f.order}):Q,w=K.filter(l=>_t(t,l.id)==="completed").length,S=K.filter(l=>_t(t,l.id)==="in_progress").length,M=K.length-w-S,u=ee?[{id:"all",label:`All (${K.length})`},{id:"in_progress",label:`Active (${S})`,dotClass:"dot-yellow"},{id:"not_started",label:`Open (${M})`,dotClass:"dot-red"},{id:"completed",label:`Done (${w})`,dotClass:"dot-green"}]:[{id:"all",label:`All (${K.length})`},{id:"main",label:`Story (${z}/${Z.length})`,dotClass:"dot-gold"},{id:"side",label:`Side (${L})`,dotClass:"dot-hunt"},{id:"in_progress",label:`Active (${S})`,dotClass:"dot-yellow"},{id:"not_started",label:`Open (${M})`,dotClass:"dot-red"},{id:"completed",label:`Done (${w})`,dotClass:"dot-green"}],y=ee?Wa(t):Ka(t);let C="";if(y){const l=Et(t,y.id),f=l.status==="in_progress"?y.stages[l.stage]:null,q=f?Ft(t,y,l.stage):null,h=Tt(t,y),v=t.pinnedQuestId===y.id;let X="";l.status==="in_progress"&&f?X=`➤ ${f.objectiveLabel}${q?` (${q.current}/${q.target})`:""}`:h.met?X=`Talk to ${y.startNpcName} • ${y.startLocationHint}`:X=`Unlock at ${h.checks.filter(oe=>!oe.met).map(oe=>oe.label).join(", ")} • ${y.startNpcName}`;const ae=y.name.replace(/^Ch\.\s*\d+:\s*/i,"");C=`
      <div class="quest-msq-strip${l.status==="in_progress"?" is-active":""}">
        <button type="button" class="quest-msq-strip-main" data-quest-id="${y.id}" title="Open Main Story Journal">
          <div class="quest-msq-strip-top">
            <span class="quest-story-tag">${a(y.chapterLabel??(ee?"TRIAL":"STORY"))}</span>
            <span class="quest-msq-strip-title">${a(ae)}</span>
            <span class="quest-msq-strip-prog">${z}/${Z.length}</span>
          </div>
          <div class="quest-msq-strip-step">${a(X)}</div>
        </button>
        <button
          type="button"
          class="quest-row-pin-btn quest-msq-strip-pin${v?" is-pinned":""}"
          data-pin-quest="${y.id}"
          title="${v?"Unpin Main Story from HUD":"Track Main Story on HUD"}"
          aria-label="${v?"Unpin Main Story":"Track Main Story"}"
        >
          ${F("pin","px-icon-xs")}
        </button>
      </div>`}const c=Y.length>0?Y.map(l=>{const f=Et(t,l.id),q=f.status,h=Tt(t,l),v=q==="in_progress"?l.stages[f.stage]:null,X=v?Ft(t,l,f.stage):null,ae=q==="in_progress"||q==="not_started"&&l.storyLine==="main",k=ae&&t.pinnedQuestId===l.id;let oe="";if(q==="in_progress"&&v){const R=X?` (${X.current}/${X.target})`:"";oe=`➤ ${a(v.objectiveLabel)}${a(R)}`}else if(q==="completed"){const R=(l.rewards.unlocks??[]).map(D=>xs(D)).join(", ");oe=R?`✓ Unlocked: ${a(R)}`:`✓ ${a(l.shortSummary)}`}else if(h.met)oe=`Speak to ${a(l.startNpcName)} • ${a(l.startLocationHint)}`;else{const R=h.checks.filter(D=>!D.met).map(D=>D.label).join(", ");oe=`${F("lock","px-icon-xs")} Requires ${a(R)}`}const j=ae?`<button type="button" class="quest-row-pin-btn${k?" is-pinned":""}" data-pin-quest="${l.id}" title="${k?"Unpin from HUD":"Track on HUD"}">${F("pin","px-icon-xs")}</button>`:"",V=l.storyLine==="main"?`<span class="quest-story-tag">${a(l.chapterLabel??"MSQ")}</span>`:l.isGrindHunt?'<span class="quest-hunt-tag">HUNT</span>':"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${q}${l.storyLine==="main"?" is-main-story":""}" data-quest-id="${l.id}">
                  <span class="quest-status-dot status-${q}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${q}">${a(l.name)}</span>
                      <span class="quest-row-badges">
                        ${V}
                        <span class="quest-qp-tag">${l.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${oe}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${j}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>',g=B?`
      <div class="quest-search-row">
        <input
          id="quest-search-input"
          type="search"
          class="quest-search-input"
          placeholder="Search quests, NPCs, or unlocks..."
          value="${a(s.questSearch)}"
          autocomplete="off"
        />
        <button type="button" id="btn-quest-search-clear" class="quest-search-clear-btn" title="Close search" aria-label="Close search">×</button>
      </div>`:"";e.innerHTML=`
    ${O(!0)}
    ${g}
    ${C}
    <div class="quest-filter-row" role="tablist" aria-label="Filter quests">
      ${u.map(l=>`
        <button type="button" class="quest-filter-pill${s.questFilter===l.id?" active":""}" data-quest-filter="${l.id}">
          ${l.dotClass?`<span class="qf-dot ${l.dotClass}"></span>`:""}${a(l.label)}
        </button>`).join("")}
    </div>
    <div class="quest-list">${c}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(l=>{l.addEventListener("click",()=>s.onSetQuestsTab(l.dataset.questsTab))}),e.querySelector("#btn-quest-search-toggle")?.addEventListener("click",()=>{B?(n.questSearchOpen=!1,s.questSearch?s.onSetQuestSearch(""):Ut(e,s)):(n.questSearchOpen=!0,Ut(e,s),e.querySelector("#quest-search-input")?.focus())}),e.querySelector("#btn-quest-search-clear")?.addEventListener("click",()=>{n.questSearchOpen=!1,s.questSearch?s.onSetQuestSearch(""):Ut(e,s)}),e.querySelectorAll("[data-quest-id]").forEach(l=>{l.addEventListener("click",()=>s.onSelectQuest(l.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(l=>{l.addEventListener("click",f=>{f.stopPropagation(),s.send({type:"pin_quest",questId:l.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(l=>{l.addEventListener("click",()=>s.onSetQuestFilter(l.dataset.questFilter))});const r=e.querySelector("#quest-search-input");r?.addEventListener("input",()=>{s.onSetQuestSearch(r.value)})}function Uo(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const o=s.getNpcSpriteUrl(t.npc.sprite),i=t.choices.map(b=>`
        <button
          type="button"
          class="${b.tone==="turnin"?"btn-dialogue-choice tone-turnin":b.tone==="quest"?"btn-dialogue-choice tone-quest":b.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${b.action}"
          data-dlg-quest="${b.questId??""}"
          ${b.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${a(b.label)}</span>
          ${b.hint?`<span class="dlg-choice-hint">${a(b.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${o?`<img src="${o}" alt="${a(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:F(Sa(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${a(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${a(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${a(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${i}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(b=>{b.addEventListener("click",()=>{const p=b.dataset.dlgAction;if(p==="chat")return;const d=b.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,p,d)})})}function Go(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const o=(t.items??[]).map(p=>{const $=ue[p.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${Ae(p.templateId,$,{compact:!0,quantity:p.quantity>1?p.quantity:void 0})}
          <span>${p.quantity>1?`${p.quantity}× `:""}${a(p.name)}</span>
        </div>`}).join(""),i=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&i.push(`+${t.gold} Gold`),t.xp&&i.push(`+${t.xp} Combat XP`);for(const p of t.skillXp??[]){const d=p.skill.charAt(0).toUpperCase()+p.skill.slice(1);i.push(`+${p.xp} ${d} XP`)}const b=t.unlockLabels.map(p=>`<div class="quest-unlock-pill">${F("unlock","px-icon-xs")} Unlocked: ${a(p)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${a(t.questName)}!</h3>
      <p class="qc-summary">${a(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${i.map(p=>`<span class="qc-stat-pill">${a(p)}</span>`).join("")}
      </div>

      ${o?`<div class="qc-items-grid">${o}</div>`:""}
      ${b?`<div class="quest-unlocks-col">${b}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function ks(e,s){const{player:t}=s,o=da(t),i=pa(t),b=Math.max(0,Math.floor(t.unspentAp??0)),p=t.inventory.find(w=>w.templateId==="ap_reset_scroll"),d=Gt.map(w=>{const S=Wt[w],M=i[w];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${S.color}66; color:${S.color}">${S.label}</span>
          <div class="ap-stat-info">
            <strong>${S.fullName}</strong>
            <span>${S.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${S.color}">${M}</strong>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${w}:1" ${b<1?"disabled":""}>+1</button>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${w}:5" ${b<5?"disabled":""}>+5</button>
        </div>
      </div>
    `}).join(""),$=ua(t),T=$.nextGearTier??$.currentGearTier,_=Za(),B=new Map;for(const w of o.activeSets)B.set(w.id,w.equippedCount);const O=n.gearBrowserTab,J=n.gearSetsFilter,ee=_.filter(w=>J==="all"?!0:J==="combat"?w.category==="combat":J==="skilling"?w.category==="skilling":J==="monsters"?w.sourcePillar==="monsters":J==="boss_pq"?w.sourcePillar==="pq_dungeon"||w.sourcePillar==="boss_raid":J==="crafting"?w.sourcePillar==="crafting":!0),K=["accessible","contested","challenge","masterwork"].map(w=>{const S=ys[w];return`<span class="gear-diff-pill" style="border-color:${S.color}66; color:${S.color};">${a(S.shortLabel)} ${S.powerMultiplier.toFixed(2).replace(/\.00$/,"")}×</span>`}).join(""),Z=[{id:"all",label:`All (${_.length})`},{id:"combat",label:"Combat"},{id:"skilling",label:"Skilling"},{id:"monsters",label:"Monsters"},{id:"boss_pq",label:"Boss / PQ"},{id:"crafting",label:"Crafting"}],z=`
    <div class="gear-diff-legend">${K}</div>
    <div class="gear-filter-row">
      ${Z.map(w=>`<button type="button" class="gear-filter-pill${J===w.id?" is-active":""}" data-gear-set-filter="${w.id}">${a(w.label)}</button>`).join("")}
    </div>
    <div class="gear-sets-list">
      ${ee.map(w=>{const S=ys[w.difficulty],M=As[w.sourcePillar],u=B.get(w.id)??0,y=w.tiers.map(C=>`<div class="gear-set-bonus-line"><strong>${C.pieces}pc</strong>${a(C.label)}</div>`).join("");return`
            <div class="gear-set-card${u>0?" is-equipped":""}">
              <div class="gear-set-card-head">
                <div class="gear-set-card-left">
                  <span class="gear-set-lv" style="color:${w.color}; border-color:${w.color}66;">Lv.${w.reqLevel}</span>
                  <span class="gear-set-name" style="color:${w.color};">${a(w.name)}</span>
                </div>
                <div class="gear-set-badges">
                  ${u>0?`<span class="gear-set-badge" style="color:#4ade80; border-color:#4ade8077;">Equipped ${u}/${w.pieceIds.length}</span>`:`<span class="gear-set-badge">${w.pieceIds.length}pc</span>`}
                  <span class="gear-set-badge" style="color:${S.color}; border-color:${S.color}66;">${a(S.shortLabel)}</span>
                  <span class="gear-set-badge" style="color:${M.color}; border-color:${M.color}55;">${a(M.shortLabel)}</span>
                </div>
              </div>
              <div class="gear-set-role">${a(w.roleTag)}</div>
              <div class="gear-set-bonuses">${y}</div>
              <div class="gear-set-source">Where: ${a(w.howToObtain)}</div>
            </div>`}).join("")}
    </div>
  `,L=["monsters","pq_dungeon","boss_raid","crafting"].map(w=>{const S=As[w];return`
        <div class="gear-source-chip" style="border-color:${S.color}44;">
          <strong style="color:${S.color};">${a(S.shortLabel)}</strong>
          <span>${a(T.sources[w])}</span>
        </div>`}).join(""),Q=`
    <div class="gear-ladder-summary">
      <div class="gear-ladder-box">
        <span class="gear-ladder-box-kicker">Current Power Band · ${a($.currentGearTier.levelRangeLabel)}</span>
        <span class="gear-ladder-box-name" style="color:${$.currentGearTier.accentColor};">${a($.currentGearTier.name)}</span>
        <span class="gear-ladder-box-meta">Era ${$.currentGearTier.era} · ${Ps($.currentGearTier.tier).length} Live Sets</span>
      </div>
      ${$.nextGearTier?`<div class="gear-ladder-box is-next">
               <span class="gear-ladder-box-kicker">Next Reference Band · ${a($.nextGearTier.levelRangeLabel)}</span>
               <span class="gear-ladder-box-name" style="color:${$.nextGearTier.accentColor};">${a($.nextGearTier.name)}</span>
               <span class="gear-ladder-box-meta">Era ${$.nextGearTier.era} · ${a($.nextGearTier.regionName)}</span>
             </div>`:`<div class="gear-ladder-box is-next">
               <span class="gear-ladder-box-kicker">Mythic Cap Reached!</span>
               <span class="gear-ladder-box-name" style="color:#f472b6;">Lv.200 Eternium Pinnacle</span>
               <span class="gear-ladder-box-meta">Max Combat Tier across all 10 Eras</span>
             </div>`}
    </div>
    <div class="gear-source-caption">Reference Sources for ${a(T.levelRangeLabel)} (${a(T.regionName)})</div>
    <div class="gear-source-grid">${L}</div>
    <div class="gear-ladder-all">
      ${eo.map(w=>{const S=w.tier===$.currentGearTier.tier,M=$.nextGearTier?.tier===w.tier,u=Ps(w.tier).length;return`
          <div class="gear-ladder-row${S?" is-current":M?" is-next":""}">
            <div class="gear-ladder-row-left">
              <span class="gear-ladder-lv" style="color:${w.accentColor}; border-color:${w.accentColor}66;">${a(w.levelRangeLabel)}</span>
              <div style="min-width:0;">
                <div class="gear-ladder-row-title">${a(w.name)}${S?" (Current)":M?" (Next)":""}</div>
                <div class="gear-ladder-row-sub">Era ${w.era} · ${a(w.regionName)} · ${a(w.materialTheme)}</div>
              </div>
            </div>
            <span class="gear-ladder-status ${u>0||w.status==="playable"?"is-live":"is-planned"}">${u>0?`${u} Set${u===1?"":"s"}`:w.status==="playable"?"Live":"Era "+w.era}</span>
          </div>`}).join("")}
    </div>
  `,Y=[o.damageReductionPct>0?`<span class="hp-bd-chip">Dmg Red <strong>-${Math.round(o.damageReductionPct*100)}%</strong></span>`:"",o.passiveHpRegen>0?`<span class="hp-bd-chip">HP Regen <strong>+${o.passiveHpRegen}/t</strong></span>`:"",o.lifeLeechOnCrit>0?`<span class="hp-bd-chip">Crit Leech <strong>${Math.round(o.lifeLeechOnCrit*100)}%</strong></span>`:"",o.aoeRadiusBonus>0?`<span class="hp-bd-chip">AoE Radius <strong>+${o.aoeRadiusBonus}t</strong></span>`:"",o.healPowerPct>0?`<span class="hp-bd-chip">Heal Power <strong>+${Math.round(o.healPowerPct*100)}%</strong></span>`:"",o.shieldPowerPct>0?`<span class="hp-bd-chip">Shield Power <strong>+${Math.round(o.shieldPowerPct*100)}%</strong></span>`:""].filter(Boolean).join("");e.innerHTML=`
    <div class="talents-body">
      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Available Stat Points: <strong style="color:var(--gold-bright)">${b}</strong></div>
          <div class="talents-prog-line">Combat Lv.${$.combatLevel}/${$.maxCombatLevel} • <span style="color:${$.era.color}; font-weight:700;">Era ${$.era.era} (${a($.era.name)})</span> • Total Skill Lv.${$.totalLevel}/${$.maxTotalLevel}</div>
        </div>
        <div class="talents-banner-actions">
          <button type="button" class="btn-primary btn-xs" id="btn-auto-ap" ${b<=0?"disabled":""}>Auto-Assign (${b})</button>
          ${p?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${p.quantity})</button>`:""}
        </div>
      </div>

      <div class="ap-stats-grid">${d}</div>

      <div class="derived-combat-card">
        <div class="section-heading" style="margin:0 0 8px 0;">Derived Combat Stats</div>
        <div class="derived-stats-grid">
          <div class="stat-box"><span>ATTACK</span><strong>${o.attackPower}</strong></div>
          <div class="stat-box"><span>MAGIC</span><strong>${o.magicPower}</strong></div>
          <div class="stat-box"><span>DEFENSE</span><strong>${o.defense}</strong></div>
          <div class="stat-box"><span>CRIT</span><strong>${o.critChance}%</strong></div>
          <div class="stat-box"><span>CRIT DMG</span><strong>${Math.round(o.critDamageMultiplier*100)}%</strong></div>
          <div class="stat-box"><span>RANGE</span><strong>${o.attackRange}t</strong></div>
          <div class="stat-box"><span>CDR</span><strong>${Math.round((1-o.cooldownMultiplier)*100)}%</strong></div>
          <div class="stat-box"><span>MAX HP / MP</span><strong>${o.maxHp+Math.max(0,Math.round(t.shieldHp??0))} / ${o.maxMp}</strong></div>
        </div>
        <div class="hp-breakdown-strip">
          <span class="hp-bd-label">HP Breakdown</span>
          <span class="hp-bd-chip">Base &amp; Lv <strong>${o.hpBreakdown.base}</strong></span>
          ${o.hpBreakdown.gear>0?`<span class="hp-bd-chip">Gear <strong>+${o.hpBreakdown.gear}</strong></span>`:""}
          ${o.hpBreakdown.stats>0?`<span class="hp-bd-chip">Stats <strong>+${o.hpBreakdown.stats}</strong></span>`:""}
          ${o.hpBreakdown.skills>0?`<span class="hp-bd-chip">Abilities <strong>+${o.hpBreakdown.skills}</strong></span>`:""}
          ${Math.max(0,Math.round(t.shieldHp??0))>0?`<span class="hp-bd-chip is-shield">Active Shield <strong>+${Math.round(t.shieldHp)}</strong></span>`:""}
          ${Y}
        </div>
      </div>

      <div class="gear-ladder-card">
        <div class="gear-ladder-head">
          <div>
            <div class="gear-ladder-title">Gear Sets &amp; Power Scaling (Lv.1 → 200)</div>
            <div class="gear-ladder-sub">Sets span varying levels &amp; playstyles — harder crafts &amp; bosses punch above their level</div>
          </div>
          <div class="gear-browser-tabs">
            <button type="button" class="gear-browser-tab${O==="sets"?" is-active":""}" data-gear-browser-tab="sets">Live Sets (${_.length})</button>
            <button type="button" class="gear-browser-tab${O==="bands"?" is-active":""}" data-gear-browser-tab="bands">Lv.1–200 Bands</button>
          </div>
        </div>
        ${O==="sets"?z:Q}
      </div>
    </div>
  `,e.querySelectorAll("[data-alloc-ap]").forEach(w=>{w.addEventListener("click",()=>{const[S,M]=(w.dataset.allocAp??"").split(":");S&&s.send({type:"allocate_ap",stat:S,amount:Number(M)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{p&&s.send({type:"use_item",itemId:p.id})}),e.querySelectorAll("[data-gear-browser-tab]").forEach(w=>{w.addEventListener("click",()=>{const S=w.dataset.gearBrowserTab;!S||n.gearBrowserTab===S||(n.gearBrowserTab=S,ks(e,s))})}),e.querySelectorAll("[data-gear-set-filter]").forEach(w=>{w.addEventListener("click",()=>{const S=w.dataset.gearSetFilter;!S||n.gearSetsFilter===S||(n.gearSetsFilter=S,ks(e,s))})})}function Wo(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function Ko(e,s){const{player:t,activeJobInstructor:o}=s,i=Wo(o,t.classId),b=i===t.classId,p=$t[i],d=$t[t.classId],$=Jt[t.classId],T=Jt[i],_=xt(t),B=t.subClass?De[t.subClass]:null,O=b&&_<1&&t.level>=Te,J=b&&_>=1&&t.level>=Ce&&!t.subClass,ee=b&&_>=1,K=b&&ee&&t.level>=Ce,Z=o?.sprite??T.npcId,z=s.getNpcSpriteUrl(Z),L=o?.name??T.name,Q=o?.dialogue??`Train hard to unlock your Level ${Te} 1st Job and Level ${Ce} 2nd Job specialization!`,Y=`
    <div class="job-instructor-hero" style="border-color:${p.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${p.accentColor}88;">
        ${z?`<img src="${z}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${p.accentColor}">${a(L)}</div>
        <div class="job-instructor-quote">${a(Q)}</div>
      </div>
    </div>
  `,w=b?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${a(p.name)}</strong> job paths. To advance your <strong>${a(d.name)}</strong>, visit <strong>${a($.shortName)}</strong> inside Valenhold's ${a($.hall)}.
       </div>`,S=Ja(i),M=ue[p.starterWeaponId],u=ue[p.beginnerWeaponId],y=ra(i).filter(h=>h.unlockLevel<=Te),C=vs(i).find(h=>h.jobTier===1),c=i==="knight"?`${M?.name??"Iron Runeblade"} + Oak Buckler`:M?.name??"Class Weapon",g=C?(()=>{const h=ct(C.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${h.bg2}, ${h.bg} 82%); border-color:${h.rim}; color:${h.fg};">${h.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${h.rim}">${a(C.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${C.range}t)</span></strong>
              <span>${a(C.description)}</span>
            </div>
          </div>`})():"",r=y.map(h=>{const v=Ve(h.id);return`
        <div class="subclass-spell-row">
          ${v?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${v.bg2}, ${v.bg} 82%); border-color:${v.rim}; color:${v.fg};">${v.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${h.color}">${a(h.name)} <span style="color:var(--ink-muted); font-weight:500;">(${h.mpCost} MP • ${(h.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${a(h.description)}</span>
          </div>
        </div>`}).join(""),l=`
    <div class="first-job-card${ee?" is-chosen":O?" is-ready":""}" style="border-color:${ee?p.accentColor:O?"#fde047":`${p.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${p.accentColor}88;">
          <img src="${$e(p.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${p.accentColor}; margin:0;">1st Job — ${a(p.name)} (Lv.${Te})</h4>
          <span class="subclass-title">${a(p.title)} • Upgrades from Beginner (${a(u?.name??"Training Gear")})</span>
        </div>
        ${ee?'<span class="skill-node-state state-active">COMPLETED ✓</span>':O?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${a(p.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${a(p.name)} weapons &amp; shields</strong> (grants <strong>${a(c)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${a(C?.name??`${p.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${a(p.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${Te})</div>
        ${g}${r}
      </div>
      <div class="subclass-footer">
        ${b?ee?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${a(p.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${O?"":"disabled"}>${O?`Advance to 1st Job: ${a(p.name)} (+2 Pts)`:`Unlocks at Lv.${Te} (${t.level}/${Te})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${a(p.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,f=S.map(h=>{const v=b&&t.subClass===h.id,X=!K||!!t.subClass,ae=Ya(h.id),k=vs(i,h.id).find(V=>V.jobTier===2),oe=k?(()=>{const V=ct(k.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${V.bg2}, ${V.bg} 82%); border-color:${V.rim}; color:${V.fg};">${V.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${V.rim}">${a(k.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${k.range}t)</span></strong>
                  <span>${a(k.description)}</span>
                </div>
              </div>`})():"",j=ae.length>0||oe?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${oe}
              ${ae.map(V=>{const R=Ve(V.id);return`
                    <div class="subclass-spell-row">
                      ${R?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${R.bg2}, ${R.bg} 82%); border-color:${R.rim}; color:${R.fg};">${R.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${V.color}">${a(V.name)} <span style="color:var(--ink-muted); font-weight:500;">(${V.mpCost} MP • ${(V.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${a(V.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${v?" is-chosen":""}" style="border-color:${v?h.color:`${h.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${h.color}; color:${h.color}">${a(h.badge)}</span>
            <div>
              <h4 style="color:${h.color}; margin:0;">${a(h.name)}</h4>
              <span class="subclass-title">${a(h.title)}</span>
            </div>
            ${v?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${a(h.description)}</p>
          <ul class="subclass-perks">
            ${h.perks.map(V=>`<li>${a(V)}</li>`).join("")}
          </ul>
          ${j}
          <div class="subclass-footer">
            ${b?v?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${h.id}">Switch to ${a(h.name)} (${t.inventory.some(V=>V.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${h.id}" ${X?"disabled":""}>${ee?K?`Advance to ${a(h.name)} (+2 Pts)`:`Unlocks at Lv.${Ce}`:`Requires 1st Job (Lv.${Te}) &amp; Lv.${Ce}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${a(p.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),q=b?`
      <div class="job-roadmap-strip">
        <div class="job-step${_===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${_===1?" is-current":_>=2?" is-done":O?" is-ready":""}">
          <span class="job-step-lvl">Lv.${Te}</span>
          <strong>1st Job: ${a(p.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${_>=2?" is-current":J?" is-ready":""}">
          <span class="job-step-lvl">Lv.${Ce}</span>
          <strong>2nd Job: ${B?a(B.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${B?B.color:_===0?"#d6cbb5":p.accentColor}">${a(Xa(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${B?`You have mastered the 2nd Job path of the ${B.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:O?`You reached Level ${Te}! Advance to ${p.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:_===0?`Train as a Beginner until Level ${Te} to advance into your 1st Job (${p.name}), then specialize at Level ${Ce}!`:K?`Choose your Level ${Ce} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${Ce} to specialize your ${p.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${Y}
      ${w}
      ${q}
      ${l}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${Ce})</h3>
      <div class="subclass-grid">${f}</div>
    </div>
  `,b&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.chooseSubclass;v&&s.send({type:"choose_subclass",subClass:v})})}),e.querySelectorAll("[data-respec-subclass]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.respecSubclass;v&&s.send({type:"respec_subclass",subClass:v})})}))}function mt(e,s){const{player:t,bankFilter:o,bankVaultTab:i}=s,b=t.bank??[],p=t.sharedBank??[],d=i==="shared",$=d?p:b,T=d?ss:Rs(t);if(d)Ee.clear();else{const u=new Set(b.map(y=>y.id));for(const y of Array.from(Ee))u.has(y)||Ee.delete(y)}const _=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${d?"":" active"}" data-bank-vault-tab="personal">
        ${F("npc_banker","px-icon-xs")} Personal (${b.length}/${Rs(t)})
      </button>
      <button type="button" class="talents-tab-btn${d?" active":""}" data-bank-vault-tab="shared">
        ${F("crate","px-icon-xs")} Shared Account (${p.length}/${ss})
      </button>
    </div>`,B=n.bankSearchQuery.trim().toLowerCase(),O=u=>{if(B&&!(u.name.toLowerCase().includes(B)||u.description.toLowerCase().includes(B)||u.rarity.toLowerCase().includes(B)))return!1;if(o==="all")return!0;const y=ue[u.templateId];return o==="scroll"?!!(y?.scrollSpec||u.templateId.includes("reset_scroll")):o==="equipment"?u.kind==="equipment"||u.kind==="tool":o==="consumable"?u.kind==="consumable":u.kind==="material"&&!y?.scrollSpec},J=$.filter(O),K=[{id:"all",label:`All (${$.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(u=>`<button type="button" class="talents-tab-btn${o===u.id?" active":""}" data-bank-filter="${u.id}">${u.label}</button>`).join(""),Z=(u,y)=>{const C=he[u.rarity],c=u.kind==="equipment"?We(u):{},g=u.kind==="equipment"?Re(c):a(u.description),r=u.upgradeLevel>0?` +${u.upgradeLevel}`:"",l=u.quantity>1?` ×${u.quantity}`:"",f=u.kind==="equipment"&&u.slot?ut(t,c,u.slot,!0):"",q=Math.max(1,Math.min(u.quantity,je.get(`vault:${u.id}`)??u.quantity));je.set(`vault:${u.id}`,q);const h=d?ht(u,q):0,v=!d||t.gold>=h,X=`
      <div class="equip-tooltip-head">
        ${Ae(u.templateId,u.rarity,{upgradeLevel:u.upgradeLevel,quantity:u.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${C.color}">${u.locked?`${F("lock","px-icon-xs")} `:""}${a(u.name)}${r}${l}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Qe(u,t)}
            <span class="item-rarity-pill" style="color:${C.color}">${C.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${g}</div>
      ${f}
      ${bt(u,!0)}
      ${fa(u.quantity,q)}
      ${d?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${v?"#fde68a":"#fca5a5"}; margin-top:4px;">${F("coin","px-icon-xs")} Royal Transfer Fee: <strong>${h}g</strong>${v?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${u.id}" ${v?"":"disabled"}>
                 Withdraw${u.quantity>1?` ×${q}`:""} to Bag (-${h}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${u.id}">
                 Withdraw${u.quantity>1?` ×${q}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;He({owner:"bank",key:`bank-vault:${u.id}`,anchorEl:y,html:X,borderColor:C.color,preferredSide:"vertical",ariaLabel:u.name,highlightAnchor:d,bindEvents:ae=>{let k=q;const oe=j=>{if(k=Math.max(1,Math.min(u.quantity,j)),je.set(`vault:${u.id}`,k),ae.querySelectorAll("[data-split-qty]").forEach(V=>{V.classList.toggle("active",Number(V.dataset.splitQty)===k)}),d){const V=ht(u,k),R=t.gold>=V,D=ae.querySelector("[data-tt-fee-line]");D&&(D.style.color=R?"#fde68a":"#fca5a5",D.innerHTML=`${F("coin","px-icon-xs")} Royal Transfer Fee: <strong>${V}g</strong>${R?"":` (Have ${t.gold}g)`}`);const A=ae.querySelector("[data-tt-shared-withdraw]");A&&(A.disabled=!R,A.textContent=`Withdraw${u.quantity>1?` ×${k}`:""} to Bag (-${V}g)`)}else{const V=ae.querySelector("[data-tt-withdraw]");V&&(V.textContent=`Withdraw${u.quantity>1?` ×${k}`:""}`)}};ae.querySelectorAll("[data-split-qty]").forEach(j=>{j.addEventListener("click",()=>{oe(Number(j.dataset.splitQty))})}),ae.querySelector("[data-close-tt]")?.addEventListener("click",()=>{Ee.delete(u.id),x("bank"),mt(e,s)}),ae.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{Ee.delete(u.id),je.delete(`vault:${u.id}`),x("bank"),s.send({type:"bank_withdraw",itemId:u.id,quantity:k})}),ae.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{je.delete(`vault:${u.id}`),x("bank"),s.send({type:"shared_bank_withdraw",itemId:u.id,quantity:k})})}})},z=J.length===0?B?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${a(n.bankSearchQuery)}".</p>`:d?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${J.map(u=>{const y=he[u.rarity],C=gt(u),c=!d&&Ee.has(u.id),g=d?` • Withdraw Fee ${ht(u,u.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${c?" is-bank-picked":""}${u.locked?" is-item-locked":""}"
                data-bank-vault-tile="${u.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${y.color}"
                style="border-color:${c?"#4ade80":y.color};"
                title="${a(u.name)} • ${a(C.label)}${g}${u.locked?" (Locked)":""}"
                aria-label="${a(u.name)} (${a(C.label)})"
              >
                <img src="${$e(u.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${c?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${u.locked?`<span class="compact-tile-lock" aria-hidden="true">${F("lock","px-icon-xs")}</span>`:""}
                ${u.upgradeLevel>0?`<span class="compact-tile-upg">+${u.upgradeLevel}</span>`:""}
                ${u.quantity>1?`<span class="compact-tile-qty">×${u.quantity}</span>`:st(u,t.classId,"is-br")}
              </button>`}).join("")}</div>`,L=Ee.size,Q=so,Y=t.inventory.reduce((u,y)=>y.kind==="material"&&!y.locked?u+y.quantity:u,0),w=to(t.resourcePouches),S=Y+w;e.innerHTML=`
    ${_}
    ${d?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${F("coin","px-icon-xs")} Account Shared Vault (${p.length}/${ss})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${Q.common}g · Uncommon ${Q.uncommon}g · Rare ${Q.rare}g · Epic ${Q.epic}g · Mythic ${Q.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${F("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${$.length}/${T}</strong>${T>Hs?` <span style="color:#86efac;">(+${T-Hs} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${F("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="${S>0?"btn-primary bank-btn-emerald":"btn-secondary"} btn-xs" id="btn-bank-deposit-resources" ${S===0?"disabled":""} title="Deposit all raw resources from Skill Pouches &amp; Backpack into Bank Vault">Deposit Raw${S>0?` (${S})`:""}</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${a(n.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${n.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${K}</div>
    ${z}
    ${d?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${L>0?`<strong>${L}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${L>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${L===0?"disabled":""}>
                 ${L>0?`Withdraw (${L})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,Oe(e,"bank");const M=e.querySelector("#bank-search-input");if(M?.addEventListener("input",()=>{const u=M.selectionStart??M.value.length;n.bankSearchQuery=M.value,x("bank"),mt(e,s);const y=e.querySelector("#bank-search-input");y&&(y.focus(),y.setSelectionRange(u,u))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{n.bankSearchQuery="",x("bank"),mt(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(u=>{u.addEventListener("click",()=>{const y=u.dataset.bankVaultTab==="shared"?"shared":"personal";y!==i&&(To(),s.onSetBankVaultTab(y))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(u=>{u.addEventListener("click",()=>{const y=u.dataset.bankVaultTile,C=$.find(r=>r.id===y);if(!C)return;if(d){n.activeEquipTooltipOwner==="bank"&&n.activeEquipTooltipKey===`bank-vault:${y}`?x("bank"):Z(C,u);return}Ee.has(y)?Ee.delete(y):Ee.add(y);const c=e.closest(".rpg-window-scroll"),g=c?.scrollTop??0;if(mt(e,s),c&&(c.scrollTop=g),Ee.size===1){const[r]=Array.from(Ee),l=$.find(q=>q.id===r),f=e.querySelector(`[data-bank-vault-tile="${r}"]`);l&&f&&Z(l,f)}else x("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{Ee.clear(),x("bank"),mt(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const u=Array.from(Ee);u.length!==0&&(Ee.clear(),x("bank"),u.length===1?s.send({type:"bank_withdraw",itemId:u[0]}):s.send({type:"bank_withdraw_batch",itemIds:u}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(u=>{u.addEventListener("click",()=>{x("bank");const y=u.dataset.bankFilter;y&&s.onSetBankFilter(y)})}),n.activeEquipTooltipOwner==="bank"&&n.activeEquipTooltipKey?.startsWith("bank-vault:")){const u=n.activeEquipTooltipKey.slice(11),y=$.find(c=>c.id===u),C=y?e.querySelector(`[data-bank-vault-tile="${u}"]`):null;y&&C&&(d||Ee.size===1)?Z(y,C):x("bank")}}function Jo(e){switch(e){case"slay_monsters":return{label:"SLAY",cls:"is-combat"};case"lair_sweep":return{label:"LAIR RAID",cls:"is-lair"};case"gather_trophy":return{label:"TROPHY",cls:"is-trophy"};case"gather_fish":case"chop_tree":case"mine_ore":case"gather_herb":case"gather_essence":return{label:"HARVEST",cls:"is-resource"};case"cook_recipe":case"smith_recipe":case"brew_elixir":case"craft_rune":return{label:"COMMISSION",cls:"is-craft"};default:return{label:"CONTRACT",cls:"is-combat"}}}function Yo(e,s){const{player:t,activeQuestBoardNpc:o,serverNow:i}=s,b=o?.id??"board_valenhold",p=ms[b]??ms.board_valenhold,d=ia(t.townBoard,i),$=ja(p.id,d.dateKey),T=d.activeContracts.filter(L=>!L.claimed).length,_=Qt,B=!d.dailyChestClaimed&&d.completedToday>=_,O=Ts({baseGold:At.baseGold,baseXp:At.baseXp},t.level),J=$.map(L=>{const Q=za(d.dateKey,p.id,L.id),Y=d.claimedIds.includes(Q),w=d.activeContracts.find(r=>r.id===Q),S=!!(w&&!w.claimed&&w.progress>=w.target),M=Y?L.target:w?.progress??0,u=Math.min(100,Math.round(M/Math.max(1,L.target)*100)),y=Jo(L.kind),C=Ts(L,t.level),c=[`<span class="tqb-rpill is-gold">+${C.gold.toLocaleString()}g</span>`,`<span class="tqb-rpill">+${C.xp.toLocaleString()} XP</span>`];if(L.bonusSkill&&C.skillXp>0){const r=L.bonusSkill.charAt(0).toUpperCase()+L.bonusSkill.slice(1);c.push(`<span class="tqb-rpill is-skill">+${C.skillXp} ${r} XP</span>`)}for(const r of L.rewardItems??[]){const l=ue[r.templateId]?.name??r.templateId;c.push(`<span class="tqb-rpill">${r.quantity}× ${a(l)}</span>`)}let g="";if(Y)g='<span class="tqb-rpill is-skill">Completed ✓</span>';else if(S)g=`<button type="button" class="btn-primary btn-xs" data-tqb-claim="${a(L.id)}">Claim Reward!</button>`;else if(w)g=`<button type="button" class="btn-secondary btn-xs" data-tqb-abandon="${a(w.id)}">Abandon</button>`;else{const r=T>=hs;g=`<button type="button" class="btn-primary btn-xs" data-tqb-accept="${a(L.id)}" ${r?'disabled title="Contract log full (4/4)"':""}>${r?"Log Full (4/4)":"Accept Contract"}</button>`}return`
        <div class="tqb-notice-card${S?" is-ready":""}${Y?" is-claimed":""}">
          <div class="tqb-notice-top">
            <div class="tqb-notice-title-wrap">
              <span class="tqb-wax-tag ${y.cls}">${y.label}</span>
              <strong class="tqb-notice-title">${a(L.title)}</strong>
            </div>
            <span class="tqb-area-pill">${F("pin","px-icon-xs")} ${a(L.areaHint)}</span>
          </div>
          <div class="tqb-notice-desc">${a(L.description)}</div>
          <div class="tqb-reward-pills">${c.join("")}</div>
          <div class="tqb-notice-foot">
            <div class="tqb-prog-wrap">
              <div class="tqb-prog-track">
                <div class="tqb-prog-fill${M>=L.target?" is-done":""}" style="width:${u}%;"></div>
              </div>
              <span class="tqb-prog-num">${M} / ${L.target}${L.trophyName?` ${a(L.trophyName)}s`:""}</span>
            </div>
            <div class="tqb-actions">${g}</div>
          </div>
        </div>`}).join(""),ee=ca.filter(L=>L.startNpcId===p.id),K=L=>{const Q=Et(t,L.id);if(Q.status==="in_progress"){const Y=L.stages[Q.stage];return Y&&(Y.objective.kind==="talk_npc"&&Y.objective.npcId===p.id||Y.objective.kind==="deliver_item"&&Y.objective.npcId===p.id&&Bs(t,Y.objective.itemTemplateId)>=Y.objective.count)?0:2}return Q.status==="not_started"?Tt(t,L).met?1:3:4},Z=[...ee].sort((L,Q)=>K(L)-K(Q)||L.order-Q.order),z=Z.map(L=>{const Q=Et(t,L.id),Y=Tt(t,L),w=Q.status==="in_progress"?L.stages[Q.stage]:null,S=Q.status==="in_progress"&&!!(w&&(w.objective.kind==="talk_npc"&&w.objective.npcId===p.id||w.objective.kind==="deliver_item"&&w.objective.npcId===p.id&&Bs(t,w.objective.itemTemplateId)>=w.objective.count)),M=t.pinnedQuestId===L.id;let u=L.stages[0]?.objectiveLabel??L.shortSummary;if(Q.status==="completed")u="Warrant Completed & Paid ✓";else if(w){const C=Ft(t,L,Q.stage);u=C?`${w.objectiveLabel} (${C.current}/${C.target})`:w.objectiveLabel}else Y.met||(u=`Requires: ${Y.checks.filter(c=>!c.met).map(c=>c.label).join(", ")}`);let y="";if(Q.status==="completed")y='<span class="tqb-stat-chip">Claimed ✓</span>';else if(S)y=`<button type="button" class="btn-primary btn-xs" data-tqb-hunt-advance="${a(L.id)}">Claim Bounty!</button>`;else if(Q.status==="in_progress")y=`<button type="button" class="btn-secondary btn-xs" data-tqb-hunt-pin="${a(L.id)}">${M?"Pinned ★":"Pin Hunt"}</button>`;else if(Y.met)y=`<button type="button" class="btn-primary btn-xs" data-tqb-hunt-accept="${a(L.id)}">Accept Hunt</button>`;else{const C=L.requirements.minLevel;y=`<button type="button" class="btn-secondary btn-xs" disabled>${C?`Lv. ${C}+`:"Locked"}</button>`}return`
        <div class="tqb-hunt-card${S?" is-turnin":""}${Q.status==="completed"?" is-completed":""}">
          <div class="tqb-hunt-top">
            <strong class="tqb-hunt-title">${a(L.name)}</strong>
            <div class="tqb-hunt-meta">
              ${L.requirements.minLevel?`<span class="tqb-level-pill">Lv. ${L.requirements.minLevel}+</span>`:""}
              <span class="tqb-stat-chip is-gold">+${L.questPoints} QP</span>
            </div>
          </div>
          <div class="tqb-hunt-desc">${a(L.shortSummary)}</div>
          <div class="tqb-hunt-rewards">${L.rewards.summaryLines.map(C=>a(C)).join(" • ")}</div>
          <div class="tqb-hunt-foot">
            <span class="tqb-hunt-prog">${a(u)}</span>
            <div class="tqb-actions">${y}</div>
          </div>
        </div>`}).join("");e.innerHTML=`
    <div class="tqb-wrap">
      <div class="tqb-banner">
        <div class="tqb-banner-left">
          <div class="tqb-banner-icon">${F("npc_quest_board","px-icon-md")}</div>
          <div>
            <div class="tqb-banner-title-row">
              <span class="tqb-banner-title">${a(p.name)}</span>
              <span class="tqb-level-pill">${a(p.levelBand)}</span>
            </div>
            <div class="tqb-banner-sub">${a(p.subtitle)}</div>
          </div>
        </div>
        <div class="tqb-banner-stats">
          <span class="tqb-stat-chip">${T}/${hs} Active</span>
          <span class="tqb-stat-chip is-gold">${F("node_fire","px-icon-xs")} ${d.streak}d Streak</span>
        </div>
      </div>

      <div class="tqb-chest-bar${B?" is-ready":""}">
        <div class="tqb-chest-info">
          <div class="tqb-chest-head">
            ${F("trophy","px-icon-sm")}
            <span>Daily Board Bonus Chest (${Math.min(d.completedToday,_)}/${_} Contracts Claimed Today)</span>
          </div>
          <div class="tqb-chest-rewards">
            +${O.gold.toLocaleString()}g • +${O.xp.toLocaleString()} XP • ${At.starlightStones}× Starlight Stone • ${At.waystoneRunes}× Waystone Rune
          </div>
        </div>
        <button
          type="button"
          class="${B?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-tqb-claim-chest"
          ${B?"":"disabled"}
        >
          ${d.dailyChestClaimed?"Chest Claimed ✓":B?"Claim 3/3 Chest!":`${Math.min(d.completedToday,_)}/${_} Done`}
        </button>
      </div>

      <div class="tqb-section-head">
        <span class="tqb-section-title">${F("scroll","px-icon-xs")} Today’s Daily Contracts</span>
        <span class="tqb-section-hint">Rotates daily at 00:00 UTC • Local slay, trophy & supply orders</span>
      </div>
      <div class="tqb-cork-grid">${J}</div>

      ${Z.length>0?`
        <div class="tqb-section-head">
          <span class="tqb-section-title">${F("sword_cross","px-icon-xs")} Regional Hunt Warrants</span>
          <span class="tqb-section-hint">Standing area bounties • Earn Quest Points, Scrolls & Forge Stones</span>
        </div>
        <div class="tqb-hunt-list">${z}</div>`:""}
    </div>
  `,e.querySelectorAll("[data-tqb-accept]").forEach(L=>{L.addEventListener("click",()=>{s.send({type:"board_accept_contract",boardId:p.id,contractId:L.dataset.tqbAccept})})}),e.querySelectorAll("[data-tqb-claim]").forEach(L=>{L.addEventListener("click",()=>{s.send({type:"board_claim_contract",boardId:p.id,contractId:L.dataset.tqbClaim})})}),e.querySelectorAll("[data-tqb-abandon]").forEach(L=>{L.addEventListener("click",()=>{s.send({type:"board_abandon_contract",contractId:L.dataset.tqbAbandon})})}),e.querySelector("#btn-tqb-claim-chest")?.addEventListener("click",()=>{s.send({type:"board_claim_daily_chest"})}),e.querySelectorAll("[data-tqb-hunt-accept]").forEach(L=>{L.addEventListener("click",()=>{s.send({type:"quest_dialogue_action",npcId:p.id,action:"accept_quest",questId:L.dataset.tqbHuntAccept})})}),e.querySelectorAll("[data-tqb-hunt-advance]").forEach(L=>{L.addEventListener("click",()=>{s.send({type:"quest_dialogue_action",npcId:p.id,action:"advance_quest",questId:L.dataset.tqbHuntAdvance})})}),e.querySelectorAll("[data-tqb-hunt-pin]").forEach(L=>{L.addEventListener("click",()=>{const Q=L.dataset.tqbHuntPin;s.send({type:"pin_quest",questId:t.pinnedQuestId===Q?null:Q})})})}export{Re as A,ut as B,Qe as C,Io as D,gt as E,st as F,Oo as G,Oe as H,No as I,He as J,Eo as K,$s as L,Kt as M,bt as N,Vs as R,m as S,_s as _,Xs as a,pl as b,To as c,x as d,tl as e,rl as f,Co as g,el as h,nl as i,Ve as j,sl as k,ct as l,n as m,ll as n,qo as o,dl as p,a as q,cl as r,Us as s,il as t,al as u,ol as v,Bo as w,Ae as x,ga as y,Fe as z};
