import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "tresycuarto.com: guía de tardeo mantenida con agentes de IA",
  description:
    "Caso real: guía de tardeo en España con más de 43.000 locales en 90 ciudades, rutas, agenda de eventos y newsletter por ciudad. La mantienen agentes que corren en un servidor propio con modelos de IA locales.",
};

// Cifras de la base de datos a 23/12/2026.
const CIFRAS = [
  { valor: "43.000+", texto: "locales en la base de datos" },
  { valor: "90", texto: "ciudades" },
  { valor: "113", texto: "rutas de tardeo con locales reales" },
  { valor: "24", texto: "agendas oficiales de eventos que se leen solas" },
];

const AGENTES = [
  {
    nombre: "Lector de agendas",
    texto:
      "Visita las agendas oficiales de los ayuntamientos y oficinas de turismo, entiende cada evento con un modelo de IA local (Ollama) y lo guarda con su fecha y su sitio. Si una agenda deja de dar eventos, la retira.",
  },
  {
    nombre: "Enriquecedor de locales",
    texto:
      "Completa las fichas con horarios y datos de OpenStreetMap. Una ficha solo muestra nota de opiniones cuando viene de una fuente real.",
  },
  {
    nombre: "Newsletter por ciudad",
    texto:
      "Cada día manda a cada suscriptor los planes de su ciudad. Si no hay eventos, propone locales para esa tarde.",
  },
  {
    nombre: "Páginas «Plan del finde»",
    texto:
      "Crea una página por ciudad solo cuando hay al menos dos eventos de verdad ese fin de semana, para no llenar Google de páginas vacías.",
  },
  {
    nombre: "Panel de propietarios",
    texto:
      "Los dueños de un bar pueden reclamar su ficha o dar de alta su local. Nada se publica hasta que una persona lo revisa.",
  },
  {
    nombre: "Vídeos (en preparación)",
    texto:
      "Vídeos cortos con curiosidades del tardeo, montados con Remotion y una voz generada en el propio servidor. Se aprueban por lotes antes de publicarse.",
  },
];

const STACK = [
  { nombre: "Next.js + Cloudflare Pages", uso: "La web" },
  { nombre: "Cloudflare D1 y R2", uso: "Base de datos e imágenes" },
  { nombre: "Python", uso: "Los agentes y las tareas programadas" },
  { nombre: "Ollama (modelos locales)", uso: "Leer y resumir agendas sin pagar una API" },
  { nombre: "OpenStreetMap", uso: "Locales, direcciones y horarios" },
  { nombre: "Remotion + voz local", uso: "Vídeos cortos" },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <header className="mb-12">
        <p className="text-sm text-neutral-500 mb-2">Proyecto en marcha</p>
        <h1 className="text-4xl font-bold tracking-tight mb-4">tresycuarto.com</h1>
        <p className="text-lg text-neutral-400 leading-relaxed">
          Una guía del tardeo en España: dónde tomar algo a media tarde, rutas por la ciudad y qué
          planes hay este fin de semana. La mantienen agentes que trabajan solos en un servidor
          propio; las personas solo revisan lo que se publica en nombre de otros.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <Link href="https://tresycuarto.com" target="_blank" className="boton-tinta">
            Ver tresycuarto.com
          </Link>
          <Link href="https://instagram.com/somos.tresycuarto" target="_blank" className="enlace-firme">
            Instagram @somos.tresycuarto
          </Link>
        </div>
      </header>

      <section className="mb-12">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-y border-neutral-800 py-6">
          {CIFRAS.map((c) => (
            <div key={c.texto}>
              <dt className="text-sm text-neutral-500">{c.texto}</dt>
              <dd className="text-3xl font-bold" style={{ fontStretch: "112%" }}>{c.valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Qué hace cada agente</h2>
        <ul>
          {AGENTES.map((a) => (
            <li key={a.nombre} className="border-b border-neutral-800 py-4 first:border-t">
              <h3 className="font-semibold mb-1">{a.nombre}</h3>
              <p className="text-neutral-400 leading-relaxed">{a.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Con qué está hecho</h2>
        <table className="w-full text-left">
          <tbody>
            {STACK.map((s) => (
              <tr key={s.nombre} className="border-b border-neutral-800">
                <th scope="row" className="py-3 pr-4 font-semibold align-top">{s.nombre}</th>
                <td className="py-3 text-neutral-400">{s.uso}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 text-neutral-400 leading-relaxed">
          El coste de infraestructura es casi cero: la web y la base de datos van en el plan
          gratuito de Cloudflare y la IA corre en un servidor propio, sin pagar por cada consulta.
        </p>
      </section>

      <section className="border-t border-neutral-800 pt-8">
        <h2 className="text-2xl font-bold mb-2">¿Quieres algo parecido?</h2>
        <p className="text-neutral-400">
          Escríbenos a <a href="mailto:hola@mifsut.com" className="enlace-firme">hola@mifsut.com</a>.
        </p>
      </section>
    </main>
  );
}
