// Compte-rendu imprimable des bilans cheville / genou / hanche, sur le modèle des fiches PDF KinéPerform.
// Utilisé pour « Imprimer / PDF » et « Partager ». N'affecte pas l'écran de saisie.
(function(){
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtD=s=>{if(!s)return'';const[y,m,d]=s.split('-');return d+'/'+m+'/'+y};

// couleurs des états : 0 = saine, 1 = douleur, 2 = laxité / raideur
const ETAT=[
  {main:'#2f9e44',dark:'#1b6e2e',light:'#c3ecc9'},
  {main:'#e03131',dark:'#a61e1e',light:'#ffc9c9'},
  {main:'#8f1515',dark:'#5a0b0b',light:'#e7a3a3'}
];

function carteSVG(modele,v,etats){
  const C=window.CARTES&&window.CARTES[modele];if(!C)return'';
  const doc=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${C.vb}">${C.svg}</svg>`,'image/svg+xml');
  const svg=doc.documentElement;
  const st=l=>{const x=v['m_'+l];return x===undefined||x===''?null:+x};
  // largeur max par lettre, pour distinguer le contour (large) du cœur (fin) d'un ligament
  const maxW={};
  svg.querySelectorAll('.st').forEach(e=>{const w=+e.getAttribute('stroke-width')||0;maxW[e.dataset.l]=Math.max(maxW[e.dataset.l]||0,w)});
  svg.querySelectorAll('.st').forEach(e=>{
    const s=st(e.dataset.l);
    if(s===null){e.setAttribute('opacity','.45');return}
    const c=ETAT[s];
    if(e.getAttribute('fill')&&e.getAttribute('fill')!=='none'){e.setAttribute('fill',c.light);e.setAttribute('fill-opacity','.9');e.setAttribute('stroke',c.dark);}
    else{const w=+e.getAttribute('stroke-width')||0;e.setAttribute('stroke',w>=maxW[e.dataset.l]?c.dark:c.main);e.setAttribute('stroke-opacity','1');e.removeAttribute('stroke-dasharray')}
  });
  svg.querySelectorAll('.mk').forEach(e=>{const s=st(e.dataset.l);if(s===null)e.remove();else{e.setAttribute('stroke',ETAT[s].main);e.setAttribute('fill',ETAT[s].light);e.setAttribute('fill-opacity','.55');e.setAttribute('r','4.6')}});
  svg.querySelectorAll('.bd').forEach(g=>{const s=st(g.dataset.l);const c=g.querySelector('circle');c.setAttribute('fill',s===null?'#9aa9b8':ETAT[s].main)});
  // marqueurs au-dessus des structures, pastilles au-dessus de tout
  svg.querySelectorAll('.mk').forEach(e=>svg.appendChild(e));
  svg.querySelectorAll('.bd').forEach(e=>svg.appendChild(e));
  svg.setAttribute('font-family','Helvetica,Arial,sans-serif');
  return new XMLSerializer().serializeToString(svg);
}

const CSS=`
@page{size:A4;margin:12mm 12mm 14mm}
*{box-sizing:border-box}
body{font:10.5pt/1.4 Helvetica,Arial,sans-serif;color:#13212e;margin:0 auto;max-width:186mm;padding:6mm 0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:12px;border-bottom:1.6pt solid #15496e;padding-bottom:5px;position:relative;margin-bottom:12px}
.hd::after{content:"";position:absolute;left:0;bottom:-1.6pt;width:22mm;border-bottom:1.6pt solid #d95b33}
.brand{font-size:12pt;color:#15496e}.brand b{font-weight:700}
.hd .t{color:#75879b;font-size:9pt}.hd .t span{margin:0 6px;color:#bfc9d3}
.hd .r{color:#75879b;font-size:9pt;text-align:right}
.pt{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:6px 10px;margin:4px 0 6px}
.sec{break-inside:avoid-page;margin-top:12px}
.sh{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;border-bottom:.6pt solid #d9e2eb;padding:0 0 3px 9px;border-left:2.4pt solid #d95b33;margin-bottom:7px}
.sh .id{display:block;font-size:6.5pt;font-weight:700;color:#5a6c7f;line-height:1}
.sh h2{margin:0;font-size:13pt;color:#15496e;line-height:1.15}
.sh .sub{font-size:8pt;color:#75879b;text-align:right}
.kk{font-size:7.5pt;font-weight:700;text-transform:uppercase;color:#13212e;border-bottom:.5pt solid #d9e2eb;padding-bottom:2px;margin:8px 0 5px}
.g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 10px}
.f{min-width:0}.f.w2{grid-column:span 2}.f.full{grid-column:1/-1}
.f .l{font-size:6.8pt;font-weight:700;text-transform:uppercase;color:#5a6c7f;letter-spacing:.02em;margin-bottom:1px}
.f .v{background:#f3f7fb;border:.5pt solid #c9d7e6;border-radius:2px;padding:3px 6px;min-height:17px;white-space:pre-wrap}
.f .v.good{background:#e6f6e9;border-color:#2f9e44}.f .v.mid{background:#fff4db;border-color:#e0a100}.f .v.poor{background:#ffe3e3;border-color:#e03131}
.ck{display:flex;gap:8px;align-items:flex-start;background:#fdeceb;border-radius:2px;padding:3px 6px;margin-bottom:2px;font-size:9.5pt}
.ck i{flex:none;width:10px;height:10px;border:.8pt solid #9aa9b8;background:#fff;margin-top:2px;font-style:normal;font-size:8pt;line-height:9px;text-align:center;font-weight:700}
.ck.on{background:#ffd6d6}.ck.on i{border-color:#c0392b;background:#e03131;color:#fff}
.vd{margin-top:5px;padding:5px 8px;border-radius:3px;font-weight:700;font-size:9.5pt;background:#e6f6e9;border:.6pt solid #2f9e44}
.vd.alert{background:#e03131;border-color:#e03131;color:#fff}
.map svg{width:100%;height:auto;display:block}
.lg{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;font-size:8pt;color:#44566a;margin:4px 0 6px}
.lg span{display:inline-flex;align-items:center;gap:5px}.lg i{width:14px;height:6px;border-radius:3px;display:inline-block}
.ms{columns:2;column-gap:16px;font-size:9pt}
.ms div{break-inside:avoid;display:flex;align-items:center;gap:6px;border-bottom:.5pt solid #e6ecf2;padding:2px 0}
.ms b{flex:none;width:14px;height:14px;border-radius:50%;color:#fff;font-size:7pt;display:inline-flex;align-items:center;justify-content:center}
.ms em{margin-left:auto;font-style:normal;font-weight:700;font-size:8pt}
.cap{font-size:7.5pt;color:#75879b;font-style:italic;margin-top:3px}
.rg{background:#e3eef6;font-size:7.5pt;font-weight:700;text-transform:uppercase;color:#13212e;padding:3px 8px;margin:7px 0 3px}
.ts{display:grid;grid-template-columns:18px minmax(0,1fr);gap:0 4px;padding:4px 0;border-bottom:.5pt solid #e6ecf2;break-inside:avoid}
.ts .n{color:#75879b;font-size:9pt}
.ts .nm{font-weight:700}.ts .ge{color:#75879b;font-style:italic;font-size:8.5pt;margin-left:6px;font-weight:400}.ts .cp{float:right;color:#15496e;font-weight:700;font-size:8pt}
.ts .rs{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:2px;font-size:9pt}.ts .rs span{color:#5a6c7f}.ts .rs strong{color:#13212e}
table.p{width:100%;border-collapse:collapse;font-size:9.5pt;margin-top:2px}
table.p th{font-size:6.8pt;text-transform:uppercase;color:#5a6c7f;text-align:left;padding:2px 6px;border-bottom:.6pt solid #c9d7e6}
table.p td{padding:3px 6px;border-bottom:.5pt solid #e6ecf2}table.p td.num{text-align:right;font-variant-numeric:tabular-nums}
table.p td.good{color:#1b6e2e;font-weight:700}table.p td.mid{color:#a86a00;font-weight:700}table.p td.poor{color:#c0392b;font-weight:700}
.ft{margin-top:16px;border-top:.6pt solid #d95b33;padding-top:4px;display:flex;justify-content:space-between;font-size:8pt;color:#75879b}
.ft b{color:#15496e}
.sig{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:14px;font-size:8pt;color:#5a6c7f}
.sig div{border-top:.5pt solid #9aa9b8;padding-top:3px;height:20mm}
@media screen{body{padding:16px}}
`;

function docHTML(b,m,calcOf,ageOf){
  const v=b.v||{},age=ageOf(b);
  const val=k=>v[k]===undefined||v[k]===null?'':String(v[k]);
  const field=(l,x,cls='',w='')=>`<div class="f ${w}"><div class="l">${esc(l)}</div><div class="v ${cls}">${esc(x)}</div></div>`;
  const parts=[];
  const titre=m.nom.replace('Bilan ','Bilan ')+' — première intention';
  const sous=m.sous.replace(/^Première intention · /,'');
  parts.push(`<div class="hd"><div><span class="brand">Kine<b>Perform</b></span><span class="t"><span>|</span>${esc(titre)}</span></div><div class="r">${esc(sous)}</div></div>`);
  // Patient
  const s00=m.sections[0];
  let g=field('Nom / initiales',[b.prenom,b.nom].filter(Boolean).join(' ')||'—','','w2')+field('Âge',age!==null?age+' ans':'—')+field('Date du bilan',fmtD(b.date)||'—');
  g+=field('Type de bilan',b.type||'');
  if(b.naissance)g+=field('Date de naissance',fmtD(b.naissance));
  s00.f.forEach(f=>{if(f.k&&val(f.k))g+=field(f.l,f.kind==='d'?fmtD(val(f.k)):val(f.k))});
  parts.push(sec(s00,`<div class="g">${g}</div>`));

  m.sections.slice(1).forEach(s=>{
    if(s.map){
      const marked=s.map.filter(([l])=>val('m_'+l)!=='');
      const svg=carteSVG(m.id,v);
      const lg=m.etat.map((e,i)=>`<span><i style="background:${ETAT[i].main}"></i>${esc(e)}</span>`).join('')+`<span><i style="background:#c9cfd6"></i>Non testée</span>`;
      const list=marked.length?`<div class="ms">${marked.map(([l,n])=>{const s_=+val('m_'+l);return`<div><b style="background:${ETAT[s_].main}">${esc(l)}</b>${esc(n)}<em style="color:${ETAT[s_].dark}">${esc(m.etat[s_])}</em></div>`}).join('')}</div>`:`<p class="cap">Aucune structure renseignée.</p>`;
      parts.push(sec(s,`<div class="map">${svg}</div><div class="lg">${lg}</div>${list}<p class="cap">Croquis schématiques, non à l'échelle.</p>`));
      return;
    }
    let html='',grp='',kick='',any=false,checks='',hasCb=false;
    const flush=()=>{if(grp){html+=(kick?`<div class="kk">${esc(kick)}</div>`:'')+grp;grp=''}};
    let pairs='',tests='',region='';
    const flushPairs=()=>{if(pairs){grp+=`<table class="p"><thead><tr><th>Mesure</th><th>Lésé</th><th>Sain</th><th>Différentiel</th></tr></thead><tbody>${pairs}</tbody></table>`;pairs=''}};
    const flushTests=()=>{if(tests){grp+=tests;tests=''}};
    let fields='';
    const flushFields=()=>{if(fields){grp+=`<div class="g">${fields}</div>`;fields=''}};
    s.f.forEach(f=>{
      if(f.kind==='kick'){
        if(s.f.some(x=>x.kind==='test')){flushFields();flushPairs();region=f.l;return}
        flushFields();flushPairs();flushTests();flush();kick=f.l;return}
      if(f.kind==='note')return;
      if(f.kind==='cb'){hasCb=true;const on=!!v[f.k];checks+=`<div class="ck${on?' on':''}"><i>${on?'✓':''}</i><span>${esc(f.l)}</span></div>`;if(on)any=true;return}
      if(f.kind==='verdict'){const[t,c]=calcOf(f.k);checks+=`<div class="vd ${c||''}">${esc(t)}</div>`;return}
      if(f.kind==='test'){
        const res=f.crits.map(([l],i)=>val(`t${f.n}_${i}`)?`<span>${esc(l)} : <strong>${esc(val(`t${f.n}_${i}`))}</strong></span>`:'').filter(Boolean);
        const note=val(`t${f.n}_note`);
        if(res.length||note){any=true;
          if(region){tests+=`<div class="rg">${esc(region)}</div>`;region=''}
          tests+=`<div class="ts"><span class="n">${esc(f.n)}</span><div><span class="cp">${esc(f.chip||'')}</span><span class="nm">${esc(f.nom)}</span><span class="ge">${esc(f.geste)}</span><div class="rs">${res.join('')}${note?`<span>Note : <strong>${esc(note)}</strong></span>`:''}</div></div></div>`}
        return}
      if(f.kind==='pair'){
        const a=val(f.k+'_l'),c=val(f.k+'_s');if(!a&&!c)return;any=true;flushFields();
        const[t,cl]=calcOf(f.k);const u=f.u?' '+f.u:'';
        pairs+=`<tr><td>${esc(f.l)}</td><td class="num">${esc(a?a+u:'—')}</td><td class="num">${esc(c?c+u:'—')}</td><td class="num ${cl||''}">${esc(t)}</td></tr>`;return}
      flushPairs();
      if(f.kind==='c'){const[t,cl]=calcOf(f.k);if(t&&t!=='—'){fields+=field(f.l,t,cl);}return}
      const x=val(f.k);if(!x)return;any=true;
      if(f.kind==='ta')fields+=field(f.l,x,'','full');
      else fields+=field(f.l,f.kind==='d'?fmtD(x):x,'',(f.full||String(x).length>34)?'w2':'');
    });
    flushFields();flushPairs();flushTests();flush();
    if(hasCb)html=checks+html;
    if(any||hasCb)parts.push(sec(s,html));
  });
  parts.push(`<div class="sig"><div>Signature du praticien</div><div>Cachet</div></div>`);
  parts.push(`<div class="ft"><span>Kine<b>Perform</b></span><span>${esc(m.nom)} · ${esc([b.prenom,b.nom].filter(Boolean).join(' '))} · ${esc(fmtD(b.date))}</span><span>Document de travail</span></div>`);
  return`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(m.nom)} ${esc(b.nom||'')}</title><style>${CSS}</style></head><body>${parts.join('')}</body></html>`;
}
function sec(s,inner){return`<div class="sec"><div class="sh"><div><span class="id">${esc(s.id)}</span><h2>${esc(s.h)}</h2></div><div class="sub">${esc(s.sub||'')}</div></div>${inner}</div>`}

window.KP_IMPRESSION={docHTML};
})();
