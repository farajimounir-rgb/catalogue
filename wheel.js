(() => {
  const $ = id => document.getElementById(id);
  const packs = {
    coast:{names:{ar:"باقة الساحل والحمضيات",fr:"Verger côtier & agrumes",en:"Coastal citrus orchard"},desc:{ar:"مزيج متوازن من الحمضيات والأشجار المثمرة المناسبة للأجواء الساحلية المعتدلة.",fr:"Un mélange d’agrumes et de fruitiers adapté aux jardins côtiers doux.",en:"A balanced citrus and fruit-tree mix for mild coastal gardens."},items:[["citronnier-beldi",4],["oranger-valencia",3],["clementinier-nova",2],["figuier-ficus-carica",4],["grenadier-punica-granatum",4],["olivier-haouzia-picholine-marocain",4],["caroubier-ceratonia-siliqua",3],["neflier-eriobotrya-japonica",2],["amandier-prunus-dulcis",2],["pecher-prunus-persica",2]]},
    family:{names:{ar:"باقة البستان العائلي",fr:"Verger familial varié",en:"Family orchard mix"},desc:{ar:"تنوع فاكهة موسمية مع أشجار معروفة وسهلة الإدماج في البستان.",fr:"Une sélection variée de fruitiers classiques pour un verger familial.",en:"A varied selection of familiar fruit trees for a family orchard."},items:[["citronnier-beldi",2],["oranger-valencia",2],["figuier-ficus-carica",4],["grenadier-punica-granatum",4],["olivier-haouzia-picholine-marocain",3],["amandier-prunus-dulcis",3],["abricotier-prunus-armeniaca",3],["pecher-prunus-persica",3],["prunier-prunus-domestica",2],["cognassier-cydonia-oblonga",2],["jujubier-ziziphus",2]]},
    dry:{names:{ar:"باقة المتوسط قليلة السقي",fr:"Verger méditerranéen sobre en eau",en:"Water-wise Mediterranean orchard"},desc:{ar:"اختيار يركز على الزيتون والتين والرمان واللوز والخروب والسدر. السقي ضروري خلال مرحلة التأسيس.",fr:"Une sélection axée sur l’olivier, le figuier, le grenadier, l’amandier, le caroubier et le jujubier. Arrosage nécessaire à l’installation.",en:"A mix focused on olive, fig, pomegranate, almond, carob and jujube. Establishment watering is still required."},items:[["olivier-haouzia-picholine-marocain",8],["figuier-ficus-carica",5],["grenadier-punica-granatum",5],["amandier-prunus-dulcis",4],["caroubier-ceratonia-siliqua",3],["jujubier-ziziphus",3],["cognassier-cydonia-oblonga",2]]}
  };
  const labels = {
    ar:{title:"عجلة باقة 30 شجرة",sub:"دُر العجلة واكتشف تشكيلة من 30 شجرة. يمكنك تعديل الكميات قبل الطلب.",spin:"دُر العجلة",spinning:"العجلة كتدور…",result:"الباقة اللي خرجات ليك",trees:"شجرة",add:"أضف الباقة للسلة",added:"تضافت الباقة للسلة",exact:"خاص الباقة تبقى فيها 30 شجرة بالضبط.",notice:"الثمن تقديري حسب الأثمان المسجلة في الكاتالوغ، والتوفر والحجم النهائي خاصهم التأكيد قبل الطلب.",error:"تعذر تكوين الباقة. راجع المنتجات المختارة.",total:"المجموع التقديري",sideTitle:"بستانك من 30 شجرة",sideText:"العجلة كتقترح تشكيلة من الأصناف الموجودة فالكاتالوغ. تقدر تبدل الكميات حسب الأرض والميزانية والتوفر.",feature1:"30 شجرة بالضبط في كل باقة.",feature2:"أصناف معروفة لتسهيل التوريد.",feature3:"الثمن كيتحسب تلقائياً حسب ثمن البيع المسجل.",coast:"الساحل والحمضيات",family:"البستان العائلي",dry:"المتوسطي"},
    fr:{title:"La roue des 30 arbres",sub:"Faites tourner la roue pour découvrir une sélection de 30 arbres. Vous pouvez ajuster les quantités avant commande.",spin:"Faire tourner",spinning:"La roue tourne…",result:"Votre pack sélectionné",trees:"arbres",add:"Ajouter le pack au panier",added:"Pack ajouté au panier",exact:"Le pack doit contenir exactement 30 arbres.",notice:"Total indicatif calculé avec les prix du catalogue. Le stock, les formats et le prix final restent à confirmer.",error:"Impossible de composer ce pack. Vérifiez les produits sélectionnés.",total:"Total indicatif",sideTitle:"Un verger de 30 arbres, simplement",sideText:"La roue propose une composition à partir des variétés déjà présentes au catalogue. Ajustez les quantités selon votre terrain, votre budget et la disponibilité.",feature1:"30 arbres exactement dans chaque pack.",feature2:"Des variétés courantes pour faciliter l’approvisionnement.",feature3:"Total calculé automatiquement avec le prix de vente enregistré.",coast:"Côte & agrumes",family:"Verger familial",dry:"Méditerranéen"},
    en:{title:"The 30-tree wheel",sub:"Spin to discover a curated 30-tree selection. You can adjust quantities before ordering.",spin:"Spin the wheel",spinning:"Spinning…",result:"Your selected pack",trees:"trees",add:"Add pack to basket",added:"Pack added to basket",exact:"The pack must contain exactly 30 trees.",notice:"Indicative total based on catalogue prices. Stock, sizes and final price must be confirmed.",error:"Could not build this pack. Please review the selected products.",total:"Estimated total",sideTitle:"A 30-tree orchard, made simple",sideText:"The wheel suggests a mix from varieties already in the catalogue. Adjust quantities to suit your land, budget and availability.",feature1:"Exactly 30 trees in every pack.",feature2:"Common varieties chosen for easier sourcing.",feature3:"Total calculated from the recorded selling prices.",coast:"Coastal citrus",family:"Family orchard",dry:"Mediterranean"}
  };
  let lang="fr",rotation=0,busy=false,current=null;
  const getLang=()=>{try{return localStorage.getItem("pepiniere-language")||"fr"}catch(e){return "fr"}};
  const text=()=>labels[lang]||labels.fr;
  const money=n=>new Intl.NumberFormat("fr-MA",{maximumFractionDigits:2}).format(n)+" MAD";
  function product(id){return (window.PRODUCTS||[]).find(p=>p.id===id&&p.visible!==false)}
  function variant(p){return (p.variants||[]).filter(v=>Number(v.salePrice)>0).sort((a,b)=>a.salePrice-b.salePrice)[0]||null}
  function renderLabels(){
    lang=getLang();const t=text();
    $("wheelTitle").textContent=t.title;$("wheelSub").textContent=t.sub;$("wheelSpin").textContent=t.spin;$("wheelNotice").textContent=t.notice;$("wheelTotalLabel").textContent=t.total;
    $("wheelLegend1").textContent=t.coast;$("wheelLegend2").textContent=t.family;$("wheelLegend3").textContent=t.dry; $("wheelSideTitle").textContent=t.sideTitle; $("wheelSideText").textContent=t.sideText; $("wheelFeature1").textContent=t.feature1; $("wheelFeature2").textContent=t.feature2; $("wheelFeature3").textContent=t.feature3;
    if(current)renderResult(current);
  }
  function build(key){
    const pack=packs[key],rows=[];let count=0,total=0;
    for(const [id,qty] of pack.items){const p=product(id),v=p&&variant(p);if(!p||!v)continue;count+=qty;total+=Number(v.salePrice)*qty;rows.push({id,qty,p,v,subtotal:Number(v.salePrice)*qty})}
    if(count!==30||rows.length!==pack.items.length)return null;
    return {key,pack,rows,count,total};
  }
  function renderResult(data){
    const t=text();data.count=data.rows.reduce((n,x)=>n+x.qty,0);data.rows.forEach(x=>x.subtotal=x.qty*Number(x.v.salePrice));data.total=data.rows.reduce((n,x)=>n+x.subtotal,0);
    $("wheelResultTitle").textContent=data.pack.names[lang]||data.pack.names.fr;
    $("wheelResultDesc").textContent=data.pack.desc[lang]||data.pack.desc.fr;
    $("wheelRows").innerHTML=data.rows.map(x=>'<div class="wheel-row"><span><b>'+((lang==="ar"&&x.p.ar)?x.p.ar:x.p.fr)+'</b><small>'+x.v.label+'</small></span><span class="wheel-qty"><button type="button" data-wheel-adjust="'+x.id+'" data-delta="-1" aria-label="−">−</button><strong>'+x.qty+'</strong><button type="button" data-wheel-adjust="'+x.id+'" data-delta="1" aria-label="+">+</button></span><em>'+money(x.subtotal)+'</em></div>').join("");
    $("wheelCount").textContent=data.count+" "+t.trees;$("wheelTotal").textContent=money(data.total);
    $("wheelAdd").disabled=data.count!==30;$("wheelAdd").title=data.count===30?"":t.exact;$("wheelResult").hidden=false;$("wheelSpin").textContent=t.spin;$("wheelAdd").textContent=t.add;
  }
  function spin(){
    if(busy)return;const t=text(),face=$("wheelFace");busy=true;$("wheelSpin").disabled=true;$("wheelSpin").textContent=t.spinning;$("wheelResult").hidden=true;
    const sector=Math.floor(Math.random()*6),key=["coast","family","dry"][sector%3],currentMod=((rotation%360)+360)%360,center=sector*60+30,extra=(360-center-currentMod+720)%360;
    rotation+=360*7+extra;face.style.transform="rotate("+rotation+"deg)";
    window.setTimeout(()=>{current=build(key);busy=false;$("wheelSpin").disabled=false;if(!current){$("wheelResultTitle").textContent=t.error;$("wheelResult").hidden=false;return}renderResult(current)},4300);
  }
  $("wheelSpin").addEventListener("click",spin);
  $("wheelRows").addEventListener("click",e=>{
    const b=e.target.closest("[data-wheel-adjust]");if(!b||!current)return;
    const row=current.rows.find(x=>x.id===b.dataset.wheelAdjust);if(!row)return;
    const d=Number(b.dataset.delta);if(d<0&&row.qty<=0)return;if(d>0&&current.count>=30)return;
    row.qty+=d;current.count+=d;current.total+=d*Number(row.v.salePrice);renderResult(current);
  });
  $("wheelAdd").addEventListener("click",()=>{
    if(!current||current.count!==30)return;
    const items=current.rows.filter(x=>x.qty>0).map(x=>({id:x.id,variantId:x.v.id,qty:x.qty}));
    document.dispatchEvent(new CustomEvent("pepiniere:add-pack",{detail:items}));$("wheelAdd").textContent=text().added;
  });
  document.addEventListener("pepiniere:language",e=>{lang=e.detail||getLang();renderLabels()});
  renderLabels();
})();