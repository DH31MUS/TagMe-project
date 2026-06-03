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

  if (!cardId) {
    return new Response("Falta el ID de la tarjeta", { status: 400 });
  }

  try {
    await db.delete(cards).where(eq(cards.id, cardId));
    return redirect("/admin?deleted=true");
  } catch (error) {
    console.error(error);
    return new Response("Error al eliminar la tarjeta", { status: 500 });
  }
};
