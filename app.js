const C=CFG,P=PRODUCTS,$=id=>document.getElementById(id);
C.marge=20;C.taille=999999;C.remise=0;
const cats={fruitiers:"Arbres fruitiers",agrumes:"Agrumes",fleurs:"Fleurs & plantes fleuries",jardin:"Jardin & haies"};
const subs={fruitiers:"Les grands classiques pour composer votre verger.",agrumes:"Les agrumes appréciés pour le jardin et la terrasse.",fleurs:"Des fleurs colorées pour balcons, patios et jardins.",jardin:"Des plantes utiles pour structurer et embellir vos espaces.",packs:"Des compositions de départ que vous pouvez modifier librement."};
const packs=[
{id:"verger",name:"Pack Verger familial",desc:"Une base équilibrée pour démarrer un petit verger.",items:["pommier-malus-domestica","pecher-prunus-persica","prunier-prunus-domestica","figuier-ficus-carica","grenadier-punica-granatum"]},
{id:"agrumes",name:"Pack Agrumes maison",desc:"Une petite collection d’agrumes pour la maison ou le jardin.",items:["citronnier-beldi","oranger-citrus-sinensis","clementinier-citrus-clementina","mandarinier-pixie"]},
{id:"fleuri",name:"Pack Jardin fleuri",desc:"Une sélection de fleurs et de couleurs pour vos pots et massifs.",items:["geranium-zonal","geranium-lierre","rosier","bougainvillier-vanne","lantana"]},
{id:"jardin",name:"Pack Jardin facile",desc:"Une base de plantes pour donner du volume et du parfum au jardin.",items:["hibiscus","jasmin-sambac-jasmin-darabie","duranta","romarin-rosmarinus","lavande"]}
];
const arabic={};
const state={tab:"fruitiers",cart:{}};
try{const old=JSON.parse(localStorage.pepiniereCart||"{}");for(const[k,v]of Object.entries(old))if(P.some(p=>p.id===k))state.cart[k]=v}catch(e){}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const photo=p=>p.img?'<img class="photo" loading="lazy" src="'+p.img+'" alt="'+esc(p.fr)+'">':'<div class="placeholder">Photo illustrative</div>';
const count=()=>Object.values(state.cart).reduce((a,b)=>a+b,0);
function add(id,n=1){const p=P.find(x=>x.id===id);if(!p)return;state.cart[id]=Math.max(0,(state.cart[id]||0)+n);if(!state.cart[id])delete state.cart[id];save();render();updateCart()}
function save(){try{localStorage.pepiniereCart=JSON.stringify(state.cart)}catch(e){}}
function render(){
 document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===state.tab));
 const isPacks=state.tab==="packs";$("grid").style.display=isPacks?"none":"grid";$("packs").style.display=isPacks?"grid":"none";
 $("heading").textContent=isPacks?"Packs personnalisables":cats[state.tab];$("subheading").textContent=subs[state.tab];
 if(isPacks){$("counter").textContent=packs.length+" compositions";$("packs").innerHTML=packs.map(pk=>'<article class="pack"><div class="kind">COMPOSITION DE DÉPART</div><h3>'+esc(pk.name)+'</h3><p>'+esc(pk.desc)+'</p><ul>'+pk.items.map(id=>{const p=P.find(x=>x.id===id);return p?'<li>'+esc(p.fr)+' — '+esc(p.ar)+'</li>':''}).join('')+'</ul><button data-pack="'+pk.id+'">Ajouter le pack · modifier ensuite</button></article>').join("");return}
 const q=$("search").value.trim().toLocaleLowerCase();
 const items=P.filter(p=>p.cat===state.tab&&(!q||[p.fr,p.ar,p.id].join(" ").toLocaleLowerCase().includes(q)));
 $("counter").textContent=items.length+" références";
 $("grid").innerHTML=items.map(p=>'<article class="card">'+photo(p)+(p.featured?'<span class="tag">Très demandé</span>':'')+'<div class="body"><div class="kind">'+esc(cats[p.cat])+'</div><h3 class="name">'+esc(p.fr)+'</h3><div class="arabic">'+esc(p.ar)+'</div><div class="price">Prix sur demande · WhatsApp</div><div class="avail">Disponibilité à confirmer</div><button class="add '+(state.cart[p.id]?"added":"")+'" data-add="'+p.id+'">'+(state.cart[p.id]?"Ajouté · "+state.cart[p.id]+"  +":"Ajouter à ma sélection +")+'</button></div></article>').join("")||'<div class="empty">Aucun produit trouvé dans cette catégorie.</div>';
}
function updateCart(){
 const entries=Object.entries(state.cart).filter(([id,q])=>q>0).map(([id,q])=>({p:P.find(p=>p.id===id),q})).filter(x=>x.p);
 $("total").textContent=entries.length?"Prix à confirmer":"Panier vide";
 $("count").textContent=count()?count()+" plante(s) sélectionnée(s)":"Ajoutez vos plantes préférées";
 $("open").textContent=count()?"Mon panier ("+count()+")":"Mon panier";
 $("lines").innerHTML=entries.map(({p,q})=>'<div class="line"><div><h3>'+esc(p.fr)+'</h3><small>'+esc(p.ar)+'</small><div class="qty"><button data-qty="'+p.id+'" data-d="-1">−</button><b>'+q+'</b><button data-qty="'+p.id+'" data-d="1">+</button><button class="remove" data-remove="'+p.id+'">Retirer</button></div></div><strong>Sur devis</strong></div>').join("")||'<div class="empty">Votre sélection est vide.</div>';
 $("estimate").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><span>Nombre de plantes</span><b>'+count()+'</b></div><div style="display:flex;justify-content:space-between;gap:10px;margin-top:6px"><span>Total</span><strong>À confirmer sur WhatsApp</strong></div>';
 $("send").disabled=!count();
}
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-tab]");if(t){state.tab=t.dataset.tab;render();return}
 const a=e.target.closest("[data-add]");if(a){add(a.dataset.add);return}
 const q=e.target.closest("[data-qty]");if(q){add(q.dataset.qty,Number(q.dataset.d));return}
 const rm=e.target.closest("[data-remove]");if(rm){delete state.cart[rm.dataset.remove];save();render();updateCart();return}
 const pk=e.target.closest("[data-pack]");if(pk){const pack=packs.find(x=>x.id===pk.dataset.pack);pack?.items.forEach(id=>add(id,1));state.tab="fruitiers";render();return}
});
$("search").addEventListener("input",()=>{if(state.tab==="packs")state.tab="fruitiers";render()});
$("open").onclick=()=>$("dlg").showModal();$("close").onclick=()=>$("dlg").close();
$("send").onclick=()=>{
 if(!count())return;
 if(!$("name").value.trim()){$("name").focus();return}
 if(!$("phone").value.trim()){$("phone").focus();return}
 const lines=Object.entries(state.cart).filter(([id,q])=>q>0).map(([id,q])=>{const p=P.find(x=>x.id===id);return p?'- '+p.fr+' / '+p.ar+' : '+q+' unité(s)':''}).filter(Boolean);
 const msg=['*DEMANDE DE DISPONIBILITÉ — PÉPINIÈRE*','',...lines,'','Nombre total : '+count(),'Nom : '+$("name").value.trim(),'Téléphone : '+$("phone").value.trim(),'Ville : '+$("city").value.trim(),'Remarque : '+$("noteText").value.trim(),'','Merci de confirmer le stock, le format et le prix.'].join("\n");
 window.location.href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(msg);
};
render();updateCart();