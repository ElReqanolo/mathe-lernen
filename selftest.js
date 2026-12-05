// Selbsttest: node selftest.js  (nutzt das vorinstallierte Playwright)
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch(),p=await b.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+__dirname+'/index.html');
  await p.waitForFunction(()=>window.renderMathInElement,null,{timeout:20000});
  const res=await p.evaluate(()=>{const bad=[];const d=document.createElement('div');document.body.appendChild(d);
    for(const k in G)for(let i=0;i<200;i++){const g=G[k]();
      if(g.fields&&g.fields.some(f=>'a' in f&&(!isFinite(f.a)||!close(f.a,f.a,f.mod))))bad.push(k+': NaN answer');
      d.innerHTML=g.q+'<hr>'+g.sol;tex(d);
      const e=d.querySelector('.katex-error');if(e){bad.push(k+': '+e.title+' | '+e.textContent.slice(0,120));break}
      if(!String(g.sol||'').trim())bad.push(k+': Lösungsweg leer');
      if(g.choices&&(!(g.correct>=0)||new Set(g.choices).size!==g.choices.length))bad.push(k+': MC kaputt '+g.q.slice(0,80));
      if(/undefined|NaN/.test(d.textContent))bad.push(k+': undefined/NaN in text '+d.textContent.slice(0,150));}
    const ALL=Object.values(SUBJ).flatMap(f=>f.topics());
    ALL.forEach(t=>t.gens.forEach(x=>{if(!G[x])bad.push('unbekannter Generator '+x)}));
    ALL.map(t=>t.id).forEach((id,i,a)=>{if(a.indexOf(id)!==i)bad.push('Themen-ID doppelt: '+id)});   // S.t ist fächerübergreifend nach ID
    for(const t of ALL){if(!t.lern)bad.push('Erklärung fehlt: '+t.id)}
    for(const t of ALL)for(const [k,h] of [['Spickzettel',t.theory],['Formeln',t.formeln||''],['Erklärung',t.lern||'']]){d.innerHTML=h;tex(d);const e=d.querySelector('.katex-error');if(e)bad.push(k+' '+t.id+': '+e.title)}
    // Tipp-Joker: nie die richtige Antwort ausblenden, eingetragene Werte müssen stimmen
    for(const f of Object.keys(SUBJ)){S.f=f;for(const t of fach().topics())for(let k=0;k<5;k++){S.tip=5;start(t.id);const g=cur.g;
      while($('tip')&&S.tip>0)$('tip').click();
      if(g.choices&&document.querySelector(`.ch[data-i="${g.correct}"]`).disabled)bad.push('Joker blendet richtige Antwort aus: '+t.id);
      if(g.fields&&!document.querySelector('.fields input:not([readonly])')&&correct(g)!==true)bad.push('Joker trägt falschen Wert ein: '+t.id)}}
    // Überspringen: neue Aufgabe, Boss-Platz, Leben und Serie bleiben
    S.f='mathe';S.skip=2;S.streak=4;start(null);{const n=cur.n,l=cur.lives,g=cur.g;$('skp').click();if(cur.n!==n||cur.lives!==l||S.streak!==4||S.skip!==1||cur.g===g)bad.push('Überspringen kaputt')}
    // Parser
    const t=[['1,5',1.5],['3/4',.75],['sqrt(2)',Math.SQRT2],['2√3',2*Math.sqrt(3)],['3pi/4',3*Math.PI/4],['-2',-2],['2^3',8],['40.000',40000],['1.234,5',1234.5],['12,5 %',12.5],['0.5',.5],['-1.500',-1500],['2 500 €',2500]];
    t.forEach(([s,v])=>{if(Math.abs(parseNum(s)-v)>1e-9)bad.push('parse '+s)});
    if(!isNaN(parseNum('alert(1)')))bad.push('parser accepts code');
    return [...new Set(bad)].slice(0,30)});
  // kaputter Speicherstand darf die Seite nicht leer lassen
  const p2=await b.newPage();p2.on('pageerror',e=>errs.push('kaputter Speicher: '+e.message));
  await p2.addInitScript(()=>localStorage.setItem('mq','{kaputt'));await p2.goto('file://'+__dirname+'/index.html');
  await p2.waitForFunction(()=>document.getElementById('app').children.length>0,null,{timeout:5000}).catch(()=>errs.push('kaputter Speicher: Seite bleibt leer'));
  console.log(errs.concat(res).join('\n')||'OK');await b.close();process.exit(errs.length+res.length?1:0)})();
