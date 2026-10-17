# Project Guidelines

## Tech Stack & Architecture
- Web: React Native
- Android: React Native

## Workflow & Coding Standards
- Prefer functional components and TypeScript interfaces.
- Always run `npm test` (or the equivalent test command) before concluding a task.
- Keep components modular and separate business logic into custom hooks or services.
- Add comments explaining what the code does and how it works.
- When finishing a task, commit and push changes to the `inProgress` branch.
- Always update the `app.json` version to today's date (if today's date is already set, append a period and an incremented number, e.g., `.1`).

## Constraints & Do Not's
- Do not add third-party dependencies without asking first.
- Preserve existing comments and docstrings.

## Code Quality & Conventions
- Use descriptive naming for components, hooks, and variables (e.g., `useUserData` instead of `useData`).
- Format code using Prettier and run the linter before submitting code.
- Avoid using `any` in TypeScript; explicitly type props, state, and API responses.
- Always follow the Nielsen Heuristcs.
- Keeps `.ts` files on typeScript folder and the `.tsx`ones on the typeScriptXML folder.

## UI & Styling
- Keep styles organized, using `StyleSheet.create` or designated theme/design tokens.
- Ensure layouts are responsive across different screen sizes and orientations.

## Error Handling & Logging
- Wrap asynchronous operations in `try/catch` blocks and handle UI error states gracefully.
- Do not leave `console.log` statements in production code.