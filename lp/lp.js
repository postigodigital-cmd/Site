/* Páginas de destino: pedido por WhatsApp e barra fixa no telemóvel. */
(function(){
  var raiz=document.documentElement,NUM='351923225607';
  var S={AL:{o:'Alojamento',p:'/obrigado/alojamentos/'},NE:{o:'Negócio',p:'/obrigado/negocios/'}}[raiz.getAttribute('data-setor')];
  function pede(nome){
    var t='Olá! Quero saber mais sobre o esboço grátis do site.'+(nome?' '+S.o+': '+nome+'.':'');
    segue('https://wa.me/'+NUM+'?text='+encodeURIComponent(window.comOrigem(t)));
  }
  /* Abre o WhatsApp num separador e deixa a página de agradecimento neste.
     A visita a essa página conta os pedidos no Cloudflare. O link vai depois do #, que nunca sai do aparelho. */
  function segue(wa){
    var j=window.open(wa,'_blank');if(j)j.opener=null;
    location.href=S.p+location.search+'#'+encodeURIComponent(wa);
  }
  document.querySelectorAll('form.pede').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();pede(f.nome.value.trim())})});
  document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();segue(a.href)})});
  var b=document.querySelector('.barra'),fs=document.querySelectorAll('form.pede');
  if(b&&'IntersectionObserver' in window){var vis=new Set();var io=new IntersectionObserver(function(x){x.forEach(function(i){i.isIntersecting?vis.add(i.target):vis.delete(i.target)});b.classList.toggle('on',!vis.size)});fs.forEach(function(f){io.observe(f)})}
  document.querySelectorAll('a[href="#pedir"]').forEach(function(a){a.addEventListener('click',function(){var i=document.querySelector('#pedir input');setTimeout(function(){i.focus({preventScroll:true})},450)})});
})();
