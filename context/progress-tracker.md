# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- In progress

## Current Goal

- Finish Prisma project data contract, client singleton, and first migration from `05-prisma.md` once the configured database is reachable.

## Completed

- Initial Next.js boilerplate cleanup.
- Editor navbar, floating project sidebar, and editor shell implemented from `02-editor.md`.
- Existing dialog title, description, and footer pattern confirmed for future dialogs.
- Installed `lucide-react` for the specified icons.
- Clerk provider, dark appearance mapping, sign-in/sign-up pages, root redirects, default route protection, and editor user menu implemented.
- Installed `@clerk/ui` for the bundled Clerk UI and dark theme.
- Updated the auth feature spec to require equal desktop panels, a distinct surface color, and documented Geist font tokens.
- Auth pages now use an equal desktop split with the existing `bg-card` surface on the left and `bg-background` on the right.
- Geist Sans and Geist Mono are wired to `--font-sans` and `--font-mono` and applied to app and Clerk typography.
- Fixed the logout RSC navigation fallback by allowing the redirect-only `/` entry point through the Clerk proxy; the root server page still checks the session and redirects to `/editor` or `/sign-in`.

## In Progress

- Database application of the Prisma migration is pending because the configured database connection is unreachable.

## Next Up

- Re-run `npx prisma db migrate` after restoring the configured database connection, then continue with the next feature spec.

## Open Questions

- The AGENTS instructions reference `context/architecture-context.md`, but the repository contains `context/architecture.md`; the existing file is being used as the architecture context.

## Architecture Decisions

- [Decisions made that affect the system design or
  data model — include why the decision was made]

## Session Notes

- `03-auth.md` specifies Clerk's dark theme, CSS variable based appearance, sign-in/sign-up screens, root redirects, default-protected routes, and the editor navbar UserButton.
- Clerk Next.js was already a project dependency; `.env.local` has the existing publishable and secret keys. The sign-in/sign-up URL variables are not defined locally, so the standard Clerk URL variable names are honored when set, with `/sign-in` and `/sign-up` as route defaults. No environment file values were changed.
- Added `<Suspense>` around Clerk's path-aware form components to support the installed Next.js Cache Components prerender model; marked the root redirect and auth pages as non-instant where necessary.
- TypeScript, lint, and `npm run build` pass.
- Screenshot follow-up: auth panels should use an exact 50/50 split on large screens, the left panel should use the existing surface token, and typography should use the documented Geist tokens.
- UI problem checks report no errors in the updated auth layout, root layout, or global stylesheet.
- `npm run build` passes after the layout and typography updates.
- Logout issue analysis: Clerk's built-in `UserButton` navigates to `/` after sign-out. Proxy protection intercepted this RSC navigation at the same time the session was being cleared, while `app/page.tsx` already owns the authenticated/unauthenticated redirect. `/` now bypasses proxy protection and remains a redirect-only session checked entry point; all other non-auth routes remain protected.
- `npm run build` passes after the logout routing fix.
- Implemented `04-project-dialogs.md`: editor home empty state, dedicated project dialog hook, create/rename/delete dialogs, live slug preview, rename autofocus and Enter submission, mock owned/shared project data, and owned-project-only sidebar actions.
- Mobile project sidebar backdrop behavior remains wired through the existing outside-click scrim.
- `npm run lint`, `tsc --noEmit`, and `npm run build` pass after the project dialogs implementation.
- The repository is configured for Prisma 8's contract-first workflow, so this feature uses the configured `prisma/` contract directory, `contract emit`, and `migration plan`/`db migrate` commands while still providing the requested `lib/prisma.ts` Prisma Client singleton.
- Prisma 8 requires a contract file path rather than the starter directory path; `prisma.config.ts` now targets `prisma/models/project.prisma`.
- Contract emission and the initial migration plan succeed. Applying the migration is currently blocked by the configured database connection (`DRIVER.CONNECTION_FAILED`); the migration remains available at `migrations/app/20261206T1704_initial_project_data` for application once the database is reachable.
- The repository's Prisma 8 package does not provide a generated legacy `@prisma/client` export; the singleton uses its installed default client entry point and preserves the specified adapter selection, while Prisma 8's generated contract remains the active data runtime.
