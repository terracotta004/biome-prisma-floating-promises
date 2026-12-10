import { PrismaClient } from './generated/prisma/client';

declare const prisma: PrismaClient;

async function save(): Promise<void> {}

export function run(): void {
  save(); // reported by Biome
  prisma.user.findMany(); // NOT reported by Biome
  prisma.user.update({ where: { id: '1' }, data: { name: 'x' } }); // NOT reported by Biome
}
