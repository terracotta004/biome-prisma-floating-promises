# Biome `noFloatingPromises` misses unawaited Prisma Client calls

Minimal reproduction for Biome 2.6.10.

```bash
npm install
npm run generate      # prisma generate (no database needed)
npm run lint:biome    # Biome: reports 1 of 3 floating promises
npm run lint:tseslint # typescript-eslint: reports all 3
npm run typecheck     # tsc passes
```

## Code (`src/index.ts`)

```ts
import { PrismaClient } from './generated/prisma/client';

declare const prisma: PrismaClient;

async function save(): Promise<void> {}

export function run(): void {
  save(); // reported by Biome
  prisma.user.findMany(); // NOT reported by Biome
  prisma.user.update({ where: { id: '1' }, data: { name: 'x' } }); // NOT reported by Biome
}
```

## Expected

`noFloatingPromises` reports lines 8, 9 and 10. Prisma model methods return
`Prisma__UserClient<…>` / `PrismaPromise<T>`, which are thenables;
`@typescript-eslint/no-floating-promises` reports all three.

## Actual

Biome reports only line 8 (`save()`).

## Notes

- `vcs.useIgnoreFile` is `false` and nothing is excluded, so the generated
  client in `src/generated/prisma` is visible to Biome.
- Versions: Biome 2.6.10, Prisma 7.10.1 (`prisma-client` generator with a
  custom `output`), TypeScript 5.9.3, typescript-eslint 8, Node 24.
