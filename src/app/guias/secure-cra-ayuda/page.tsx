import type { Metadata } from "next";
import Link from "next/link";
import FormularioLead from "@/components/herramientas/FormularioLead";

export const metadata: Metadata = {
  title: "SECURE: ayuda CRA de hasta 30.000 €, abierta hasta el 29/01/2027",
  description:
    "Ayuda SECURE para pymes: plazo hasta el 29 de enero de 2027, quién puede pedirla, qué cubre, qué queda fuera y cómo preparar la solicitud.",
  alternates: { canonical: "/guias/secure-cra-ayuda/" },
};

const BLOQUES = [
  {
    t: "Qué es",
    c: [
      "SECURE es un proyecto europeo (programa Digital Europa) que reparte dinero a pymes para que cumplan el Reglamento de Ciberresiliencia (CRA).",
      "La segunda convocatoria está abierta desde el 1 de octubre de 2026, con 11,5 millones de euros. La web oficial dice que de momento no hay más convocatorias previstas.",
    ],
  },
  {
    t: "Plazo: 29 de enero de 2027",
    c: [
      "El plazo se amplió: se puede presentar hasta el 29 de enero de 2027 a las 23:59 (hora central europea). Si leíste que cerraba el 11 de diciembre de 2026, es la fecha antigua.",
      "No lo dejes para el final: hace falta firma electrónica cualificada del representante legal (formato PAdES) y los documentos van en inglés.",
    ],
  },
  {
    t: "Cuánto da",
    c: [
      "Hasta 30.000 € por empresa, con una cofinanciación del 50 %: tú pagas la otra mitad. Para un proyecto de 10.000 €, la ayuda sería de 5.000 €.",
      "Se puede pedir un anticipo del 40 % de la ayuda al firmar. El resto llega cuando aprueban el informe final. El proyecto tiene que caber en 180 días naturales.",
    ],
  },
  {
    t: "Quién puede pedirla",
    c: [
      "Micro, pequeñas y medianas empresas de la UE o del EEE, cada una por su cuenta (sin consorcios). Los autónomos pueden; una persona sin actividad dada de alta, no.",
      "Tienes que estar dentro del ámbito del CRA, o previsiblemente estarlo: desarrollar, fabricar, importar o distribuir productos digitales. Una consultora sin producto propio no puede ser beneficiaria.",
      "La empresa tiene que estar controlada desde países admitidos. Solo se puede presentar una propuesta.",
    ],
  },
  {
    t: "Qué cubre y qué no, en esta convocatoria",
    c: [
      "El anexo oficial de actividades incluye, entre otras: análisis de brechas y de riesgos, formación, pruebas de vulnerabilidades, de laboratorio y de intrusión, desarrollo con seguridad desde el diseño, respuesta a incidentes, riesgo de la cadena de suministro y herramientas de monitorización ligadas a tus productos.",
      "Ojo, quedan FUERA: la auditoría de un tercero acreditado con certificado CRA (categoría 1), la evaluación por un organismo externo (categoría 9) y el apoyo a la documentación y obligaciones regulatorias del CRA (categoría 15): documentación técnica, declaración de conformidad, evaluaciones de riesgo documentales, periodo de soporte o política de divulgación.",
      "Tampoco sirve para desarrollar un producto comercial nuevo. Comprueba cada partida contra el anexo 2 antes de ponerla en el presupuesto.",
    ],
  },
  {
    t: "Cómo preparar la solicitud",
    c: [
      "1. Lista tus productos con firmware y averigua en qué clase del CRA caen (el clasificador de abajo te da una primera idea).",
      "2. Saca la lista de componentes de cada uno y mira qué vulnerabilidades conocidas arrastran: es la forma más rápida de saber qué trabajo necesitas.",
      "3. Elige actividades admitidas y ponles presupuesto. Pide oferta a quien vaya a hacerlas.",
      "4. Reúne lo que acredita tu empresa: registro, propiedad y control, últimas cuentas cerradas y la declaración del solicitante.",
    ],
  },
];

export default function Guia() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-3">Guía · CRA · Ayudas</p>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          SECURE: hasta <span className="gradient-text">30.000 €</span> para cumplir el CRA
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Una ayuda europea que paga la mitad del trabajo de cumplimiento del CRA a pymes. Aquí tienes qué cubre, qué plazos hay
          y cómo preparar la solicitud.
        </p>
      </header>

      <div className="space-y-10">
        {BLOQUES.map((p) => (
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
        <h2 className="text-lg font-semibold mb-2">Empieza por saber dónde estás</h2>
        <p className="text-neutral-400 leading-relaxed mb-4">
          El clasificador gratuito (siete preguntas, sin registro) te dice si el CRA te afecta y en qué clase. Y si lo que
          quieres es ordenar el trabajo, mira la <Link href="/guias/cra-firmware-esp32/" className="underline hover:text-white">guía de seis pasos para firmware</Link>.
        </p>
        <Link href="/cra/" className="underline hover:text-white">
          Abrir el clasificador CRA
        </Link>
      </section>

      <p className="mt-10 text-sm text-neutral-500 leading-relaxed">
        Actualizada el 28 de diciembre de 2026 con las fuentes oficiales:{" "}
        <a href="https://www.secure4sme.eu/cascade-funding/second-open-call" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">convocatoria</a>,{" "}
        <a href="https://www.secure4sme.eu/faq" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">preguntas frecuentes</a>,{" "}
        <a href="https://www.secure4sme.eu/document/open?id=129" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">guía del solicitante</a> y{" "}
        <a href="https://www.secure4sme.eu/document/open?id=126" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">anexo de actividades</a>.
      </p>

      <section className="mt-10 rounded-xl border border-indigo-500/30 bg-indigo-500/[0.04] p-6">
        <h2 className="text-lg font-semibold mb-2">¿Tu firmware es ESP32 o Zephyr? Empieza por saber qué lleva dentro</h2>
        <p className="text-neutral-400 leading-relaxed mb-4">
          <Link href="/mifsut-scan/" className="underline hover:text-white">MIFSUT Scan</Link> es una herramienta libre y gratuita que
          saca la lista de componentes de tu firmware y las vulnerabilidades conocidas. Estamos preparando además un servicio de
          vigilancia diaria: si te interesa probarlo, apúntate. No está vinculado a SECURE ni te asegura que ningún gasto sea
          admitido.
        </p>
        <FormularioLead
          herramienta="vigilancia"
          boton="Apuntarme a la lista"
          campo={{ nombre: "producto", etiqueta: "¿Qué equipo fabricas? (opcional)", ejemplo: "Sensor industrial con ESP32" }}
          extra={{ resultado: "guia-secure" }}
          hecho="Apuntado. Te escribiremos a ese correo cuando abramos las primeras plazas; nada más."
        />
      </section>

      <p className="mt-10 text-sm text-neutral-500 leading-relaxed">
        Guía de orientación, no asesoramiento jurídico ni garantía de ayuda. mifsut.com no está vinculada al proyecto SECURE. Las
        condiciones oficiales están en la web de SECURE y en la convocatoria; léelas antes de solicitar.
      </p>
    </main>
  );
}
