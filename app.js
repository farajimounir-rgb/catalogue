const C=CFG,P=PRODUCTS,$=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S={},V={};try{const o=JSON.parse(localStorage.verger||'{}');for(const k in o)if(Logic.lines({[k]:1},P,C).length)Logic.set(S,k,o[k],C)}catch(e){}
const dh=x=>x===null?'Prix sur demande':x.toLocaleString('fr-FR',{maximumFractionDigits:2})+' MAD';
const qty=k=>`<div class="q"><button data-k="${k}" data-d="-1" ${S[k]?'':'disabled'} aria-label="Moins">−</button><b>${S[k]||0}</b><button data-k="${k}" data-d="1" ${Logic.count(S)<C.taille?'':'disabled'} aria-label="Plus">+</button></div>`;
function draw(){
 const q=$('s').value.trim().toLowerCase(),m=+$('max').value,c=$('cat').value;
 $('grid').innerHTML=P.filter(p=>p.on&&(!c||p.cat===c)&&(p.fr+' '+p.ar).toLowerCase().includes(q)&&(!m||p.v.some(v=>v[1]&&Logic.price(v[1],C)<=m))).map(p=>{const i=V[p.id]||0,k=p.id+'|'+i;
 return`<div class="card"><img loading="lazy" src="${p.img}" alt="${esc(p.fr)}"><b>${esc(p.fr)}</b><div class="ar">${esc(p.ar)}</div><select data-id="${p.id}">${p.v.map((v,j)=>`<option value="${j}" ${j==i?'selected':''}>${esc(v[0]||'Taille unique')}</option>`).join('')}</select><small>${esc(p.dispo||'Disponibilité à confirmer')}</small><div class="p">${dh(Logic.price(p.v[i][1],C))}</div>${qty(k)}</div>`}).join('')||'<p>Aucun arbre trouvé.</p>';
 const l=Logic.lines(S,P,C),t=Logic.totals(l,C),r=C.taille-t.n;
 $('msg').innerHTML=`<b>${t.n}/${C.taille} · ${dh(t.total)}</b><progress value="${t.n}" max="${C.taille}"></progress>${r?`Ajoutez encore ${r} arbres pour débloquer votre offre spéciale.`:'Félicitations ! Votre collection de 30 arbres est complète.'}`;
 $('list').innerHTML=l.map(x=>`<div class="row"><img src="${x.p.img}" alt=""><div><b>${esc(x.p.fr)}</b><div class="ar">${esc(x.p.ar)}</div>${esc(x.size)}<br>${dh(x.u)} × ${x.q} = <b>${dh(x.t)}</b>${qty(x.k)}<button data-k="${x.k}" data-d="x">Retirer</button></div></div>`).join('')||'<p>Sélection vide.</p>';
 $('sum').innerHTML=[['Arbres',t.n+' (reste '+r+')'],['Total au détail',dh(t.sub)],['Remise collection',dh(t.d)],['Total estimé',dh(t.total)]].map(a=>`<p class="tot"><span>${a[0]}</span><b>${a[1]}</b></p>`).join('')+(C.remise?'':'<p><small>Tarif spécial sur votre sélection — confirmation après vérification.</small></p>')+(t.quote?'<p><small>Les arbres « sur demande » ne sont pas inclus dans le total.</small></p>':'')+'<p><small>Livraison non incluse, calculée selon la destination.</small></p>';
 $('send').disabled=!!r;$('send').textContent=r?`Encore ${r} arbres à choisir`:'Commander via WhatsApp';
 try{localStorage.verger=JSON.stringify(S)}catch(e){}
}
function message(){const l=Logic.lines(S,P,C),t=Logic.totals(l,C);return['*COLLECTION 30 ARBRES*',...l.map((x,i)=>`${i+1}. ${x.p.fr} (${x.size||'unique'}) : ${x.q} × ${dh(x.u)}${x.t===null?'':' = '+dh(x.t)}`),`Arbres : ${t.n}`,`Sous-total : ${dh(t.sub)}`,`Remise : ${dh(t.d)}`,`*Total estimé : ${dh(t.total)}* (hors livraison)`,`Nom : ${$('nom').value}`,`Tél : ${$('tel').value}`,`Lieu : ${$('ville').value}`,$('note').value,'À confirmer après vérification de la disponibilité.'].join('\n')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,d=b.dataset.d;Logic.set(S,k,d==='x'?0:(S[k]||0)+ +d,C);draw()});
document.addEventListener('change',e=>{const id=e.target.dataset.id;if(id){V[id]=+e.target.value;draw()}});
['s','cat','max'].forEach(i=>$(i).oninput=draw);$('open').onclick=()=>$('dlg').showModal();$('close').onclick=()=>$('dlg').close();
$('reset').onclick=()=>{if($('reset').dataset.ok){S={};delete $('reset').dataset.ok;$('reset').textContent='Nouvelle sélection';draw()}else{$('reset').dataset.ok=1;$('reset').textContent='Confirmer : tout effacer'}};
$('send').onclick=()=>{if(!$('nom').value.trim()||!$('tel').value.trim()){$('nom').focus();$('send').textContent='Ajoutez nom et téléphone';return}location.href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(message())};
draw();
