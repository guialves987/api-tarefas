# API de Tarefas

API RESTful para gerenciamento de tarefas com autenticação JWT, desenvolvida como projeto de portfólio.

## Tecnologias

- Node.js
- Express
- Prisma ORM
- SQLite
- JWT (JSON Web Token)
- Bcrypt

## Funcionalidades

- Cadastro e login de usuários com senha criptografada
- Autenticação via token JWT
- Criar, listar, editar e deletar tarefas
- Cada usuário acessa apenas as próprias tarefas

## Como rodar localmente

**Pré-requisitos:** Node.js instalado
```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/api-tarefas.git

# Entrar na pasta
cd api-tarefas

# Instalar dependências
npm install

# Rodar as migrations do banco
npx prisma migrate dev

# Iniciar o servidor
npm run dev
```

O servidor vai rodar em `http://localhost:3000`

## Rotas da API

### Usuários
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /usuarios/cadastro | Cadastra um novo usuário |
| POST | /usuarios/login | Faz login e retorna token JWT |

### Tarefas — requer token JWT
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /tarefas | Cria uma nova tarefa |
| GET | /tarefas | Lista todas as tarefas do usuário |
| PUT | /tarefas/:id | Edita uma tarefa |
| DELETE | /tarefas/:id | Deleta uma tarefa |

## Autor

Guilherme Alves — [LinkedIn](https://www.linkedin.com/in/guialvesads/) — [GitHub](https://github.com/guialves987)