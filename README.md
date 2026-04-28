# 🐱 CatGram

Rede social retrô de gatos construída com **Next.js 15**, consumindo a [The Cat API](https://thecatapi.com) para exibir fotos reais de gatos no perfil.

---

## Screenshots

### Feed — `/`
![Tela inicial do CatGram](./img/catgram-inicio.png)

### Perfil — `/perfil`
![Página de perfil do CatGram](./img/catgram-perfil.png)

---

## Funcionalidades

- Feed global com posts mockados renderizados via `.map()`
- Página de perfil com avatar, stats, bio e grid de fotos da Cat API
- Componente `PostCard` reutilizável com props tipadas (`autor`, `conteudo`, `data`, `likes`, `tag`)
- Navegação client-side sem reload usando `<Link>` do Next.js entre `/` e `/perfil`
- Visual retrô com scanlines CSS, fontes bitmap e paleta neon
- API key da Cat API segura via `.env.local` enviada como header `x-api-key`
- Imagens com `revalidate: 3600` — cache de 1 hora no servidor

---

## Estrutura de arquivos

```
catgram/
├── app/                         # pasta raiz do App Router (Next.js)
│   ├── globals.css              # variáveis CSS, fontes, efeito scanline global
│   ├── layout.tsx               # RootLayout com metadata
│   ├── page.tsx                 # rota "/" — feed global
│   └── feed.module.css          # estilos do feed e sidebar
│
├── perfil/
│   ├── page.tsx                 # rota "/perfil" — página de perfil
│   └── page.module.css          # estilos do perfil, grid de fotos e posts
│
├── components/
│   ├── PostCard.tsx             # componente de post com props tipadas
│   └── PostCard.module.css      # estilos do card de post
│
├── data/
│   └── posts.ts                 # array de posts mockados (Post[])
│
├── img/
│   ├── catgram-inicio.png       # screenshot do feed
│   └── catgram-perfil.png       # screenshot do perfil
│
├── .env.local                   # API key (não commitar)
├── next.config.mjs              # domínio cdn2.thecatapi.com liberado para next/image
└── package.json
```

---

## Como rodar

**1. Instalar dependências**
```bash
npm install
```

**2. Configurar a API key**

Crie o arquivo `.env.local` na raiz do projeto:
```env
CAT_API_KEY=sua_chave_aqui
```

> A key é enviada como header `x-api-key` em todo fetch para a Cat API. Por ser um Server Component, ela nunca é exposta no browser.

**3. Rodar em desenvolvimento**
```bash
npm run dev
```

Acesse `http://localhost:3000`

---

## Rotas

| Rota | Arquivo | Descrição |
|------|---------|-----------|
| `/` | `app/page.tsx` | Feed global com todos os posts e sidebar de usuários online |
| `/perfil` | `perfil/page.tsx` | Perfil de `@whiskers_99` com avatar, posts filtrados e grid de fotos |

---

## Stack

| Tecnologia | Uso |
|------------|-----|
| Next.js 15 | Framework (App Router, Server Components) |
| TypeScript | Tipagem de props, interfaces e retornos de API |
| CSS Modules | Estilos escopados por componente/página |
| The Cat API | Fotos de gatos (avatar + grid) |
| Google Fonts | VT323, Press Start 2P, Courier Prime |

---

## Conceitos aplicados

- **Componente com props** — `PostCard` recebe `{ autor, conteudo, data, likes, tag? }` tipados via interface TypeScript
- **Array mockado com `.map()`** — `data/posts.ts` exporta `Post[]` renderizado nas duas páginas
- **`<Link>` do Next.js** — navegação entre `/` e `/perfil` sem reload de página
- **Server Components assíncronos** — fetch da Cat API acontece no servidor com `async/await`
- **Variáveis de ambiente** — `process.env.CAT_API_KEY` acessada apenas server-side

---

> Melhor visto em 800×600 ★ CatGram v1.0 © 2006