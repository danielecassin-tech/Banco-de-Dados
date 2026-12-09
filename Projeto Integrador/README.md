## Primeiro eu fiz a criação da tabela destinos:
```sql
CREATE TABLE destinos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    pais VARCHAR(100) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    descricao TEXT,
    tipo VARCHAR(100),
    preco_medio NUMERIC(10,2),
    imagem VARCHAR(255)
);
```

## Criando a tabela de oportunidades:
```sql
CREATE TABLE oportunidades(
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descricao TEXT,
    modalidade VARCHAR(100) NOT NULL,
    tipo_bolsa VARCHAR(100) NOT NULL,
    requisitos TEXT,
    prazo_inscricao DATE,
    custo_estimado NUMERIC(10,2),
    link_oficial VARCHAR(100) NOT NULL,
    destino_id INTEGER,

    FOREIGN KEY (destino_id) REFERENCES destinos(id)
);
```
### Criando a table administradores:
```sql
CREATE TABLE administradores (
    id SERIAL PRIMARY KEY,
    usuario VARCHAR(100) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL
);
```

### Teste:
```sql
INSERT INTO destinos (pais, cidade, idioma)
VALUES
('Canadá', 'Toronto', 'Inglês'),
('Irlanda', 'Dublin', 'Inglês'),
('Estados Unidos', 'Los Angeles', 'Inglês');
```

### Conexão das tabelas:
```sql
SELECT
    oportunidades.titulo,
    oportunidades.modalidade,
    destinos.pais
FROM oportunidades
INNER JOIN destinos
ON oportunidades.destino_id = destinos.id;
```

# 🌍 World Explorer

**Sistema Web de Agência de Viagens**

## 📌 Sobre o projeto

O **World Explorer** é um sistema web desenvolvido com o objetivo de apresentar destinos turísticos e pacotes de viagens, permitindo que os usuários explorem opções de viagem e gerenciem suas contas.

O sistema possui uma área pública para visitantes, uma área exclusiva para clientes e um painel administrativo para gerenciamento das informações.

O projeto foi desenvolvido como parte do Projeto Integrador do curso de Desenvolvimento de Sistemas do SENAI.

## 🎯 Objetivo

Desenvolver uma aplicação web que simule o funcionamento de uma agência de viagens, utilizando tecnologias de desenvolvimento frontend e backend, com integração a um banco de dados relacional.

## 🛠️ Tecnologias utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

### Backend
- PHP
- API REST
- Sessões PHP

### Banco de dados
- PostgreSQL

### Ferramentas
- Visual Studio Code
- Git e GitHub
- Live Server
- Thunder Client ou Postman

## ✨ Funcionalidades

### Área pública
- Página inicial.
- Apresentação da agência.
- Consulta de destinos turísticos.
- Consulta de pacotes de viagens.
- Exibição de pacotes em destaque.

### Área do cliente
- Cadastro de clientes.
- Login e autenticação.
- Acesso ao painel do cliente.
- Visualização e atualização do perfil.
- Consulta de pacotes disponíveis.

### Área administrativa
- Acesso administrativo.
- Cadastro de destinos.
- Listagem de destinos.
- Edição de destinos.
- Exclusão de destinos.
- Cadastro de pacotes.
- Listagem de pacotes.
- Edição de pacotes.
- Exclusão de pacotes.
- Gerenciamento de clientes.

## 🗂️ Estrutura do projeto

```text
World-Explorer/
│
├── backend/
│   ├── config/
│   │   └── conexao.php
│   │
│   ├── api/
│   │   ├── destinos.php
│   │   ├── pacotes.php
│   │   ├── login.php
│   │   ├── cadastro.php
│   │   ├── verificar_sessao.php
│   │   ├── perfil.php
│   │   └── atualizar_perfil.php
│   │
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── destinos.html
│   ├── pacotes.html
│   ├── sobre.html
│   ├── contato.html
│   │
│   ├── autenticacao/
│   │   └── login.html
│   │
│   ├── cliente/
│   │   ├── cadastro.html
│   │   ├── painel.html
│   │   └── perfil.html
│   │
│   ├── admin/
│   │   ├── dashboard.html
│   │   ├── destinos.html
│   │   ├── pacotes.html
│   │   └── clientes.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── login.js
│       ├── cadastro.js
│       ├── destinos.js
│       ├── pacotes.js
│       ├── pacotes-destaque.js
│       ├── script.js
│       ├── cliente/
│       │   └── painel.js
│       └── admin/
│           ├── destinos.js
│           ├── pacotes.js
│           └── clientes.js
│
└── README.md
```

*Observação: a estrutura acima representa a organização planejada; ajuste os nomes conforme os arquivos efetivamente presentes no repositório.*

## 🗄️ Banco de dados

O projeto utiliza PostgreSQL para armazenar as informações do sistema.

Entre os dados gerenciados estão:

- Destinos turísticos.
- Pacotes de viagens.
- Clientes e informações de cadastro.

A conexão com o banco de dados é realizada pelo backend PHP.

## 🔗 Comunicação entre frontend e backend

O frontend utiliza JavaScript e a função `fetch()` para realizar requisições HTTP às APIs desenvolvidas em PHP.

As operações permitem:

- **Create:** cadastrar informações.
- **Read:** consultar e listar informações.
- **Update:** atualizar registros.
- **Delete:** excluir registros.

As informações são persistidas no PostgreSQL.

## ⚙️ Como executar o projeto

### 1. Pré-requisitos

Instale e configure:

- PHP.
- PostgreSQL.
- Visual Studio Code.
- Extensão Live Server.

### 2. Configurar o banco de dados

Crie o banco de dados `world_explorer` no PostgreSQL.

Configure as informações de conexão no arquivo `.env`, conforme a configuração utilizada pelo projeto.

**Importante:** não publique o arquivo `.env` no GitHub, pois ele contém informações privadas de conexão.

### 3. Iniciar o backend

Abra o terminal na pasta `backend` e execute:

```bash
php -S 127.0.0.1:8000
```

O backend ficará disponível em:

```text
http://127.0.0.1:8000
```

### 4. Iniciar o frontend

Abra a pasta `frontend` no Visual Studio Code.

Clique com o botão direito em `index.html` e selecione **Open with Live Server**.

O frontend será aberto pelo Live Server, normalmente em:

```text
http://127.0.0.1:5501/frontend/
```

### 5. Testar o sistema

Acesse o site pelo navegador e teste as funcionalidades disponíveis.

As rotas da API também podem ser testadas utilizando Thunder Client ou Postman.

## 🔐 Segurança

O projeto utiliza recursos como:

- Autenticação de usuários.
- Controle de acesso entre clientes e administradores.
- Sessões PHP.
- Armazenamento de senhas com hash no backend.
- Proteção das informações de conexão com o banco de dados por meio de arquivo `.env`.

## 👥 Equipe

Projeto desenvolvido por estudantes do curso de Desenvolvimento de Sistemas do SENAI.

## 📚 Contexto acadêmico

Projeto Integrador — Desenvolvimento de Sistemas.

**Tecnologia escolhida:** PHP + PostgreSQL.

**Tema:** Agência de viagens — World Explorer.

## 📄 Licença

Projeto desenvolvido para fins educacionais.