# 🛒 Digital Store API

Este repositório contém o código-fonte da **Digital Store API**, um serviço de *backend* robusto e testável projetado para orquestrar as operações de um e-commerce. Construída utilizando o ecossistema Javascript (Node.js), a aplicação expõe uma arquitetura RESTful que lida com alta complexidade transacional e relacional, gerenciando usuários, inventário de produtos e hierarquia de categorias.

A API inclui testes de E2E (*End-to-End*), autenticação segura e também disponibiliza um *Dashboard Frontend Simplificado* integrado para facilitar testes manuais de estado no banco de dados.

---

## 🛠️ Stack Tecnológica & Arquitetura

O projeto adota o **Padrão MVC Modular** (Model-View-Controller, adaptado para REST API), onde a camada lógica de negócio (*Controllers*) intermedia as requisições HTTP gerenciadas pelas *Routes*, injetando ou recuperando dados das tabelas de negócio do banco de dados mapeadas pelos *Models*.

*   **Runtime & Framework:** Node.js + Express.js
*   **Banco de Dados & ORM:** MySQL (Produção) / SQLite3 (Testes) gerenciados pelo `Sequelize` (ActiveRecord Pattern).
*   **Segurança:** JSON Web Tokens (JWT) para proteção por *Bearer Token*, e `bcrypt` para *hashing* seguro de credenciais.
*   **Qualidade de Código & Testes:** Suíte implementada utilizando `Jest` aliado ao `Supertest` para mocar requisições HTTP e varrer *assertions* contra um banco de memória (In-Memory Database), prevenindo poluição da base de dados principal.
*   **Configuração de Ambiente:** Variáveis isoladas com `dotenv`.

---

## 📂 Visão Geral da Estrutura

```text
backend/
├── public/                 # Dashboard Frontend (HTML/JS/CSS p/ Testes visuais)
├── src/                    # Raiz da Aplicação
│   ├── config/             # Configurações nativas (Instância de conexão DB)
│   ├── controllers/        # Lógica HTTP, Manipulação Dinâmica e Transações(Sequelize Transactions)
│   ├── middleware/         # Handlers reutilizáveis (Auth via JWT, Global Error Handler)
│   ├── models/             # Mapping Relacional (User, Product, Category, Pivots)
│   ├── routes/             # Definição e agrupamento de Endpoints HTTP (v1/...)
│   ├── app.js              # Setup da instância Express, injeção de rotas e estáticos
│   └── server.js           # Ponto de Partida, Bind do Express à Porta e Sync do BD
├── tests/                  # Suíte de Testes (.test.js) e Mocking
├── .env                    # Variáveis Ambientais de Conexão (Não comitado)
└── package.json            # Hub de Scripts e Dependências (npm)
```

---

## 🚀 Guia de Execução Técnica

### Pré-requisitos
Certifique-se de que a máquina a hospedar a inicialização preencha os seguintes requisitos:
- **Node.js** (versão LTS recomendada, 18.x+) e gerenciador `npm`.
- **Servidor MySQL** instalado e rodando (e.g., nativo porta `3306`, Docker container, ou XAMPP).

### 1. Clonagem e Instalação
Faça o clone no seu ambiente e instale as árvores de dependência via CLI:
```bash
# Na raiz do seu pacote (backend/)
npm install
```

### 2. Infraestrutura do Banco (Database Provider)
A API exige a existência do "schema" no MySQL.
Acesse o prompt do seu banco transacional ou gerenciador (phpMyAdmin/DBeaver) e crie o espaço:
```sql
CREATE DATABASE digital_store;
```
*Atenção: Apenas crie a Database. O ORM encarregará-se das migrações e de sincronizar as chaves estrangeiras (`sync({ alter:true })` em desenvolvimento).*

### 3. Configuração de Variáveis (Environments)
Crie na raiz do repositório um arquivo `.env` contendo as suas credenciais. Utilize o template base:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=digital_store
DB_USER=root
DB_PASS=SuaSenhaAqui (Ou não preencha nada se o root for isento)

JWT_SECRET=sua_chave_criptografica_privada
JWT_EXPIRES_IN=24h

PORT=3000
NODE_ENV=development
```

### 4. Partida da Aplicação
Suba o servidor em modo hot-reload (`nodemon`):

```bash
npm run dev
```

Você deverá receber os retornos de que todas as *models* foram sincronizadas, as requisições HTTP permitidas até `50mb`, e o serviço ouvindo conexões `(http://localhost:3000)`.

---

## 🧪 Suíte de Automação (Testes de Integração)

O ambiente foi configurado para **bypass** de persistência relacional. Ao invocar os testes, a aplicação constrói em tempo de execução um banco `sqlite::memory:` garantindo zero dependência de portas (3306) ativas:

```bash
npm test
```
*O Jest irá injetar o pipeline com variáveis nativas forçadas para `NODE_ENV=test` e devolver a métrica de cobertura (Coverage) cruzando Rotas vs HTTP Methods.*

---

## 💻 Interface de Teste (Dashboard do Cliente)
Visando escalabilidade e facilidade de manipulação sem o uso de `Postman` ou `CURL`, a aplicação hospeda rotas fixas no middleware superior servindo os arquivos estáticos (`/public`). 

Acesse via navegador `http://localhost:3000` para usufruir de uma interface robusta baseada em Glassmorphism capaz de forçar o tráfego da API, gerar JWT (Headers) em localStorage localmente, e manipular produtos salvando strings Base64 transformificadas em mídias no disco.

---

## 📌 Topologia da API (Mapeamento de Rotas)
### Usuários (`/v1/user`)
- `POST /token` - Negocia credenciais por JWT assinados.
- `GET /:id` - Localiza instâncias removendo fragmentos confidenciais da model (`attributes: {exclude: ['password']}`).
- `POST /` - Dispara validadores e converte Payload para Hash (Bcrypt).
- `PUT/DELETE` (Protected) - Destroem via CASCADE ou mutam dados sensíveis.

### Produtos (`/v1/product`)
- `POST /` (Protected) - Controller complexo englobando instâncias paralelas em `sequelize.transaction()` garantindo commit/rollback transacional de Tabelas Relacionais (*Images, Options, Category_Pivots*).
- `GET /search` - Busca de cláusulas compostas baseada em limites (limit, page), matching parcial via SQL `LIKE` e restrições cruzadas (HasMany/BelongsTo) de *price-range* ou arrays condicionantes.
- `GET/PUT/DELETE /:id` (Protected) - Exclusão física das referências de disco (`fs.unlinkSync()`) e remoção das *foreign keys*.

### Categorias (`/v1/category`)
- `GET /search` - Similar à regra anterior, manipulação baseada em *Slugs*, limitadores de paginação dinâmica e condicional ternária do campo booleano `use_in_menu`.
- Criação e mutação atreladas a autorização estrita (*Protected Routes*).
