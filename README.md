# NICE Token Application

## 📖 Overview

The NICE Token Application is a monorepo containing:

- **Frontend:** React + TypeScript
- **Backend:** Python + Flask
- **Automation:** Python + Robot Framework

This repository is designed for scalability, maintainability, and clear separation of concerns.

---

## 📂 Repository Structure

```text
token/
  apps/
    web/              # Website frontend (React + TypeScript)
    api/              # Backend API (Python + Flask)
    robot-runner/     # Service for running robot automation jobs

  tests/
    api/              # Automated backend API tests
    ui/               # Automated frontend UI tests
    e2e/              # Full app workflow tests

  packages/
    shared-types/     # Shared TypeScript type definitions
    shared-utils/     # Shared utility functions
    test-utils/       # Shared testing utilities

  infra/
    docker/           # Docker configurations
    ci/               # Continuous Integration scripts/configs

  README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- Python (v3.10+)
- Docker

### Installation

```bash
# Clone the repository
git clone https://github.com/D-Gray-NICE/token.git

cd token

# Install frontend dependencies
cd apps/web
npm install

# Install backend dependencies
cd ../api
pip install -r requirements.txt
```

---

## ▶️ Running Locally

```bash
# Start frontend
cd apps/web
npm start

# Start backend
cd ../api
flask run

# Run automation jobs
cd ../robot-runner
python runner.py
```

---

## 🧪 Testing

```bash
# API tests
pytest tests/api

# UI tests
npm run test --prefix tests/ui

# E2E tests
robot tests/e2e
```

---

## 📦 Shared Packages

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
