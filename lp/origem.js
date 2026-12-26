/* Origem do contacto, sem cookies e sem guardar nada no aparelho.
   Lê o endereço (utm_* ou gclid) e acrescenta um código curto às mensagens de WhatsApp,
   por exemplo "(ref. G-AL1)" = anúncio Google, Alojamentos, grupo 1.
   Sem origem conhecida, a página principal não muda; as páginas de setor usam "W-AL" / "W-NE". */
(function(){
  var q=new URLSearchParams(location.search),g=function(k){return (q.get(k)||'').toLowerCase()};
  var FONTES={google:'G',instagram:'IG',facebook:'FB',perfilgoogle:'PG',email:'EM'};
  var GRUPOS={'al-site':'AL1','al-reservas':'AL2','ne-restauracao':'NE1','ne-beleza':'NE2','ne-negocio':'NE3'};
  var setor=document.documentElement.getAttribute('data-setor')||'';
  var pago=q.has('gclid')||q.has('gbraid')||q.has('wbraid');
  var fonte=pago?'G':(FONTES[g('utm_source')]||'');
  var grupo=GRUPOS[g('utm_content')]||setor;
  var ref=fonte?fonte+(grupo?'-'+grupo:''):(setor?'W-'+setor:'');
  window.origemRef=ref;
  window.comOrigem=function(t){return ref?t.replace(/\s+$/,'')+' (ref. '+ref+')':t};
  if(!ref)return;
  function trata(a){
    if(a.dataset.o)return;a.dataset.o=1;
    var u;try{u=new URL(a.href)}catch(e){return}
    if(u.hostname=='wa.me'){a.href='https://wa.me'+u.pathname+'?text='+encodeURIComponent(window.comOrigem(u.searchParams.get('text')||'Olá!'))}
    else if(u.hostname=='demo.postigodigital.pt'){u.searchParams.set('ref',ref);a.href=u.href}
  }
  function todos(){document.querySelectorAll('a[href*="wa.me/"],a[href*="demo.postigodigital.pt"]').forEach(trata)}
  if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',todos);else todos();
})();
