# 🛒 Digital Store (Drip Store)

E-commerce frontend desenvolvido em **React + Vite** com design premium e componentização rigorosa.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![CSS](https://img.shields.io/badge/CSS-Custom%20Properties-blue)

## 📋 Sobre o Projeto

Digital Store é um e-commerce de tênis/sneakers puramente frontend, desenvolvido como projeto de demonstração. O foco é na qualidade visual, componentização e arquitetura limpa.

### Funcionalidades
- 🏠 **Home Page** — Hero banner animado (stagger reveal e parallax), coleções em destaque e produtos em alta.
- 📦 **Listagem de Produtos** — Grid dinâmico com ordenação, filtros laterais funcionais em tempo real.
- 👟 **Detalhes do Produto** — Galeria de imagens 3D slide, seleção interativa de cor/tamanho e BuyBox completo.
- 🛒 **Carrinho (*Cart Drawer*)** — Painel lateral deslizante ultra suave com backdrop blur e subtotal automático interligado aos produtos via `CartContext`.
- 🔔 **Toasts e Feedback** — Sistema de notificação sutil animado com perspective 3D para ações como "Adicionado ao Carrinho" via `ToastContext`.
- 📱 **Responsivo e Acessível** — Adequação para Mobile, e suporte a `prefers-reduced-motion` no sistema de animação.

## 🚀 Como Rodar

### Pré-requisitos
- [Node.js](https://nodejs.org/) (v18+)

### Instalação e Execução

```bash
# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── BuyBox.jsx       # Interação e botões essenciais da visão do produto
│   ├── CartDrawer.jsx   # Header/Overlay interativo do carrinho
│   ├── FilterGroup.jsx  # Seleção interativa de atributos da navegação (checkbox/radio)
│   ├── Footer.jsx       # Rodapé global corporativo
│   ├── Gallery.jsx      # Slide de apresentação fotográfica do protudo
│   ├── Header.jsx       # Menu principal e Badge do carrinho interativo
│   ├── Layout.jsx       # Estrutura roteável padrão
│   ├── ProductCard.jsx  # Grid card individualizado (com tilt 3D e Ripple event)
│   ├── ProductListing.jsx # Módulo Grid do ProductCards
│   ├── ProductOptions.jsx # Seletor dinâmico de características (cor, calçados)
│   ├── Section.jsx      # Base revelável do layout da página
│   └── ToastContainer.jsx   # Fila processada em memória para Feedbacks nativos (sucesso, alerta, info)
│
├── context/             # Gerenciamento de Estado Global do Frontend
│   ├── CartContext.jsx  # Reducer: gerencia a lógica complexa das compras do carrinho
│   ├── ToastContext.jsx # Provê invocações flexíveis à emissão de notificações efêmeras 
│   └── WishlistContext.jsx  # Sistema elementar de Wishlist
│
├── hooks/               # Custom Hooks
│   ├── useMouseTilt.js    # RAF-based mouse mapping para perspectiva 3D
│   ├── useParallax.js     # RAF-based passive scroll modifier de background
│   └── useScrollReveal.js # IntersectionObserver mapping 
│
├── pages/               # Páginas da aplicação via roteador
│   ├── HomePage.jsx     # Página inicial interativa
│   ├── ProductListingPage.jsx # Listagem de produtos (Navegação estrutural por atributos)
│   └── ProductViewPage.jsx    # Detalhes de um produto específico com fluxo contextual
│
├── App.jsx              # Configuração de contexto e roteamento primário
├── mockData.js          # Simulador de DB
├── animations.css       # Core Engine Visual e utilitários keyframes 
├── index.css            # Design System primário (tokens, resets, layout)
└── main.jsx             # Entry script
```

## 🎨 Design Tokens

| Token        | Cor       | Uso                    |
|-------------|-----------|------------------------|
| `primary`   | `#C92071` | Cor principal da marca |
| `secondary` | `#B5B6F2` | Cor secundária         |
| `tertiary`  | `#991956` | Variante escura        |
| `warning`   | `#F6AA1C` | Botões "Premium" (ex: Checkout gradient, BuyButton) |
| `success`   | `#52CA76` | Feedbacks positivos e Badges discount |

## 🛠️ Stack Tecnológica

- **React 19** — Componentização avançada (Context API, useReducer, Custom hooks)
- **React Router DOM** — SPA routing
- **Vite** — HMR Build Tooling
- **CSS Vanilla (Módulos Flex e Grid)** — Custom Properties
- **Animações 3D** — CSS 3D Transforms / Perspective / BackDrop Filter
- **Google Fonts** — Inter

## 📄 Licença

Este projeto é apenas para fins educacionais e de demonstração.
