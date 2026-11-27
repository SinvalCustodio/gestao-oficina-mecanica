# Garagem+ — Gestão automotiva

Aplicação web para organizar clientes, veículos e ordens de serviço de uma oficina mecânica. A interface foi construída com React e Vite; os dados locais de demonstração são salvos no navegador.

## Funcionalidades

- Login com validação de e-mail e senha e opção para mostrar ou ocultar a senha.
- Cadastro de conta com dados pessoais e autenticação no backend.
- Painel inicial com indicadores e atalhos para as principais áreas.
- Cadastro, consulta, edição e exclusão de clientes, veículos e ordens de serviço.
- Pesquisa de clientes, veículos e ordens de serviço.
- Interface adaptável a computadores e dispositivos móveis.

> **Atenção:** contas e senhas são armazenadas no backend local, com senhas protegidas por BCrypt e sessão em cookie `HttpOnly`. Os dados operacionais ainda incluem armazenamento local de demonstração; configure HTTPS, CORS e cookies seguros antes de disponibilizar o sistema em produção.

## Tecnologias

- React 19
- Vite
- Tailwind CSS
- JavaScript
- Spring Boot e Spring Security
- H2 para contas e clientes
- LocalStorage para dados operacionais de demonstração

## Requisitos

- Node.js e npm. Consulte a versão recomendada pelo Vite para a versão instalada no projeto.
- Java 25 ou superior e Maven para executar o backend.

## Executar localmente

Abra um terminal na pasta do projeto e execute:

```bash
npm install
npm run dev
```

Em outro terminal, inicie a API:

```powershell
cd backend
mvn spring-boot:run
```

O Vite informará o endereço local, normalmente `http://localhost:5173`; a API inicia em `http://localhost:8080`.

Para validar as alterações e preparar uma versão de produção:

```bash
npm run lint
npm run build
```

## Criar uma conta

Na tela inicial, selecione **Criar minha conta** e informe nome, e-mail e senha. O telefone é opcional. A senha deve ter ao menos 8 caracteres, com letras maiúsculas, minúsculas e números. Depois do cadastro, entre com o e-mail e a senha escolhidos.

O backend salva as senhas com BCrypt e usa uma sessão protegida por cookie `HttpOnly` e CSRF. A API precisa estar em execução para cadastrar, autenticar ou consultar clientes. Consulte [backend/README.md](./backend/README.md) para detalhes de configuração.

## Histórico de alterações

### 2026-11-26 — Cadastro e autenticação

- Adicionadas páginas de cadastro e login com navegação entre elas, validação de dados e confirmação de senha.
- Criada autenticação no backend com BCrypt, sessão segura, proteção CSRF e validação de e-mail único.
- Removidas as credenciais padrão em texto puro do navegador e protegidos os endpoints de clientes.
- Testados cadastro, hash da senha, duplicidade de e-mail, login, sessão, autorização e logout.

### 2026-11-12 — Execução e verificação

- Corrigida a origem dos clientes nos formulários de veículos e ordens de serviço: ambos agora consultam a API usada pela tela de clientes e apresentam estados de carregamento e erro.
- Ajustadas as configurações de execução e depuração do VS Code para iniciar o Vite na porta `5173`.
- `npm run lint` e `npm run build` concluídos com sucesso; o fluxo de veículo e ordem foi verificado no navegador com uma resposta de API simulada.
- A API real em `http://localhost:8080/api` não estava disponível durante a verificação. O projeto não possui um script `npm test` configurado.

### 2026-11-11 — Documentação e versionamento

- Atualizado o histórico do README e preservados os créditos dos três autores.
- Documentado o fluxo Git para registrar alterações, consultar versões anteriores e desfazer commits sem apagar o histórico.
- Salvas as alterações em versões locais e sincronizadas com o repositório no GitHub.

### 2026-11-11 — Redesenho do frontend

- Introduzida a identidade visual **Garagem+**, incluindo novo favicon, cores, ícones e tipografia.
- Reformulada a tela de login, com layout responsivo e preenchimento da conta de demonstração.
- Renovados o painel inicial, a navegação lateral e o cabeçalho, incluindo menu adaptado a dispositivos móveis.
- Atualizadas as telas e os cartões de clientes, veículos e ordens de serviço.
- Padronizados os formulários de cadastro e edição e o resumo das ordens no painel.
- Documentada no README a natureza de demonstração do login e do armazenamento local.

## Versionar alterações e recuperar uma versão

O projeto usa Git. Cada **commit** é um ponto salvo do código: mantenha o commit anterior e crie outro quando quiser registrar um novo estado.

Depois de concluir uma alteração, revise e registre uma nova versão:

```bash
git status
git diff
git add -A
git commit -m "Descreva a alteração"
```

Consulte as versões registradas:

```bash
git log --oneline
```

Para **examinar uma versão anterior sem alterar o histórico**, substitua `<hash>` pelo identificador exibido no log:

```bash
git switch --detach <hash>
```

Depois, volte à versão mais recente da branch principal:

```bash
git switch main
```

Para **desfazer um commit publicado sem apagar o histórico**, crie um novo commit que reverta as alterações:

```bash
git revert <hash>
```

O `git revert` preserva os commits existentes. Já `git reset --hard` pode descartar alterações do projeto e não faz parte deste fluxo.

Os commits ficam no computador. Para guardar também uma cópia no GitHub e atualizar o repositório remoto:

```bash
git push origin main
```

O envio atualiza o repositório GitHub e pode publicar o código para outras pessoas. Confirme se está na conta e no repositório corretos antes de enviar.

## Autores

- Douglas Inácio
- Eric Albuquerque
- Sinval Custodio
