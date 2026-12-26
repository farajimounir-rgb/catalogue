const C=CFG,P=PRODUCTS,$=id=>document.getElementById(id);
C.marge=20;C.taille=999999;C.remise=0;
const cats=window.CATEGORY_NAMES||{};
let S={},V={};
try{const old=JSON.parse(localStorage.verger||'{}');for(const k in old)if(Logic.lines({[k]:1},P,C).length)Logic.set(S,k,old[k],C)}catch(e){}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=x=>x===null||x===undefined?'Prix sur demande':Number(x).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' MAD';
const photo=(p,cls='photo')=>p.img?'<img class="'+cls+'" loading="lazy" src="'+esc(p.img)+'" alt="'+esc(p.fr)+'">':'<div class="placeholder">Photo bientôt disponible</div>';
const count=()=>Object.values(S).reduce((a,b)=>a+b,0);
$('cat').innerHTML='<option value="">Toutes les catégories</option>'+Object.entries(cats).map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join('');
function render(){
 const q=$('s').value.trim().toLocaleLowerCase(),cat=$('cat').value,sort=$('sort').value;
 let items=P.filter(p=>p.on&&(!cat||p.cat===cat)&&(!q||[p.fr,p.ar,p.id,cats[p.cat]].join(' ').toLocaleLowerCase().includes(q)));
 if(sort==='az')items.sort((a,b)=>a.fr.localeCompare(b.fr,'fr'));
 if(sort==='low')items.sort((a,b)=>Math.min(...a.v.map(v=>Logic.price(v[1],C)??Infinity))-Math.min(...b.v.map(v=>Logic.price(v[1],C)??Infinity)));
 if(sort==='high')items.sort((a,b)=>Math.max(...b.v.map(v=>Logic.price(v[1],C)??-Infinity))-Math.max(...a.v.map(v=>Logic.price(v[1],C)??-Infinity)));
 $('count').textContent=items.length+' produits';
 $('grid').innerHTML=items.map(p=>{
  const i=Math.min(V[p.id]||0,p.v.length-1),v=p.v[i]||['',null],k=p.id+'|'+i,n=S[k]||0;
  const variant=p.v.length>1?'<select class="variant" data-id="'+esc(p.id)+'">'+p.v.map((z,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+esc(z[0]||'Format disponible')+'</option>').join('')+'</select>':'<div class="dispo">'+esc(v[0]||'Format disponible')+'</div>';
  return '<article class="card">'+photo(p)+'<div class="card-body"><div class="cat-label">'+esc(cats[p.cat]||p.cat||'Plantes')+'</div><h3 class="product-name">'+esc(p.fr)+'</h3>'+(p.ar?'<div class="ar">'+esc(p.ar)+'</div>':'')+variant+'<div class="dispo">'+esc(p.dispo||'Disponibilité à confirmer')+'</div><div class="price">'+money(Logic.price(v[1],C))+(p.from?'<small> · à partir de</small>':'')+'</div><button class="add '+(n?'added':'')+'" data-add="'+esc(k)+'" type="button">'+(n?'Dans le panier · '+n+'  +':'Ajouter au panier +')+'</button></div></article>';
 }).join('')||'<div class="empty">Aucun produit trouvé. Essayez un autre nom ou une autre catégorie.</div>';
 updateCart();
 try{localStorage.verger=JSON.stringify(S)}catch(e){}
}
function updateCart(){
 const lines=Logic.lines(S,P,C),t=Logic.totals(lines,C),n=count();
 $('barTotal').textContent=money(t.total);
 $('barCount').textContent=n? n+' article(s) dans votre panier':'Votre panier est vide';
 $('open').textContent=n?'Voir mon panier ('+n+')':'Voir mon panier';
 $('list').innerHTML=lines.map(x=>'<div class="cart-line">'+photo(x.p,'') .replace('class=""','')+'<div><h3>'+esc(x.p.fr)+'</h3>'+(x.p.ar?'<small>'+esc(x.p.ar)+'</small><br>':'')+'<small>'+esc(cats[x.p.cat]||x.p.cat)+' · '+esc(x.size)+'</small><div class="qty"><button data-qty="'+esc(x.k)+'" data-d="-1" type="button">−</button><b>'+x.q+'</b><button data-qty="'+esc(x.k)+'" data-d="1" type="button">+</button><button class="remove" data-remove="'+esc(x.k)+'" type="button">Retirer</button></div></div><div class="line-total">'+money(x.t)+'</div></div>').join('')||'<div class="empty">Votre panier est vide. Ajoutez les plantes qui vous intéressent.</div>';
 $('sum').innerHTML='<div class="totalbox"><div class="totalrow"><span>Nombre d’articles</span><b>'+n+'</b></div><div class="totalrow"><span>Total estimé</span><strong>'+money(t.total)+'</strong></div>'+(t.quote?'<p class="hint">Certains produits sont sur demande et seront chiffrés par notre équipe.</p>':'')+'<p class="hint">Livraison non incluse. Le total définitif sera confirmé sur WhatsApp.</p></div>';
 $('send').disabled=!n;
}
function buildMessage(){
 const lines=Logic.lines(S,P,C),t=Logic.totals(lines,C);
 const out=['*NOUVELLE DEMANDE — PÉPINIÈRE*',''];
 lines.forEach((x,i)=>out.push((i+1)+'. '+x.p.fr+(x.p.ar?' / '+x.p.ar:'')+' | '+(x.size||'Format à confirmer')+' | '+x.q+' × '+money(x.u)+' = '+money(x.t)));
 out.push('','Nombre total : '+count(),'Total estimé : '+money(t.total),'Livraison : à confirmer','','Nom : '+$('nom').value.trim(),'Téléphone : '+$('tel').value.trim(),'Ville : '+$('ville').value.trim(),'Remarque : '+$('note').value.trim(),'','Merci de confirmer la disponibilité et le montant final.');
 return out.join('\n');
}
document.addEventListener('click',e=>{
 const add=e.target.closest('[data-add]');if(add){const k=add.dataset.add;Logic.set(S,k,(S[k]||0)+1,C);render();return}
 const qty=e.target.closest('[data-qty]');if(qty){const k=qty.dataset.qty;Logic.set(S,k,(S[k]||0)+Number(qty.dataset.d),C);render();updateCart();return}
 const remove=e.target.closest('[data-remove]');if(remove){delete S[remove.dataset.remove];render();return}
});
document.addEventListener('change',e=>{if(e.target.dataset.id){V[e.target.dataset.id]=Number(e.target.value);render()}});
$('s').addEventListener('input',render);$('cat').addEventListener('change',render);$('sort').addEventListener('change',render);
$('open').onclick=()=>$('dlg').showModal();$('close').onclick=()=>$('dlg').close();
$('send').onclick=()=>{
 if(!count())return;
 if(!$('nom').value.trim()||!$('tel').value.trim()){if(!$('nom').value.trim())$('nom').focus();else $('tel').focus();return}
 const url='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(buildMessage());
 window.location.href=url;
};
render();