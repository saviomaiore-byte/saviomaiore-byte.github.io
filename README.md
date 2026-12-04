# Portfolio | Sávio Italo

Site estático (HTML, CSS e JS, sem build). Abra `index.html` no navegador ou publique a pasta no GitHub Pages.

- `index.html`: conteúdo da página
- `assets/css/style.css`: estilos
- `assets/js/main.js`: animação do registro e botão de copiar e-mail
- `assets/img/projetos/`: capas dos projetos (WebP)

## Regenerar as capas

As capas são montadas em `_fontes/capas.html` (fora do Git) e fotografadas com o Edge headless:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --window-size=1440,900 --screenshot=_fontes\capa-portal.png "file:///.../_fontes/capas.html?id=portal"
node _fontes/converter.cjs
```
