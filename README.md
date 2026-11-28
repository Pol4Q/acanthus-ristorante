# Acanthus — Ristorante Classico

Landing page desenvolvida para portfólio de programação representando o **Acanthus**, um restaurante fictício que une tradição da culinária italiana e estética clássica greco-romana[cite: 9].

## Sobre o Projeto

O projeto foi construído do zero com foco em fundamentos de front-end, organização modular por componentes, identidade visual consistente e interatividade sem dependência de bibliotecas pesadas de UI ou frameworks complexos.

### Principais Funcionalidades e Destaques Técnicos

- **Identidade Visual & Design Tokens:** variáveis CSS (`:root`) para paleta em mármore/branco quente (`#faf8f3`), dourado/ocre (`#c89b2b`) e grafite escuro (`#231f1a`), combinando *Cinzel* nos títulos e *Plus Jakarta Sans* no corpo.
- **Emblema SVG Customizado (`AcanthusLogo`):** folha de acanto em SVG escalável com suporte a variantes de cor e disposição (`horizontal` / `stacked`).
- **Navbar Dinâmica (`Navbar`):** cabeçalho fixo com transição suave entre o modo transparente sobre o vídeo e o fundo claro com borda dourada ao sair da área do *Hero*, utilizando `IntersectionObserver`, além de ícones sociais em silhueta (`currentColor`).
- **Abertura em Vídeo (`Hero`):** banner em vídeo em *loop* com sobreposição de contraste, chamada principal e recorte estilizado na base.
- **História & Ementa Interativa (`StorySection` e `MenuSection`):** apresentação da proposta da casa e cardápio alimentado por dados estruturados em `src/data/menu.js`, com filtros dinâmicos via `useState`.
- **Reservas com Feedback (`ReservationSection`):** formulário controlado em React com estado reativo e tela de confirmação da solicitação.
- **Rodapé (`Footer`):** encerramento com emblema da marca, navegação rápida por âncoras e horários de funcionamento.

## Stack Tecnológica

- **React** + **Vite**
- **JavaScript (ES6+)** (`useState`, `useEffect`, `.map()`, `IntersectionObserver`)
- **CSS3 Puro** (variáveis CSS, Flexbox, CSS Grid, transições e responsividade)
- **SVG** para logotipos, divisores e ícones

## Estrutura de Pastas

```text
src/
├── components/
│   ├── AcanthusLogo/
│   ├── Footer/
│   ├── Hero/
│   ├── MenuSection/
│   ├── Navbar/
│   ├── ReservationSection/
│   └── StorySection/
├── data/
│   └── menu.js
├── App.jsx
├── index.css
└── main.jsx
```

## Como Rodar Localmente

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
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## Status do Projeto

Projeto concluído para fins de estudo e portfólio, aberto a melhorias visuais, acessibilidade e publicação em ambiente de produção.
