import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ cookies, redirect }) => {
  // Limpiamos la cookie de sesión
  cookies.delete("tagme_session", { path: "/" });
  return redirect("/login");
};
