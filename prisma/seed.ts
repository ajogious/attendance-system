import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create Super Admin
  const superAdminPassword = await bcrypt.hash("superadmin123", 10);
  const superAdmin = await prisma.user.upsert({
    where: { email: "superadmin@attendance.com" },
    update: {},
    create: {
      name: "System Super Admin",
      email: "superadmin@attendance.com",
      password: superAdminPassword,
      role: "SUPERADMIN",
    },
  });
  console.log("✅ Super Admin created:", superAdmin.email);

  // Create Sample Instructor
  const instructorPassword = await bcrypt.hash("instructor123", 10);
  const instructor = await prisma.user.upsert({
    where: { email: "instructor@attendance.com" },
    update: {},
    create: {
      name: "John Instructor",
      email: "instructor@attendance.com",
      password: instructorPassword,
      role: "ADMIN",
    },
  });
  console.log("✅ Instructor created:", instructor.email);

  // Create Sample Student
  const studentPassword = await bcrypt.hash("student123", 10);
  const student = await prisma.user.upsert({
    where: { email: "student@attendance.com" },
    update: {},
    create: {
      name: "Alice Student",
      email: "student@attendance.com",
      password: studentPassword,
      role: "STUDENT",
    },
  });
  console.log("✅ Student created:", student.email);

  console.log("🎉 Database seed completed!");
  console.log("--- Test Accounts ---");
  console.log("Super Admin: superadmin@attendance.com / superadmin123");
  console.log("Instructor: instructor@attendance.com / instructor123");
  console.log("Student: student@attendance.com / student123");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
