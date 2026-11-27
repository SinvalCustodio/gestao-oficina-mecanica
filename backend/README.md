# API da Gestão de Oficina Mecânica

Backend REST em Spring Boot com persistência H2 em arquivo.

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

## Endpoints

- `GET /api` — estado da API e lista de rotas principais
- `GET /api/clientes` — lista clientes
- `POST /api/clientes` — cadastra cliente
- `PUT /api/clientes/{id}` — atualiza cliente
- `DELETE /api/clientes/{id}` — remove cliente

A API aceita requisições do frontend local em `http://localhost:5173`.

## Banco H2

O banco é salvo em `backend/data/gestao-oficina.mv.db` e permanece entre execuções.
Para abrir o console, acesse `http://localhost:8080/h2-console` e informe:

- JDBC URL: `jdbc:h2:file:./data/gestao-oficina`
- User Name: `sa`
- Password: deixe em branco
