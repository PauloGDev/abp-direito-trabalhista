# SEO — ABP Advogados Associados · Direitos trabalhistas

Landing page de página única, do lado do trabalhador, com o trabalho sem carteira assinada em destaque (assunto dos anúncios em veiculação). Objetivo: receber as respostas do formulário de triagem e levar ao WhatsApp os casos dentro do perfil.

## Posicionamento de busca

- **Tema principal:** direitos trabalhistas do empregado / advogado trabalhista para o trabalhador.
- **Termos secundários (todos presentes no conteúdo real):** trabalho sem carteira assinada, reconhecimento de vínculo, horas extras e intervalo, acerto da demissão (verbas rescisórias), FGTS não depositado, insalubridade e periculosidade, salário por fora, acidente ou doença do trabalho, descumprimento do contrato pela empresa, justa causa, pedido de demissão, empregada doméstica, MEI/PJ.
- **Público:** trabalhadores com ou sem carteira assinada que acreditam ter valores não pagos ou pagos a menos.
- **Localização:** **pendente.** O briefing não informa cidade/UF nem se o atendimento é regional ou nacional. O conteúdo cita apenas atendimento pelo WhatsApp e por videochamada. Quando a cidade for confirmada, incluir a localização no H1/abertura, na seção do escritório, no rodapé e no JSON-LD (`address`, `areaServed`), e avaliar o title com a cidade.

Distribuição: title, meta description, H1, H2 de cada seção, cards de situações, quatro ideias, perfil, provas, formulário e FAQ. Sem `meta keywords` e sem repetição artificial.

## Domínio

**Pendente.** O domínio é configurado em um único lugar: `VITE_SITE_URL` (arquivo `.env.production`, não versionado; modelo em `.env.example`), com https e sem barra final. O build usa esse valor em canonical, `og:url`, `og:image`, `twitter:image`, `@id`/`url` do JSON-LD, `robots.txt` e `sitemap.xml`. Se a URL tiver subpasta, ela vira o `base` do Vite e o robots.txt/404 ficam a cargo do site principal (o build avisa).

Comportamento atual, **sem domínio**:

- `<meta name="robots" content="noindex, nofollow">` (e `googlebot` igual);
- sem canonical, sem `og:url` e sem imagem social absoluta;
- `robots.txt` liberando o rastreamento (para que o noindex seja lido) e **sem** `sitemap.xml`;
- o build imprime "Publicação BLOQUEADA" com as pendências.

Com domínio, o robots vira `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` e tudo acima é gerado. Validado com um domínio de teste (`https://validacao-abp.example.com`) em 01/12/2026.

## O que foi implementado

- **HTML rastreável:** React + Vite com pré-renderização (`scripts/prerender.js`). O `dist/index.html` traz todo o conteúdo, exatamente um H1 e hierarquia H2/H3; o navegador hidrata (`hydrateRoot`).
- **Metadados:** `lang="pt-BR"`, viewport, title, description (151 caracteres), robots/googlebot, author, theme-color, favicons (`favicon.ico`, `favicon.png`, `apple-touch-icon.png`).
- **Compartilhamento:** Open Graph e Twitter Card com `images/og-abp-direitos-trabalhistas.jpg` (1200 × 630, JPEG, alt declarado). Feita a partir da foto da carteira de trabalho enviada pela equipe, com o logo ABP; não usa imagem do profissional.
- **JSON-LD** (`scripts/seo.js`, gerado de `landing.data.json`): `WebSite`, `LegalService` (com `logo`), `Person` (Dr. Moisés Noronha, advogado) e `FAQPage` com as mesmas 7 perguntas visíveis. OAB, telefone, e-mail, endereço e área atendida entram automaticamente quando forem preenchidos em `landing.data.json`; hoje não aparecem por não estarem confirmados.
- **Rastreamento:** `robots.txt` e `sitemap.xml` gerados no build; `404.html` com `noindex` (configurar a hospedagem para servir esse arquivo com status 404 real, sem redirecionar tudo para a página inicial).
- **Semântica e acessibilidade:** `header`, `nav`, `main`, `section` com `aria-labelledby`, `article`, `footer`, `address`; link "Pular para o conteúdo"; botão de menu com `aria-expanded`; foco visível; formulário com `fieldset`/`legend`, mensagens de erro ligadas por `aria-describedby` e foco levado ao título de cada etapa.
- **Performance:** imagem da primeira dobra como `<img>` com `srcset` (800/1200 WebP), `fetchpriority="high"` e `preload`; demais imagens em WebP com `loading="lazy"` e dimensões declaradas; fonte Inter com `preconnect` (removido o `@import` em cascata do CSS do template); imagens totais da página ≈ 220 KB.

## Pendências que bloqueiam a publicação

1. OAB do Dr. Moisés (primeira dobra, seção do escritório, rodapé e JSON-LD).
2. WhatsApp oficial: sem ele o formulário não encaminha nenhum contato.
3. Domínio público (`VITE_SITE_URL`).
4. Política de Privacidade e Termos de uso (o consentimento do formulário cita a política; hoje não há link).
5. Conferência jurídica dos trechos em lilás do briefing (seções 4, 5, 6 e 11).

Demais pendências (não técnicas): endereço, cidade/UF e abrangência; anos de atuação; atendimento presencial; foto do Dr. Moisés; escolha entre "só formulário" (implementado) ou botão direto de WhatsApp; confirmar as situações da seção 4 e os critérios de fora do perfil.

## Checklist após a publicação

- [ ] `npm run build` com `.env.production` preenchido não mostra "Publicação BLOQUEADA".
- [ ] Abrir `/`, `/robots.txt`, `/sitemap.xml`, `/favicon.ico` e a imagem social no domínio final (status 200).
- [ ] Testar uma URL inexistente: deve responder 404 com a página `404.html`.
- [ ] Verificar o domínio no Google Search Console e enviar o `sitemap.xml`.
- [ ] Testar a página no Teste de pesquisa aprimorada do Google e no validador do Schema.org.
- [ ] Testar o compartilhamento (WhatsApp/Facebook) e conferir a imagem social.
- [ ] Manter o Perfil da Empresa no Google consistente com nome, endereço, telefone, horário e domínio.
- [ ] Enviar o formulário completo pelo celular e confirmar que a mensagem chega ao WhatsApp oficial.
