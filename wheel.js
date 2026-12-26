(() => {
  const $ = id => document.getElementById(id);
  const packs = {
    coast: {
      names:{ar:"باقة الساحل والحمضيات",fr:"Verger côtier & agrumes",en:"Coastal citrus orchard"},
      desc:{ar:"مزيج متوازن من الحمضيات والأشجار المثمرة المناسبة للأجواء الساحلية المعتدلة.",fr:"Un mélange d’agrumes et de fruitiers adapté aux jardins côtiers doux.",en:"A balanced citrus and fruit-tree mix for mild coastal gardens."},
      items:[["citronnier-beldi",4],["oranger-valencia",3],["clementinier-nova",2],["figuier-ficus-carica",4],["grenadier-punica-granatum",4],["olivier-haouzia-picholine-marocain",4],["caroubier-ceratonia-siliqua",3],["neflier-eriobotrya-japonica",2],["amandier-prunus-dulcis",2],["pecher-prunus-persica",2]]
    },
    family: {
      names:{ar:"باقة البستان العائلي",fr:"Verger familial varié",en:"Family orchard mix"},
      desc:{ar:"تنوع فاكهة موسمية مع أشجار معروفة وسهلة الإدماج في البستان.",fr:"Une sélection variée de fruitiers classiques pour un verger familial.",en:"A varied selection of familiar fruit trees for a family orchard."},
      items:[["citronnier-beldi",2],["oranger-valencia",2],["figuier-ficus-carica",4],["grenadier-punica-granatum",4],["olivier-haouzia-picholine-marocain",3],["amandier-prunus-dulcis",3],["abricotier-prunus-armeniaca",3],["pecher-prunus-persica",3],["prunier-prunus-domestica",2],["cognassier-cydonia-oblonga",2],["jujubier-ziziphus",2]]
    },
    dry: {
      names:{ar:"باقة المتوسط قليلة السقي",fr:"Verger méditerranéen sobre en eau",en:"Water-wise Mediterranean orchard"},
      desc:{ar:"اختيار يركز على الزيتون والتين والرمان واللوز والخروب والسدر، مع ضرورة السقي خلال التأسيس.",fr:"Une sélection axée sur l’olivier, le figuier, le grenadier, l’amandier, le caroubier et le jujubier. Arrosage nécessaire à l’installation.",en:"A mix focused on olive, fig, pomegranate, almond, carob and jujube. Establishment watering is still required."},
      items:[["olivier-haouzia-picholine-marocain",8],["figuier-ficus-carica",5],["grenadier-punica-granatum",5],["amandier-prunus-dulcis",4],["caroubier-ceratonia-siliqua",3],["jujubier-ziziphus",3],["cognassier-cydonia-oblonga",2]]
    }
  };
  const labels = {
    ar:{title:"عجلة باقة 30 شجرة",sub:"دُر العجلة واكتشف تشكيلة من 30 شجرة. كل باقة قابلة للتعديل قبل الطلب.",spin:"دُر العجلة",spinning:"العجلة كتدور…",result:"الباقة اللي خرجات ليك",trees:"شجرة",add:"أضف الباقة للسلة",added:"تضافت الباقة للسلة",notice:"الثمن تقديري حسب الأثمان المسجلة في الكاتالوغ، والتوفر والحجم النهائي خاصهم التأكيد قبل الطلب.",error:"تعذر تكوين الباقة. راجع المنتجات المختارة.",change:"يمكنك تعديل الأنواع والكميات قبل تأكيد الطلب.",total:"المجموع التقديري"},
    fr:{title:"La roue des 30 arbres",sub:"Faites tourner la roue pour découvrir une sélection de 30 arbres. Chaque pack reste modifiable avant commande.",spin:"Faire tourner",spinning:"La roue tourne…",result:"Votre pack sélectionné",trees:"arbres",add:"Ajouter le pack au panier",added:"Pack ajouté au panier",notice:"Total indicatif calculé avec les prix du catalogue. Le stock, les formats et le prix final restent à confirmer.",error:"Impossible de composer ce pack. Vérifiez les produits sélectionnés.",change:"Vous pouvez modifier les variétés et quantités avant de confirmer.",total:"Total indicatif"},
    en:{title:"The 30-tree wheel",sub:"Spin to discover a curated 30-tree selection. Every pack can be adjusted before ordering.",spin:"Spin the wheel",spinning:"Spinning…",result:"Your selected pack",trees:"trees",add:"Add pack to basket",added:"Pack added to basket",notice:"Indicative total based on catalogue prices. Stock, sizes and final price must be confirmed.",error:"Could not build this pack. Please review the selected products.",change:"You can adjust varieties and quantities before confirming.",total:"Estimated total"}
  };
  let lang="fr", rotation=0, busy=false, current=null;
  const getLang=()=>{try{return localStorage.getItem("pepiniere-language")||"fr"}catch(e){return "fr"}};
  const text=()=>labels[lang]||labels.fr;
  const money=n=>new Intl.NumberFormat("fr-MA",{maximumFractionDigits:2}).format(n)+" MAD";
  function product(id){return (window.PRODUCTS||[]).find(p=>p.id===id&&p.visible!==false)}
  function variant(p){return (p.variants||[]).filter(v=>Number(v.salePrice)>0).sort((a,b)=>a.salePrice-b.salePrice)[0]||null}
  function renderLabels(){
    lang=getLang(); const t=text();
    $("wheelTitle").textContent=t.title; $("wheelSub").textContent=t.sub; $("wheelSpin").textContent=t.spin;
    $("wheelNotice").textContent=t.notice;
    document.querySelectorAll(".wheel-label").forEach((el,i)=>el.textContent=(i%3===0?"30":i%3===1?"30":"30"));
    if(current) renderResult(current);
  }
  function build(key){
    const pack=packs[key], rows=[]; let count=0,total=0;
    for(const [id,qty] of pack.items){
      const p=product(id),v=p&&variant(p);
      if(!p||!v) continue;
      count+=qty; total+=Number(v.salePrice)*qty;
      rows.push({id,qty,p,v,subtotal:Number(v.salePrice)*qty});
    }
    if(count!==30||rows.length!==pack.items.length) return null;
    return {key,pack,rows,count,total};
  }
  function renderResult(data){
    const t=text(),name=data.pack.names[lang]||data.pack.names.fr;
    $("wheelResultTitle").textContent=name;
    $("wheelResultDesc").textContent=data.pack.desc[lang]||data.pack.desc.fr;
    $("wheelRows").innerHTML=data.rows.map(x=>'<div class="wheel-row"><span><b>'+((lang==="ar"&&x.p.ar)?x.p.ar:x.p.fr)+'</b><small>'+x.v.label+'</small></span><strong>× '+x.qty+'</strong><em>'+money(x.subtotal)+'</em></div>').join("");
    $("wheelCount").textContent=data.count+" "+t.trees;
    $("wheelTotal").textContent=money(data.total);
    $("wheelResult").hidden=false;
    $("wheelSpin").textContent=t.spin;
    $("wheelAdd").textContent=t.add;
  }
  function spin(){
    if(busy)return;
    const t=text(),face=$("wheelFace"); busy=true; $("wheelSpin").disabled=true; $("wheelSpin").textContent=t.spinning;
    $("wheelResult").hidden=true;
    const sector=Math.floor(Math.random()*6), packKey=["coast","family","dry"][sector%3];
    const currentMod=((rotation%360)+360)%360, center=sector*60+30;
    const extra=(360-center-currentMod+720)%360;
    rotation+=360*7+extra;
    face.style.transform="rotate("+rotation+"deg)";
    window.setTimeout(()=>{
      current=build(packKey); busy=false; $("wheelSpin").disabled=false;
      if(!current){$("wheelResultTitle").textContent=t.error;$("wheelResult").hidden=false;return}
      renderResult(current);
    },4300);
  }
  $("wheelSpin").addEventListener("click",spin);
  $("wheelAdd").addEventListener("click",()=>{
    if(!current)return;
    const items=current.rows.map(x=>({id:x.id,variantId:x.v.id,qty:x.qty}));
    document.dispatchEvent(new CustomEvent("pepiniere:add-pack",{detail:items}));
    $("wheelAdd").textContent=text().added;
  });
  document.addEventListener("pepiniere:language",e=>{lang=e.detail||getLang();renderLabels()});
  renderLabels();
})();