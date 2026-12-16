import { Resend } from "resend";
import type { Firestore } from "firebase-admin/firestore";
import {
  HIPOTECA_COMPRA,
  PLAZOS_VENTA,
  SITUACIONES_VENTA,
  textoOpcion,
} from "@/lib/leads/preguntas-venta";

const FROM = process.env.EMAIL_FROM || "Rehobot <onboarding@resend.dev>";
const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

function labelTipo(tipo: string): string {
  return (
    {
      interes_inmueble: "Interés en inmueble",
      valoracion_casa: "Valoración de casa",
      contacto_general: "Contacto general",
      inversor: "Inversor",
    }[tipo] || "Lead"
  );
}

function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface DatosAvisoLead {
  nombre?: string;
  email?: string;
  telefono?: string;
  tipo?: string;
  mensaje?: string | null;
  inmuebleTitulo?: string | null;
  inmuebleRef?: string | null;
  tipoInmuebleVender?: string | null;
  municipio?: string | null;
  metrosVender?: number | null;
  estimacion?: { min: number; max: number; m2Referencia: number; fuente: string } | null;
  plazoVenta?: string | null;
  situacionVenta?: string | null;
  hipotecaCompra?: string | null;
  origen?: {
    pagina?: string | null;
    fuente?: string | null;
    entrada?: string | null;
  } | null;
}

/** Avisa por email a los administradores activos. Lanza si no se puede enviar. */
export async function enviarAvisoLead(
  db: Firestore,
  leadId: string,
  lead: DatosAvisoLead,
): Promise<void> {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) throw new Error("RESEND_API_KEY no configurado");

  const adminsSnap = await db
    .collection("usuarios")
    .where("rol", "==", "admin")
    .where("activo", "==", true)
    .get();
  const destinatarios = adminsSnap.docs
    .map((d) => d.data().email as string | undefined)
    .filter((email): email is string => Boolean(email));
  if (destinatarios.length === 0) {
    throw new Error("No hay administradores activos a los que avisar");
  }

  const subject = `Nuevo lead · ${lead.nombre ?? "Sin nombre"}`;
  const linkAdmin = `${APP_URL}/admin/leads/${leadId}`;

  const datosExtra: string[] = [];
  if (lead.inmuebleTitulo) {
    datosExtra.push(
      `<li><strong>Inmueble:</strong> ${escapeHtml(lead.inmuebleTitulo)}${
        lead.inmuebleRef ? ` (${escapeHtml(lead.inmuebleRef)})` : ""
      }</li>`,
    );
  }
  if (lead.tipoInmuebleVender) {
    datosExtra.push(
      `<li><strong>Tipo a vender:</strong> ${escapeHtml(lead.tipoInmuebleVender)}</li>`,
    );
  }
  if (lead.municipio) {
    datosExtra.push(
      `<li><strong>Municipio:</strong> ${escapeHtml(lead.municipio)}</li>`,
    );
  }
  if (lead.metrosVender) {
    datosExtra.push(
      `<li><strong>m²:</strong> ${escapeHtml(lead.metrosVender)}</li>`,
    );
  }

  if (lead.estimacion) {
    const f = (n: number) => n.toLocaleString("es-ES");
    datosExtra.push(
      `<li><strong>Rango que vio en la web:</strong> ${escapeHtml(`${f(lead.estimacion.min)} € – ${f(lead.estimacion.max)} € (${f(lead.estimacion.m2Referencia)} €/m², ${lead.estimacion.fuente})`)}</li>`,
    );
  }
  const preguntas: [string, string | null][] = [
    ["Cuándo quiere vender", textoOpcion(PLAZOS_VENTA, lead.plazoVenta)],
    ["Situación", textoOpcion(SITUACIONES_VENTA, lead.situacionVenta)],
    ["Hipoteca para la siguiente compra", textoOpcion(HIPOTECA_COMPRA, lead.hipotecaCompra)],
  ];
  for (const [etiqueta, valor] of preguntas) {
    if (valor) {
      datosExtra.push(
        `<li><strong>${etiqueta}:</strong> ${escapeHtml(valor)}</li>`,
      );
    }
  }
  if (lead.origen?.fuente || lead.origen?.entrada) {
    const partes = [
      lead.origen.fuente,
      lead.origen.entrada ? `entró por ${lead.origen.entrada}` : null,
    ].filter(Boolean);
    datosExtra.push(
      `<li><strong>Origen:</strong> ${escapeHtml(partes.join(" · "))}</li>`,
    );
  }

  const html = `
    <div style="font-family:Inter,system-ui,sans-serif;max-width:600px;margin:0 auto;padding:32px 24px;background:#f5f5f7;">
      <div style="background:#0a1f44;padding:24px;border-radius:12px 12px 0 0;color:#fff;">
        <p style="margin:0;font-size:11px;letter-spacing:0.3em;text-transform:uppercase;color:#c9a96e;">Rehobot Real Estate</p>
        <h1 style="margin:8px 0 0;font-family:Playfair Display,Georgia,serif;font-size:24px;">Nuevo lead recibido</h1>
      </div>
      <div style="background:#fff;padding:24px;border-radius:0 0 12px 12px;color:#1a1a1a;">
        <p style="margin:0 0 12px;">Acaba de entrar un nuevo lead de tipo <strong>${labelTipo(lead.tipo ?? "")}</strong>:</p>
        <ul style="padding-left:18px;line-height:1.7;">
          <li><strong>Nombre:</strong> ${escapeHtml(lead.nombre)}</li>
          <li><strong>Email:</strong> <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></li>
          <li><strong>Teléfono:</strong> <a href="tel:${escapeHtml(lead.telefono)}">${escapeHtml(lead.telefono)}</a></li>
          ${datosExtra.join("")}
        </ul>
        ${lead.mensaje ? `<div style="margin-top:16px;padding:12px;background:#f5f5f7;border-left:3px solid #c9a96e;border-radius:4px;"><p style="margin:0;white-space:pre-line;">${escapeHtml(lead.mensaje)}</p></div>` : ""}
        <div style="margin-top:24px;text-align:center;">
          <a href="${linkAdmin}" style="display:inline-block;padding:12px 24px;background:#0a1f44;color:#fff;text-decoration:none;border-radius:999px;font-weight:500;">Abrir lead en el panel</a>
        </div>
        <p style="margin-top:24px;font-size:12px;color:#6b7280;">Este email se envía automáticamente desde Rehobot Real Estate cuando un visitante deja sus datos en la web.</p>
      </div>
    </div>
  `;

  const result = await new Resend(resendKey).emails.send({
    from: FROM,
    to: destinatarios,
    subject,
    html,
  });
  if (result.error) throw new Error(result.error.message);
}
