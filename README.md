# Urbivis

Site institucional de inteligência territorial para prefeituras. A página apresenta a criação e a atualização do cadastro imobiliário. O contato é feito pelo WhatsApp. O site não armazena dados de visitantes em um servidor de aplicação.

## Desenvolvimento

Use Node.js 24 e npm. Na raiz do repositório, execute `npm ci` e `npm run dev`. A preparação inicial converte as imagens originais. Reinicie o processo ao substituir as fotos ou alterar o domínio.

| Comando | Função |
| --- | --- |
| `npm run typecheck` | Valida o código TypeScript |
| `npm run build` | Confere os tipos, prepara imagens, fontes e SEO e gera a página estática em `dist/` |
| `npm start` | Inicia o servidor de produção em Node.js, com porta local 3000 ou a definida em `PORT` |
| `npm run preview` | Serve uma prévia estática com Vite |
| `npx playwright install chromium` | Instala o navegador para testes |
| `npm test` | Executa os testes sobre o último build |
| `node scripts/preview.mjs` | Cria `Urbivis_Previa.html` a partir de `dist/`, com os recursos incorporados para revisão sem internet |

Os links de contato exigem conexão. O HTML independente inclui as imagens de todos os destaques e não representa o tráfego da abertura do site publicado.

## Estrutura

- `server.mjs` serve apenas os arquivos de `dist/` e o health check. O processo prepara Brotli e Gzip na inicialização e fornece cache de um ano para recursos versionados.
- `src/config.ts` reúne endereço, metadados e telefone de atendimento.
- `src/page.tsx` descreve a página, os exemplos e as mensagens de contato. O Vite renderiza os componentes React em HTML durante a compilação.
- `src/styles.css` centraliza as cores, tipografias, espaçamentos, estados e tempos de transição. Sora e Figtree são servidas localmente com as respectivas licenças.
- `src/main.ts` controla o menu, as trocas a cada sete segundos, o comparador e a exibição progressiva das fotos. As preferências de redução de movimento desativam a rotação inicial.
- `scripts/prepare.ts` gera os arquivos em AVIF e WebP, os ícones derivados, a imagem social, o sitemap e as instruções para robôs.
- `tests/home.spec.ts` cobre navegação, teclado, gestos, comparação, links de contato, tamanhos de tela e verificações com axe-core. Use `TEST_URL` para testar um servidor em execução e `CHROME_PATH` para indicar um Chromium local.

## Marca

A nova proposta forma o U de Urbivis com quatro lotes. Os espaços desenham ruas, e a parcela em âmbar sinaliza o imóvel que a prefeitura precisa conferir. O mapa ajuda a priorizar vistorias e a manter o cadastro atualizado.

O arquivo `public/urbivis-logo.svg` reúne o símbolo e o nome em curvas. A partir dele, `src/brand.ts` prepara a versão para fundo escuro e o símbolo do ícone. As imagens do site foram adaptadas com IA. Os contornos sobre as fotos são exemplos ilustrativos.

## Publicação no Coolify

1. Em **Build Pack**, selecione **Dockerfile**. Use a raiz do repositório e o arquivo `/Dockerfile`. O build usa Node.js 24 e `npm ci`. O estágio final inclui o Node.js, o servidor e a página estática, sem dependências npm em execução.
2. Configure `https://urbivis.com.br` como domínio público. O argumento de build `SITE_URL` já usa esse endereço. Para outro domínio HTTPS, defina o argumento e reconstrua a imagem.
3. Use a **porta interna 80** por padrão. Se a aplicação atual já estiver configurada para a porta 3000, mantenha essa porta no Coolify e adicione a variável de execução `PORT=3000`. Essa opção também funciona em ambientes que reservam portas abaixo de 1024 para processos privilegiados.
4. Configure o health check em `/healthz` na mesma porta. A resposta esperada é HTTP 200 com o texto `ok`. O proxy do Coolify cuida do HTTPS.
5. Confira `/`, `/sitemap.xml`, `/robots.txt` e o retorno 404 em português para uma URL inexistente. Confira também o destino das mensagens do WhatsApp.

### Teste local com Docker

```sh
docker build -t urbivis .
docker run --rm -p 8080:80 urbivis
```

Abra `http://localhost:8080`. Para usar a porta interna alternativa, execute `docker run --rm -e PORT=3000 -p 8080:3000 urbivis`.
