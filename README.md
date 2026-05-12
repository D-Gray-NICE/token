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

  docs/               # Documentation

  .github/
    workflows/        # GitHub Actions workflows

  CODEOWNERS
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
git clone https://github.com/your-org/nice-token.git

cd nice-token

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

- **shared-types:** Common TypeScript type definitions
- **shared-utils:** Utility functions shared across frontend and backend
- **test-utils:** Helpers for writing tests

---

## 🛠 Infrastructure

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

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request
