# 🎬 DIÁRIO DE SÉRIES (Projeto Fase 2 - Des. Frontend - PUCRS)

---

## 1. IDENTIFICAÇÃO DO ALUNO

* **Nome:** Luciano Vallier
* **Disciplina:** Desenvolvimento de Sistemas Frontend
* **Curso:** Análise e Desenvolvimento de Sistemas - PUCRS

---

## 2. DESCRIÇÃO DO PROJETO

O Diário de Séries é uma aplicação web desenvolvida em React, integrada a uma API REST local. O sistema realiza as operações de CRUD completo (cadastrar, listar, editar e deletar séries), utiliza roteamento de páginas com React Router Dom, interface de usuário construída com a biblioteca Material-UI (MUI) e requisições HTTP gerenciadas via Axios.

---

## 3. DESCRIÇÃO DOS COMPONENTES

* **App.jsx:** Componente principal configurado com BrowserRouter, Routes e Route para gerenciar o roteamento das páginas da aplicação.

* **api.js:** Arquivo de serviço responsável pela instância do Axios configurada com a URL base da API REST (`http://localhost:5000`).

* **NavBar.jsx:** Barra de navegação estilizada com o componente AppBar do Material-UI, permitindo alternar entre as telas por meio dos links do React Router.

* **Home.jsx:** Página inicial contendo mensagem de boas-vindas e apresentação do projeto.

* **Sobre.jsx:** Tela informativa que apresenta as tecnologias utilizadas e os requisitos atendidos na Fase 2 da disciplina.

* **SerieForm.jsx:** Formulário utilizado para cadastro e edição de séries. Utiliza o hook `useParams` para capturar o ID da série e realiza requisições aos endpoints `GET /series/:id`, `POST /series` e `PUT /series` por meio do Axios.

* **SerieList.jsx:** Exibe a lista de séries cadastradas obtidas por meio do endpoint `GET /series`, com formatação das datas no padrão brasileiro (DD/MM/AAAA). Possui funcionalidades de edição e remoção utilizando `DELETE /series/:id`.

---

## 4. COMO EXECUTAR A APLICAÇÃO

### 4.1 Pré-requisitos

* Node.js instalado.
* VS Code ou outro editor de código.
* API `serieJournal-api` disponível.

### 4.2 Execução da API

1. Clone o repositório da API.
2. Acesse a pasta:

```bash
cd ./DesenvolvimentoFrontend/serieJournal-api/
```

3. Instale as dependências:

```bash
npm install
```

## 4. COMO EXECUTAR A APLICAÇÃO

### 4.1 Pré-requisitos

* Node.js instalado.
* VS Code ou outro editor de código.
* API REST fornecida pela disciplina em execução.

### 4.2 Execução do Frontend

1. Abra a pasta do projeto frontend.
2. Instale as dependências:

```bash
npm install
```

3. Certifique-se de que a API REST fornecida pela disciplina esteja em execução.
4. Inicie o frontend:

```bash
npm start
```

A aplicação será executada em:

`http://localhost:3000`

A aplicação utiliza a API REST fornecida pela disciplina, configurada no arquivo `src/services/api.js`, com a URL base `http://localhost:5000`.

---

## 5. COMO EXECUTAR OS TESTES

Os testes automatizados foram desenvolvidos utilizando Jest e React Testing Library.

Para executar os testes:

1. Abra o terminal integrado do VS Code na raiz do projeto frontend.
2. Execute:

```bash
npm test -- --watchAll=false
```

Os testes verificam a renderização de componentes, navegação, listagem de séries, exclusão de séries e cadastro de novas séries por meio da API.

Resultado esperado:

```text
Test Suites: 4 passed, 4 total
Tests:       6 passed, 6 total
```

---

## 6. PRINTS DA APLICAÇÃO

### Tela Inicial

![Tela Inicial](./public/prints/inicio.png)

### Formulário de Cadastro

![Formulário de Cadastro](./public/prints/cadastro.png)

### Listagem de Séries

![Listagem de Séries](./public/prints/lista.png)

### Tela Sobre

![Tela Sobre](./public/prints/sobre.png)

---

## 7. TECNOLOGIAS UTILIZADAS

* **React.js** — Biblioteca principal.
* **React Router Dom** — Roteamento de páginas.
* **Material-UI / MUI** — Biblioteca de componentes de interface.
* **Axios** — Cliente HTTP para integração com a API REST.
* **Jest e React Testing Library** — Testes automatizados de componentes e funcionalidades.
