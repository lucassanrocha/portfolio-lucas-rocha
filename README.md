# Portfólio Fotográfico — Lucas Rocha

Portfólio editorial escuro criado a partir da curadoria das **56 melhores fotografias editadas** (acervo em `D:\` + álbuns de **Newborn Ravy & Rael** e **Chá Revelação** do Google Fotos).

## Como visualizar agora
Basta dar um **duplo clique** no arquivo `index.html` — o site funciona 100% offline no navegador (Chrome, Edge, Safari ou Firefox), sem precisar instalar nada ou subir servidor.

## Estrutura das pastas
- `index.html`, `styles.css`, `app.js` — Site portfólio interativo (hero cinematográfico com 5 capas, galeria editorial/grade uniforme, filtros por categoria, séries temáticas e lightbox em tela cheia com EXIF e apresentação de slides).
- `data/photos-data.js` — Catálogo das 56 fotos com títulos, ensaios, categorias e metadados EXIF.
- `assets/photos/thumb/` — Versões leves (~900px) para carregamento instantâneo da galeria.
- `assets/photos/full/` — Versões otimizadas em alta definição (1920px) para o hero e tela cheia.
- `selecionadas-alta-resolucao/` — Cópias dos **arquivos originais em resolução máxima** separadas por categoria:
  - `00-Newborn-e-Familia` (18 fotos — Newborn Ravy & Rael e Chá Revelação)
  - `01-Esporte-e-Acao` (8 fotos — Bravus Race e Acampa 2026)
  - `02-Eventos-e-Adoracao` (10 fotos — Congresso 2025 e Acampa 2026)
  - `03-Celebracoes-e-Retratos` (13 fotos — Chá Emilly & Kleber, Ensaio Vitória, Chá de Bebê e Nosso Chá)
  - `04-Natureza-e-Vida-Selvagem` (7 fotos — ZooPark)

## Como personalizar seus contatos
Abra `app.js` e edite o bloco `CONTACT_CONFIG` no topo do arquivo com seu e-mail, Instagram e número do WhatsApp (com DDI + DDD, ex: `'5511999999999'`).

## Como publicar na internet gratuitamente
Para publicar online, **não precisa enviar a pasta `selecionadas-alta-resolucao`** — envie apenas `index.html`, `styles.css`, `app.js`, `data/` e `assets/` para:
- **Netlify Drop** (`app.netlify.com/drop` — basta arrastar a pasta)
- **Vercel** ou **GitHub Pages**
