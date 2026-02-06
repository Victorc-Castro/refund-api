## 💸 Refund API

[🇺🇸 Read this documentation in English](./README.md)

Refund API é uma API REST desenvolvida para gerenciar solicitações de reembolso em ambientes corporativos.

O sistema permite que colaboradores enviem solicitações de reembolso, enquanto gestores podem revisar, buscar e acompanhar essas solicitações, utilizando autenticação e controle de acesso baseado em papéis (RBAC).

## 👩‍💻 O que eu aprendi

Durante o desenvolvimento da Refund API, pratiquei conceitos fundamentais para a construção de APIs modernas, seguras e escaláveis. Os principais aprendizados incluem:

--> 1.Controle de acesso baseado em papéis (RBAC):
Implementação de papéis distintos de usuário (Employee e Manager), cada um com permissões específicas, para ter acesso seguro aos recursos e distinguir responsabilidades.

--> 2.Validação de dados com Zod:
Criação de schemas de validação para assegurar consistência dos dados e prevenir entradas inválidas.

--> 3.Modelagem de dados com Prisma ORM:
Design de modelos de dados relacionais utilizando o Prisma, definindo relacionamentos entre usuários, solicitações de reembolso e entidades relacionadas.

--> 4.Fluxo de reembolso e gerenciamento de status:
Implementação de um ciclo de vida controlado para os reembolsos, permitindo a criação, revisão e acompanhamento das solicitações com transições de estado.

--> 5.Autenticação e autorização:
Construção de um fluxo de autenticação seguro, aliado a middlewares de autorização para proteger endpoints sensíveis da aplicação.

--> 6.Gerenciamento de upload de arquivos:
Manipulação de comprovantes de reembolso com armazenamento em disco local, garantindo organização e tratamento adequado dos arquivos enviados.

## 💻 Estrutura do Projeto

├── node_modules # Dependências (ignorado pelo Git)

├── prisma       # Schema, migrations e client do Prisma

├── src          # Código fonte do backend

├── tmp          # Arquivos temporários (uploads locais)

├── .gitignore

├── package-lock.json

├── package.json

├── README.md

├── README-pt-BR.md

├── requests_insomnia.yaml  # Coleção de requisições para teste da API

└── tsconfig.json # Configurações do TypeScript

## 💾 Pré-requisitos

--> Node.js

--> npm ou yarn

--> Insomnia ou Postman (para testar os endpoints)

## 🚀 Como Rodar o Projeto

--> Clone o repositório

--> Instale as dependências

--> Execute as migrations do Prisma

--> Inicie o servidor em modo desenvolvimento

A API estará disponível na porta configurada do projeto.

## 🛠️ Testes da API com Insomnia

--> Localize o arquivo requests_insomnia.yaml

--> Importe o arquivo no Insomnia

--> Todas as requisições já estão configuradas para a URL local da API

Isso permite testar facilmente os fluxos de:

- criação de usuários

- autenticação

- solicitações de reembolso

- listagem de reembolsos

- filtragem de reembolso por id

- upload de arquivo

- visualização de upload de arquivo

## ⚙️ Tecnologias Utilizadas

--> Node.js

--> TypeScript

--> SQLite

--> Prisma ORM

--> Zod

--> Git & GitHub

## 📖 Documentação Detalhada

--> [Acessar Documentação no Notion](https://marked-plier-cb8.notion.site/Refund-API-pt-BR-2f846e0e5f808004af52d6cab978b387)
