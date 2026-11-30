import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CRA: cómo avisar de una vulnerabilidad explotada (24 h, 72 h y 14 días)",
  description:
    "Qué debe notificar un fabricante pequeño según el artículo 14 del Reglamento de Ciberresiliencia, en qué plazos, qué datos llevar preparados y una plantilla descargable.",
  alternates: { canonical: "/guias/cra-aviso-vulnerabilidades/" },
};

const PLAZOS = [
  ["Alerta temprana", "24 horas desde que te enteras", "Que hay una vulnerabilidad explotada activamente. Si puedes: en qué Estados miembros has vendido el producto."],
  ["Notificación", "72 horas desde que te enteras", "Qué producto y versiones afecta, qué es la vulnerabilidad, cómo se explota y qué medidas has tomado o recomiendas."],
  ["Informe final", "14 días después de tener la corrección o la mitigación", "Descripción y gravedad, causa raíz, quién la explota si se sabe, y las correcciones que has publicado."],
];

const PASOS = [
  {
    t: "Cuándo corre el reloj",
    c: [
      "El plazo empieza cuando tienes conocimiento de que una vulnerabilidad de tu producto se está explotando de verdad. No es una vulnerabilidad cualquiera en una librería: es una que alguien está usando contra equipos reales.",
      "Por eso conviene saber cómo te enterarías: un correo a tu buzón de seguridad, un aviso de un cliente, una alerta de CISA o de un CSIRT. Si nadie mira ese buzón, el reloj corre igual en cuanto lo lee otra persona de tu equipo.",
    ],
  },
  {
    t: "A quién se avisa",
    c: [
      "Las notificaciones se envían a la vez al CSIRT que haga de coordinador en tu país y a ENISA, a través de la plataforma única de notificación que ENISA está montando. En España, comprueba qué CSIRT figura como coordinador para el CRA.",
      "Desde el 11 de septiembre de 2026 la obligación ya se aplica. Si la plataforma aún no te funciona cuando la necesites, guarda la prueba de cuándo intentaste avisar y por qué canal.",
    ],
  },
  {
    t: "Además, avisa a tus clientes",
    c: [
      "No basta con la autoridad. Debes informar a los usuarios afectados, y si procede explicarles qué medidas de mitigación pueden aplicar. En un producto industrial eso suele ser un correo a tus clientes, una nota en tu web y, si hay actualización, la guía de cómo instalarla.",
    ],
  },
  {
    t: "Lo que conviene tener preparado antes",
    c: [
      "Una persona responsable y un suplente, con teléfono. Las 24 horas incluyen fines de semana.",
      "La lista de componentes (SBOM) de cada versión que vendes y dónde está cada cliente o lote, para saber a quién afecta.",
      "Un borrador de aviso con los campos de la tabla de arriba, para rellenarlo en minutos y no redactarlo desde cero.",
      "Un registro con fecha y hora de cada paso. Si alguien te pregunta después, ese registro es tu defensa.",
    ],
  },
  {
    t: "Errores típicos",
    c: [
      "Esperar a tener la causa raíz para mandar el primer aviso. La alerta temprana puede ser breve e incompleta; lo que importa es mandarla a tiempo y completarla después.",
      "Confundir esta obligación con la de avisar de incidentes graves. Son dos notificaciones distintas con el mismo esquema de plazos; el texto del artículo 14 las separa.",
      "No tener security.txt ni buzón de seguridad: nadie sabrá cómo avisarte a ti.",
    ],
  },
];

export default function Guia() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-3">Guía · CRA</p>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          Avisar de una vulnerabilidad explotada: <span className="gradient-text">24 h, 72 h y 14 días</span>
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Para fabricantes pequeños con producto conectado. Qué dice el artículo 14 del CRA, qué datos tener a mano y
          una plantilla para no empezar de cero a las tres de la mañana.
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">Los tres avisos</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-neutral-300 border border-neutral-800">
            <thead className="bg-neutral-900 text-neutral-400">
              <tr>
                <th className="p-3">Aviso</th>
                <th className="p-3">Plazo</th>
                <th className="p-3">Qué lleva</th>
              </tr>
            </thead>
            <tbody>
              {PLAZOS.map((r) => (
                <tr key={r[0]} className="border-t border-neutral-800 align-top">
                  <td className="p-3 font-medium">{r[0]}</td>
                  <td className="p-3">{r[1]}</td>
                  <td className="p-3 text-neutral-400">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="space-y-10">
        {PASOS.map((p) => (
          <section key={p.t}>
            <h2 className="text-xl font-semibold mb-3">{p.t}</h2>
            {p.c.map((x) => (
              <p key={x} className="text-neutral-400 leading-relaxed mb-3">
                {x}
              </p>
            ))}
          </section>
        ))}
      </div>

      <section className="mt-14 rounded-xl border border-neutral-800 p-6">
        <h2 className="text-lg font-semibold mb-2">Plantilla descargable</h2>
        <p className="text-neutral-400 leading-relaxed mb-4">
          Un texto con los tres avisos y el registro de tiempos, para rellenar y guardar.
        </p>
        <a href="/plantillas/aviso-vulnerabilidad-cra.md" className="underline hover:text-white" download>
          Descargar la plantilla (.md)
        </a>
        <p className="text-neutral-400 leading-relaxed mt-4">
          ¿Aún no sabes si el CRA te aplica?{" "}
          <Link href="/cra/" className="underline hover:text-white">
            Usa el clasificador gratuito
          </Link>
          . Para el resto de pasos, mira la{" "}
          <Link href="/guias/cra-firmware-esp32/" className="underline hover:text-white">
            guía para firmware ESP32 y PLC
          </Link>
          .
        </p>
      </section>

      <p className="mt-10 text-sm text-neutral-500 leading-relaxed">
        Orientación, no asesoramiento jurídico. Los plazos resumen el artículo 14 del Reglamento (UE) 2024/2847; los
        detalles del formato y de la plataforma de ENISA pueden cambiar. Contrasta con el{" "}
        <a
          href="https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024R2847"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white"
        >
          texto oficial en EUR-Lex
        </a>
        .
      </p>
    </main>
  );
}
