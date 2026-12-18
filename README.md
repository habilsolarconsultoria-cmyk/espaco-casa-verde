# Espaço Casa Verde — Site Premium

Landing page de alto padrão para o **Espaço Casa Verde** (espaço para festas em Campo Grande/MS).
Site 100% estático — sem dependências de build, pronto para publicar em qualquer hospedagem.

## Como visualizar localmente

Abra o arquivo `index.html` direto no navegador, ou sirva a pasta com um servidor simples:

```bash
# com Python
python -m http.server 8000

# ou com Node
npx serve .
```

Depois acesse `http://localhost:8000`.

## Estrutura

```
espaco-casa-verde/
├── index.html      # Página única (seções: hero, sobre, estrutura, galeria, eventos,
│                   # depoimentos, contato, rodapé)
├── css/style.css   # Design system completo (paleta verde-floresta + dourado)
├── js/main.js      # Interações (menu, animações, lightbox da galeria)
└── README.md
```

## Destaques do design

- **Paleta premium**: verde-floresta profundo, dourado champagne e creme.
- **Tipografia**: Playfair Display (títulos serifados), Jost (texto) e Great Vibes (destaque caligráfico).
- **Animações suaves**: entrada por scroll, Ken Burns no hero, marquee de diferenciais, badge giratório.
- **Galeria com lightbox**: clique para ampliar, navegação por setas/teclado/swipe.
- **WhatsApp em destaque**: botão flutuante + CTAs com mensagem pré-preenchida.
- **SEO local**: meta tags, Open Graph e dados estruturados (schema.org `EventVenue`).
- **Acessibilidade**: navegação por teclado, `aria-labels`, `prefers-reduced-motion`.
- **Responsivo**: desktop, tablet e celular.

## Como personalizar

| O que mudar | Onde |
|---|---|
| Textos | `index.html` (busque pelo conteúdo da seção) |
| Fotos da galeria | Troque os `src`/`data-full` dos `<figure class="g-item">` por fotos reais do espaço |
| Cor de destaque | Variáveis `--gold`, `--emerald`, `--forest-*` em `css/style.css` |
| Número do WhatsApp | Troque `5567991374810` nos links `wa.me` |
| Mapa | O iframe já aponta para o endereço real; para ajustar, troque o `q=` da URL |

> **Observação:** as fotos atuais são de banco de imagens (Unsplash) e os depoimentos são
> exemplos. Substitua por fotos reais do espaço e avaliações de clientes antes de publicar.

## Publicação (grátis)

- **Netlify**: arraste a pasta `espaco-casa-verde` em https://app.netlify.com/drop
- **Vercel**: `npx vercel` dentro da pasta
- **GitHub Pages**: suba a pasta e habilite Pages nas configurações do repositório
- **Qualquer hospedagem**: envie os arquivos via FTP — não há backend.

Domínio sugerido: `espacocasaverde.com.br` (aponte o DNS para a hospedagem escolhida).