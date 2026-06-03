import type { APIRoute } from "astro";
import { db } from "../../../db";
import { admins } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { verifyPassword, createSessionCookie } from "../../../lib/auth";

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const formData = await request.formData();
  const email = formData.get("email")?.toString();
  const password = formData.get("password")?.toString();

  if (!email || !password) {
    return new Response(JSON.stringify({ error: "Faltan credenciales" }), { status: 400 });
  }

  try {
    // 1. Buscar al admin por email
    const [admin] = await db.select().from(admins).where(eq(admins.email, email));

    if (!admin) {
      return new Response(JSON.stringify({ error: "Credenciales inválidas" }), { status: 401 });
    }

    // 2. Verificar contraseña
    const isValid = await verifyPassword(password, admin.password);
    
    if (!isValid) {
      return new Response(JSON.stringify({ error: "Credenciales inválidas" }), { status: 401 });
    }

    // 3. Crear sesión JWT y guardarla en Cookie
    const token = await createSessionCookie(admin.id, admin.email);
    
    cookies.set("tagme_session", token, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 // 1 día
    });

    return redirect("/admin");
  } catch (error) {
    return new Response(JSON.stringify({ error: "Error de servidor" }), { status: 500 });
  }
};
