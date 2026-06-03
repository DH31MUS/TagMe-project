import { db } from "./index";
import { admins, cards } from "./schema";
import { hashPassword } from "../lib/auth";

async function main() {
  const email = "admin@tagme.com";
  const password = await hashPassword("admin123");

  try {
    await db.insert(admins).values({
      email,
      fullName: "Admin Principal",
      password,
    });
    console.log("✅ Admin creado correctamente.");
    console.log(`Email: ${email}`);
    console.log(`Password: admin123`);
  } catch (error) {
    console.log("⚠️ El admin ya existe o hubo un error menor, continuando...");
  }

  try {
    // Añadir perfil de Armando como ejemplo
    await db.insert(cards).values({
      name: "Armando",
      slug: "armando",
      email: "armando@example.com",
      company: "TAGme",
      position: "Fundador & CEO",
      phone: "+52 123 456 7890",
      bio: "Apasionado por la tecnología, la innovación y la creación de soluciones digitales.",
      linkedIn: "https://linkedin.com/in/armando",
      accessPin: "1234",
      active: true,
      avatarUrl: "https://ui-avatars.com/api/?name=Armando&background=4ade80&color=15151e&size=200", // Avatar generado temporal
    });
    console.log("✅ Perfil de Armando creado correctamente (slug: armando, PIN: 1234).");
  } catch (error) {
    console.log("⚠️ El perfil de Armando ya existe o hubo un error menor.");
    console.error(error);
  }
}

main().then(() => process.exit(0));
