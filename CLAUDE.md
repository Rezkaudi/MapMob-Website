# MapMob Website

The public MapMob website. Angular 21, standalone components, zoneless, Vitest for
tests, Tailwind CSS 4 for styles, NgRx Signal Store for state. Pages are
prerendered at build time (SSG) so search engines see the full HTML.

The site is in **Arabic and reads right to left**. `<html lang="ar" dir="rtl">`.

Sister project: `../MapMob Dashboard` (same backend, same rules). When unsure how
to solve something, look at how the Dashboard does it first.

## Commands

| Command                        | What it does                                                      |
| ------------------------------ | ----------------------------------------------------------------- |
| `npm start`                    | Dev server on http://localhost:4200                               |
| `npm test`                     | Run tests once (Vitest)                                           |
| `npm run test:watch`           | Run tests on every save                                           |
| `npm run build`                | Production build (prerendered) into `dist/mapmob-website/browser` |
| `npm run format`               | Format all files with Prettier                                    |
| `ng generate component <path>` | Make a new component                                              |

## Design handoff (Figma)

The designs live in `figma-design/`, one folder per page:

| Folder            | Page           | Route             |
| ----------------- | -------------- | ----------------- |
| `home-page/`      | Home           | `/`               |
| `privacy-policy/` | Privacy policy | `/privacy-policy` |
| `delete-account/` | Delete account | `/delete-account` |

Before you build a page, read its `README.md`, then `outline.md`, then look at
`preview/frame.png`. The PNG is the target. If the code and the PNG disagree, the
code is wrong. Read `coverage.json` for values you must not trust blindly.

- Wire design tokens into `src/styles.css` under `@theme` **before** building
  components. Never hard-code a color, font, or spacing value a token covers.
- Copy icons and images from the page's `assets/` into `public/icons/` and
  `public/images/<page>/`. Rename them to say what they show
  (`place-royal-inn-hotel.webp`, not `place-card-3.jpg`). Photos go in as WebP at
  2x their display size.
- Do not invent text, colors, or sections that are not in the design.

## Backend API settings

Settings are environment variables, read at build time by `@ngx-env/builder`.
No script is needed.

1. Copy `.env.example` to `.env`. `.env` is not committed.
2. Set `NG_APP_API_BASE_URL`.

Only variables that start with `NG_APP_` reach the app. A value set in the
shell or in CI wins over `.env`. Restart `npm start` after changing `.env`.

The values end up in the browser bundle, so never put a secret in them.

Only `core/config/` reads `import.meta.env`. Everything else reads a token:

```ts
// core/config/api-base-url.ts
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL');

export function provideApiBaseUrl(): Provider {
  return { provide: API_BASE_URL, useValue: import.meta.env.NG_APP_API_BASE_URL };
}

// anywhere else
private readonly apiBaseUrl = inject(API_BASE_URL);
```

Add a new setting in three places: `.env.example`, the `Env` type in
`src/env.d.ts`, and the token file that exposes it. Tests provide the token
with a plain value and never read `.env`.

The live server is `https://api.mapmob.com.co`. Tests never call it. They use
small fakes from each feature's `testing/` folder.

## Folder layout

```
src/app/
  core/          App-wide setup used once: config tokens, HTTP interceptors, SEO
  shared/        Reusable pieces with no feature knowledge: ui, pipes, models
  layout/        Header, footer, page shell
  features/
    <feature>/
      models/          Types and interfaces, one per file
      data/            <feature>.repository.ts (abstract) + <feature>-http.repository.ts
      state/           <feature>.store.ts (Signal Store) + pure helper functions
      ui/              Dumb components: inputs in, outputs out, no store
      pages/           Smart route components: read the store, pass data to ui/
      testing/         Fakes and builders for tests
      <feature>.routes.ts
      <feature>.providers.ts
```

Rules for the layers:

- `ui/` components never inject a store or a repository. Only `input()`,
  `output()`, and `computed()`.
- `pages/` components inject the store, read its signals, call its methods.
  They hold no business logic.
- `data/` is the only place that knows the server's shapes. It maps them into
  the app's `models/` so the rest of the app never sees raw API data.
- `<feature>.providers.ts` binds the abstract repository to the HTTP one:

```ts
export function provideDeleteAccountFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: DeleteAccountRepository, useClass: DeleteAccountHttpRepository },
  ]);
}
```

Register a feature's providers on its lazy route, not in `app.config.ts`.

## How to work in this repo

Follow these rules on every change. They are not optional.

### 1. Test first (TDD)

Always write the test before the code.

1. Write a failing test that says what the code must do.
2. Run it. See it fail.
3. Write the smallest code that makes it pass.
4. Run it. See it pass.
5. Clean up the code. Keep the test green.

Never write production code without a failing test for it first.
Never skip step 2. A test that was never red proves nothing.

What to test:

- Test behavior, not internals. Check what the user sees or what the store
  holds, not which private method ran.
- One clear reason to fail per test. Name it as a sentence:
  `it('shows an error when the phone number is empty')`.
- Arrange, act, assert. Leave a blank line between the three parts.
- Fakes over mocks. Use the feature's `testing/` fakes, not deep `vi.fn()` chains.
- For components, query by role or visible text, not by CSS class.

### 2. One responsibility per file

A file does one thing. If a file has two reasons to change, split it.

- One component per file.
- One service, store, or repository per file.
- One model, type, or interface per file.
- Keep HTML, CSS, and TypeScript in their own files.

If a file grows past ~150 lines, it is probably doing too much. Split it.

### 3. Clear names

The name must say what the thing is or does. No short forms, no puzzles.

Good: `selectedGovernorate`, `loadNearbyPlaces`, `DeleteAccountStore`
Bad: `data`, `tmp`, `handleIt`, `mgr`, `x`

Rules:

- Variables and properties: nouns.
- Functions and methods: verb first (`getPlaces`, `submitRequest`, `isVisible`).
- Booleans start with `is`, `has`, `can`, or `should`.
- Files use the Angular 2025 style guide. No type suffix: `hero-section.ts`,
  not `hero-section.component.ts`.
- Never name a file `utils.ts`, `helpers.ts`, or `common.ts`. Say what is inside.

### 4. Small comments only

Write code that explains itself. Do not write big comment blocks.

- No comment that repeats the code.
- No header banners, no file-description blocks, no `@author` tags.
- No commented-out code. Delete it.
- Write a short comment only when the _why_ is not obvious. One line.
- A one-line `/** ... */` on an exported constant or public store method is fine
  when the name alone does not say why it exists.

### 5. Clean code

- Small functions. One job each.
- Return early instead of deep `if` nesting.
- No magic numbers or strings. Name them as constants.
- No duplicate logic. Pull it into one place.
- Delete dead code instead of keeping it.
- Use `readonly` and `const` when a value does not change.
- No `any`. Use `unknown` and narrow it.
- Strict TypeScript stays on. Do not loosen `tsconfig.json`.

### 6. Simple English

Use plain, common words in code, comments, commit messages, and replies.
Short sentences. No long or rare words when a simple one works.

## State management (NgRx Signal Store)

State lives in a Signal Store (`@ngrx/signals`), not in components. Pages read
signals from the store and call its methods.

A store file looks like this:

```ts
interface DeleteAccountState {
  readonly status: RequestStatus;
  readonly errorMessage: string | null;
}

const initialState: DeleteAccountState = { status: 'idle', errorMessage: null };

export const DeleteAccountStore = signalStore(
  withState(initialState),
  withComputed(({ status }) => ({
    isSubmitting: computed(() => status() === 'loading'),
  })),
  withMethods((store, repository = inject(DeleteAccountRepository)) => ({
    submitRequest: rxMethod<DeleteAccountRequest>(
      pipe(
        tap(() => patchState(store, { status: 'loading', errorMessage: null })),
        switchMap((request) =>
          repository.requestDeletion(request).pipe(
            tap(() => patchState(store, { status: 'success' })),
            catchError((error: Error) => {
              patchState(store, { status: 'error', errorMessage: error.message });
              return EMPTY;
            }),
          ),
        ),
      ),
    ),
  })),
);
```

Rules:

- One store per feature or per page. Provide page stores on the page
  (`providers: [DeleteAccountStore]`) so state resets when the user leaves.
  Use `{ providedIn: 'root' }` only for state the whole app shares.
- State is `readonly` and flat. No nested objects you have to deep-copy.
- Change state only with `patchState` inside the store. Never from a component.
- Every request tracks `idle | loading | success | error`.
- Derived values go in `withComputed`, never in components or templates.
- Async work uses `rxMethod` with `switchMap` (or `exhaustMap` for submits that
  must not repeat).
- Pull pure logic (mapping, counting, building view models) into small functions
  in `state/` and test them on their own.

Test every part on its own, before writing it:

- Store: `TestBed.inject(Store)` with a fake repository, call a method, check
  the signals.
- Pure state functions: call them with plain values.
- HTTP repository: `provideHttpClientTesting` and `HttpTestingController`.
- Components: render with fake store or plain inputs, check the DOM.

Vitest 4 has no `done` callback. Write async tests with `async`/`await` and
`firstValueFrom`.

## Angular rules

- Use standalone components. Do not add NgModules.
- The app is zoneless. Use signals for all component state.
- Use `input()`, `output()`, `model()`, and `viewChild()`. Not the decorators.
- Use `inject()` instead of constructor injection.
- Use `ChangeDetectionStrategy.OnPush` on every component.
- Use the new control flow (`@if`, `@for`, `@switch`). `@for` always has `track`.
- Keep logic out of templates. Templates only show data.
- Lazy-load every page with `loadComponent` / `loadChildren`.
- Use `NgOptimizedImage` (`ngSrc`) for every image. Give `width` and `height`.
  Mark the hero image `priority`.
- Use `@defer (on viewport)` for heavy sections below the fold.
- Reactive forms only, typed (`FormGroup<...>` / `NonNullableFormBuilder`).
- Style with Tailwind classes. Use a `.css` file only when Tailwind cannot do it.

## Prerendering (SSR/SSG) rules

Every page is rendered on the server at build time. Code must run without a
browser.

- Never touch `window`, `document`, `localStorage`, or `navigator` at the top
  level or in a constructor. Use `afterNextRender()` or inject `DOCUMENT`.
- Browser-only libraries (maps, animations) load inside `afterNextRender()` or
  an `@defer` block.
- Do not call the API during prerender for user-specific data.
- New routes go in `app.routes.server.ts` with `RenderMode.Prerender`.

## SEO and accessibility

- Every route sets its own `title` in the route config, and its description
  with the `Meta` service through `core/seo`.
- One `<h1>` per page. Headings go in order.
- Use real elements: `<button>` for actions, `<a>` for links, `<nav>`,
  `<main>`, `<footer>`.
- Every image has `alt` text in Arabic. Decorative images use `alt=""`.
- Every form field has a `<label>`. Errors are linked with `aria-describedby`.
- Use logical CSS (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`), never
  `ml-*`/`mr-*`/`left-*`/`right-*`, so RTL stays correct.
- Pages must work at 360 px wide and up. Build mobile first.

## Before you finish a task

1. `npm test` is green.
2. `npm run build` passes.
3. No `console.log`, no `any`, no unused imports, no commented-out code.
4. The page matches `preview/frame.png` from its Figma folder.
