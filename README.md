# Acanthus — Ristorante Classico

Landing page desenvolvida para compor meu portfólio de programação representando o **Acanthus**, um restaurante fictício que une tradição da culinária italiana e estética clássica greco-romana.

- **Demonstração ao vivo (GitHub Pages):** https://pol4q.github.io/acanthus-ristorante/
- **Pipeline de deploy (GitHub Actions):** https://github.com/Pol4Q/acanthus-ristorante/actions

## Sobre o projeto

Projeto construído do zero com foco em fundamentos de front-end, organização modular por componentes, responsividade mobile e automação de publicação, sem dependência de bibliotecas pesadas de UI ou frameworks adicionais.

### Principais funcionalidades e destaques técnicos

- **Arquitetura modular & separação de dados:** componentes isolados por responsabilidade (`src/components/`) e dados da ementa centralizados em `src/data/menu.js`, permitindo filtragem reativa com `useState` sem duplicar marcação.
- **Design tokens & identidade visual:** variáveis CSS (`:root`) para paleta em mármore/branco quente (`#faf8f3`), dourado/ocre (`#c89b2b`) e grafite escuro (`#231f1a`), tipografia *Cinzel* e *Plus Jakarta Sans*, emblema vetorial (`AcanthusLogo`) e favicon SVG estático em `public/favicon.svg`.
- **Navbar dinâmica & menu mobile acessível:** cabeçalho fixo que reage à rolagem via `IntersectionObserver` (evitando eventos contínuos de `scroll`), com menu hambúrguer animado, atributos `aria-expanded` / `aria-controls` e fechamento automático ao selecionar seções.
- **Compatibilidade com subcaminho em produção:** resolução de caminhos estáticos (como o vídeo de abertura em `public/videos/acanthus-hero.mp4`) alinhada ao `import.meta.env.BASE_URL` do Vite para funcionamento correto no **GitHub Pages**.
- **Validação de regras de negócio no formulário (`ReservationSection`):** formulário controlado em React com bloqueio de datas passadas e segundas-feiras, controle de redimensionamento da caixa de observações e feedback visual de confirmação.
- **Responsividade mobile:** adaptações de layout para telas estreitas (incluindo `375px` e `750px`) com foco em legibilidade, espaçamento e prevenção de estouro horizontal.

## Stack tecnológica

- **React** + **Vite**
- **JavaScript (ES6+)** (`useState`, `useEffect`, `.map()`, `IntersectionObserver`)
- **CSS3 Puro** (variáveis CSS, Flexbox, CSS Grid, transições, animações e *media queries*)
- **SVG** (logotipo, *favicon*, ícones e divisores)
- **GitHub Actions** & **GitHub Pages** (CI/CD a partir da branch `main`)

## Estrutura de pastas

```text
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── videos/
│   │   └── acanthus-hero.mp4
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── AcanthusLogo/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── MenuSection/
│   │   ├── Navbar/
│   │   ├── ReservationSection/
│   │   └── StorySection/
│   ├── data/
│   │   └── menu.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
```

## Como rodar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/Pol4Q/acanthus-ristorante.git](https://github.com/Pol4Q/acanthus-ristorante.git)
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd acanthus-ristorante
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento (atualização em tempo real):
   ```bash
   npm run dev
   ```
5. Simule o build de produção localmente antes de enviar alterações:
   ```bash
   npm run build
   npm run preview
   ```
   
## Deploy e status do projeto

Publicação automatizada no **GitHub Pages** (`base: '/acanthus-ristorante/'`) via **GitHub Actions** (`.github/workflows/deploy.yml`) a cada *push* na branch `main`. O projeto segue em evolução contínua para portfólio, com refinamentos de responsividade mobile e polimento de interface.

## Próximos passos

- Integrar o formulário de reservas (`ReservationSection`) a um serviço real de envio/agendamento ou webhook com tratamento de estados de carregamento e erro;
- Adicionar fotografias dos pratos ao cardápio (`MenuSection` e `src/data/menu.js`), com proporção padronizada (`aspect-ratio`), carregamento otimizado (`loading="lazy"`) e suporte a *fallback* visual.
