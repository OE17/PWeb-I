<div align="center">

<img src="src/assets/LogoSite.png" alt="Logo da JOLP Studio" width="160" />

# 🎮 JOLP Studio — O Culto das Asas Brancas

**Um RPG de Aventura e Suspense Brasileiro ambientado em Fortaleza, Ceará**

[![Status](https://img.shields.io/badge/Vers%C3%A3o-V.alpha%201.1-F6FF00?style=for-the-badge&labelColor=151621)](src/pages/Inicio.jsx)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=19253B)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=19253B)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-8.5-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white&labelColor=19253B)](https://reactrouter.com/)
[![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?style=for-the-badge&logo=eslint&logoColor=white&labelColor=19253B)](https://eslint.org/)

</div>

---

## 📖 Sobre o Jogo

Desenvolvido pela equipe independente **JOLP Studio**, **O Culto das Asas Brancas** é um RPG de Aventura e Suspense com combate por turnos. Na história, acompanhamos um jovem brasileiro que acaba de ingressar no ensino médio em uma instituição renomada de **Fortaleza (CE)** e se vê envolvido em acontecimentos bizarros e em uma conspiração sinistra que precisará desvendar para salvar sua amiga e superar seus próprios traumas.

- **Ambientação Brasileira:** Uma versão ficcional de Fortaleza repleta de referências à nossa cultura e cotidiano.
- **Progressão de Clima:** A narrativa evolui gradualmente de uma atmosfera escolar leve para um mistério tenso e nebuloso.
- **Combate por Turnos:** Encontros estratégicos com curva de dificuldade refinada a cada atualização.

---

## 🖼️ Prévia Visual

<table>
  <tr>
    <td align="center"><img src="src/assets/Carrosel1.png" alt="Screenshot 1 — O Culto das Asas Brancas" /></td>
    <td align="center"><img src="src/assets/Carrosel2.png" alt="Screenshot 2 — O Culto das Asas Brancas" /></td>
    <td align="center"><img src="src/assets/Carrosel3.png" alt="Screenshot 3 — O Culto das Asas Brancas" /></td>
  </tr>
</table>

---

## ✨ Páginas e Funcionalidades

| Rota | Página | Destaques |
| :--- | :--- | :--- |
| `/` | **Início** | Apresentação do jogo, efeito de inclinação 3D (`useTilt3D`), carrossel com pausa automática no foco/hover e notas da versão atual. |
| `/download` | **Download** | Personagem animado com balão de fala responsivo e seletor de plataformas (**Windows**, **Linux** e **Mac**) com navegação por teclado e ARIA Tabs. |
| `/contato` | **Contato** | Canal direto via `mailto:` para envio de sugestões, feedbacks e reporte de bugs. |

### Destaques Técnicos
- **CSS Modules & Design Tokens Fluidos:** Isolamento total de estilos por componente e tipografia/espaçamento responsivos via `clamp()` (de `320px` a telas ultrawide).
- **Acessibilidade (WCAG / ARIA):** HTML semântico, suporte completo a teclado (`Tab`, setas nas abas e `Esc` no menu mobile), indicadores compatíveis com `forced-colors` e respeito a `prefers-reduced-motion`.
- **Performance:** Priorização de imagem LCP (`fetchPriority="high"`), carregamento assíncrono de fontes via `preconnect` e zero dependências legadas de UI.

---

## 🛠️ Stack e Identidade Visual

| Camada | Tecnologia | Uso no Projeto |
| :--- | :--- | :--- |
| **UI** | React `19.3` | Componentização, hooks customizados e gerenciamento de estado |
| **Roteamento** | React Router `8.5` | Navegação SPA com `NavLink`, restauração de scroll e fallback de rotas |
| **Build & Dev** | Vite `8.4` | Bundler, HMR instantâneo e plugin customizado de inicialização |
| **Estilização** | CSS Modules + Custom Properties | Escopo local, animações fluidas e tema escuro padronizado |
| **Qualidade** | ESLint `10` (Flat Config) | Padronização de código e validação das regras de React Hooks |

**Tipografia & Paleta Principal:**
- **Fontes:** `Pixelify Sans` (corpo e títulos), `Press Start 2P` (navegação arcade), `Open Sans` (marca) e `Aldrich` (legendas).
- **Cores:** Fundo `#151621` · Cabeçalho `#19253B` · Superfícies `#272336` · Destaque Neon `#F6FF00`.

---

## 📂 Estrutura do Projeto

```text
JOLP STUDIO WEB V3/
├── public/
│   └── logo-jolp.png            # Favicon do site
├── scripts/
│   └── startup.js               # Animação interativa de inicialização no terminal
├── src/
│   ├── assets/                  # Imagens do carrossel, logo, personagem e ícones SVG
│   ├── components/
│   │   ├── Header.jsx           # Cabeçalho fixo com navegação desktop e drawer mobile
│   │   └── Header.module.css
│   ├── hooks/
│   │   └── useTilt3D.js         # Hook reutilizável para efeito de perspectiva 3D no mouse
│   ├── pages/
│   │   ├── Inicio.jsx           # Landing page, sinopse, carrossel e changelog
│   │   ├── Inicio.module.css
│   │   ├── Download.jsx         # Central de downloads multiplataforma com abas acessíveis
│   │   ├── Download.module.css
│   │   ├── Contato.jsx          # Página de contato e feedback
│   │   └── Contato.module.css
│   ├── App.jsx                  # Layout base, rotas e rodapé
│   ├── App.css
│   ├── index.css                # Design tokens, reset global e acessibilidade
│   └── main.jsx                 # Ponto de entrada React
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- **Node.js** `>= 20.19` (ou `>= 22.12` / `24+`)
- **npm**

### Passo a Passo

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/jolp-studio.git

# 2. Acesse o diretório do projeto
cd "JOLP STUDIO WEB V3"

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

> 💡 **Dica:** Para iniciar com a animação retrô personalizada da JOLP Studio no terminal, execute `npm run jolp`!

### Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite na porta `3000` |
| `npm run jolp` | Exibe a animação personalizada no terminal e inicia o Vite |
| `npm run build` | Gera o pacote otimizado de produção na pasta `dist/` |
| `npm run preview` | Serve localmente a build de produção gerada |
| `npm run lint` | Analisa o código-fonte em busca de erros e boas práticas com ESLint |

---

## 🎯 Notas da Versão — `V.alpha 1.1`

- ✅ Adição de novos personagens
- ✅ Adição de novos cenários
- ✅ Melhorias no sistema de combate e balanceamento de dificuldade

---

## 📬 Contato

Tem sugestões de mecânicas, encontrou algum bug ou quer falar com a equipe?

- **E-mail:** [jolpstudio@example.com](mailto:jolpstudio@example.com)

---

<div align="center">
  <p>Desenvolvido com 💜 pela equipe <strong>JOLP Studio</strong></p>
  <p><sub>© 2026 JOLP Studio Softworks — Todos os direitos reservados.</sub></p>
</div>
