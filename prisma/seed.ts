import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("superadmin123", 10);

  const superAdmin = await prisma.user.upsert({
    where: { email: "admin@attendance.com" },
    update: {},
    create: {
      name: "System Super Admin",
      email: "admin@attendance.com",
      password: password,
      role: "SUPERADMIN",
    },
  });

  console.log("Super admin created:", superAdmin);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
