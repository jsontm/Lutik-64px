import{G as T,T as Le,Z as Pe,X as Ae,F as ie,l as Me,e as Re}from"./sprites-DFzk3Gtv.js";import{q as a,n as qe,m as y,t as Ge,u as me,v as Ee,L as Ne,R as He,w as Be,x as Z,y as Se,d as Y,z as te,A as de,B as ce,C as pe,E as ze,F as Oe,G as De,H as je}from"./modals-YdDoO-9R.js";import{fx as Fe,C as K,y as ee,ej as We,ei as Ue,fA as Xe,cL as Qe,cM as Ze,fB as ve,cK as ae,cN as Ve,Q as Ye,cO as Ke,cW as Je,cT as xe,cG as be,bg as et,bi as tt,ae as z,eD as ke,f as at,cv as U,fC as st,fD as lt,a9 as re,cB as it,aw as nt,cC as ot,dG as we,fE as rt,dJ as dt,dF as Te,cy as ge,an as ct,cw as Ie,$ as pt,fF as _e,d2 as ye}from"./shared-CnYv_Vva.js";let se="party",le="all";const $e=[{id:"pq",label:"Party Quests"},{id:"rift",label:"Arcane Rifts"},{id:"trial",label:"Endless Trial"},{id:"world_boss",label:"World Boss"},{id:"open_world",label:"Open World"}];function fe(t,s){const{player:l,parties:o,pendingPartyInvites:P,nearbyPlayers:N}=s,k=o.find(e=>e.id===l.partyId)??null,q=!!(k&&k.leaderId===l.id),O=o.filter(e=>!!e.lfg).sort((e,v)=>(v.lfg?.postedAt??0)-(e.lfg?.postedAt??0)),m=`
    <div class="talents-tabs" role="tablist">
      <button type="button" role="tab" class="talents-tab-btn${se==="party"?" active":""}" data-party-tab="party">
        Party &amp; Dungeons
      </button>
      <button type="button" role="tab" class="talents-tab-btn${se==="lfg"?" active":""}" data-party-tab="lfg">
        Party Finder (${O.length})
      </button>
    </div>
  `;if(se==="lfg"){const e=!k||q,v=k?.lfg??null,E=[`<button type="button" class="hs-cat-pill${le==="all"?" active":""}" data-lfg-filter="all">All (${O.length})</button>`,...$e.map($=>{const M=O.filter(b=>b.lfg?.activity===$.id).length;return`<button type="button" class="hs-cat-pill${le===$.id?" active":""}" data-lfg-filter="${$.id}">${a($.label)}${M>0?` (${M})`:""}</button>`})].join(""),i=le==="all"?O:O.filter($=>$.lfg?.activity===le),u=i.length===0?'<div class="pq-card" style="color:var(--ink-muted); font-size:0.78rem;">No open listings match this filter yet. Post your own group above so nearby and online heroes can 1-tap join!</div>':i.map($=>{const M=$.lfg,b=$e.find(Q=>Q.id===M.activity)?.label??M.activity,G=k?.id===$.id,j=$.members.length>=U,V=!G&&l.level<M.minLevel,J=$.members.map(Q=>{const ue=Q.subClass?ee[Q.subClass]?.name:K[Q.classId].name;return`<span class="item-rarity-pill">${Q.id===$.leaderId?"★ ":""}${a(Q.name)} Lv.${Q.level} ${a(ue)}</span>`}).join("");return`
                <div class="pq-card" style="border-color:${G?"var(--gold-bright)":"rgba(255,215,130,0.22)"};">
                  <div class="pq-card-head">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <span class="lfg-activity-pill is-${M.activity}">${a(b)}</span>
                      <strong>${a($.name)}</strong>
                    </div>
                    <span class="item-rarity-pill" style="color:${j?"#f87171":"#6ee787"};">${$.members.length}/${U} • Lv.${M.minLevel}+</span>
                  </div>
                  ${M.note?`<div class="item-stats-line" style="color:var(--ink-main);">“${a(M.note)}”</div>`:""}
                  <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:4px;">${J}</div>
                  <div class="item-actions" style="margin-top:8px;">
                    ${G?q?'<button type="button" class="btn-danger btn-xs" id="btn-lfg-unlist-inline">Remove Listing</button>':'<span class="item-rarity-pill" style="color:var(--gold-bright);">Your Current Party</span>':`<button type="button" class="btn-primary btn-xs" data-lfg-join="${$.id}" ${j||V?"disabled":""}>
                             ${j?"Party Full":V?`Requires Lv.${M.minLevel}+`:"Join Group"}
                           </button>`}
                  </div>
                </div>`}).join("");t.innerHTML=`
      ${m}
      <div class="pq-card lfg-form-card">
        <div class="pq-card-head">
          <strong>${v?"Manage Your Party Finder Listing":"Post a Group to Party Finder"}</strong>
          ${v?'<span class="item-rarity-pill" style="color:#6ee787;">Live</span>':""}
        </div>
        ${e?`
          <form id="lfg-post-form" class="lfg-form-card">
            <div class="lfg-form-row">
              <select id="lfg-activity-select" class="lfg-select" aria-label="Activity">
                ${$e.map($=>`<option value="${$.id}"${(v?.activity??"pq")===$.id?" selected":""}>${a($.label)}</option>`).join("")}
              </select>
              <input id="lfg-min-level" class="lfg-level-input" type="number" min="1" max="60" value="${v?.minLevel??Math.max(1,l.level-3)}" title="Minimum Level" placeholder="Min Lv" />
              <input id="lfg-note-input" class="lfg-note-input" type="text" maxlength="60" placeholder="Note (e.g. Fast Rift Tier 2, Need Tank)..." value="${a(v?.note??"")}" />
            </div>
            <div class="item-actions" style="margin:0;">
              <button type="submit" class="btn-primary btn-xs">${v?"Update Listing":"Post to Party Finder"}</button>
              ${v?'<button type="button" class="btn-danger btn-xs" id="btn-lfg-unlist">Unlist</button>':""}
            </div>
          </form>`:'<div class="item-stats-line">Only the Party Leader can post or update your party’s listing.</div>'}
      </div>
      <div class="hs-cat-group">${E}</div>
      <div style="display:flex; flex-direction:column; gap:8px;">${u}</div>
    `,t.querySelectorAll("[data-party-tab]").forEach($=>{$.addEventListener("click",()=>{se=$.dataset.partyTab==="lfg"?"lfg":"party",fe(t,s)})}),t.querySelectorAll("[data-lfg-filter]").forEach($=>{$.addEventListener("click",()=>{le=$.dataset.lfgFilter??"all",fe(t,s)})}),t.querySelector("#lfg-post-form")?.addEventListener("submit",$=>{$.preventDefault();const M=t.querySelector("#lfg-activity-select"),b=t.querySelector("#lfg-min-level"),G=t.querySelector("#lfg-note-input"),j=M?.value??"pq",V=Math.max(1,Math.min(60,Math.floor(Number(b?.value)||1))),J=G?.value.trim()??"";s.send({type:"party_set_lfg",lfg:{activity:j,minLevel:V,note:J}})});const r=()=>s.send({type:"party_set_lfg",lfg:null});t.querySelector("#btn-lfg-unlist")?.addEventListener("click",r),t.querySelector("#btn-lfg-unlist-inline")?.addEventListener("click",r),t.querySelectorAll("[data-lfg-join]").forEach($=>{$.addEventListener("click",()=>s.send({type:"party_join",partyId:$.dataset.lfgJoin}))});return}const h=k?k.members.filter(e=>e.zoneId===l.zoneId).length:1,w=Ie(h),C=[1,2,3,4].map(e=>{const v=Ie(e),E=pt(e),i=Math.round(E/e*100);return`
        <div class="party-xp-tier${(k?h===e:e===1)?" is-active":""}">
          <span class="party-xp-size">${e}/${U}</span>
          <strong class="party-xp-bonus">${v===0?"Base":`+${v}% Pool`}</strong>
          <span class="party-xp-each">${i}% each</span>
        </div>`}).join(""),d=`
    <div class="party-xp-card">
      <div class="quick-slots-head" style="margin-bottom:6px;">
        <span style="font-size:0.78rem; font-weight:700; color:var(--gold-bright);">Cooperative Party XP Scaling (Max ${U})</span>
        <span class="item-rarity-pill" style="color:${w>0?"#4ade80":"var(--ink-muted)"};">
          ${w>0?`Active: +${w}% Pool`:"Solo (100%)"}
        </span>
      </div>
      <div class="party-xp-grid">${C}</div>
      <div class="item-stats-line" style="margin-top:6px;">
        XP splits across party allies in the same zone — bigger parties earn a bigger bonus pool and auto-share party buffs!
      </div>
    </div>`,S=P.length>0?`
        <div class="pq-card" style="border-color:#38bdf8;">
          <div class="pq-card-head">
            <strong style="color:#7dd3fc;">Incoming Party Invites (${P.length})</strong>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${P.map(e=>`
                <div class="social-row">
                  <div>
                    <strong>${a(e.partyName)}</strong>
                    <div class="item-stats-line">Invited by ${a(e.inviterName)} (${e.memberCount}/${U})</div>
                  </div>
                  <div class="item-actions" style="margin:0;">
                    <button type="button" class="btn-primary btn-xs" data-accept-party="${e.partyId}">Accept</button>
                    <button type="button" class="btn-secondary btn-xs" data-decline-party="${e.partyId}">Decline</button>
                  </div>
                </div>`).join("")}
          </div>
        </div>`:"",_=N.filter(e=>e.id!==l.id&&(!k||!k.members.some(v=>v.id===e.id))),H=!k||q&&k.members.length<U?`
      <form id="party-invite-form" class="social-inline-form">
        <input id="party-invite-input" type="text" maxlength="20" placeholder="Invite player by name..." autocomplete="off" />
        <button type="submit" class="btn-primary btn-xs">Invite</button>
      </form>
      ${_.length>0?`<div class="nearby-quick-row">
              <span class="nearby-quick-label">Nearby:</span>
              ${_.slice(0,6).map(e=>`<button type="button" class="btn-secondary btn-xs" data-quick-party-invite="${a(e.name)}">+ ${a(e.name)} (Lv.${e.level})</button>`).join("")}
            </div>`:""}`:"",n=k?`
      <div class="pq-card" style="border-color:var(--gold-bright);">
        <div class="pq-card-head">
          <strong>${a(k.name)}</strong>
          <span class="item-rarity-pill" style="color:var(--gold-bright);">${k.members.length} / ${U}</span>
        </div>
        <div class="social-roster-list">
          ${k.members.map(e=>{const v=e.subClass?ee[e.subClass]?.name:null,E=Math.max(0,Math.min(100,Math.round(e.hp/Math.max(1,e.maxHp)*100))),i=e.zoneId===l.zoneId;return`
                <div class="social-roster-row">
                  <div class="social-roster-main">
                    <div class="social-roster-name">
                      <strong>${a(e.name)}</strong>
                      ${e.id===k.leaderId?'<span class="rank-pill rank-leader">★ Leader</span>':""}
                      <span class="item-rarity-pill">Lv.${e.level} ${a(v??K[e.classId].name)}</span>
                      <span class="zone-sync-pill${i?" is-same":""}">${i?"In Zone":a(e.zoneId)}</span>
                    </div>
                    <div class="skill-xp-track" style="height:6px; margin-top:4px;">
                      <div class="skill-xp-fill" style="width:${E}%; background:#4ade80;"></div>
                    </div>
                  </div>
                  ${q&&e.id!==l.id?`<div class="item-actions" style="margin:0;">
                          <button type="button" class="btn-secondary btn-xs" data-party-promote="${e.id}">Promote</button>
                          <button type="button" class="btn-danger btn-xs" data-party-kick="${e.id}">Kick</button>
                        </div>`:""}
                </div>`}).join("")}
        </div>
        ${H}
        <div class="item-actions" style="margin-top:8px;">
          ${q&&k.members.length>=2?'<button type="button" class="btn-primary btn-xs" id="btn-party-ready-check">✓ Ready Check</button>':""}
          <button type="button" class="btn-danger btn-xs" id="btn-party-leave">Leave Party</button>
        </div>
      </div>`:`
      <div class="pq-card">
        <div class="item-stats-line">Create a party (up to ${U} heroes) or invite an online hero directly to start earning scaling Party XP bonuses!</div>
        <div class="item-actions">
          <button type="button" class="btn-primary" style="height:36px; padding:0 14px; font-size:0.8rem;" id="btn-party-create">Create Party</button>
        </div>
        ${H}
        ${o.length>0?`<div style="display:flex; flex-direction:column; gap:6px; margin-top:8px;">
                <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">Open Parties:</div>
                ${o.map(e=>`
                  <div class="social-row">
                    <span style="font-size:0.78rem;"><strong>${a(e.name)}</strong> (${e.members.length}/${U})</span>
                    <button type="button" class="btn-secondary btn-xs" data-join-party="${e.id}" ${e.members.length>=U?"disabled":""}>${e.members.length>=U?"Full":"Join"}</button>
                  </div>`).join("")}
              </div>`:'<div style="font-size:0.74rem; color:var(--ink-muted); margin-top:4px;">No open parties yet — create one, invite a friend, or enter a Party Quest solo!</div>'}
      </div>`,c=!!(k&&q&&k.members.length>=2),p=l.highestRiftTier??0,I=Math.min(ge,p+1),B=st.map(e=>{const v=e.tier>I,E=e.tier<=p,i=z[e.minRewardRarity];return`
      <div class="pq-card rift-tier-card${v?" is-locked":E?" is-cleared":""}">
        <div class="pq-card-head">
          <strong>${a(e.name)}</strong>
          <span class="item-rarity-pill" style="color:${E?"#6ee787":v?"#94a3b8":"#f59e0b"}">
            ${E?"Cleared ✓":v?`Clear Tier ${e.tier-1}`:`Rec. Lv.${e.recommendedLevel}`}
          </span>
        </div>
        <div class="item-stats-line">
          Multi-chamber dungeon • Fog-of-War Minimap • ${e.eliteAffixCount}-Affix Elites • Shrines • Gilded Goblin
        </div>
        <div class="item-stats-line" style="color:var(--gold-bright);">
          Clear Bounty: +${e.rewardXp} XP • +${e.rewardGold}g • +${e.rewardStones} Stones • Scroll • Guaranteed
          <span style="color:${i.color}; font-weight:700;">${i.label}+</span> Gear${e.minRewardRarity!=="rare"?" (★ Aspect)":""}
        </div>
        <div class="item-actions">
          ${c&&!v?`<button type="button" class="btn-primary" style="height:36px; padding:0 14px; font-size:0.78rem;" data-rc-rift="${e.tier}" data-rc-label="${a(e.name)}">✓ Ready Check &amp; Enter Tier ${e.tier}</button>
                 <button type="button" class="btn-secondary btn-xs" data-enter-rift="${e.tier}">Launch Now</button>`:`<button type="button" class="btn-primary" style="height:36px; padding:0 14px; font-size:0.78rem;" data-enter-rift="${e.tier}" ${v?"disabled":""}>
                   ${v?`Locked (Clear Tier ${e.tier-1})`:k?`Open Rift Tier ${e.tier} with Party`:`Enter Rift Tier ${e.tier}`}
                 </button>`}
        </div>
      </div>`}).join(""),F=lt.map(e=>{const v=l.level<e.minLevel,E=l.pqClearsById?.[e.id]??0,i=e.recommendedLevelRange??`Lv.${e.minLevel}+`,u=e.milestones&&e.milestones.length>0?`
          <div class="pq-milestone-track">
            <div class="pq-milestone-head">
              <span>Multi-Clear Exclusive Rewards</span>
              <span class="pq-clears-pill">Your Clears: <strong>${E}</strong></span>
            </div>
            <div class="pq-milestone-list">
              ${e.milestones.map(r=>{const $=re[r.templateId],M=$?.defaultRarity??"epic",b=z[M],G=l.pqMilestoneClaims?.[r.id]??0,j=it(r,E,G),V=!!(r.repeatableEvery&&r.repeatableEvery>0),J=r.repeatableEvery&&G>0?r.requiredClears+G*r.repeatableEvery:r.requiredClears,Q=Math.min(100,Math.round(E/Math.max(1,J)*100)),ue=$?.baseStats?de($.baseStats):"",Ce=j>0?`<button type="button" class="btn-primary btn-xs pq-claim-btn" data-pq-claim-pq="${e.id}" data-pq-claim-milestone="${r.id}">Claim${j>1?` (${j})`:""}</button>`:G>0&&!V?'<span class="pq-milestone-done">Claimed ✓</span>':`<span class="pq-milestone-need">${E}/${J} Clears</span>`;return`
                    <div class="pq-milestone-row${j>0?" is-claimable":""}" style="border-color:${j>0?b.color:"rgba(255,255,255,0.08)"};">
                      ${Z(r.templateId,M,{compact:!0,viewerClassId:l.classId})}
                      <div class="pq-milestone-info">
                        <div class="pq-milestone-title-row">
                          <strong style="color:${b.color};">${a($?.name??r.title)}</strong>
                          <span class="pq-milestone-req">${r.requiredClears} Clears${V?` (+${r.repeatableEvery})`:""}</span>
                        </div>
                        <div class="pq-milestone-sub">${a(ue||r.note)}</div>
                        <div class="pq-milestone-bar"><span style="width:${Q}%; background:${b.color};"></span></div>
                      </div>
                      <div class="pq-milestone-action">${Ce}</div>
                    </div>`}).join("")}
            </div>
          </div>`:"";return`
      <div class="pq-card${e.multiZone?" is-featured-pq":""}">
        <div class="pq-card-head">
          <strong>${a(e.name)}</strong>
          <span class="pq-card-pills">
            ${e.multiZone?`<span class="item-rarity-pill" style="color:#fde047; border-color:rgba(253,224,71,0.45);">${e.stages.length} Connected Zones</span>`:""}
            <span class="item-rarity-pill">${a(i)} • ${a(e.recommendedParty)}</span>
          </span>
        </div>
        <div class="item-stats-line">${a(e.description)}</div>
        <div class="item-stats-line" style="color:var(--gold-bright);">
          Rewards: +${e.rewardXp} XP • +${e.rewardGold}g • +${e.rewardTokens} PQ Tokens • +${e.rewardStones} Stones • Guaranteed ${z[e.guaranteedMinRarity].label}+ Relic
        </div>
        ${u}
        <div class="item-actions">
          ${c&&!v?`<button type="button" class="btn-primary" style="height:38px; padding:0 14px; font-size:0.8rem;" data-rc-pq="${e.id}" data-rc-label="${a(e.name)}">✓ Ready Check &amp; Launch PQ</button>
                 <button type="button" class="btn-secondary btn-xs" data-enter-pq="${e.id}">Launch Now</button>`:`<button type="button" class="btn-primary" style="height:38px; padding:0 14px; font-size:0.8rem;" data-enter-pq="${e.id}" ${v?"disabled":""}>
                   ${v?`Requires Lv.${e.minLevel}`:k?"Launch PQ with Party":"Enter Instanced PQ"}
                 </button>`}
        </div>
      </div>`}).join(""),f=nt(l,"pq_token"),L=ot.map(e=>{const v=re[e.templateId];if(!v)return"";const E=v.defaultRarity??"epic",i=z[E],u=f>=e.tokenCost,r=v.kind==="equipment"&&v.slot&&v.baseStats?ce(l,v.baseStats,v.slot,!1):"";return`
      <div class="item-card item-card-with-sprite" style="border-color:${i.color}55;">
        ${Z(e.templateId,E,{compact:!0,viewerClassId:l.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${i.color}">${a(v.name)}</span>
            <span class="item-card-pills">
              ${pe(v,l)}
              <span class="item-rarity-pill" style="color:#38bdf8;">${e.tokenCost} PQ Tokens</span>
            </span>
          </div>
          <div class="item-stats-line">${a(e.note)}</div>
          ${r}
          <div class="item-stats-line" style="color:var(--ink-muted);">${a(v.description)}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-pq-buy="${e.templateId}" ${u?"":"disabled"}>
              ${u?`Redeem (${e.tokenCost} Tokens)`:`Need ${e.tokenCost} Tokens`}
            </button>
          </div>
        </div>
      </div>`}).join(""),g=l.bestTrialWave??0,A=l.arenaTokens??0,R=g>=Te,D=(l.ownedMounts??[]).includes("arena_charger")||g>=we,W=rt.map(e=>`<span class="trial-mod-chip" style="border-color:${e.color}77; color:${e.color};" title="${a(e.desc)}">${a(e.name)}</span>`).join(""),X=dt.map(e=>{const v=re[e.templateId];if(!v)return"";const E=v.defaultRarity??"rare",i=z[E],u=A>=e.tokenCost;return`
      <div class="item-card item-card-with-sprite" style="border-color:${i.color}55;">
        ${Z(e.templateId,E,{compact:!0,viewerClassId:l.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${i.color}">${a(v.name)}</span>
            <span class="item-rarity-pill" style="color:#fda4af;">${e.tokenCost} Arena Tokens</span>
          </div>
          <div class="item-stats-line">${a(e.note)}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-trial-buy="${e.templateId}" ${u?"":"disabled"}>
              ${u?`Redeem (${e.tokenCost} Tokens)`:`Need ${e.tokenCost} Tokens`}
            </button>
          </div>
        </div>
      </div>`}).join(""),ne=`
    <div class="pq-card trial-arena-card">
      <div class="pq-card-head">
        <strong style="color:#fda4af;">${T("sword_cross","px-icon-sm")} Endless Trial Arena (Wave Challenge)</strong>
        <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
          <span class="item-rarity-pill" style="color:#fda4af;">Tokens: <strong>${A}</strong></span>
          <span class="item-rarity-pill" style="color:#fde047;">Best Wave: <strong>${g}</strong></span>
        </div>
      </div>
      <div class="item-stats-line">
        Battle escalating solo or party waves (Waves 1–25+) with rotating modifiers and a Boss Wave every 3rd round! Earn Arena Tokens every wave to redeem Mythic rewards below.
      </div>
      <div class="trial-milestones-row">
        <span class="trial-milestone-pill${R?" is-done":""}">
          ${R?"✓":T("lock","px-icon-xs")} Wave ${Te}: ${T("sword_cross","px-icon-xs")} Gladiator Damage Skin
        </span>
        <span class="trial-milestone-pill${D?" is-done":""}">
          ${D?"✓":T("lock","px-icon-xs")} Wave ${we}: ${T("horse","px-icon-xs")} Gilded Arena Charger
        </span>
      </div>
      <div class="trial-mod-list">${W}</div>
      <div class="item-actions" style="margin-top:8px;">
        ${c?`<button type="button" class="btn-primary" style="height:34px; padding:0 14px; font-size:0.78rem;" id="btn-rc-trial">✓ Ready Check &amp; Enter Trial</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-enter-trial">Launch Now</button>`:`<button type="button" class="btn-primary" style="height:34px; padding:0 14px; font-size:0.78rem;" id="btn-enter-trial">${T("sword_cross","px-icon-xs")} Enter Endless Trial Arena</button>`}
        <button type="button" class="btn-secondary btn-xs" id="btn-trial-hiscores">${T("trophy","px-icon-xs")} Trials Hiscores</button>
      </div>
    </div>`;t.innerHTML=`
    ${m}
    <div>
      <h3 class="section-heading">Your Party</h3>
      ${S}
      ${d}
      ${n}
    </div>
    <div>
      <h3 class="section-heading">Endless Trial Arena</h3>
      ${ne}
      <div class="quick-slots-head" style="margin:8px 0 6px;">
        <h3 class="section-heading" style="margin:0;">Arena Token Reward Shop</h3>
        <span class="item-rarity-pill" style="color:#fda4af;">Arena Tokens: <strong>${A}</strong></span>
      </div>
      <div class="shop-grid">${X}</div>
    </div>
    <div>
      <div class="quick-slots-head" style="margin-bottom:6px;">
        <h3 class="section-heading" style="margin:0;">Procedural Arcane Rifts (Tiers 1–${ge})</h3>
        <span class="item-rarity-pill" style="color:#f59e0b;">Highest Cleared: Tier ${p} / ${ge}</span>
      </div>
      <div style="display:flex; flex-direction:column; gap:9px;">${B}</div>
    </div>
    <div>
      <h3 class="section-heading">Instanced Party Quests (Co-op Trials)</h3>
      <div style="display:flex; flex-direction:column; gap:9px;">${F}</div>
    </div>
    <div>
      <div class="quick-slots-head" style="margin-bottom:6px;">
        <h3 class="section-heading" style="margin:0;">Lyra’s PQ Commendation Token Shop</h3>
        <span class="item-rarity-pill" style="color:#38bdf8;">Your PQ Tokens: <strong>${f}</strong></span>
      </div>
      <div class="shop-grid">${L}</div>
    </div>
  `,t.querySelectorAll("[data-party-tab]").forEach(e=>{e.addEventListener("click",()=>{se=e.dataset.partyTab==="lfg"?"lfg":"party",fe(t,s)})}),t.querySelector("#btn-party-ready-check")?.addEventListener("click",()=>{s.send({type:"party_ready_check_start",activity:{kind:"general",label:"Party Ready Check"}})}),t.querySelector("#btn-rc-trial")?.addEventListener("click",()=>{s.send({type:"party_ready_check_start",activity:{kind:"trial",label:"Endless Trial Arena"}}),s.onClose()}),t.querySelector("#btn-enter-trial")?.addEventListener("click",()=>{s.send({type:"trial_enter"}),s.onClose()}),t.querySelector("#btn-trial-hiscores")?.addEventListener("click",()=>{s.onSetSkillsTab("hiscores"),s.onSelectHiscoresCategory("trials"),s.onOpenModal?.("skills")}),t.querySelectorAll("[data-trial-buy]").forEach(e=>{e.addEventListener("click",()=>{const v=e.dataset.trialBuy;v&&s.send({type:"trial_buy_reward",templateId:v})})}),t.querySelector("#btn-party-create")?.addEventListener("click",()=>s.send({type:"party_create"})),t.querySelector("#btn-party-leave")?.addEventListener("click",()=>s.send({type:"party_leave"})),t.querySelectorAll("[data-join-party]").forEach(e=>{e.addEventListener("click",()=>s.send({type:"party_join",partyId:e.dataset.joinParty}))}),t.querySelectorAll("[data-accept-party]").forEach(e=>{e.addEventListener("click",()=>s.send({type:"party_respond_invite",partyId:e.dataset.acceptParty,accept:!0}))}),t.querySelectorAll("[data-decline-party]").forEach(e=>{e.addEventListener("click",()=>s.send({type:"party_respond_invite",partyId:e.dataset.declineParty,accept:!1}))}),t.querySelector("#party-invite-form")?.addEventListener("submit",e=>{e.preventDefault();const v=t.querySelector("#party-invite-input"),E=v?.value.trim()??"";E&&(s.send({type:"party_invite",targetName:E}),v&&(v.value=""))}),t.querySelectorAll("[data-quick-party-invite]").forEach(e=>{e.addEventListener("click",()=>s.send({type:"party_invite",targetName:e.dataset.quickPartyInvite}))}),t.querySelectorAll("[data-party-promote]").forEach(e=>{e.addEventListener("click",()=>s.send({type:"party_promote",memberId:e.dataset.partyPromote}))}),t.querySelectorAll("[data-party-kick]").forEach(e=>{e.addEventListener("click",()=>s.send({type:"party_kick",memberId:e.dataset.partyKick}))}),t.querySelectorAll("[data-rc-rift]").forEach(e=>{e.addEventListener("click",()=>{const v=Number(e.dataset.rcRift||1),E=e.dataset.rcLabel||`Rift Tier ${v}`;s.send({type:"party_ready_check_start",activity:{kind:"rift",tier:v,label:E}}),s.onClose()})}),t.querySelectorAll("[data-enter-rift]").forEach(e=>{e.addEventListener("click",()=>{const v=Number(e.dataset.enterRift||1);s.send({type:"rift_enter",tier:v}),s.onClose()})}),t.querySelectorAll("[data-rc-pq]").forEach(e=>{e.addEventListener("click",()=>{const v=e.dataset.rcPq,E=e.dataset.rcLabel||"Party Quest";s.send({type:"party_ready_check_start",activity:{kind:"pq",pqId:v,label:E}}),s.onClose()})}),t.querySelectorAll("[data-enter-pq]").forEach(e=>{e.addEventListener("click",()=>{s.send({type:"pq_enter",pqId:e.dataset.enterPq}),s.onClose()})}),t.querySelectorAll("[data-pq-buy]").forEach(e=>{e.addEventListener("click",()=>{s.send({type:"pq_buy_reward",templateId:e.dataset.pqBuy})})}),t.querySelectorAll("[data-pq-claim-milestone]").forEach(e=>{e.addEventListener("click",()=>{const v=e.dataset.pqClaimPq,E=e.dataset.pqClaimMilestone;v&&E&&s.send({type:"pq_claim_milestone",pqId:v,milestoneId:E})})})}function ut(t,s){const{player:l,guild:o,guildDirectory:P,pendingGuildInvites:N,nearbyPlayers:k,serverNow:q}=s;if(!o){const i=N.length>0?`
          <div class="pq-card" style="border-color:#f59e0b;">
            <div class="pq-card-head">
              <strong style="color:var(--gold-bright);">Pending Guild Invites (${N.length})</strong>
            </div>
            <div style="display:flex; flex-direction:column; gap:6px;">
              ${N.map(b=>`
                  <div class="social-row">
                    <div>
                      <strong style="color:${a(b.guildColor)};">[${a(b.guildTag)}] ${a(b.guildName)}</strong>
                      <div class="item-stats-line">Invited by ${a(b.inviterName)}</div>
                    </div>
                    <div class="item-actions" style="margin:0;">
                      <button type="button" class="btn-primary btn-xs" data-accept-guild="${b.guildId}">Join Guild</button>
                      <button type="button" class="btn-secondary btn-xs" data-decline-guild="${b.guildId}">Decline</button>
                    </div>
                  </div>`).join("")}
            </div>
          </div>`:"",u=Qe.map(b=>`<button type="button" class="guild-pick-btn${y.guildCreateEmblem===b.id?" active":""}" data-guild-emblem="${b.id}" title="${a(b.label)}">${T(me(b.id),"px-icon-sm")}</button>`).join(""),r=Ze.map(b=>`<button type="button" class="guild-color-dot${y.guildCreateColor===b.hex?" active":""}" data-guild-color="${b.hex}" style="background:${b.hex};" title="${a(b.label)}" aria-label="${a(b.label)}"></button>`).join(""),$=ve.map(b=>`
        <div class="guild-perk-pill">
          <span class="guild-perk-lv">Lv.${b.level}</span>
          <div>
            <strong>${a(b.name)}</strong>
            <span>${a(b.summary)}</span>
          </div>
        </div>`).join(""),M=P.length>0?P.map(b=>{const G=T(me(b.emblem),"px-icon-xs");return`
                <div class="social-row">
                  <div>
                    <strong style="color:${a(b.color)};">${G} [${a(b.tag)}] ${a(b.name)}</strong>
                    <div class="item-stats-line">Guild Lv.${b.level} • Leader: ${a(b.leaderName)}</div>
                  </div>
                  <span class="item-rarity-pill">${b.memberCount}/${b.maxMembers}</span>
                </div>`}).join(""):'<div style="font-size:0.76rem; color:var(--ink-muted);">No guilds founded on this realm yet — be the first to raise a banner!</div>';t.innerHTML=`
      ${i}
      <div class="pq-card" style="border-color:var(--gold-bright);">
        <div class="pq-card-head">
          <strong>Found a New Guild</strong>
          <span class="gold-pill">${ae}g</span>
        </div>
        <div class="item-stats-line">
          Unite adventurers under a shared <strong>[TAG]</strong>, earn Guild Points (GP) from monsters, quests, PQs &amp; Rifts, unlock passive perks, and sound the <strong>Guild Rally Banner</strong>!
        </div>
        <form id="guild-create-form" class="guild-create-form">
          <div class="guild-form-row">
            <input id="guild-name-input" type="text" maxlength="22" placeholder="Guild Name (e.g. Dawnblades)" autocomplete="off" required />
            <input id="guild-tag-input" type="text" maxlength="5" placeholder="TAG" style="max-width:96px; text-transform:uppercase;" autocomplete="off" required />
          </div>
          <div class="guild-picker-row">
            <span class="nearby-quick-label">Emblem:</span>
            <div class="guild-pick-group">${u}</div>
          </div>
          <div class="guild-picker-row">
            <span class="nearby-quick-label">Color:</span>
            <div class="guild-pick-group">${r}</div>
          </div>
          <div class="item-actions" style="margin-top:4px;">
            <button type="submit" class="btn-primary" id="btn-guild-create" style="height:38px; padding:0 16px;" ${l.gold<ae?"disabled":""}>
              ${l.gold<ae?`Need ${ae}g (Have ${l.gold}g)`:`Found Guild (${ae}g)`}
            </button>
          </div>
        </form>
      </div>

      <div>
        <h3 class="section-heading">Guild Level Perks</h3>
        <div class="guild-perks-grid">${$}</div>
      </div>

      <div>
        <h3 class="section-heading">Realm Guild Directory (${P.length})</h3>
        <div style="display:flex; flex-direction:column; gap:6px;">${M}</div>
      </div>
    `,t.querySelectorAll("[data-accept-guild]").forEach(b=>{b.addEventListener("click",()=>s.send({type:"guild_respond_invite",guildId:b.dataset.acceptGuild,accept:!0}))}),t.querySelectorAll("[data-decline-guild]").forEach(b=>{b.addEventListener("click",()=>s.send({type:"guild_respond_invite",guildId:b.dataset.declineGuild,accept:!1}))}),t.querySelectorAll("[data-guild-emblem]").forEach(b=>{b.addEventListener("click",()=>{y.guildCreateEmblem=b.dataset.guildEmblem,t.querySelectorAll(".guild-pick-btn").forEach(G=>G.classList.remove("active")),b.classList.add("active")})}),t.querySelectorAll("[data-guild-color]").forEach(b=>{b.addEventListener("click",()=>{y.guildCreateColor=b.dataset.guildColor,t.querySelectorAll(".guild-color-dot").forEach(G=>G.classList.remove("active")),b.classList.add("active")})}),t.querySelector("#guild-create-form")?.addEventListener("submit",b=>{b.preventDefault();const G=t.querySelector("#guild-name-input")?.value.trim()??"",j=t.querySelector("#guild-tag-input")?.value.trim()??"";!G||!j||s.send({type:"guild_create",name:G,tag:j,emblem:y.guildCreateEmblem,color:y.guildCreateColor})});return}const O=T(me(o.emblem),"px-icon-sm"),h=o.members.find(i=>i.id===l.id)?.rank??"member",w=h==="leader",C=h==="leader"||h==="officer",d=Math.max(0,Math.min(100,Math.round(o.xp/Math.max(1,o.xpToNext)*100))),S=o.lastRallyAt?Math.max(0,Ve-(q-o.lastRallyAt)):0,_=S<=0,x=10+o.level*2,H=Ye(o.level),n=ve.map(i=>{const u=o.level>=i.level;return`
      <div class="guild-perk-pill${u?" is-unlocked":" is-locked"}" title="${a(`${i.name} (Guild Lv.${i.level}): ${i.summary}`)}">
        <span class="guild-perk-lv">${u?T(Ee(i.icon),"px-icon-xs"):`Lv.${i.level}`}</span>
        <div>
          <strong>${a(i.name)}</strong>
          <span>${a(i.summary)}</span>
        </div>
      </div>`}).join(""),c=o.bannerBuffReadyAt?Math.max(0,o.bannerBuffReadyAt-q):0,p=H.unlocksBanner&&C&&c<=0,I=o.milestones??{monstersSlain:0,resourcesGathered:0,questsCompleted:0,claimedIds:[]},B=Ke.map(i=>{const u=I[i.stat]??0,r=I.claimedIds.includes(i.id)||u>=i.goal,$=Math.min(100,Math.round(u/Math.max(1,i.goal)*100));return`
      <div class="guild-milestone-row${r?" is-done":""}">
        <div class="guild-milestone-head">
          <span>${T(Ee(i.icon),"px-icon-xs")} <strong>${a(i.label)}</strong></span>
          <span style="color:${r?"#86efac":"var(--gold-bright)"};">${r?"✓ Claimed":`${Math.min(u,i.goal)}/${i.goal} (+${i.guildXpReward} GP)`}</span>
        </div>
        <div class="skill-xp-track" style="margin-top:3px;"><div class="skill-xp-fill" style="width:${$}%; background:${r?"#4ade80":a(o.color)};"></div></div>
      </div>`}).join(""),f=[...o.members].sort((i,u)=>{const r={leader:0,officer:1,member:2};return r[i.rank]!==r[u.rank]?r[i.rank]-r[u.rank]:i.online!==u.online?i.online?-1:1:u.contributionXp-i.contributionXp}).map(i=>{const u=i.subClass?ee[i.subClass]?.name:null,r=w&&i.id!==l.id||h==="officer"&&i.rank==="member",$=i.rank==="leader"?"★ Leader":i.rank==="officer"?"◆ Officer":"Member";return`
        <div class="social-roster-row">
          <div class="social-roster-main">
            <div class="social-roster-name">
              <span class="online-dot${i.online?" is-online":""}" title="${i.online?"Online":"Offline"}"></span>
              <strong>${a(i.name)}</strong>
              <span class="rank-pill rank-${i.rank}">${$}</span>
              <span class="item-rarity-pill">Lv.${i.level} ${a(u??K[i.classId].name)}</span>
            </div>
            <div class="item-stats-line">
              ${i.online?`Online in ${a(i.zoneId??"valenhold")}`:"Offline"} • Contributed <strong>${i.contributionXp} GP</strong>
            </div>
          </div>
          <div class="item-actions" style="margin:0;">
            ${w&&i.id!==l.id?`<button type="button" class="btn-secondary btn-xs" data-guild-rank="${i.id}:${i.rank==="officer"?"member":"officer"}">${i.rank==="officer"?"Demote":"Officer"}</button>`:""}
            ${r?`<button type="button" class="btn-danger btn-xs" data-guild-kick="${i.id}">Kick</button>`:""}
          </div>
        </div>`}).join(""),L=k.filter(i=>i.id!==l.id&&!i.guildTag&&!o.members.some(u=>u.id===i.id)),g=l.zoneId===`guild_hall_${o.id}`,A=o.lastBrazierAt?Math.max(0,Je-(q-o.lastBrazierAt)):0,R=g&&A<=0,D=o.bank??[],W=o.treasuryGold??0,X=o.weeklyBounties?.bounties??[],ne=X.filter(i=>!i.claimed&&i.progress>=i.target).length,e=l.inventory.filter(i=>!i.locked),v=`
    <div class="talents-tabs" role="tablist" style="margin:6px 0 8px;">
      <button type="button" class="talents-tab-btn${y.guildTab==="overview"?" active":""}" data-guild-tab="overview">
        Overview
      </button>
      <button type="button" class="talents-tab-btn${y.guildTab==="vault"?" active":""}" data-guild-tab="vault">
        Vault &amp; Hall (${D.length}/${xe})
      </button>
      <button type="button" class="talents-tab-btn${y.guildTab==="bounties"?" active":""}" data-guild-tab="bounties">
        Bounties${ne>0?` <span class="tab-badge-gold">${ne}</span>`:""}
      </button>
    </div>
  `;let E="";if(y.guildTab==="vault"){const i=D.length===0?`<div class="social-empty">Guild Vault is empty. Tap any unlocked item from your Bag below to donate it to [${a(o.tag)}]!</div>`:`<div class="compact-icon-grid">
            ${D.map(r=>{const $=z[r.rarity]??z.common;return`
                  <button type="button" class="compact-icon-tile" data-guild-bank-withdraw="${r.id}" style="border-color:${$.color};" ${C?"":"disabled"} title="${a(r.name)}${r.quantity>1?` ×${r.quantity}`:""}${C?" — Click to withdraw":" — Officers & Leader withdraw only"}">
                    <img src="${ie(r.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${r.upgradeLevel>0?`<span class="compact-tile-upg">+${r.upgradeLevel}</span>`:""}
                    ${r.quantity>1?`<span class="compact-tile-qty">×${r.quantity}</span>`:""}
                  </button>`}).join("")}
          </div>`,u=e.length===0?'<div style="font-size:0.74rem; color:var(--ink-muted);">No unlocked Bag items available to deposit.</div>':`<div class="compact-icon-grid">
            ${e.map(r=>{const $=z[r.rarity]??z.common;return`
                  <button type="button" class="compact-icon-tile" data-guild-bank-deposit="${r.id}" style="border-color:${$.color};" title="Deposit ${a(r.name)}${r.quantity>1?` ×${r.quantity}`:""} into Guild Vault">
                    <img src="${ie(r.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${r.upgradeLevel>0?`<span class="compact-tile-upg">+${r.upgradeLevel}</span>`:""}
                    ${r.quantity>1?`<span class="compact-tile-qty">×${r.quantity}</span>`:""}
                  </button>`}).join("")}
          </div>`;E=`
      <div class="pq-card" style="border-color:${a(o.color)}88;">
        <div class="pq-card-head">
          <strong>Private Guild Hall</strong>
          <span class="item-rarity-pill">${g?"Inside Hall":"Instanced Sanctuary"}</span>
        </div>
        <div class="item-stats-line">
          Gather with guildmates around your Hearth Brazier, craft at the Hall Anvil &amp; Campfire, and test rotations on the Guild Sparring Dummy.
        </div>
        <div class="item-actions" style="margin-top:6px; flex-wrap:wrap;">
          ${g?`<button type="button" class="btn-primary btn-xs" id="btn-guild-brazier" ${R?"":"disabled"}>
                   ${R?`${T("flame","px-icon-xs")} Light Hearth Brazier (+8% XP & +10 Stats)`:`Brazier Ready in ~${Math.ceil(A/6e4)}m`}
                 </button>
                 <button type="button" class="btn-secondary btn-xs" id="btn-guild-leave-hall">Return to Valenhold</button>`:`<button type="button" class="btn-primary btn-xs" id="btn-guild-enter-hall">${T("door_enter","px-icon-xs")} Enter Guild Hall</button>`}
        </div>
      </div>

      <div class="pq-card">
        <div class="pq-card-head">
          <strong>Guild Treasury</strong>
          <span class="gold-pill">${T("coin","px-icon-xs")} ${W.toLocaleString()}g</span>
        </div>
        <div class="item-stats-line">Any member may donate gold; Officers &amp; Leader may withdraw treasury funds or construct Hall Upgrades.</div>
        <form id="guild-gold-form" class="social-inline-form" style="margin-top:6px;">
          <input id="guild-gold-input" type="number" min="1" max="10000000" placeholder="Gold amount..." />
          <button type="button" class="btn-primary btn-xs" id="btn-guild-gold-deposit">Deposit</button>
          ${C?'<button type="button" class="btn-secondary btn-xs" id="btn-guild-gold-withdraw">Withdraw</button>':""}
        </form>
      </div>

      <div>
        <h3 class="section-heading">Guild Hall Upgrades (${(o.hallUpgrades??[]).length}/${_e.length})</h3>
        <div style="display:flex; flex-direction:column; gap:6px;">
          ${_e.map(r=>{const $=(o.hallUpgrades??[]).includes(r.id),M=o.level>=r.minGuildLevel,b=!$&&C&&M&&W>=r.costTreasuryGold;return`
              <div class="slayer-unlock-card${$?" is-owned":""}">
                <div class="slayer-unlock-top">
                  <div>
                    <strong>${a(r.name)}</strong>
                    <span class="slayer-unlock-badge">Guild Lv.${r.minGuildLevel}+</span>
                  </div>
                  ${$?'<span class="diary-claimed-tag">Built ✓</span>':`<button
                           type="button"
                           class="btn-primary btn-xs"
                           data-guild-hall-upgrade="${r.id}"
                           ${b?"":"disabled"}
                           title="${C?M?`Build from Guild Treasury (${r.costTreasuryGold.toLocaleString()}g)`:`Requires Guild Lv.${r.minGuildLevel}`:"Officers & Leader build Guild Hall upgrades"}"
                         >
                           Build (${r.costTreasuryGold.toLocaleString()}g)
                         </button>`}
                </div>
                <div class="item-stats-line">${a(r.summary)}</div>
              </div>`}).join("")}
        </div>
      </div>

      <div>
        <h3 class="section-heading">Guild Vault (${D.length}/${xe}) ${C?"— Tap item to withdraw":"— Officer+ withdraw"}</h3>
        ${i}
      </div>

      <div>
        <h3 class="section-heading">Deposit from Your Bag (Tap item to donate)</h3>
        ${u}
      </div>
    `}else if(y.guildTab==="bounties"){const i=X.length===0?'<div class="social-empty">Weekly Guild Bounties refresh automatically!</div>':X.map(u=>{const r=Math.min(100,Math.round(u.progress/Math.max(1,u.target)*100)),$=!u.claimed&&u.progress>=u.target;return`
                <div class="guild-milestone-row${u.claimed?" is-done":""}">
                  <div class="guild-milestone-head">
                    <span><strong>${a(u.title)}</strong> <span style="font-size:0.68rem; color:var(--ink-muted);">(${Math.min(u.progress,u.target)}/${u.target})</span></span>
                    <span style="display:flex; align-items:center; gap:6px;">
                      <span style="color:var(--gold-bright); font-size:0.7rem;">+${u.rewardGuildXp} GP • +${u.rewardTreasuryGold}g</span>
                      ${u.claimed?'<span style="color:#86efac; font-size:0.7rem;">✓ Claimed</span>':`<button type="button" class="btn-primary btn-xs" data-guild-claim-weekly="${u.id}" ${$?"":"disabled"}>Claim</button>`}
                    </span>
                  </div>
                  <div class="skill-xp-track" style="margin-top:4px;"><div class="skill-xp-fill" style="width:${r}%; background:${u.claimed?"#4ade80":a(o.color)};"></div></div>
                </div>`}).join("");E=`
      <div>
        <h3 class="section-heading">Weekly Guild Bounties (${a(o.weeklyBounties?.weekKey??"This Week")})</h3>
        <div class="guild-milestones-list">${i}</div>
      </div>
      <div>
        <h3 class="section-heading">Lifetime Cooperative Milestones</h3>
        <div class="guild-milestones-list">${B}</div>
      </div>
    `}else E=`
      <div>
        <h3 class="section-heading">Guild Perks (Active: ${H.activePerks.length}/${ve.length})</h3>
        <div class="guild-perks-grid">${n}</div>
      </div>

      ${C&&o.members.length<be?`<div class="pq-card">
              <div class="pq-card-head"><strong>Recruit Members</strong></div>
              <form id="guild-invite-form" class="social-inline-form">
                <input id="guild-invite-input" type="text" maxlength="20" placeholder="Invite online player by name..." autocomplete="off" />
                <button type="submit" class="btn-primary btn-xs">Invite</button>
              </form>
              ${L.length>0?`<div class="nearby-quick-row">
                      <span class="nearby-quick-label">Nearby:</span>
                      ${L.slice(0,6).map(i=>`<button type="button" class="btn-secondary btn-xs" data-quick-guild-invite="${a(i.name)}">+ ${a(i.name)}</button>`).join("")}
                    </div>`:""}
            </div>`:""}

      <div>
        <h3 class="section-heading">Guild Roster (${o.members.length}/${be})</h3>
        <div class="social-roster-list">${f}</div>
      </div>
    `;t.innerHTML=`
    <div class="guild-hero-card" style="border-color:${a(o.color)}88;">
      <div class="guild-hero-top">
        <div class="guild-crest-badge" style="border-color:${a(o.color)}; color:${a(o.color)};">${O}</div>
        <div class="guild-hero-meta">
          <div class="guild-hero-title">
            <span style="color:${a(o.color)}; font-weight:800;">[${a(o.tag)}]</span>
            <strong>${a(o.name)}</strong>
          </div>
          <div class="item-stats-line">
            Guild Lv.<strong style="color:var(--gold-bright);">${o.level}</strong>/10 • ${o.members.length}/${be} Members • Treasury <strong style="color:var(--gold-bright);">${W.toLocaleString()}g</strong>
          </div>
          <div class="skill-xp-track" style="margin-top:5px;">
            <div class="skill-xp-fill" style="width:${d}%; background:${a(o.color)};"></div>
          </div>
          <div class="item-stats-line" style="margin-top:2px;">Guild Points: ${o.xp} / ${o.xpToNext} GP</div>
        </div>
      </div>

      <div class="guild-motd-box">
        <div class="item-stats-line" style="color:var(--gold-bright); font-weight:700;">Message of the Day</div>
        <div style="font-size:0.8rem; color:#f4ecdf; margin-top:2px;">${a(o.motd)}</div>
        ${C?`<form id="guild-motd-form" class="social-inline-form" style="margin-top:6px;">
                <input id="guild-motd-input" type="text" maxlength="140" value="${a(o.motd)}" placeholder="Update guild announcement..." autocomplete="off" />
                <button type="submit" class="btn-secondary btn-xs">Save MOTD</button>
              </form>`:""}
      </div>

      <div class="item-actions" style="margin-top:8px; flex-wrap:wrap;">
        <button type="button" class="btn-primary btn-xs" id="btn-guild-rally" ${_?"":"disabled"}>
          ${_?`${T("flag","px-icon-xs")} Rally Banner (+${x} ATK/MAG)`:`Rally (${Math.ceil(S/1e3)}s)`}
        </button>
        ${g?`<button type="button" class="btn-primary btn-xs" id="btn-guild-brazier-top" ${R?"":"disabled"}>
                 ${R?`${T("flame","px-icon-xs")} Hearth Brazier`:`Brazier (${Math.ceil(A/6e4)}m)`}
               </button>
               <button type="button" class="btn-secondary btn-xs" id="btn-guild-leave-hall-top">Exit Hall</button>`:`<button type="button" class="btn-secondary btn-xs" id="btn-guild-enter-hall-top">${T("door_enter","px-icon-xs")} Guild Hall</button>`}
        ${H.unlocksBanner&&C?`<button type="button" class="btn-primary btn-xs" id="btn-guild-sovereign-banner" ${p?"":"disabled"} title="Grant +10% All XP & +10% Gold to all online guildmates for 10m">
                ${p?`${T("flag","px-icon-xs")} Sovereign Banner`:`Sovereign (${Math.ceil(c/6e4)}m)`}
              </button>`:""}
        <button type="button" class="btn-secondary btn-xs" id="btn-open-guild-chat">Guild Chat</button>
        <button type="button" class="btn-danger btn-xs" id="btn-guild-leave">Leave Guild</button>
      </div>
    </div>

    ${v}
    ${E}
  `,t.querySelectorAll("[data-guild-tab]").forEach(i=>{i.addEventListener("click",()=>{y.guildTab=i.dataset.guildTab,ut(t,s)})}),t.querySelector("#btn-guild-rally")?.addEventListener("click",()=>s.send({type:"guild_rally"})),t.querySelector("#btn-guild-sovereign-banner")?.addEventListener("click",()=>s.send({type:"guild_activate_banner"})),t.querySelector("#btn-guild-enter-hall")?.addEventListener("click",()=>{s.send({type:"guild_enter_hall"}),s.onClose()}),t.querySelector("#btn-guild-enter-hall-top")?.addEventListener("click",()=>{s.send({type:"guild_enter_hall"}),s.onClose()}),t.querySelector("#btn-guild-leave-hall")?.addEventListener("click",()=>{s.send({type:"guild_leave_hall"}),s.onClose()}),t.querySelector("#btn-guild-leave-hall-top")?.addEventListener("click",()=>{s.send({type:"guild_leave_hall"}),s.onClose()}),t.querySelector("#btn-guild-brazier")?.addEventListener("click",()=>s.send({type:"guild_hall_brazier"})),t.querySelector("#btn-guild-brazier-top")?.addEventListener("click",()=>s.send({type:"guild_hall_brazier"})),t.querySelector("#btn-open-guild-chat")?.addEventListener("click",()=>s.onOpenModal?.("chat")),t.querySelector("#btn-guild-leave")?.addEventListener("click",()=>s.send({type:"guild_leave"})),t.querySelector("#btn-guild-gold-deposit")?.addEventListener("click",()=>{const i=Math.floor(Number(t.querySelector("#guild-gold-input")?.value));i>0&&s.send({type:"guild_gold_deposit",amount:i})}),t.querySelector("#btn-guild-gold-withdraw")?.addEventListener("click",()=>{const i=Math.floor(Number(t.querySelector("#guild-gold-input")?.value));i>0&&s.send({type:"guild_gold_withdraw",amount:i})}),t.querySelectorAll("[data-guild-hall-upgrade]").forEach(i=>{i.addEventListener("click",()=>{const u=i.dataset.guildHallUpgrade;u&&s.send({type:"guild_hall_upgrade",upgradeId:u})})}),t.querySelectorAll("[data-guild-bank-deposit]").forEach(i=>{i.addEventListener("click",()=>{const u=i.dataset.guildBankDeposit;u&&s.send({type:"guild_bank_deposit",itemId:u})})}),t.querySelectorAll("[data-guild-bank-withdraw]").forEach(i=>{i.addEventListener("click",()=>{const u=i.dataset.guildBankWithdraw;u&&s.send({type:"guild_bank_withdraw",itemId:u})})}),t.querySelectorAll("[data-guild-claim-weekly]").forEach(i=>{i.addEventListener("click",()=>{const u=i.dataset.guildClaimWeekly;u&&s.send({type:"guild_claim_weekly_bounty",bountyId:u})})}),t.querySelector("#guild-motd-form")?.addEventListener("submit",i=>{i.preventDefault();const u=t.querySelector("#guild-motd-input")?.value.trim()??"";u&&s.send({type:"guild_set_motd",motd:u})}),t.querySelector("#guild-invite-form")?.addEventListener("submit",i=>{i.preventDefault();const u=t.querySelector("#guild-invite-input"),r=u?.value.trim()??"";r&&(s.send({type:"guild_invite",targetName:r}),u&&(u.value=""))}),t.querySelectorAll("[data-quick-guild-invite]").forEach(i=>{i.addEventListener("click",()=>s.send({type:"guild_invite",targetName:i.dataset.quickGuildInvite}))}),t.querySelectorAll("[data-guild-rank]").forEach(i=>{i.addEventListener("click",()=>{const[u,r]=(i.dataset.guildRank??"").split(":");u&&(r==="officer"||r==="member")&&s.send({type:"guild_set_rank",memberId:u,rank:r})})}),t.querySelectorAll("[data-guild-kick]").forEach(i=>{i.addEventListener("click",()=>s.send({type:"guild_kick",memberId:i.dataset.guildKick}))})}function he(t,s){const l=y.chatModalTab,o=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${l==="chat"?" active":""}" data-chat-modal-tab="chat" id="tab-chat-feed">
        Chat (${s.chatLog.length})
      </button>
      <button type="button" class="talents-tab-btn${l==="combat"?" active":""}" data-chat-modal-tab="combat" id="tab-chat-combat-log">
        ${T("sword_cross","px-icon-xs")} Combat Log (${s.combatLog.length})
      </button>
    </div>
  `;if(l==="combat"){const m=y.combatLogFilter,h=m==="all"?s.combatLog:s.combatLog.filter(x=>x.category===m),w=x=>{const H=new Date(x),n=String(H.getHours()).padStart(2,"0"),c=String(H.getMinutes()).padStart(2,"0"),p=String(H.getSeconds()).padStart(2,"0");return`${n}:${c}:${p}`},C={outgoing:"OUT",incoming:"IN",loot:"LOOT",xp:"XP"},d=[{id:"all",label:"All"},{id:"outgoing",label:"Outgoing"},{id:"incoming",label:"Incoming"},{id:"loot",label:"Loot"},{id:"xp",label:"XP"}],S=h.length===0?'<div style="color:var(--ink-muted); padding:8px 0;">No combat events logged yet. Attack monsters, loot drops, or train skills to populate your Combat Log!</div>':h.slice(-80).map(x=>`
                <div class="combat-log-row is-${x.category}">
                  <span class="combat-log-time">${w(x.timestamp)}</span>
                  <span class="combat-log-tag is-${x.category}">${C[x.category]}</span>
                  <span class="combat-log-text" style="color:${x.color}">${a(x.text)}</span>
                </div>`).join("");t.innerHTML=`
      ${o}
      <div class="combat-log-toolbar">
        <div class="bag-rarity-pills" role="group" aria-label="Combat Log Filter">
          ${d.map(x=>`<button type="button" class="bag-rarity-pill${m===x.id?" active":""}" data-combat-filter="${x.id}">${x.label}</button>`).join("")}
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-clear-combat-log" ${s.combatLog.length===0?"disabled":""}>Clear</button>
      </div>
      <div id="combat-log-box" class="chat-log combat-log-list">${S}</div>
    `;const _=t.querySelector("#combat-log-box");_&&(_.scrollTop=_.scrollHeight),t.querySelectorAll("[data-chat-modal-tab]").forEach(x=>{x.addEventListener("click",()=>{y.chatModalTab=x.dataset.chatModalTab==="combat"?"combat":"chat",he(t,s)})}),t.querySelectorAll("[data-combat-filter]").forEach(x=>{x.addEventListener("click",()=>{const H=x.dataset.combatFilter;H&&(y.combatLogFilter=H,he(t,s))})}),t.querySelector("#btn-clear-combat-log")?.addEventListener("click",()=>{s.onClearCombatLog()});return}const P=s.chatLog.slice(-50).map(m=>{if(m.channel==="whisper"){const C=m.senderId===s.player.id,d=C?m.targetName??"Hero":m.sender,S=C?`[To ${d}]`:`[From ${m.sender}]`;return`<div class="chat-line-whisper"><button type="button" class="chat-whisper-reply-btn" data-reply-whisper="${a(d)}" title="Reply with /w ${a(d)}"><strong>${a(S)}:</strong></button> ${qe(a(m.text))}</div>`}const h=m.channel==="system"?"chat-line-system":m.channel==="party"?"chat-line-party":m.channel==="guild"?"chat-line-guild":"",w=m.channel==="party"?"[Party] ":m.channel==="guild"?"[Guild] ":m.channel==="system"?"[Realm] ":"";return`<div class="${h}"><strong>${w}${a(m.sender)}:</strong> ${qe(a(m.text))}</div>`}).join(""),N=Fe.map(m=>{const h=Le(m.id,0),w=Le(m.id,1);return`
      <button
        type="button"
        class="chat-emote-tile"
        style="--emote-accent:${m.accentColor};"
        data-chat-emote="${m.id}"
        title="${a(m.label)} (${a(m.slashAliases.join(", "))})"
      >
        <span class="chat-emote-frame">
          <img src="${h}" data-frame-0="${h}" data-frame-1="${w}" alt="${a(m.label)}" class="chat-emote-img" draggable="false" />
        </span>
        <span class="chat-emote-label">${a(m.label)}</span>
        <span class="chat-emote-cmd">${a(m.slashAliases[0])}</span>
      </button>`}).join("");t.innerHTML=`
    ${o}
    <div id="chat-log-box" class="chat-log">${P||'<div style="color:var(--ink-muted)">Welcome to Valenhold! Chat across the realm, tap a Pixel Emote below, or type <code>/w HeroName hi</code> to whisper.</div>'}</div>
    <div class="chat-emote-shelf" role="group" aria-label="Pixel Emotes">
      <div class="chat-emote-shelf-head">
        <span>Pixel Emotes</span>
        <span class="chat-emote-shelf-hint">Tap to display above your hero</span>
      </div>
      <div class="chat-emote-grid">${N}</div>
    </div>
    <form id="chat-send-form" class="chat-form">
      <select id="chat-channel">
        <option value="global">Global</option>
        ${s.player.partyId?'<option value="party">Party</option>':""}
        ${s.player.guildId?'<option value="guild">Guild</option>':""}
      </select>
      <input id="chat-input" type="text" maxlength="180" placeholder="Say something... or /wave, /w Name msg" autocomplete="off" />
      <button type="submit" class="btn-secondary">Send</button>
    </form>
  `;const k=t.querySelector("#chat-log-box");k&&(k.scrollTop=k.scrollHeight),t.querySelectorAll("[data-chat-modal-tab]").forEach(m=>{m.addEventListener("click",()=>{y.chatModalTab=m.dataset.chatModalTab==="combat"?"combat":"chat",he(t,s)})});const q=t.querySelector("#chat-input");q&&s.chatPrefillText&&(q.value=s.chatPrefillText,s.onClearChatPrefill(),q.focus(),q.setSelectionRange(q.value.length,q.value.length)),t.querySelectorAll("[data-chat-emote]").forEach(m=>{const h=m.querySelector(".chat-emote-img");m.addEventListener("pointerenter",()=>{h?.dataset.frame1&&(h.src=h.dataset.frame1)}),m.addEventListener("pointerleave",()=>{h?.dataset.frame0&&(h.src=h.dataset.frame0)}),m.addEventListener("click",()=>{const w=m.dataset.chatEmote;w&&(s.send({type:"emote",emoteId:w}),m.classList.remove("is-fired"),m.offsetWidth,m.classList.add("is-fired"))})}),t.querySelectorAll("[data-reply-whisper]").forEach(m=>{m.addEventListener("click",()=>{const h=m.dataset.replyWhisper;if(!h||!q)return;const w=h.includes(" ")?`/w "${h}" `:`/w ${h} `;q.value=w,q.focus(),q.setSelectionRange(q.value.length,q.value.length)})}),t.querySelector("#chat-send-form")?.addEventListener("submit",m=>{if(m.preventDefault(),!q)return;const h=t.querySelector("#chat-channel")?.value??"global",w=q.value.trim();w&&(s.send({type:"chat",channel:h,text:w}),q.value="")})}function oe(t,s){const{player:l,friends:o,playerMail:P,nearbyPlayers:N,pendingTradeInvites:k,compactPhone:q}=s,O=new Set(o.map(n=>n.name.toLowerCase())),m=o.filter(n=>n.online).length,h=N.filter(n=>n.id!==l.id),w=l.blockedNames??[],C=P.filter(n=>!n.claimed).length||(l.unreadPlayerMailCount??0),d=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${y.friendsTab==="friends"?" active":""}" data-social-tab="friends" id="tab-social-friends">
        Friends (${m}/${o.length})
      </button>
      <button type="button" class="talents-tab-btn${y.friendsTab==="mail"?" active":""}" data-social-tab="mail" id="tab-social-mail">
        Mail${C>0?` <span class="tab-badge-gold">${C}</span>`:` (${P.length})`}
      </button>
      <button type="button" class="talents-tab-btn${y.friendsTab==="blocked"?" active":""}" data-social-tab="blocked" id="tab-social-blocked">
        Blocked (${w.length})
      </button>
    </div>
  `;if(y.friendsTab==="mail"){const n=l.inventory.filter(p=>!p.locked),c=P.length===0?'<div class="social-empty">Your mailbox is empty. Send letters, gold, or gear to online or offline heroes below!</div>':P.map(p=>{const I=(p.gold??0)>0||!!p.item,B=[];if(p.gold&&p.gold>0&&B.push(`<strong style="color:var(--gold-bright);">+${p.gold.toLocaleString()}g</strong>`),p.item){const F=z[p.item.rarity]??z.common;B.push(`<strong style="color:${F.color};">${a(p.item.name)}${p.item.quantity>1?` ×${p.item.quantity}`:""}</strong>`)}return`
                <div class="pq-card" style="padding:8px 10px; ${p.claimed?"opacity:0.85;":"border-color:rgba(245,197,92,0.55);"}">
                  <div class="pq-card-head" style="margin-bottom:3px;">
                    <span><strong>${a(p.subject)}</strong> <span style="font-size:0.7rem; color:var(--ink-muted);">from ${a(p.senderName)}</span></span>
                    <span style="display:flex; gap:5px; align-items:center;">
                      ${p.claimed?'<span style="font-size:0.68rem; color:#86efac;">✓ Read</span>':`<button type="button" class="btn-primary btn-xs" data-mail-claim="${p.id}">${I?"Claim":"Read"}</button>`}
                      <button type="button" class="btn-secondary btn-xs" data-mail-delete="${p.id}" ${!p.claimed&&I?'disabled title="Claim attachment first"':""}>✕</button>
                    </span>
                  </div>
                  ${p.body?`<div style="font-size:0.75rem; color:#f4ecdf; margin-bottom:4px;">${a(p.body)}</div>`:""}
                  ${B.length>0?`<div style="font-size:0.72rem; color:var(--ink-muted);">Attached: ${B.join(" • ")}</div>`:""}
                </div>`}).join("");t.innerHTML=`
      <div class="friends-panel">
        ${d}
        <div class="friends-section">
          <div class="friends-section-head">
            <span class="friends-section-label">Inbox (${P.length})</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-mail-refresh">Refresh</button>
          </div>
          <div class="social-list">${c}</div>
        </div>

        <div class="pq-card" style="margin-top:8px;">
          <div class="pq-card-head">
            <strong>Compose Mail (Offline Delivery)</strong>
            <span class="gold-pill">${ye}g postage</span>
          </div>
          <form id="player-mail-form" style="display:flex; flex-direction:column; gap:6px; margin-top:6px;">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <input id="mail-to-input" type="text" maxlength="18" placeholder="Recipient hero name..." value="${a(y.mailComposeTo)}" style="flex:1; min-width:120px;" required />
              <input id="mail-subject-input" type="text" maxlength="48" placeholder="Subject..." style="flex:1; min-width:120px;" />
            </div>
            <textarea id="mail-body-input" rows="2" maxlength="240" placeholder="Write a message (delivered even if recipient is offline)..." style="width:100%; padding:6px 8px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.3); color:#f4ecdf; font-size:0.76rem; resize:vertical;"></textarea>
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <input id="mail-gold-input" type="number" min="0" max="1000000" placeholder="Attach Gold (0)" style="width:120px;" />
              <select id="mail-item-select" style="flex:1; min-width:140px; padding:5px 7px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.3); color:#f4ecdf; font-size:0.74rem;">
                <option value="">No Item Attachment</option>
                ${n.map(p=>`<option value="${a(p.id)}">${a(p.name)}${p.upgradeLevel>0?` +${p.upgradeLevel}`:""}${p.quantity>1?` ×${p.quantity}`:""}</option>`).join("")}
              </select>
              <button type="submit" class="btn-primary btn-xs" ${l.gold<ye?"disabled":""}>Send Mail (${ye}g)</button>
            </div>
          </form>
        </div>
      </div>
    `,t.querySelectorAll("[data-social-tab]").forEach(p=>{p.addEventListener("click",()=>{y.friendsTab=p.dataset.socialTab,y.friendsTab==="mail"&&s.send({type:"mail_query"}),oe(t,s)})}),t.querySelector("#btn-mail-refresh")?.addEventListener("click",()=>s.send({type:"mail_query"})),t.querySelectorAll("[data-mail-claim]").forEach(p=>{p.addEventListener("click",()=>{const I=p.dataset.mailClaim;I&&s.send({type:"mail_claim",mailId:I})})}),t.querySelectorAll("[data-mail-delete]").forEach(p=>{p.addEventListener("click",()=>{const I=p.dataset.mailDelete;I&&s.send({type:"mail_delete",mailId:I})})}),t.querySelector("#player-mail-form")?.addEventListener("submit",p=>{p.preventDefault();const I=t.querySelector("#mail-to-input")?.value.trim()??"",B=t.querySelector("#mail-subject-input")?.value.trim()??"",F=t.querySelector("#mail-body-input")?.value.trim()??"",f=Math.max(0,Math.floor(Number(t.querySelector("#mail-gold-input")?.value)||0)),L=t.querySelector("#mail-item-select")?.value||void 0;I&&(y.mailComposeTo="",s.send({type:"mail_send",recipientName:I,subject:B,body:F,gold:f,itemId:L}))});return}if(y.friendsTab==="blocked"){const n=w.length===0?'<div class="social-empty">No heroes blocked. Blocked players cannot message, whisper, invite, duel, or mail you.</div>':w.map(c=>`
                <div class="social-row">
                  <div class="social-row-info">
                    <span class="social-dot is-offline"></span>
                    <strong>${a(c)}</strong>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-unblock-name="${a(c)}">Unblock</button>
                </div>`).join("");t.innerHTML=`
      <div class="friends-panel">
        ${d}
        <form id="player-block-form" class="friend-add-form">
          <input id="player-block-input" type="text" maxlength="18" placeholder="Block hero by name..." autocomplete="off" />
          <button type="submit" class="btn-danger btn-xs">Block</button>
        </form>
        <div class="friends-section">
          <div class="friends-section-head">
            <span class="friends-section-label">Blocked Heroes (${w.length}/50)</span>
          </div>
          <div class="social-list">${n}</div>
        </div>
      </div>
    `,t.querySelectorAll("[data-social-tab]").forEach(c=>{c.addEventListener("click",()=>{y.friendsTab=c.dataset.socialTab,y.friendsTab==="mail"&&s.send({type:"mail_query"}),oe(t,s)})}),t.querySelector("#player-block-form")?.addEventListener("submit",c=>{c.preventDefault();const p=t.querySelector("#player-block-input"),I=p?.value.trim()??"";I&&(s.send({type:"player_block",targetName:I}),p&&(p.value=""))}),t.querySelectorAll("[data-unblock-name]").forEach(c=>{c.addEventListener("click",()=>{const p=c.dataset.unblockName;p&&s.send({type:"player_unblock",targetName:p})})});return}const S=k.length>0?`<div class="friends-trade-invites">
          <div class="friends-section-label">Incoming Trade Requests</div>
          ${k.map(n=>{const c=K[n.fromClassId];return`
                <div class="social-row social-row-trade-invite">
                  <div class="social-row-info">
                    <span class="social-dot is-gold"></span>
                    <div>
                      <strong>${a(n.fromName)}</strong>
                      <span class="social-meta">Lv.${n.fromLevel} ${a(c.name)} wants to trade</span>
                    </div>
                  </div>
                  <div class="social-row-actions">
                    <button type="button" class="btn-primary btn-xs" data-trade-accept="${a(n.fromPlayerId)}">Accept Trade</button>
                    <button type="button" class="btn-secondary btn-xs" data-trade-decline="${a(n.fromPlayerId)}">Decline</button>
                  </div>
                </div>`}).join("")}
        </div>`:"",_=h.length>0?h.map(n=>{const c=K[n.classId],p=n.subClass?ee[n.subClass]:null,I=O.has(n.name.toLowerCase()),B=n.guildTag?`<span class="social-guild-tag" style="color:${a(n.guildColor??"#f5c85c")}">[${a(n.guildTag)}]</span> `:"";return`
              <div class="social-row${q?" is-compact":""}">
                <div class="social-row-info">
                  <span class="social-dot is-online"></span>
                  <div>
                    <div class="social-name-line">${B}<strong>${a(n.name)}</strong> <span class="social-lvl">Lv.${n.level}</span></div>
                    <div class="social-meta">${a(p?p.name:c.name)} • Same Zone</div>
                  </div>
                </div>
                <div class="social-row-actions">
                  <button type="button" class="btn-secondary btn-xs" data-social-inspect-id="${a(n.id)}">Inspect</button>
                  <button type="button" class="btn-primary btn-xs" data-social-trade-id="${a(n.id)}">Trade</button>
                  <button type="button" class="btn-secondary btn-xs" data-social-whisper="${a(n.name)}">${q?"Msg":"Whisper"}</button>
                  ${I?'<span class="social-friend-pill">✓ Friend</span>':`<button type="button" class="btn-secondary btn-xs" data-social-add-friend="${a(n.name)}">+Friend</button>`}
                  <button type="button" class="btn-secondary btn-xs" data-social-party="${a(n.name)}">Party</button>
                </div>
              </div>`}).join(""):'<div class="social-empty">No other heroes are standing in this zone right now. Tap any hero on the map anytime to Inspect, Trade, or Whisper!</div>',x=o.length>0?o.map(n=>{const c=n.classId?K[n.classId]:null,p=n.subClass?ee[n.subClass]:null,I=!!(n.online&&n.zoneId&&n.zoneId===l.zoneId),B=n.guildTag?`<span class="social-guild-tag" style="color:${a(n.guildColor??"#f5c85c")}">[${a(n.guildTag)}]</span> `:"",F=n.zoneId?We(n.zoneId):"",f=n.online&&F&&!Ue(n.zoneId)?Xe(F,n.x,n.y):null,L=n.online?`Lv.${n.level??1} ${a(p?p.name:c?.name??"Hero")} • ${a(n.zoneName??"Valenhold")}${f?` (${a(f)})`:""}`:"Offline";return`
              <div class="social-row${n.online?" is-online-row":" is-offline-row"}${q?" is-compact":""}">
                <div class="social-row-info">
                  <span class="social-dot ${n.online?"is-online":"is-offline"}"></span>
                  <div>
                    <div class="social-name-line">${B}<strong>${a(n.name)}</strong></div>
                    <div class="social-meta">${L}</div>
                  </div>
                </div>
                <div class="social-row-actions">
                  ${n.online?`
                        <button type="button" class="btn-primary btn-xs" data-social-locate-name="${a(n.name)}" data-social-locate-zone="${a(n.zoneId??"")}" title="Pinpoint ${a(n.name)} on the World Map">Locate</button>
                        <button type="button" class="btn-secondary btn-xs" data-social-whisper="${a(n.name)}">${q?"Msg":"Whisper"}</button>
                        <button type="button" class="btn-secondary btn-xs" data-social-inspect-name="${a(n.name)}">Inspect</button>
                        ${I?`<button type="button" class="btn-primary btn-xs" data-social-trade-name="${a(n.name)}">Trade</button>`:""}
                        <button type="button" class="btn-secondary btn-xs" data-social-party="${a(n.name)}">Party</button>
                      `:""}
                  <button type="button" class="btn-secondary btn-xs" data-social-mail="${a(n.name)}">Mail</button>
                  <button type="button" class="btn-danger btn-xs" data-social-remove-friend="${a(n.name)}" title="Remove Friend">✕</button>
                </div>
              </div>`}).join(""):`<div class="social-empty">Your Friends list is empty. Add a hero by name above to track when they're online, see their zone, whisper them, or send offline mail!</div>`;t.innerHTML=`
    <div class="friends-panel">
      ${d}
      ${S}

      <form id="friend-add-form" class="friend-add-form">
        <input id="friend-add-input" type="text" maxlength="18" placeholder="Add friend by hero name..." autocomplete="off" />
        <button type="submit" class="btn-primary btn-xs">+ Add Friend</button>
      </form>

      <div class="friends-section">
        <div class="friends-section-head">
          <span class="friends-section-label">Nearby Heroes (${h.length})</span>
          <span class="friends-tip">Tip: Tap any hero on the map!</span>
        </div>
        <div class="social-list">${_}</div>
      </div>

      <div class="friends-section">
        <div class="friends-section-head">
          <span class="friends-section-label">Friends Roster</span>
          <span class="friends-online-pill">${m} Online / ${o.length}</span>
        </div>
        <div class="social-list">${x}</div>
      </div>
    </div>
  `,t.querySelectorAll("[data-social-tab]").forEach(n=>{n.addEventListener("click",()=>{y.friendsTab=n.dataset.socialTab,y.friendsTab==="mail"&&s.send({type:"mail_query"}),oe(t,s)})}),t.querySelector("#friend-add-form")?.addEventListener("submit",n=>{n.preventDefault();const c=t.querySelector("#friend-add-input"),p=c?.value.trim()??"";p&&(s.send({type:"friend_add",targetName:p}),c&&(c.value=""))}),t.querySelectorAll("[data-trade-accept]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.tradeAccept;c&&s.send({type:"trade_respond",fromPlayerId:c,accept:!0})})}),t.querySelectorAll("[data-trade-decline]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.tradeDecline;c&&s.send({type:"trade_respond",fromPlayerId:c,accept:!1})})}),t.querySelectorAll("[data-social-inspect-id]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialInspectId;c&&s.send({type:"inspect_player",targetId:c})})}),t.querySelectorAll("[data-social-inspect-name]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialInspectName;c&&s.send({type:"inspect_player",targetName:c})})}),t.querySelectorAll("[data-social-trade-id]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialTradeId;c&&s.send({type:"trade_request",targetPlayerId:c})})}),t.querySelectorAll("[data-social-trade-name]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialTradeName;c&&s.send({type:"trade_request",targetName:c})})}),t.querySelectorAll("[data-social-locate-name]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialLocateName,p=n.dataset.socialLocateZone||null;c&&(Ge(c,p),s.onOpenModal?.("world_map"))})}),t.querySelectorAll("[data-social-whisper]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialWhisper;c&&s.onStartWhisper(c)})}),t.querySelectorAll("[data-social-mail]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialMail;c&&(y.mailComposeTo=c,y.friendsTab="mail",s.send({type:"mail_query"}),oe(t,s))})}),t.querySelectorAll("[data-social-add-friend]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialAddFriend;c&&s.send({type:"friend_add",targetName:c})})}),t.querySelectorAll("[data-social-remove-friend]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialRemoveFriend;c&&s.send({type:"friend_remove",targetName:c})})}),t.querySelectorAll("[data-social-party]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.socialParty;c&&s.send({type:"party_invite",targetName:c})})})}function gt(t,s){const l=s.inspectedPlayer;if(!l){t.innerHTML='<div class="social-empty">Tap any hero on the map or inside the Friends roster to inspect their equipment, stats, and progression!</div>';return}const o=K[l.classId],P=l.subClass?ee[l.subClass]:null,N=l.id===s.player.id,k=s.friends.some(f=>f.name.toLowerCase()===l.name.toLowerCase()),q=l.zoneId===s.player.zoneId,O=l.activePetId?et[l.activePetId]:null,m=l.activeMountId?tt[l.activeMountId]:null,h=[...Ne,...He],w=O?`<span class="inspect-pet-pill">
         <img src="${Pe(O.id)}" alt="" class="inspect-pet-sprite" draggable="false" />
         ${a(O.name)}
       </span>`:"",C=m?`<span class="inspect-pet-pill" style="border-color:${m.accentColor}77; color:${m.accentColor};">
         <img src="${Ae(m.id)}" alt="" class="inspect-pet-sprite" draggable="false" />
         ${a(m.name)} (+${Math.round(m.speedBonus*100)}%)
       </span>`:"",d=l.guildTag?`<span class="inspect-guild-pill" style="border-color:${a(l.guildColor??"#f5c85c")}88; color:${a(l.guildColor??"#f5c85c")}">[${a(l.guildTag)}] ${a(l.guildName??"")}</span>`:"",S=s.player.zoneId==="valenhold"&&l.zoneId==="valenhold",_=l.titleLabel?`<span class="inspect-guild-pill" style="border-color:rgba(250,204,21,0.55); color:#fde68a;">«${a(l.titleLabel)}»</span>`:"",x=(s.player.blockedNames??[]).some(f=>f.toLowerCase()===l.name.toLowerCase()),H=N?"":`<div class="inspect-actions-bar">
         <button type="button" class="btn-primary btn-xs" id="btn-inspect-trade" ${q?"":'disabled title="Must be in the same zone to trade"'}>Trade</button>
         <button type="button" class="btn-secondary btn-xs" id="btn-inspect-duel" ${S?'title="Challenge to a 1v1 Valenhold duel with selected rules"':'disabled title="Both heroes must be in Valenhold Haven to duel"'}>${T("sword_cross","px-icon-xs")} Duel</button>
         <button type="button" class="btn-secondary btn-xs" id="btn-inspect-whisper">Whisper</button>
         <button type="button" class="btn-secondary btn-xs" id="btn-inspect-friend">${k?"✓ Friend":"+ Friend"}</button>
         <button type="button" class="btn-secondary btn-xs" id="btn-inspect-party">Party Invite</button>
         <button type="button" class="btn-danger btn-xs" id="btn-inspect-block">${x?"Unblock":"Block"}</button>
       </div>
       ${S?`<div class="duel-rules-bar" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:5px; padding:5px 7px; border-radius:6px; background:rgba(16,13,10,0.55); border:1px solid rgba(229,190,106,0.22); font-size:0.68rem;">
                <span style="color:var(--gold-bright); font-weight:700;">Duel Rules:</span>
                <label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox" id="chk-duel-nopot" ${y.duelRuleNoPotions?"checked":""} /> No Potions</label>
                <label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox" id="chk-duel-eq" ${y.duelRuleEqualized?"checked":""} /> Equalized</label>
                <label style="display:inline-flex; align-items:center; gap:4px;">Wager: <input type="number" id="inp-duel-wager" min="0" max="500000" placeholder="0g" value="${a(y.duelRuleWager)}" style="width:66px; padding:2px 5px; font-size:0.68rem;" /></label>
              </div>`:""}`;let n="";if(s.compactPhone)n=`
      <div class="friends-section-label">Worn Equipment <span class="friends-tip">(Tap slot to compare)</span></div>
      <div class="compact-equip-grid">${h.map(L=>{const g=l.equipment[L],A=y.inspectedTargetEquipSlot===L&&y.activeEquipTooltipOwner==="inspect",D=`${g?z[g.rarity].color:"#5a4a3a"}99`;return`
          <button type="button" class="compact-slot-tile${A?" is-selected":""}${g?"":" is-empty"}" data-inspect-target-slot="${L}" data-base-border-color="${D}" style="border-color:${A?"#facc15":D}">
            ${g?Z(g.templateId,g.rarity,{upgradeLevel:g.upgradeLevel,compact:!0}):`<div class="item-icon-tile item-icon-tile-sm is-ghost"><img src="${ie(Se[L])}" alt="" class="item-sprite-img" draggable="false" /></div>`}
            <span class="compact-slot-tag">${Be[L]}</span>
          </button>`}).join("")}</div>
    `;else{y.activeEquipTooltipOwner==="inspect"&&Y("inspect");const f=h.map(L=>{const g=l.equipment[L];if(!g)return`
            <div class="inspect-gear-card is-empty">
              <div class="item-icon-tile item-icon-tile-sm is-ghost">
                <img src="${ie(Se[L])}" alt="" class="item-sprite-img" draggable="false" />
              </div>
              <div class="inspect-gear-meta">
                <div class="inspect-gear-slot">${te[L]}</div>
                <div class="social-meta">Empty</div>
              </div>
            </div>`;const A=ke(g),R=z[g.rarity];return`
          <div class="inspect-gear-card" style="border-color:${R.color}77">
            ${Z(g.templateId,g.rarity,{upgradeLevel:g.upgradeLevel,compact:!0})}
            <div class="inspect-gear-meta">
              <div class="inspect-gear-slot">${te[L]}${g.scrollSuccesses?` • +${g.scrollSuccesses} Scroll`:""}</div>
              <strong style="color:${R.color}">${a(g.name)}${g.upgradeLevel>0?` +${g.upgradeLevel}`:""}</strong>
              <div class="inspect-item-stats">${a(de(A))}</div>
              ${N?"":ce(s.player,A,L,!0)}
            </div>
          </div>`}).join("");n=`
      <div class="friends-section-label">Worn Equipment ${N?"":'<span class="friends-tip">(Compared vs your worn gear)</span>'}</div>
      <div class="inspect-gear-grid">${f}</div>
    `}t.innerHTML=`
    <div class="inspect-panel">
      <div class="inspect-hero-header">
        <div class="inspect-doll-box">
          <canvas id="inspect-paperdoll-canvas" width="92" height="100"></canvas>
        </div>
        <div class="inspect-hero-identity">
          <div class="inspect-name-row">
            <strong>${a(l.name)}</strong>
            <span class="lvl-tag">Lv.${l.level}</span>
            <span class="inspect-class-pill" style="border-color:${P?P.color:(l.jobTier??0)===0?"#d6cbb5":o.accentColor}; color:${P?P.color:(l.jobTier??0)===0?"#d6cbb5":o.accentColor}">
              ${a(at(l))}
            </span>
          </div>
          <div class="inspect-badges-row">
            <span class="inspect-zone-pill">${T("pin","px-icon-xs")} ${a(l.zoneName)}</span>
            ${_}
            ${d}
            ${w}
            ${C}
          </div>
          ${H}
        </div>
      </div>

      <div class="inspect-stats-grid">
        <div class="inspect-stat"><span>HP</span><strong>${l.maxHp}</strong></div>
        <div class="inspect-stat"><span>MP</span><strong>${l.maxMp}</strong></div>
        <div class="inspect-stat"><span>ATK</span><strong>${l.attack}</strong></div>
        <div class="inspect-stat"><span>MAG</span><strong>${l.magic}</strong></div>
        <div class="inspect-stat"><span>DEF</span><strong>${l.defense}</strong></div>
        <div class="inspect-stat"><span>CRIT</span><strong>${l.critChance}%</strong></div>
        <div class="inspect-stat"><span>Quest Pts</span><strong>${l.questPoints} QP</strong></div>
        <div class="inspect-stat"><span>Slayer</span><strong>Lv.${l.slayerLevel}</strong></div>
        <div class="inspect-stat"><span>Best Rift</span><strong>${l.highestRiftTier>0?`T${l.highestRiftTier}`:"—"}</strong></div>
        <div class="inspect-stat"><span>Duels</span><strong>${l.duelWins??0}W-${l.duelLosses??0}L</strong></div>
      </div>

      ${n}
    </div>
  `;const c=t.querySelector("#inspect-paperdoll-canvas");if(c){const f=c.getContext("2d");if(f){const L=c.width,g=c.height;f.clearRect(0,0,L,g);const A=l.weaponUpgrade>=8?"rgba(255, 213, 79, 0.34)":l.weaponUpgrade>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.18)",R=f.createRadialGradient(L*.5,g*.5,6,L*.5,g*.5,L*.46);R.addColorStop(0,A),R.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=R,f.fillRect(0,0,L,g),f.fillStyle="rgba(0,0,0,0.44)",f.beginPath(),f.ellipse(L*.5,g*.87,L*.32,g*.085,0,0,Math.PI*2),f.fill();const D=l.equipped??Me(l.equipment),W=Re(l.classId,"idle",D,l.cosmetics),X=Math.round(L*.78);f.imageSmoothingEnabled=!1,f.drawImage(W,Math.round((L-X)/2),Math.round(g*.86-X+4),X,X)}}const p=t.querySelector("#chk-duel-nopot");p?.addEventListener("change",()=>{y.duelRuleNoPotions=p.checked});const I=t.querySelector("#chk-duel-eq");I?.addEventListener("change",()=>{y.duelRuleEqualized=I.checked});const B=t.querySelector("#inp-duel-wager");B?.addEventListener("input",()=>{y.duelRuleWager=B.value}),t.querySelector("#btn-inspect-trade")?.addEventListener("click",()=>{Y("inspect"),s.send({type:"trade_request",targetPlayerId:l.id})}),t.querySelector("#btn-inspect-duel")?.addEventListener("click",()=>{Y("inspect");const f=Math.max(0,Math.floor(Number(B?.value??y.duelRuleWager)||0)),L=y.duelRuleNoPotions||y.duelRuleEqualized||f>0?{noPotions:y.duelRuleNoPotions,equalized:y.duelRuleEqualized,wagerGold:f}:void 0;s.send({type:"duel_request",targetPlayerId:l.id,rules:L}),s.onClose()}),t.querySelector("#btn-inspect-block")?.addEventListener("click",()=>{x?s.send({type:"player_unblock",targetName:l.name}):s.send({type:"player_block",targetName:l.name})}),t.querySelector("#btn-inspect-whisper")?.addEventListener("click",()=>{Y("inspect"),s.onStartWhisper(l.name)}),t.querySelector("#btn-inspect-friend")?.addEventListener("click",()=>{k?s.send({type:"friend_remove",targetName:l.name}):s.send({type:"friend_add",targetName:l.name})}),t.querySelector("#btn-inspect-party")?.addEventListener("click",()=>{s.send({type:"party_invite",targetName:l.name})});const F=(f,L)=>{const g=l.equipment[f],A=g?z[g.rarity].color:"#7a6852",R=g?(()=>{const D=ke(g),W=z[g.rarity];return`
            <div class="equip-tip-top">
              <div class="equip-tip-icon" style="border-color:${W.color}99;">
                <img src="${ie(g.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${Oe(g,s.player.classId)}
                ${g.upgradeLevel>0?`<span class="compact-tile-upg">+${g.upgradeLevel}</span>`:""}
              </div>
              <div class="equip-tip-meta">
                <div class="equip-tip-head">
                  <strong class="equip-tip-title" style="color:${W.color}">${a(g.name)}${g.upgradeLevel>0?` +${g.upgradeLevel}`:""}</strong>
                  <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
                </div>
                <div class="equip-tip-sub">
                  <span class="item-rarity-pill" style="color:${W.color}">${W.label}</span>
                  ${pe(g,s.player)}
                  <span class="equip-slot-tag">${te[f]}</span>
                  ${g.scrollSuccesses?`<span class="scroll-slot-pill">+${g.scrollSuccesses} Scroll</span>`:""}
                </div>
              </div>
            </div>
            <div class="equip-tip-stats">${a(de(D))}</div>
            ${N?"":ce(s.player,D,f,!0)}`})():`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${te[f]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${te[f].toLowerCase()} equipped.</div>`;De("inspect",L,R,A,"vertical",D=>{D.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{Y("inspect")})}),je(t,"inspect")};if(t.querySelectorAll("[data-inspect-target-slot]").forEach(f=>{f.addEventListener("click",L=>{L.stopPropagation();const g=f.dataset.inspectTargetSlot;if(g){if(y.inspectedTargetEquipSlot===g&&y.activeEquipTooltipOwner==="inspect"){Y("inspect");return}t.querySelectorAll("[data-inspect-target-slot]").forEach(A=>{const R=A===f;A.classList.toggle("is-selected",R),A.style.borderColor=R?"#facc15":A.dataset.baseBorderColor??"#5a4a3a99"}),y.inspectedTargetEquipSlot=g,F(g,f)}})}),s.compactPhone&&y.inspectedTargetEquipSlot&&y.activeEquipTooltipOwner==="inspect"){const f=t.querySelector(`[data-inspect-target-slot="${y.inspectedTargetEquipSlot}"]`);f?F(y.inspectedTargetEquipSlot,f):Y("inspect")}}function yt(t,s){const l=s.activeTrade;if(!l){t.innerHTML='<div class="social-empty">No active trade session right now. Tap a nearby hero or open Friends to send a Trade request!</div>';return}const{player:o,compactPhone:P}=s,N=l.self.locked&&l.partner.locked,k=new Set(l.self.items.map(d=>d.id)),q=N?l.self.confirmed?`<div class="trade-banner is-ready">✓ You confirmed! Waiting for <strong>${a(l.partner.name)}</strong> to Final Confirm…</div>`:`<div class="trade-banner is-ready">${T("lock","px-icon-xs")} Both offers locked! Verify items &amp; gold carefully, then tap <strong>Final Confirm Trade</strong>.</div>`:'<div class="trade-banner">Step 1: Add items or Gold below &amp; press <strong>Lock Offer</strong>. <span class="trade-safe-note">Any edit resets both locks.</span></div>',O=(d,S)=>S?'<span class="trade-state-pill is-confirmed">✓ Confirmed</span>':d?`<span class="trade-state-pill is-locked">${T("lock","px-icon-xs")} Locked</span>`:'<span class="trade-state-pill">Editing…</span>',m=l.self.items.length>0?l.self.items.map(d=>{const S=z[d.rarity];return`
              <div class="trade-offer-item" style="border-color:${S.color}77">
                ${Z(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:o.classId})}
                <div class="trade-offer-item-meta">
                  <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
                    <strong style="color:${S.color}">${a(d.name)}${d.upgradeLevel>0?` +${d.upgradeLevel}`:""}</strong>
                    ${pe(d,o,{mini:!0})}
                  </div>
                  ${d.quantity>1?`<span class="social-meta">Qty ×${d.quantity}</span>`:""}
                </div>
                <button type="button" class="trade-remove-btn" data-trade-toggle-item="${a(d.id)}" title="Remove from offer">✕</button>
              </div>`}).join(""):'<div class="trade-empty-slot">No items offered yet</div>',h=l.partner.items.length>0?l.partner.items.map(d=>{const S=z[d.rarity],_=d.kind==="equipment"?ke(d):void 0,x=d.kind==="equipment"&&d.slot?ce(o,_,d.slot,!0):"";return`
              <div class="trade-offer-item is-partner-item" style="border-color:${S.color}88">
                ${Z(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:o.classId})}
                <div class="trade-offer-item-meta">
                  <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
                    <strong style="color:${S.color}">${a(d.name)}${d.upgradeLevel>0?` +${d.upgradeLevel}`:""}</strong>
                    ${pe(d,o,{mini:!0})}
                  </div>
                  <div class="social-meta">${d.kind==="equipment"&&_?a(de(_)):d.quantity>1?`Qty ×${d.quantity}`:a(re[d.templateId]?.description??"")}</div>
                  ${x}
                </div>
              </div>`}).join(""):'<div class="trade-empty-slot">Partner has not added items yet</div>',w=o.inventory.length>0?o.inventory.map(d=>{const S=k.has(d.id),_=!!d.locked,x=z[d.rarity],H=ze(d);return`
              <button
                type="button"
                class="trade-bag-tile${S?" is-in-trade":""}${_?" is-locked-item":""}"
                data-trade-toggle-item="${a(d.id)}"
                ${_?'disabled title="Item is locked in Bag — unlock it before trading"':`title="${a(d.name)}${d.upgradeLevel>0?` +${d.upgradeLevel}`:""} • ${a(H.label)}"`}
                style="border-color:${S?"#4ade80":`${x.color}88`}"
              >
                ${Z(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:o.classId})}
                ${S?'<span class="trade-tile-badge is-in">✓</span>':""}
                ${_?`<span class="trade-tile-badge is-lock">${T("lock","px-icon-xs")}</span>`:""}
              </button>`}).join(""):'<div class="trade-empty-slot">Your backpack is empty.</div>';t.innerHTML=`
    <div class="trade-panel${P?" is-compact":""}">
      ${q}

      <div class="trade-columns">
        <div class="trade-pane${l.self.locked?" is-locked-pane":""}">
          <div class="trade-pane-head">
            <div>
              <strong>Your Offer</strong>
              <span class="social-meta">(${l.self.items.length}/8)</span>
            </div>
            ${O(l.self.locked,l.self.confirmed)}
          </div>
          <div class="trade-gold-box">
            <form id="trade-gold-form" class="trade-gold-form">
              <label for="trade-gold-input" class="trade-gold-label">Gold:</label>
              <input id="trade-gold-input" type="number" min="0" max="${o.gold}" value="${l.self.gold}" />
              <button type="submit" class="btn-secondary btn-xs">Set</button>
            </form>
            <div class="trade-gold-chips">
              <button type="button" class="trade-chip-btn" data-trade-gold-add="10">+10g</button>
              <button type="button" class="trade-chip-btn" data-trade-gold-add="50">+50g</button>
              <button type="button" class="trade-chip-btn" data-trade-gold-add="250">+250g</button>
              <button type="button" class="trade-chip-btn" data-trade-gold-set="0">0g</button>
              <span class="trade-gold-have">Bag: ${o.gold}g</span>
            </div>
          </div>
          <div class="trade-offer-list">${m}</div>
        </div>

        <div class="trade-pane${l.partner.locked?" is-locked-pane":""}">
          <div class="trade-pane-head">
            <div>
              <strong>${a(l.partner.name)}</strong>
              <span class="social-meta">Lv.${l.partner.level} (${l.partner.items.length}/8)</span>
            </div>
            ${O(l.partner.locked,l.partner.confirmed)}
          </div>
          <div class="trade-partner-gold">
            <span>Partner Gold:</span>
            <strong class="gold-pill">${l.partner.gold}g</strong>
          </div>
          <div class="trade-offer-list">${h}</div>
        </div>
      </div>

      <div class="trade-bag-section">
        <div class="friends-section-head">
          <span class="friends-section-label">Tap Backpack Items to Offer (${o.inventory.length}/${ct})</span>
          <span class="friends-tip">${T("lock","px-icon-xs")} Locked items stay protected</span>
        </div>
        <div class="trade-bag-grid">${w}</div>
      </div>

      <div class="trade-footer-actions">
        <button type="button" id="btn-trade-cancel" class="btn-danger btn-xs">Cancel Trade</button>
        <button type="button" id="btn-trade-lock" class="btn-secondary">
          ${l.self.locked?`${T("unlock","px-icon-xs")} Unlock Offer`:`${T("lock","px-icon-xs")} Step 1: Lock Offer`}
        </button>
        <button type="button" id="btn-trade-confirm" class="btn-primary${N?" is-ready-confirm":""}" ${!N||l.self.confirmed?"disabled":""}>
          ${l.self.confirmed?"✓ Confirmed (Waiting…)":"✓ Step 2: Final Confirm"}
        </button>
      </div>
    </div>
  `,t.querySelector("#trade-gold-form")?.addEventListener("submit",d=>{d.preventDefault();const S=t.querySelector("#trade-gold-input"),_=Math.max(0,Math.min(o.gold,Math.floor(Number(S?.value??0)||0)));s.send({type:"trade_set_gold",gold:_})}),t.querySelectorAll("[data-trade-gold-add]").forEach(d=>{d.addEventListener("click",()=>{const S=Number(d.dataset.tradeGoldAdd??0),_=Math.max(0,Math.min(o.gold,l.self.gold+S));s.send({type:"trade_set_gold",gold:_})})}),t.querySelectorAll("[data-trade-gold-set]").forEach(d=>{d.addEventListener("click",()=>{const S=Math.max(0,Math.min(o.gold,Number(d.dataset.tradeGoldSet??0)));s.send({type:"trade_set_gold",gold:S})})}),t.querySelectorAll("[data-trade-toggle-item]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.tradeToggleItem;S&&s.send({type:"trade_toggle_item",itemId:S})})}),t.querySelector("#btn-trade-lock")?.addEventListener("click",()=>{s.send({type:"trade_lock"})}),t.querySelector("#btn-trade-confirm")?.addEventListener("click",()=>{s.send({type:"trade_confirm"})}),t.querySelector("#btn-trade-cancel")?.addEventListener("click",()=>{s.send({type:"trade_cancel"})})}export{he as renderChat,oe as renderFriends,ut as renderGuild,gt as renderInspect,fe as renderPartyAndPq,yt as renderTrade};
