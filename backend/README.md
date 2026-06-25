# WorkFlow HRMS Backend

.NET backend based on the supplied modular monolithic HRMS boilerplate.

## Existing Boilerplate

The original structure is preserved:

- `API/HRMS.API`
- `Modules/TodoFeature`
- `Shared/HRMS.Shared.Application`
- `Shared/HRMS.Shared.Domain`
- `Shared/HRMS.Shared.Infrastructure`
- `Shared/HRMS.Shared.Core/HRMS.Core.Postgres`

The boilerplate includes HotChocolate GraphQL, MediatR, repository patterns, and PostgreSQL infrastructure.

## Added HRMS Demo API

Assessment-specific REST endpoints are added in:

```text
API/HRMS.API/Controllers/HrmsDemoController.cs
```

Endpoints:

```text
GET  /api/hrms/summary
GET  /api/hrms/modules?role=Employee
POST /api/hrms/copilot
```

## Configuration

PostgreSQL is configured in:

```text
API/HRMS.API/appsettings.json
```

The local connection string defaults to:

```text
Host=localhost;Port=5432;Database=HRMS;Username=postgres;Password=postgress
```

Azure Key Vault values are intentionally blank for local assessment runs.

## Run

```bash
cd API/HRMS.API
dotnet run
```

Note: local verification in this workspace could not compile the backend because the `dotnet` CLI is not installed in the execution environment.
