# Contributing

## Development Setup

See [INSTALL.md](INSTALL.md).

## Branch Strategy

- `main` — production-ready code
- Feature branches: `feature/description`
- Fix branches: `fix/description`

## Code Standards

- **TypeScript** — strict mode, no `any` unless justified
- **ESLint** — run `npm run lint` before committing
- **Formatting** — match existing file style (2-space indent, double quotes)
- **Components** — reuse existing patterns; don't rewrite completed public pages

## Commit Messages

Use sprint-style prefixes:

```
Sprint N - Brief description
```

Or conventional commits for smaller changes:

```
fix: resolve login redirect loop
feat: add offices API endpoint
docs: update API reference
```

## Pull Request Checklist

- [ ] `npm run lint` passes
- [ ] `npm run type-check` passes
- [ ] `npm run build` passes
- [ ] No secrets in diff
- [ ] Documentation updated if API/architecture changed

## Adding API Endpoints

1. Create route in `app/api/v1/<resource>/route.ts`
2. Use `withErrorHandler`, `checkRateLimit`, Zod validation
3. Add auth guard if write operation: `requireApiAuth("permission")`
4. Document in [API.md](API.md)

## Adding CMS Features

1. Update types in `lib/cms/types.ts`
2. Add server action in `lib/cms/actions/`
3. Create admin page in `app/admin/`
4. Update permissions in `lib/cms/permissions.ts` if needed

## Testing

```bash
npm run lint
npm run type-check
npm run build
```

Automated tests are planned for v1.1. Manual testing checklist in PR descriptions.

## Questions

Open an issue or contact the FDN engineering team.
