# Páginas de anúncios e medição

- `/alojamentos/` e `/negocios/`: páginas de destino por setor. O título muda com `utm_content` (`al-site`, `al-reservas`, `ne-restauracao`, `ne-beleza`, `ne-negocio`).
- `/obrigado/<setor>/`: abre depois do clique para o WhatsApp. As visitas a esta página contam os pedidos no Cloudflare. Não indexada.
- `origem.js`: acrescenta o código de origem às mensagens de WhatsApp, sem cookies. Também corre na página principal PT e EN.
- `medicao.js`: conversões do Google Ads com consentimento. Desligado enquanto `ADS` estiver vazio. Ligar só com "publica" e com a política de privacidade atualizada no mesmo momento.
- As imagens `ex-*` e `modelo-*` são dos exemplos fictícios de demo.postigodigital.pt.
- Preços: a promoção acaba a 31/03/2027. Rever as duas páginas ao mesmo tempo que a página principal.

Códigos: `G` Google Ads, `IG` Instagram, `FB` Facebook, `PG` Perfil Google, `EM` email, `W` página de setor sem origem conhecida; `AL1`, `AL2`, `NE1`, `NE2`, `NE3` = grupo de anúncios.
