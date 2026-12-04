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
      if(g.fields&&g.fields.some(f=>/[{}\\]/.test(f.l)&&0));
      d.innerHTML=g.q+'<hr>'+g.sol;renderMathInElement(d,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});
      const e=d.querySelector('.katex-error');if(e){bad.push(k+': '+e.title+' | '+e.textContent.slice(0,120));break}
      if(/undefined|NaN/.test(d.textContent))bad.push(k+': undefined/NaN in text '+d.textContent.slice(0,150));}
    // Parser
    const t=[['1,5',1.5],['3/4',.75],['sqrt(2)',Math.SQRT2],['2√3',2*Math.sqrt(3)],['3pi/4',3*Math.PI/4],['-2',-2],['2^3',8]];
    t.forEach(([s,v])=>{if(Math.abs(parseNum(s)-v)>1e-9)bad.push('parse '+s)});
    if(!isNaN(parseNum('alert(1)')))bad.push('parser accepts code');
    return [...new Set(bad)].slice(0,30)});
  console.log(errs.concat(res).join('\n')||'OK');await b.close();process.exit(errs.length+res.length?1:0)})();
