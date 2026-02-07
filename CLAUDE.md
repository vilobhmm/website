# CLAUDE.md — AI Assistant Guide for `vilobhmm/website`

## Repository Overview

This is the `vilobhmm/website` repository. It is a newly initialized project intended for a website. The repository is in its early stages — conventions documented here should be updated as the project takes shape.

## Project Status

- **State**: Newly initialized (no prior source code or build system yet)
- **Primary language**: TBD — update this once the tech stack is chosen
- **Framework**: TBD
- **Package manager**: TBD

## Repository Structure

```
/                   # Repository root
├── CLAUDE.md       # This file — AI assistant guide
└── .git/           # Git metadata
```

> Update this section as directories and files are added (e.g., `src/`, `public/`, `tests/`, config files).

## Development Workflow

### Getting Started

1. Clone the repository
2. Install dependencies (update once a package manager is configured)
3. Run the dev server (update once a start script exists)

### Common Commands

> Fill these in as the project evolves:

| Task | Command |
|------|---------|
| Install dependencies | TBD |
| Start dev server | TBD |
| Run tests | TBD |
| Lint | TBD |
| Build for production | TBD |

## Git Conventions

- **Branch naming**: Feature branches should use descriptive names (e.g., `feature/add-nav`, `fix/login-bug`)
- **Commit messages**: Use clear, imperative-mood messages (e.g., "Add navigation component", "Fix login redirect bug")
- **Default branch**: `main` (or update if different)
- Never force-push to the default branch
- Keep commits focused — one logical change per commit

## Code Conventions

> Update this section as the project establishes patterns:

- Follow the linter/formatter configuration once established
- Prefer consistency with existing code over personal style preferences
- Keep files focused and reasonably sized
- Write meaningful names for variables, functions, and components

## Testing

> Update once a testing framework is configured:

- Test location: TBD (e.g., `__tests__/`, `*.test.ts`, `tests/`)
- Testing framework: TBD
- Run tests before committing changes
- Aim for test coverage on business logic and critical paths

## AI Assistant Guidelines

When working in this repository:

1. **Read before writing** — Always read existing files before modifying them
2. **Follow existing patterns** — Match the style and conventions already present in the codebase
3. **Keep changes minimal** — Only change what is necessary to accomplish the task
4. **Don't over-engineer** — Avoid adding abstractions, utilities, or features beyond what was requested
5. **Update this file** — When new tools, conventions, or patterns are established, update CLAUDE.md to reflect them
6. **Check for configuration** — Before assuming how something works, check config files (package.json scripts, tsconfig, eslint, etc.)
7. **Run checks** — Always run linting, type-checking, and tests after making changes (once those tools are configured)
8. **Security** — Never commit secrets, API keys, or credentials. Check for `.env` files and sensitive data before staging
