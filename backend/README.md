# API da Gestão de Oficina Mecânica

Backend REST em Spring Boot com autenticação por sessão e persistência H2 em arquivo.

## Requisitos

- Java 25 ou superior
- Maven 3.6 ou superior

## Executar

No PowerShell, na raiz do repositório:

```powershell
cd backend
mvn spring-boot:run
```

O servidor inicia em `http://localhost:8080`.

## Contas e autenticação

- `POST /api/auth/register` — cria uma conta com `nome`, `email`, `telefone` (opcional) e `senha`.
- `POST /api/auth/login` — autentica com `email` e `senha`.
- `GET /api/auth/me` — retorna os dados públicos da conta autenticada.
- `POST /api/auth/logout` — encerra a sessão.
- `GET /api/auth/csrf` — fornece o token CSRF usado nas operações de escrita.

As senhas são armazenadas com BCrypt. A API usa sessão no servidor, cookie `HttpOnly` e proteção CSRF; os endpoints de clientes exigem autenticação. Novas senhas devem ter de 8 a 72 caracteres, incluindo letras maiúsculas, minúsculas e números.

No desenvolvimento local, o frontend em `http://localhost:5173` é a origem permitida. Para configurar outro domínio, defina `APP_CORS_ALLOWED_ORIGIN`. Em produção, use HTTPS e configure `SESSION_COOKIE_SECURE=true`; se frontend e API estiverem em sites diferentes, configure também `SESSION_COOKIE_SAME_SITE=none`.

O console H2 está habilitado para desenvolvimento local. Desabilite-o em produção com `SPRING_H2_CONSOLE_ENABLED=false`.

## Endpoints

- `GET /api` — estado da API e lista de rotas principais
- `GET /api/clientes` — lista clientes (requer sessão)
- `POST /api/clientes` — cadastra cliente (requer sessão)
- `PUT /api/clientes/{id}` — atualiza cliente (requer sessão)
- `DELETE /api/clientes/{id}` — remove cliente (requer sessão)

A API aceita requisições do frontend local em `http://localhost:5173`.

## Banco H2

O banco é salvo em `backend/data/gestao-oficina.mv.db` e permanece entre execuções.
Para abrir o console, acesse `http://localhost:8080/h2-console` e informe:

- JDBC URL: `jdbc:h2:file:./data/gestao-oficina`
- User Name: `sa`
- Password: deixe em branco
