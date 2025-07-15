# Guia de Contribuição

Obrigado por considerar contribuir para o projeto XPense CRUD! 🎉

## Como Contribuir

### 1. Configuração do Ambiente

```bash
# Clone o repositório
git clone <repository-url>
cd xpense-crud

# Use a versão correta do Node.js
nvm use

# Instale as dependências
yarn install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Execute os testes para garantir que tudo está funcionando
yarn test
```

### 2. Fluxo de Desenvolvimento

1. **Fork** o repositório
2. **Clone** seu fork
3. **Crie** uma branch para sua feature: `git checkout -b feature/nova-funcionalidade`
4. **Faça** suas alterações
5. **Execute** os testes: `yarn test`
6. **Execute** o linter: `yarn lint`
7. **Commit** suas mudanças: `git commit -m "feat: adiciona nova funcionalidade"`
8. **Push** para sua branch: `git push origin feature/nova-funcionalidade`
9. **Abra** um Pull Request

### 3. Padrões de Código

- Use **TypeScript** para todo o código
- Siga os padrões do **ESLint** e **Prettier**
- Escreva **testes** para novas funcionalidades
- Use **mensagens de commit convencionais**
- Mantenha a **cobertura de testes** acima de 80%

### 4. Estrutura de Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: adiciona nova funcionalidade
fix: corrige bug importante
docs: atualiza documentação
style: ajustes de formatação
refactor: refatora código existente
test: adiciona ou corrige testes
chore: atualizações de build ou ferramentas
```

### 5. Executando o Projeto

```bash
# Desenvolvimento
yarn start:dev

# Produção
yarn build
yarn start:prod

# Testes
yarn test          # Testes unitários
yarn test:watch    # Testes em modo watch
yarn test:e2e      # Testes end-to-end
yarn test:cov      # Testes com cobertura

# Linting
yarn lint          # Verifica código
yarn lint --fix    # Corrige automaticamente

# Docker
make docker-build  # Constrói imagem
make docker-run    # Executa container
```

### 6. Estrutura do Projeto

```
src/
├── auth/           # Módulo de autenticação
├── entities/       # Entidades TypeORM
├── expense/        # Módulo de despesas
├── user/          # Módulo de usuários
├── app.module.ts  # Módulo principal
└── main.ts        # Ponto de entrada

test/              # Testes e2e
```

### 7. Reportando Problemas

Ao reportar bugs:

1. Use o template de issue
2. Inclua passos para reproduzir
3. Adicione logs de erro
4. Especifique o ambiente (OS, Node.js, etc.)

### 8. Sugerindo Funcionalidades

Para novas funcionalidades:

1. Abra uma issue primeiro para discussão
2. Descreva o caso de uso
3. Explique o comportamento esperado
4. Considere implementações alternativas

## Código de Conduta

Este projeto adere aos padrões de código aberto. Seja respeitoso e construtivo em todas as interações.

## Dúvidas?

Abra uma issue ou entre em contato através dos canais oficiais do projeto.

Obrigado por contribuir! 🚀
