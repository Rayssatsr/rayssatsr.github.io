# Portfolio - Rayssatsr

## BLUF

Este repositorio publica o portfolio canonico de Rayssatsr em dois formatos:

- Site publico: https://rayssatsr.github.io/
- Aplicativo desktop Electron: release `v1.0.0`

O HTML, o CSS e o JavaScript do portfolio permanecem congelados. A arquitetura do repositorio organiza esses artefatos no padrao Phoenix `--no-ecto`, implementado em JavaScript, e usa `_site` como artefato canonico para site e aplicativo.

## Estado no GitHub

- Repositorio: https://github.com/Rayssatsr/rayssatsr.github.io
- Branch principal: `main`
- Site GitHub Pages: https://rayssatsr.github.io/
- Release atual: https://github.com/Rayssatsr/rayssatsr.github.io/releases/tag/v1.0.0
- Instalador Windows: `Rayssatsr-Portfolio-1.0.0-win-x64.exe`

## Artefatos canonicos

Os arquivos abaixo sao a fonte congelada do portfolio:

- `priv/static/index.html` - HTML congelado.
- `assets/css/style.css` - CSS congelado.
- `assets/js/script.js` - JavaScript congelado.

O build copia esses arquivos para `_site` sem reescrever conteudo:

- `_site/index.html`
- `_site/style.css`
- `_site/script.js`

## Arquitetura

O repositorio segue uma organizacao inspirada em Phoenix `--no-ecto`, sem banco de dados:

- `config/` - configuracoes por ambiente.
- `lib/portfolio/` - contexto raiz da aplicacao.
- `lib/portfolio_web/` - endpoint, router, controllers, layouts e componentes.
- `priv/static/` - entrada HTML estatica preservada.
- `assets/` - CSS e JavaScript preservados.
- `scripts/build_static_site.js` - montagem do artefato `_site`.
- `electron/` - empacotamento desktop.
- `test/` - validacao do site canonico e dos controles Electron.
- `.github/workflows/deploy.yml` - deploy do site no GitHub Pages.
- `.github/workflows/release.yml` - release do aplicativo desktop.

## Site

O workflow `Deploy Portfolio (GitHub Pages)` publica `_site` em GitHub Pages a cada push na branch `main`.

Comandos locais:

```bash
npm run build
npm test
```

## Aplicativo Electron

O aplicativo desktop carrega o mesmo `_site` usado pelo GitHub Pages. Isso mantem site e app como duas distribuicoes individuais do mesmo conteudo canonico.

Controles aplicados no Electron:

- `nodeIntegration: false`
- `contextIsolation: true`
- `sandbox: true`
- `webSecurity: true`
- `allowRunningInsecureContent: false`
- `webviewTag: false`
- bloqueio de navegacao inesperada na janela
- abertura de links externos no navegador padrao

Comandos locais, apos instalar dependencias:

```bash
npm install
npm run build
npm start
npm run dist
```

## Release

O release desktop e acionado por tag:

```bash
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

O workflow `Release Portfolio Desktop App` executa:

- instalacao de dependencias
- build do `_site`
- testes
- auditoria npm de dependencias de runtime
- empacotamento Electron para Windows
- publicacao dos ativos no GitHub Release

## Validacao

Validacoes executadas:

- `npm run build`
- `npm test`
- `page_controller_test ok`
- `electron_security_test ok`

Hashes SHA-256 confirmaram que os arquivos publicados em `_site` eram identicos aos arquivos congelados originais:

- HTML: `2C9DD27691C37E7CE437DAC75AAC772AFF07D5B7B6FEC26542C7F03C5BB8C75C`
- CSS: `7DD9115D812FA0191DE34FC5780FD2AA0044BBDE032C27634070CAB048858447`
- JS: `D7AF12252ECC0AF2E7B8DF8A70EDF48FDB8893FAD90C1B5593EC0736B2A180BF`

## Base SEC522

A decisao de empacotar o portfolio como site e aplicativo foi documentada em `docs/release_assurance.md` com consulta ao indice privado SEC522 e validacao nos PDFs dos livros.

Referencias verificadas:

- B1:72 - arquitetura de aplicacoes web em camadas.
- B2:93 - defesa XSS por output encoding.
- B4:88 - risco de DOM-Based XSS em JavaScript local.
- B4:143 - risco de pacotes NPM e uso de auditoria.
- B5:71 - aplicacoes offline/cacheadas.
- B6:20 - revisao pre-release de privacidade.

## Risco residual

Avaliamos com alta confianca que o risco residual e aceitavel para um portfolio publico: o aplicativo nao injeta alteracoes nos arquivos congelados, nao expoe Node.js ao renderer e direciona links externos para fora da janela Electron. A aplicacao ainda consulta a API publica do GitHub pelo JavaScript do portfolio, portanto depende da disponibilidade publica do GitHub para preencher dinamicamente os projetos.
