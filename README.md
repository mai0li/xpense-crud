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

```bash
# Instalar dependências
yarn install

# Criar um arquivo .env na raiz do projeto com as variáveis necessárias (seguir .env.example)

# Executar o projeto
yarn start

# Executar suite de testes
yarn test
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
- O projeto utiliza SQLite para facilitar testes locais

---

Projeto desenvolvido para avaliação técnica.

## Suporte

- Base do projeto: [Documentação NestJS](https://docs.nestjs.com)
- Autor do projeto: [Pedro Maioli](https://github.com/mai0li)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
