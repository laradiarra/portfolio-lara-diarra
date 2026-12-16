# Portfólio — Lara Costa

Site de portfólio pessoal: dados, software e inteligência territorial.
Feito com React 19 e Vite.

## Como rodar

```bash
npm install      # instala as dependências
npm run dev      # servidor local com recarga automática
npm run build    # gera a versão final em dist/
npm run preview  # serve o conteúdo de dist/ para conferir o build
npm run lint     # verifica o código com ESLint
```

## Estrutura

```
public/
└── favicon.svg            símbolo da marca (claro/escuro conforme o navegador)
src/
├── main.jsx               ponto de entrada; importa os estilos globais
├── App.jsx                monta a página (Header + seções)
├── styles/
│   ├── tokens.css         variáveis: cores, fontes, layout, raios, transições
│   ├── base.css           reset e estilos do body
│   └── layout.css         .container (largura máxima + margens laterais)
├── components/            peças reaproveitáveis
│   ├── Header/            Header.jsx, Header.css
│   └── Button/            Button.css (.button, .button--primary, .button--secondary)
├── sections/              uma pasta por seção da página
│   └── Hero/              Hero, HeroArtwork (arte em SVG) e heroWaves.js
├── data/
│   └── navigation.js      links do menu principal
└── assets/brand/          logos da Baobá (horizontal, vertical, símbolo)
```

## Convenções de CSS

- **Cada componente tem seu próprio CSS**, importado no `.jsx` dele. Estilos
  globais (tokens, base, layout, botão) são importados só em `main.jsx`.
- **Nada de cor, fonte ou medida repetida fora de `tokens.css`.** Os componentes
  usam os tokens de tema (`--color-*`, `--font-*` etc.); a paleta crua
  (`--brand-*`) só aparece dentro de `tokens.css`.
- **Ponto de quebra único: `760px`** (`@media (max-width: 760px)`). Media queries
  não aceitam variáveis CSS, então o valor é escrito à mão; use sempre o mesmo.
- **Nomes de classe no padrão BEM**: `bloco__elemento--variacao`
  (ex.: `hero__title`, `button--primary`).

## Como criar uma nova seção

1. Crie `src/sections/NomeDaSecao/` com `NomeDaSecao.jsx` e `NomeDaSecao.css`.
2. Dê à `<section>` o `id` usado no menu (veja `src/data/navigation.js`, ex.: `projetos`).
3. Envolva o conteúdo em um elemento com a classe `container` para seguir a
   mesma largura e margens do resto da página.
4. Adicione a seção dentro de `<main>` em `App.jsx`.
