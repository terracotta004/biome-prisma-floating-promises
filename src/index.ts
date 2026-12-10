import { PrismaClient } from './generated/prisma/client';

declare const prisma: PrismaClient;

async function save(): Promise<void> {}

export function run(): void {
  save(); // reported by Biome
  prisma.user.findMany(); // NOT reported by Biome
  prisma.user.update({ where: { id: '1' }, data: { name: 'x' } }); // NOT reported by Biome
}

// Correct version (not floating). Each promise is awaited:
//
// export async function run(): Promise<void> {
//   await save();
//   await prisma.user.findMany();
//   await prisma.user.update({ where: { id: '1' }, data: { name: 'x' } });
// }
//
// Note: `void prisma.user.update(...)` would silence the lint, but Prisma
// promises are lazy, so the query would never run. Use `await`, `return`,
// or `.catch(handler)` instead.
