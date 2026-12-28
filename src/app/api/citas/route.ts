import { crearCita } from "@/lib/citas-repository";

export const runtime = "nodejs";
const maxLength = 120;
const readText = (value: unknown) => typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  const nombre = readText(body?.nombre);
  const plan = readText(body?.plan);
  const regalo = readText(body?.regalo);
  if (!nombre || !plan || !regalo) return Response.json({ error: "Completa los datos de la cita." }, { status: 400 });
  try {
    const result = await crearCita({ nombre, plan, regalo });
    return Response.json({ id: result.insertId }, { status: 201 });
  } catch (error) {
    console.error("No se pudo guardar la cita", error);
    return Response.json({ error: "No se pudo conectar con la base de datos." }, { status: 503 });
  }
}
