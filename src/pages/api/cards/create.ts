import type { APIRoute } from "astro";
import { db } from "../../../db";
import { cards } from "../../../db/schema";
import { verifySessionCookie } from "../../../lib/auth";

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  // Verificación de sesión
  const token = cookies.get("tagme_session")?.value;
  const user = token ? await verifySessionCookie(token) : null;
  if (!user) return new Response("No autorizado", { status: 401 });

  const formData = await request.formData();
  const name = formData.get("name")?.toString();
  const company = formData.get("company")?.toString();
  const position = formData.get("position")?.toString();
  const email = formData.get("email")?.toString();
  const accessPin = formData.get("accessPin")?.toString();
  
  // Generar slug
  const slug = name.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    + '-' + Math.random().toString(36).slice(2, 6);

  // Nuevos campos
  const phone = formData.get("phone")?.toString() || null;
  const bio = formData.get("bio")?.toString() || null;
  const linkedIn = formData.get("linkedIn")?.toString() || null;
  
  // Procesar archivo de imagen
  let avatarUrl = null;
  const avatarFile = formData.get("avatar") as File | null;
  if (avatarFile && avatarFile.size > 0) {
    if (avatarFile.size > 2 * 1024 * 1024) {
      return new Response("La imagen excede los 2MB", { status: 400 });
    }
    const fs = await import("node:fs");
    const path = await import("node:path");
    
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    
    const ext = avatarFile.name.split('.').pop() || 'jpg';
    const filename = `${slug}.${ext}`;
    const filePath = path.join(uploadsDir, filename);
    
    const arrayBuffer = await avatarFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(filePath, buffer);
    
    avatarUrl = `/uploads/${filename}`;
  }

  if (!name || !email || !accessPin) {
    return new Response("Faltan datos requeridos", { status: 400 });
  }

  try {
    await db.insert(cards).values({
      name,
      company,
      position,
      email,
      phone,
      bio,
      avatarUrl,
      linkedIn,
      accessPin,
      slug,
      active: true,
    });
    
    // Redirigir de vuelta al admin tras crear
    return redirect("/admin?success=true");
  } catch (error) {
    console.error(error);
    return new Response("Error al crear la tarjeta", { status: 500 });
  }
};
