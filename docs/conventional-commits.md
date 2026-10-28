# Conventional Commits

This project uses [Conventional Commits](https://www.conventionalcommits.org/)
to keep commit history consistent and easy to understand. A conventional
commit describes the purpose of a change in a predictable format and can be
used by automated release and changelog tools.

## Commit format

Use the following structure:

```text
<type>[optional scope][!]: <description>

[optional body]

[optional footer(s)]
```

For example:

```text
feat(frontend): add tasting session results chart
```

The subject line should:

- Be written in the imperative mood: `add`, `fix`, or `update`, not `added`,
  `fixed`, or `updates`
- Start with a lowercase letter
- Not end with a period
- Be concise and describe the result of the change

## Commit types

Use the type that best describes the primary purpose of the commit:

| Type       | Use for                                                           |
| ---------- | ----------------------------------------------------------------- |
| `feat`     | Adding a new user-facing feature                                  |
| `fix`      | Fixing a bug or incorrect behavior                                |
| `docs`     | Changing documentation only                                       |
| `refactor` | Restructuring code without changing its behavior                  |
| `perf`     | Improving performance without changing functionality              |
| `test`     | Adding or changing tests                                          |
| `build`    | Changing the build system, dependencies, or package configuration |
| `ci`       | Changing continuous integration or deployment configuration       |
| `chore`    | Maintenance work that does not change application behavior        |
| `style`    | Formatting or other non-functional style changes                  |
| `revert`   | Reverting a previous commit                                       |

Use `fix` for a bug fix, not `bugfix`. The standard type for this project is
`fix`.

## Scopes

A scope is optional and identifies the part of the project affected by the
commit. Useful scopes include:

- `frontend` - React and Vite application changes
- `backend` - Express API changes
- `database` - PostgreSQL, Prisma schema, or migrations
- `api` - API routes, request formats, or response formats
- `ui` - Shared UI components or styling
- `docs` - Documentation changes
- `deps` - Dependency updates

Use the most specific scope that communicates the change. Omit the scope when a
change affects the whole project or does not have a meaningful scope.

## Breaking changes

A breaking change removes or changes behavior that existing users, clients, or
developers may rely on. Mark it with `!` after the type or scope:

```text
feat(api)!: change the tasting session response format
```

Explain the required migration in a `BREAKING CHANGE` footer when more detail
is needed:

```text
feat(database)!: rename the tasting session identifier

BREAKING CHANGE: clients must use `session_id` instead of `id` in tasting
session requests and responses.
```

The `!` and `BREAKING CHANGE` footer can be used together. A breaking change
always has a major-version effect under Semantic Versioning, regardless of the
commit type.

## Body and footers

Add a body when the subject does not fully explain the change. Separate it from
the subject with one blank line. Use the body to explain what changed and why,
not to repeat the implementation line by line.

```text
fix(backend): reject tasting sessions without a taster

The database relation requires a taster, but the API previously allowed the
request to reach Prisma without validating the required field.
```

Use footers for issue references, breaking-change notes, or other relevant
metadata. Keep each footer on its own line after a blank line:

```text
fix(frontend): prevent empty tasting form submission

Refs: #42
```

## Examples

```text
feat(frontend): add flavor rating sliders
fix(backend): return a clear error for invalid session data
feat(api): add tasting session health check
refactor(database): simplify Prisma client setup
build(deps): update Prisma dependencies
docs: document local Docker setup
test(backend): add tasting session route tests
style(ui): align form control spacing
chore: remove unused generated assets
```

## Good and bad examples

```text
# Good
feat(frontend): add beer selection to tasting form
fix(database): apply missing tasting session migration
docs: explain how to run both development servers

# Avoid
Update stuff
changes
fixed bug
feat: Added a new feature.
```

## Before committing

Check that:

1. The commit contains one logical change.
2. The type accurately describes the change.
3. The scope is useful and matches the affected area.
4. The description is imperative, lowercase, concise, and has no period.
5. Breaking changes are marked with `!` and explained in a footer when needed.
6. Tests, linting, or build checks relevant to the change have been run.
