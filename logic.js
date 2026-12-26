const Logic={
 price:(x,c)=>x!==null&&x!==undefined&&Number(x)>0?Math.round((Number(x)+(Number(c.marge)||0))*100)/100:null,
 count:s=>Object.values(s).reduce((a,b)=>a+b,0),
 set(s,k,q,c){const o=this.count(s)-(s[k]||0);q=Math.max(0,Math.min(Math.floor(Number(q)||0),Math.max(0,c.taille-o)));q?s[k]=q:delete s[k];return s},
 lines(s,P,c){return Object.entries(s).map(([k,q])=>{const[id,i]=k.split('|'),p=P.find(p=>p.id===id&&p.on);if(!p||!p.v[i])return null;const u=this.price(p.v[i][1],c);return{k,p,size:p.v[i][0],q,u,t:u===null?null:Math.round(u*q*100)/100}}).filter(Boolean)},
 totals(l,c){const n=l.reduce((a,x)=>a+x.q,0),sub=Math.round(l.reduce((a,x)=>a+Math.round((x.t||0)*100),0))/100,d=n===c.taille?Math.round(sub*(c.remise||0))/100:0;return{n,sub,d,total:Math.round((sub-d)*100)/100,quote:l.some(x=>x.u===null)}}
};
if(typeof module!=='undefined')module.exports=Logic;