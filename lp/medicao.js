/* Conversões do Google Ads, DESLIGADAS. Enquanto ADS estiver vazio, este ficheiro não carrega nada,
   não mostra aviso e não guarda nada. Para ligar: preencher ADS e PEDIDO (valores da conta Google Ads)
   e publicar ao mesmo tempo a política de privacidade atualizada.
   Modo de consentimento básico: a etiqueta do Google só é carregada depois de "Aceitar". */
(function(){
  var ADS='';     /* ex.: 'AW-000000000' */
  var PEDIDO='';  /* etiqueta da conversão "Pedido por WhatsApp" */
  if(!ADS)return;
  var K='postigo-medicao',v=null;try{v=localStorage.getItem(K)}catch(e){}
  function guarda(x){try{localStorage.setItem(K,x)}catch(e){}}
  function liga(){
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
    gtag('js',new Date());gtag('config',ADS);
    if(PEDIDO&&location.pathname.indexOf('/obrigado/')==0&&location.hash.length>1)gtag('event','conversion',{send_to:ADS+'/'+PEDIDO});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ADS;document.head.appendChild(s);
  }
  function pergunta(){
    if(document.querySelector('.cons'))return;
    var d=document.createElement('section');d.className='cons';d.setAttribute('aria-label','Medição dos anúncios');
    d.innerHTML='<p>Podemos usar um cookie do Google para saber se os nossos anúncios trazem pedidos? O site funciona da mesma forma se recusar. <a href="/informacao-legal/">Saber mais</a></p><div><button type="button" data-r="nao">Recusar</button><button type="button" data-r="sim">Aceitar</button></div>';
    d.addEventListener('click',function(e){var r=e.target.getAttribute&&e.target.getAttribute('data-r');if(!r)return;guarda(r);d.remove();if(r=='sim'&&!window.gtag)liga();else if(r=='nao'&&v=='sim')location.reload();v=r});
    document.body.appendChild(d);
  }
  if(v=='sim')liga();else if(v!='nao')pergunta();
  document.querySelectorAll('footer .wrap').forEach(function(f){var b=document.createElement('a');b.href='#';b.textContent='Escolha de cookies';b.onclick=function(e){e.preventDefault();pergunta()};f.appendChild(b)});
})();
