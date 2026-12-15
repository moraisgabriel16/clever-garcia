# Clever Garcia · Consórcio Gazin

Página de apresentação e credenciamento de representantes do Consórcio Gazin, com foco na Bahia (base em Ilhéus) e contato direto com Clever Garcia. Fatos confirmados por ele em 2026-12-15: WhatsApp (34) 99301-6633, e-mail clever.gazin@gmail.com, atendimento em horário comercial, sem endereço físico (área de atendimento: Bahia), requisitos de CNPJ e ser do ramo, sem investimento inicial, comissão compatível com o mercado (detalhes na conversa, sem percentual publicado), representante pode vender para todo o Brasil e trabalhar de casa.

## Conteúdo

- Site responsivo em HTML, CSS e JavaScript, sem build.
- Seções: parceria, como funciona (passo a passo do credenciamento), sete segmentos em carrossel Splide (cards renderizados no HTML), materiais, apresentação em PDF, perguntas frequentes (com dados estruturados FAQPage) e formulário de contato.
- Ícones SVG inline no HTML (sem biblioteca de ícones).
- CTAs de WhatsApp com `href` real no HTML: funcionam mesmo sem JavaScript. O número publicado fica nos hrefs do `dist/index.html`/`dist/404.html` e na constante `phone` do `dist/app.js` — ao trocar o número, atualize os dois lugares.
- Formulário que prepara uma mensagem no WhatsApp; nenhum cadastro é armazenado no site.
- SEO/compartilhamento: canonical, Open Graph/Twitter Card, `robots.txt`, `sitemap.xml`, favicon SVG e manifest.
- Headers de segurança e cache configurados no `vercel.json`; página `dist/404.html` com a marca.

## Analytics

O `dist/app.js` mede os eventos `clique_whatsapp` (com a posição do botão), `download_pdf`, `abrir_pdf` e `envio_formulario`, registrando em `window.dataLayer` e enviando ao Google Analytics 4 (propriedade "Clever Garcia Gazin", ID de medição público `G-ZH2CWHM367`, ativado em 2026-12-15). O ID fica na constante `GA4_MEASUREMENT_ID` no topo do `dist/app.js`; para desativar, esvazie a constante e publique — nenhum script externo será carregado. A verificação do Google Search Console (propriedade de prefixo de URL) usa a meta `google-site-verification` no `<head>` do `dist/index.html`; não a remova.

## Executar localmente

```sh
python -m http.server 5176 --directory dist
```

Acesse http://localhost:5176. Não é necessário instalar dependências ou executar build.

## Vercel

O arquivo `vercel.json` configura a publicação estática da pasta `dist`. A branch de produção é `main`.

## Créditos

Veja [THIRD_PARTY.md](THIRD_PARTY.md) para as bibliotecas e licenças. A marca Gazin, as fotografias e o PDF pertencem aos respectivos titulares e foram fornecidos para esta página.
