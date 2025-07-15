.PHONY: help install dev build start test test-watch test-e2e lint lint-fix clean docker-build docker-run

# Default target
help:
	@echo "Available commands:"
	@echo "  install     - Install dependencies"
	@echo "  dev         - Start development server"
	@echo "  build       - Build the application"
	@echo "  start       - Start production server"
	@echo "  test        - Run tests"
	@echo "  test-watch  - Run tests in watch mode"
	@echo "  test-e2e    - Run e2e tests"
	@echo "  lint        - Run ESLint"
	@echo "  lint-fix    - Run ESLint with autofix"
	@echo "  clean       - Clean build artifacts"
	@echo "  docker-build - Build Docker image"
	@echo "  docker-run   - Run Docker container"

# Install dependencies
install:
	yarn install

# Development server
dev:
	yarn start:dev

# Build application
build:
	yarn build

# Start production server
start:
	yarn start:prod

# Run tests
test:
	yarn test

# Run tests in watch mode
test-watch:
	yarn test:watch

# Run e2e tests
test-e2e:
	yarn test:e2e

# Run linter
lint:
	yarn lint

# Run linter with autofix
lint-fix:
	yarn lint --fix

# Clean build artifacts
clean:
	rm -rf dist/
	rm -rf coverage/
	rm -rf node_modules/.cache/

# Docker commands
docker-build:
	docker build -t xpense-crud .

docker-run:
	docker-compose up -d

# Database commands
db-reset:
	rm -f *.sqlite *.sqlite3 *.db

# Full reset
reset: clean db-reset install
