import { defineConfig } from '@prisma/config';

export default defineConfig({
  datasource: {
    url: 'file:./prisma/dev.db',
  },
  // Agregamos esta sección para habilitar el seeding
  migrations: {
    seed: 'ts-node --compiler-options {"module":"CommonJS"} prisma/seed.ts',
  },
});