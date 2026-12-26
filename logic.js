const Logic={
 price:(x,c)=>x!==null&&x!==undefined&&Number(x)>0?Math.round((Number(x)+(Number(c.marge)||0))*100)/100:null,
 count:s=>Object.values(s).reduce((a,b)=>a+b,0),
 set(s,k,q,c){const o=this.count(s)-(s[k]||0);q=Math.max(0,Math.min(Math.floor(Number(q)||0),Math.max(0,c.taille-o)));q?s[k]=q:delete s[k];return s},
 lines(s,P,c){return Object.entries(s).map(([id,q])=>{const p=P.find(p=>p.id===id&&p.on);if(!p)return null;return{k:id,p,size:"Format à confirmer",q,u:null,t:null}}).filter(Boolean)},
 totals(l,c){const n=l.reduce((a,x)=>a+x.q,0);return{n,sub:null,d:0,total:null,quote:true}}
};
if(typeof module!=="undefined")module.exports=Logic;