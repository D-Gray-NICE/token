# NICE Token Application

## 📖 Overview

The NICE Token Application is a monorepo containing:

- **Frontend:** React + TypeScript
- **Backend:** Go
- **Automation:** Python + Robot Framework

This repository is designed for scalability, maintainability, and clear separation of concerns using a contract-first architecture powered by OpenAPI.

---

## 📂 Repository Structure

```text
token/
  apps/
    web/                    # Website frontend (React + TypeScript)

    api/                    # Backend API (Go)
      cmd/                  # Application entrypoints
      internal/             # Internal application logic
      generated/
        openapi/            # Generated Go types/server interfaces from OpenAPI

    robot-runner/           # Service for running robot automation jobs

  tests/
    api/                    # Automated backend API tests
    ui/                     # Automated frontend UI tests
    e2e/                    # Full app workflow tests

  packages/
    api-contract/           # OpenAPI specification source of truth
    api-types/              # Generated TypeScript types from OpenAPI

  infra/
    docker/                 # Docker configurations
    ci/                     # Continuous Integration scripts/configs

  docs/                     # Project documentation

  README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- Go (v1.22+)
- Python (v3.10+)
- Docker

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/D-Gray-NICE/token.git

cd token
```

### Frontend Setup

```bash
cd apps/web
npm install
```

### Backend Setup

```bash
cd apps/api
go mod tidy
```

### Robot Runner Setup

```bash
cd apps/robot-runner
pip install -r requirements.txt
```

---

## ▶️ Running Locally

### Start Frontend

```bash
cd apps/web
npm run dev
```

### Start Backend

```bash
cd apps/api
go run ./cmd
```

### Run Robot Automation Service

```bash
cd apps/robot-runner
python runner.py
```

---

## 🔄 OpenAPI Type Generation

The repository uses a contract-first architecture.

The OpenAPI specification located in:

```text
packages/api-contract/openapi.yaml
```

is used to generate:

- Backend Go models/interfaces
- Frontend TypeScript types

### Generate Go Types

```bash
oapi-codegen -generate types,chi-server \
  -package openapi \
  packages/api-contract/openapi.yaml \
  > apps/api/generated/openapi/server.gen.go
```

### Generate TypeScript Types

```bash
openapi-typescript \
  packages/api-contract/openapi.yaml \
  --output packages/api-types/src/generated/types.ts
```

---

## 🧪 Testing

### Backend API Tests

```bash
pytest tests/api
```

### Frontend UI Tests

```bash
npm run test --prefix tests/ui
```

### End-to-End Tests

```bash
robot tests/e2e
```

---

## 📦 Packages

See the `packages/` folder for:

- **api-contracts:** API contract definitions via OpenAPI schemas used to generate frontend TypeScript types and backend Go models
- **shared-utils:** Utility functions shared across frontend and backend
- **test-utils:** Helpers for writing tests

---

## 🛠 Infrastructure

See the `infra/` folder for:

- Docker for containerization
- CI/CD via GitHub Actions

---

## 📄 Documentation

See the `docs/` folder for:

- Architecture diagrams
- API specifications
- Deployment instructions

---

## 🤝 Contributing

### Development Workflow

1. Clone the repository.
2. Create a short-lived branch from `main`.
3. Make your changes in the appropriate workspace:
   - `apps/web` for frontend work
   - `apps/api` for backend API work
   - `apps/robot-runner` for product automation runner work
   - `tests/api` for backend API test automation
   - `tests/ui` for frontend UI test automation
   - `tests/e2e` for full application workflow tests
4. Run the relevant local checks.
5. Commit your changes.
6. Push your branch to GitHub.
7. Open a Pull Request into `main`.
8. Wait for CI to pass and required review approval.
9. Merge only after approval.

### Branch Naming

Use clear, scoped branch names:

```bash
setup/create-next-app
feature/web-login-page
feature/api-auth-endpoint
feature/robot-runner-job-execution
test/api-auth-tests
test/ui-login-flow
bugfix/api-token-refresh
```
