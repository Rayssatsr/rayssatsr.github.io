# Portfolio - Rayssatsr

Portfolio estatico para `https://rayssatsr.github.io/`, estruturado em JavaScript no mesmo padrao Phoenix `--no-ecto` usado no projeto `sinusal`.

## Arquitetura

- `priv/static/index.html` contem o HTML congelado.
- `assets/css/style.css` contem o CSS congelado.
- `assets/js/script.js` contem o JavaScript congelado.
- `lib/portfolio_web` organiza endpoint, router, controllers e views no padrao Phoenix-like.
- `scripts/build_static_site.js` monta `_site` para GitHub Pages sem reescrever HTML, CSS ou JS.

## Validacao local

```bash
npm run build
npm test
```

O teste compara os arquivos publicados em `_site` contra os arquivos fonte congelados.

## Publicacao

O workflow `.github/workflows/deploy.yml` publica `_site` pelo GitHub Pages quando houver push na branch `main`.
