# ABP Advogados Associados — Landing Page de Direitos trabalhistas

Landing page do Dr. Moisés Noronha (ABP Advogados Associados) sobre direitos trabalhistas do empregado: trabalho sem carteira assinada, horas extras, acerto da demissão, FGTS, adicionais e outras situações. Conversão por formulário de triagem que encaminha ao WhatsApp os casos dentro do perfil.

Base: Template 1 (v1.2.0), React 18 + Vite + Tailwind, com pré-renderização do HTML no build.

## Fonte de dados

Edite `landing.data.json`: textos de todas as seções, FAQ, SEO, OAB, WhatsApp, localização e pendências. Componentes e JSON-LD leem desse arquivo; não replique dados nos componentes.

O domínio público fica em `VITE_SITE_URL` (`.env.production`; modelo em `.env.example`).

## Executar

```bash
npm install
npm run dev
```

Antes de publicar:

```bash
npm run lint
npm run build
```

O build gera `dist/` (HTML pré-renderizado, `robots.txt`, `sitemap.xml` quando houver domínio e `404.html`). Para conferir localmente por HTTP: `npm run preview`.

Enquanto faltarem OAB, WhatsApp ou domínio, o build avisa "Publicação BLOQUEADA" e a página sai com `noindex`. Detalhes em `SEO.md`; decisões em `MEMORIA.md`.
# abp-direito-trabalhista
