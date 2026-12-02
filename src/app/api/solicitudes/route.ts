import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";

const categories = ["Ingreso", "Estudiantes", "Egresados", "Institucional"];
const profiles = ["Estudiante", "Familiar", "Egresado/a", "Docente", "Institución", "Otro"];

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    if (text(body.website, 100)) {
      return NextResponse.json({ error: "No pudimos validar el envío." }, { status: 400 });
    }

    const category = text(body.category, 40);
    const profile = text(body.profile, 50);
    const fullName = text(body.fullName, 120);
    const email = text(body.email, 180).toLowerCase();
    const phone = text(body.phone, 40);
    const message = text(body.message, 1500);

    if (!categories.includes(category) || !profiles.includes(profile)) {
      return NextResponse.json({ error: "Seleccioná un motivo y un perfil válidos." }, { status: 400 });
    }
    if (fullName.length < 3) {
      return NextResponse.json({ error: "Ingresá tu nombre y apellido." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Ingresá un correo electrónico válido." }, { status: 400 });
    }
    if (message.length < 20) {
      return NextResponse.json({ error: "Contanos un poco más: la consulta debe tener al menos 20 caracteres." }, { status: 400 });
    }

    const code = `IP66-${randomBytes(4).toString("hex").toUpperCase()}`;
    const [created] = await db.insert(inquiries).values({
      code, category, profile, fullName, email, phone: phone || null, message,
    }).returning({ code: inquiries.code, createdAt: inquiries.createdAt });

    return NextResponse.json({ ok: true, code: created.code, createdAt: created.createdAt }, { status: 201 });
  } catch (error) {
    console.error("No se pudo registrar la solicitud", error);
    return NextResponse.json({ error: "No pudimos registrar la consulta. Intentá nuevamente o comunicate por teléfono." }, { status: 500 });
  }
}
