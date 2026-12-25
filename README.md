# Urbivis

Site institucional de inteligência territorial para prefeituras. A página apresenta a criação e a atualização do cadastro imobiliário por imagens de satélite. O contato é feito pelo WhatsApp. O site não armazena dados de visitantes em um servidor de aplicação.

## Desenvolvimento

Use Node.js 24 e npm. Na raiz do repositório, execute `npm ci` e `npm run dev`. A preparação inicial converte as imagens originais. Reinicie o processo ao substituir as fotos ou alterar o domínio.

| Comando | Função |
| --- | --- |
| `npm run typecheck` | Valida o código TypeScript |
| `npm run build` | Confere os tipos, prepara imagens, fontes e SEO e gera a página estática em `dist/` |
| `npm run preview` | Serve o build para revisão local |
| `npx playwright install chromium` | Instala o navegador para testes |
| `npm test` | Executa os testes sobre o último build |
| `node scripts/preview.mjs` | Cria `Urbivis_Previa.html` a partir de `dist/`, com os recursos incorporados para revisão sem internet |

Os links de contato exigem conexão. O HTML independente inclui as imagens de todos os destaques e não representa o tráfego da abertura do site publicado.

## Estrutura

- `src/config.ts` reúne endereço, metadados e telefone de atendimento.
- `src/page.tsx` descreve a página, os exemplos e as mensagens de contato. O Vite renderiza os componentes React em HTML durante a compilação.
- `src/styles.css` centraliza as cores, tipografias, espaçamentos, estados e tempos de transição. Sora e Figtree são servidas localmente com as respectivas licenças.
- `src/main.ts` controla o menu, as trocas a cada sete segundos, o comparador e a exibição progressiva das fotos. As preferências de redução de movimento desativam a rotação inicial.
- `scripts/prepare.ts` gera os arquivos em AVIF e WebP, os ícones derivados, a imagem social, o sitemap e as instruções para robôs.
- `tests/home.spec.ts` cobre navegação, teclado, gestos, comparação, links de contato, tamanhos de tela e verificações com axe-core. Use `TEST_URL` para testar um servidor em execução e `CHROME_PATH` para indicar um Chromium local.

O símbolo vetorial segue o ícone original preservado em `public/favicon.ico`. A vista panorâmica da abertura foi gerada para a composição. As demais imagens vêm do projeto. Os desenhos sobre as fotos são ilustrações educativas. Não representam medições, vistorias ou resultados de uma prefeitura.

## Publicação no Coolify

1. Selecione o repositório e a branch com a versão revisada. Use Dockerfile como método de build e a raiz do projeto como contexto.
2. Configure o domínio público `https://urbivis.com.br`. O argumento de build `SITE_URL` usa esse endereço por padrão. Para outro domínio HTTPS, altere o argumento e reconstrua a imagem.
3. Altere a porta interna de **3000 para 80** no mesmo deploy. O novo contêiner serve os arquivos estáticos com Nginx. A terminação TLS fica no proxy do Coolify.
4. Configure o health check HTTP com o caminho `/healthz` e a porta 80. A resposta esperada é `200` com o corpo `ok`.
5. Confira `/`, `/sitemap.xml`, `/robots.txt` e uma URL inexistente. A última deve responder com a página de erro em português e o status 404. Valide o número de destino e os textos antes de enviar mensagens reais.

Para executar a imagem em uma máquina com Docker, use `docker build -t urbivis .` e `docker run --rm -p 8080:80 urbivis`. Para reverter ao contêiner anterior, restaure também a porta interna 3000.
