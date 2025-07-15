<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Xpense CRUD API

API RESTful desenvolvida com NestJS para controle de despesas, com autenticação de usuários, validação de DTOs e envio de emails.

## Funcionalidades

- Autenticação de usuário
- CRUD de despesas protegido por autorização via token JWT gerado na etapa de autenticação 
- Validação de dados com class-validator
- Restrição de acesso: cada usuário só pode acessar suas próprias despesas
- Disparo de email ao cadastrar uma despesa

## Entidades

### Usuário
- id
- nome
- email
- senha

### Despesa
- id
- descrição (até 191 caracteres)
- data (não pode ser futura)
- valor (não pode ser negativo)
- usuário (relacionamento com tabela de usuários)

## Validações

- Descrição obrigatória, até 191 caracteres
- Data obrigatória, não pode ser futura
- Valor obrigatório, não pode ser negativo
- Despesa sempre atrelada a um usuário existente

## Como rodar o projeto

### Execução tradicional

```bash
# Instalar dependências
yarn install

# Criar um arquivo .env na raiz do projeto com as variáveis necessárias (seguir .env.example)

# Executar o projeto
yarn start

# Executar suite de testes
yarn test
```

### Execução com Docker

#### Pré-requisitos
- Docker
- Docker Compose

#### Configuração

1. **Configure as variáveis de ambiente:**
   ```bash
   # Copie o arquivo de exemplo
   cp .env.example .env
   
   # Edite o arquivo .env com suas configurações
   # Especialmente as variáveis SMTP_* para envio de emails
   ```

2. **Execute com Docker Compose:**
   ```bash
   # Construir e executar todos os serviços
   docker-compose up --build
   
   # Ou executar em background
   docker-compose up -d --build
   ```

3. **A aplicação estará disponível em:**
   - API: http://localhost:3000
   - Documentação Swagger: http://localhost:3000/api
   - PostgreSQL: localhost:5432

#### Comandos úteis

```bash
# Parar todos os serviços
docker-compose down

# Parar e remover volumes (limpa o banco)
docker-compose down -v

# Ver logs da aplicação
docker-compose logs app

# Ver logs do banco
docker-compose logs db

# Executar comandos dentro do container
docker-compose exec app yarn test

# Acessar shell do container
docker-compose exec app sh
```

#### Usando o Makefile (opcional)

O projeto inclui um Makefile com comandos convenientes:

```bash
# Instalar dependências
make install

# Executar com Docker
make docker-up

# Parar Docker
make docker-down

# Executar testes
make test

# Ver todos os comandos disponíveis
make help
```

#### Estrutura dos serviços

- **app**: Aplicação NestJS
- **db**: PostgreSQL 15

#### Variáveis de ambiente para Docker

O Docker Compose utiliza as variáveis do arquivo `.env`. As principais são:

```env
# Banco de dados (PostgreSQL no Docker)
DB_TYPE=postgres
DB_HOST=db
DB_PORT=5432
DB_USERNAME=xpense_user
DB_PASSWORD=xpense_password
DB_DATABASE=xpense_db

# SMTP (configure com seus dados)
SMTP_HOST=seu-smtp-host
SMTP_PORT=587
SMTP_USER=seu-email
SMTP_PASS=sua-senha
SMTP_FROM=seu-email

# JWT
JWT_SECRET=seu-jwt-secret-super-seguro
```

## Testes

- Testes unitários e e2e cobrindo autenticação, validação e regras de negócio
- Serviço de email mockado nos testes

## Boas práticas

- Código limpo e organizado (Clean Code)
- Uso de DTOs para validação
- Controllers enxutos, lógica nos services
- Segredos e configs via variáveis de ambiente

## Observações

- Para produção, configurar corretamente as variáveis de ambiente e SMTP
- O projeto utiliza SQLite para desenvolvimento local tradicional
- Com Docker, utiliza PostgreSQL para maior compatibilidade com produção
- O Docker Compose configura automaticamente o banco e as dependências
- Certifique-se de configurar as variáveis SMTP_* no arquivo .env para o envio de emails funcionar

---

Projeto desenvolvido para avaliação técnica.

## Suporte

- Base do projeto: [Documentação NestJS](https://docs.nestjs.com)
- Autor do projeto: [Pedro Maioli](https://github.com/mai0li)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
