const Logic={
 price:(x,c)=>x>0?x+(c.marge||0):null,
 count:s=>Object.values(s).reduce((a,b)=>a+b,0),
 set(s,k,q,c){const o=this.count(s)-(s[k]||0);q=Math.max(0,Math.min(Math.floor(q)||0,c.taille-o));q?s[k]=q:delete s[k];return s},
 lines(s,P,c){return Object.entries(s).map(([k,q])=>{const[id,i]=k.split('|'),p=P.find(p=>p.id===id&&p.on);if(!p||!p.v[i])return null;const u=this.price(p.v[i][1],c);return{k,p,size:p.v[i][0],q,u,t:u===null?null:u*q}}).filter(Boolean)},
 totals(l,c){const n=l.reduce((a,x)=>a+x.q,0),sub=l.reduce((a,x)=>a+Math.round((x.t||0)*100),0)/100,d=n===c.taille?Math.round(sub*c.remise)/100:0;return{n,sub,d,total:Math.round((sub-d)*100)/100,quote:l.some(x=>x.u===null)}}
};
if(typeof module!='undefined')module.exports=Logic;
