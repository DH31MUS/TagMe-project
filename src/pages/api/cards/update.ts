import type { APIRoute } from "astro";
import { db } from "../../../db";
import { cards } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { verifySessionCookie } from "../../../lib/auth";

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  // Verificación de sesión
  const token = cookies.get("tagme_session")?.value;
  const user = token ? await verifySessionCookie(token) : null;
  if (!user) return new Response("No autorizado", { status: 401 });

  const formData = await request.formData();
  const cardId = formData.get("cardId")?.toString();
  
  const name = formData.get("name")?.toString();
  const company = formData.get("company")?.toString();
  const position = formData.get("position")?.toString();
  const email = formData.get("email")?.toString();
  const accessPin = formData.get("accessPin")?.toString();
  const phone = formData.get("phone")?.toString() || null;
  const bio = formData.get("bio")?.toString() || null;
  const avatarUrl = formData.get("avatarUrl")?.toString() || null;
  const linkedIn = formData.get("linkedIn")?.toString() || null;

  if (!cardId || !name || !email || !accessPin) {
    return new Response("Faltan datos requeridos", { status: 400 });
  }

  try {
    await db.update(cards).set({
      name,
      company,
      position,
      email,
      phone,
      bio,
      avatarUrl,
      linkedIn,
      accessPin,
    }).where(eq(cards.id, cardId));
    
    return redirect("/admin?updated=true");
  } catch (error) {
    console.error(error);
    return new Response("Error al actualizar la tarjeta", { status: 500 });
  }
};
