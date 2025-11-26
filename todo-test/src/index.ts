import { prisma } from './core/prisma/client';
import { env } from './env';
import { app } from './main';

async function main() {
  await prisma.$connect();

  const port = env.PORT;

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
