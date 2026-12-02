import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { code?: unknown; email?: unknown };
    const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!/^IP66-[A-F0-9]{8}$/.test(code) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Revisá el código y el correo electrónico." }, { status: 400 });
    }

    const [result] = await db.select({
      code: inquiries.code,
      category: inquiries.category,
      fullName: inquiries.fullName,
      profile: inquiries.profile,
      message: inquiries.message,
      status: inquiries.status,
      createdAt: inquiries.createdAt,
    }).from(inquiries).where(and(eq(inquiries.code, code), eq(inquiries.email, email))).limit(1);

    if (!result) {
      return NextResponse.json({ error: "No encontramos una solicitud con esos datos. Verificá el código y usá el mismo correo del envío." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, inquiry: result });
  } catch (error) {
    console.error("No se pudo consultar la solicitud", error);
    return NextResponse.json({ error: "El seguimiento no está disponible en este momento. Intentá nuevamente." }, { status: 500 });
  }
}
