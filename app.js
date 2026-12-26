const C=CFG,P=PRODUCTS,$=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cats=window.CATEGORY_NAMES||{};
let S={},V={};
try{const o=JSON.parse(localStorage.verger||'{}');for(const k in o)if(Logic.lines({[k]:1},P,C).length)Logic.set(S,k,o[k],C)}catch(e){}
const dh=x=>x===null||x===undefined?'Prix sur demande':Number(x).toLocaleString('fr-FR',{maximumFractionDigits:2})+' MAD';
const qty=k=>`<div class="q"><button data-k="${esc(k)}" data-d="-1" ${S[k]?'':'disabled'} aria-label="Moins">−</button><b>${S[k]||0}</b><button data-k="${esc(k)}" data-d="1" ${Logic.count(S)<C.taille?'':'disabled'} aria-label="Plus">+</button></div>`;
$('cat').innerHTML='<option value="">Toutes les catégories</option>'+[...new Set(P.map(p=>p.cat))].sort((a,b)=>(cats[a]||a).localeCompare(cats[b]||b,'fr')).map(c=>`<option value="${esc(c)}">${esc(cats[c]||c)}</option>`).join('');
function draw(){
 const q=$('s').value.trim().toLocaleLowerCase(),m=Number($('max').value)||0,c=$('cat').value;
 const shown=P.filter(p=>p.on&&(!c||p.cat===c)&&(`${p.fr} ${p.ar||''} ${p.id}`).toLocaleLowerCase().includes(q)&&(!m||p.v.some(v=>v[1]!==null&&Logic.price(v[1],C)<=m)));
 $('grid').innerHTML=shown.map(p=>{
  const i=Math.min(V[p.id]||0,p.v.length-1),k=p.id+'|'+i,v=p.v[i]||['',null];
  const photo=p.img?`<img loading="lazy" src="${esc(p.img)}" alt="${esc(p.fr)}">`:'<div class="placeholder">Photo non disponible</div>';
  const format=p.v.length>1?`<select data-id="${esc(p.id)}">${p.v.map((z,j)=>`<option value="${j}" ${j===i?'selected':''}>${esc(z[0]||'Format disponible')}</option>`).join('')}</select>`:`<small class="variant-label">${esc(v[0]||'Format disponible')}</small>`;
  return `<article class="card">${photo}<b>${esc(p.fr)}</b>${p.ar?`<div class="ar">${esc(p.ar)}</div>`:''}<small class="category-label">${esc(cats[p.cat]||p.cat)}</small>${format}<small>${esc(p.dispo||'Disponibilité à confirmer')}</small><div class="p">${p.from&&v[1]!==null?'À partir de ':''}${dh(Logic.price(v[1],C))}</div>${qty(k)}</article>`;
 }).join('')||'<p class="empty">Aucun produit trouvé.</p>';
 const l=Logic.lines(S,P,C),t=Logic.totals(l,C),r=C.taille-t.n;
 $('msg').innerHTML=`<b>${t.n}/${C.taille} · ${dh(t.total)}</b><progress value="${t.n}" max="${C.taille}"></progress>${r?`Ajoutez encore ${r} produits pour compléter votre sélection.`:'Votre sélection de 30 produits est complète.'}`;
 $('list').innerHTML=l.map(x=>`<div class="row">${x.p.img?`<img src="${esc(x.p.img)}" alt="">`:'<div class="mini-placeholder">—</div>'}<div><b>${esc(x.p.fr)}</b>${x.p.ar?`<div class="ar">${esc(x.p.ar)}</div>`:''}<small>${esc(cats[x.p.cat]||x.p.cat)}</small><br>${esc(x.size)}<br>${dh(x.u)} × ${x.q} = <b>${dh(x.t)}</b>${qty(x.k)}<button data-k="${esc(x.k)}" data-d="x">Retirer</button></div></div>`).join('')||'<p>Sélection vide.</p>';
 $('sum').innerHTML=[['Produits sélectionnés',t.n+' (reste '+r+')'],['Total au détail',dh(t.sub)],['Remise collection',dh(t.d)],['Total estimé',dh(t.total)]].map(a=>`<p class="tot"><span>${a[0]}</span><b>${a[1]}</b></p>`).join('')+(C.remise?'':'<p><small>Tarif spécial à confirmer après vérification de votre sélection.</small></p>')+(t.quote?'<p><small>Les produits « sur demande » ne sont pas inclus dans le total.</small></p>':'')+'<p><small>Livraison non incluse, calculée selon la destination.</small></p>';
 $('send').disabled=!!r;$('send').textContent=r?`Encore ${r} produits à choisir`:'Envoyer ma sélection via WhatsApp';
 try{localStorage.verger=JSON.stringify(S)}catch(e){}
}
function message(){
 const l=Logic.lines(S,P,C),t=Logic.totals(l,C);
 return['*SÉLECTION MYJARDIN — 30 PRODUITS*',...l.map((x,i)=>`${i+1}. ${x.p.fr}${x.p.ar?' / '+x.p.ar:''} — ${x.size||'format disponible'} : ${x.q} × ${dh(x.u)}${x.t===null?'':' = '+dh(x.t)}`),`Produits : ${t.n}`,`Sous-total : ${dh(t.sub)}`,`Remise : ${dh(t.d)}`,`*Total estimé : ${dh(t.total)}* (hors livraison)`,`Nom : ${$('nom').value}`,`Tél : ${$('tel').value}`,`Lieu : ${$('ville').value}`,$('note').value,'Sélection à confirmer après vérification de la disponibilité et du devis final.'].join('\\n');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,d=b.dataset.d;Logic.set(S,k,d==='x'?0:(S[k]||0)+ +d,C);draw()});
document.addEventListener('change',e=>{const id=e.target.dataset.id;if(id){V[id]=+e.target.value;draw()}});
['s','cat','max'].forEach(i=>$(i).oninput=draw);
$('open').onclick=()=>$('dlg').showModal();$('close').onclick=()=>$('dlg').close();
$('reset').onclick=()=>{if($('reset').dataset.ok){S={};delete $('reset').dataset.ok;$('reset').textContent='Nouvelle sélection';draw()}else{$('reset').dataset.ok=1;$('reset').textContent='Confirmer : tout effacer'}};
$('send').onclick=()=>{if(!$('nom').value.trim()||!$('tel').value.trim()){$('nom').focus();$('send').textContent='Ajoutez nom et téléphone';return}location.href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(message())};
draw();
