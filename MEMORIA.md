# Memória do projeto — ABP Advogados Associados · Direitos trabalhistas

- **Briefing:** "Copy LP Direitos Trabalhistas ABP Advogados v2" (4Juris, 24/11/2026). Versão 2 amplia a v1 (só reconhecimento de vínculo) para a área trabalhista, mantendo o trabalho sem carteira em destaque por ser o assunto dos anúncios.
- **Template:** Template 1 (v1.2.0), React 18 + Vite + Tailwind. Arquitetura preservada; pré-renderização no build, no mesmo padrão do projeto "Luiz Moyses pix".
- **Fonte dos dados:** `landing.data.json`. Componentes, formulário e JSON-LD leem desse arquivo.
- **Build:** `npm run build` = build do cliente + build SSR + `scripts/prerender.js` (injeta o HTML, gera robots e sitemap, apaga `dist-ssr`). Saída publicada: `dist/`.
- **Domínio:** pendente. `VITE_SITE_URL` em `.env.production`. Sem domínio, a página sai com `noindex` e sem sitemap. Ver `SEO.md`.
- **Identidade visual:** a do Template 1 (preto, cinzas, branco) com o dourado padrão do template (`#b28a4b`, claro `#d8bd88`, escuro `#7a5a24` para texto sobre fundo claro). Personalizações em `src/styles/abp.css`, importado depois de `index.css`. Fonte Inter carregada no `<head>`.
- **Logo atual:** arte fornecida pelo cliente (public/images/logo-abp.png, 612 × 258, fundo transparente), aplicada no cabeçalho, rodapé, 404 e JSON-LD; inclui a assinatura completa e não usa legenda extra. Favicons continuam com o monograma ABP simplificado.
- **Imagens:** enviadas pela equipe, originais em `materiais-cliente/`, versões WebP em `public/images/`. Carteira de trabalho (primeira dobra e imagem social), trabalhadora à mesa (seção 3), estátua da Justiça com bandeira (seção do escritório, provisória até chegar a foto do Dr. Moisés), aperto de mãos (como funciona) e documentos (provas). Script de otimização usado: Pillow, WebP q76–78.
- **Formulário de triagem** (`src/modules/home/components/TriageForm.jsx`): uma pergunta por tela com barra de progresso; contato na última etapa; máscara e validação de WhatsApp (DDD válido + 9 dígitos, aceita colar com +55); UF em lista; consentimento obrigatório desmarcado. A etapa "Como o trabalho terminou?" é pulada quando a pessoa ainda trabalha lá.
  - **Fora do perfil:** servidor concursado ou saída há mais de 2 anos → mensagem sem conclusão sobre direitos, sem WhatsApp. Critério a confirmar com o cliente.
  - **Dentro do perfil:** monta a mensagem com as respostas e abre o WhatsApp oficial (com botão de reserva). Nenhum dado vai a servidor, Meta ou ferramenta de medição; só o evento `lead_formulario_triagem` (dataLayer) e `fbq('track','Lead')`, sem dados, se essas ferramentas existirem na página.
  - Sem WhatsApp configurado, o fim do formulário mostra aviso de configuração pendente.
- **Contato direto pelo WhatsApp:** não implementado (o briefing deixa a escolha ao cliente, item 3). Todos os CTAs levam a `#formulario`. Barra fixa no celular com "Conte o seu caso", que some enquanto o formulário está na tela.
- **Localização:** a seção com mapa do template só aparece quando `location.address` for preenchido. Sem endereço, nada de localização é exibido.
- **Rodapé:** aviso do Provimento 205/2021 no texto padrão da produção. Links de Política de Privacidade e Termos de uso aguardam os textos.
- **Conteúdo jurídico:** os trechos em lilás do briefing foram usados como escritos e aguardam a conferência do Dr. Moisés.
- **Removido do template:** logo e nome demonstrativos, metadados "AVLegal", imagens do Unsplash, serviços/FAQ/estatísticas de exemplo, catálogo demonstrativo (`src/modules/catalog`).
