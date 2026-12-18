import type { Metadata } from "next";
import Link from "next/link";
import { blueprints } from "@/data/blueprints";

export const metadata: Metadata = {
  title: { absolute: "MIFSUT — Firmware, webs y agentes de IA que funcionan solos" },
  description:
    "MIFSUT monta sistemas con ESP32 y pantalla táctil, webs que se mantienen solas y agentes de IA. Herramientas gratuitas para preparar tu producto para el Reglamento de Ciberresiliencia (CRA).",
};

const HERRAMIENTAS = [
  {
    nombre: "MIFSUT Scan",
    texto: "Lista las librerías de tu firmware ESP32 y avisa de las vulnerabilidades conocidas.",
    accion: "Probar MIFSUT Scan",
    href: "/mifsut-scan",
  },
  {
    nombre: "Clasificador CRA",
    texto: "Siete preguntas para saber si el reglamento afecta a tu producto y en qué categoría.",
    accion: "Hacer el test",
    href: "/cra",
  },
  {
    nombre: "Comprobador DMARC",
    texto: "Mira si alguien puede mandar correos haciéndose pasar por tu dominio.",
    accion: "Comprobar mi dominio",
    href: "/dmarc",
  },
];

// Texto corto para la portada; la ficha completa está en /blueprints.
const RESUMEN: Record<string, string> = {
  tresycuarto: "Guía de tardeo en España: locales, rutas y agenda de eventos, mantenida por agentes de IA.",
  lamevaescola: "Herramientas para docentes: rúbricas, exámenes y planes de clase.",
  elmeuinstitut: "Herramientas para institutos, separadas por etapa: ESO, Bachillerato y FP.",
  "waveshare-weather-station": "Pantalla táctil de 7 pulgadas con ESP32-S3: tiempo de dentro y de fuera, y actualizaciones por wifi.",
  "riego-controller": "Controlador de fertirrigación con pantalla táctil: 30 programas y 8 sectores por RS-485.",
  "ubuntu-corp-iso": "Ubuntu 24.04 que se instala solo desde un USB, con el disco cifrado.",
};

const GUIAS = [
  { titulo: "Qué pide el CRA a un firmware ESP32 o un PLC, y cuándo", href: "/guias/cra-firmware-esp32" },
  { titulo: "Cómo sacar el SBOM de un proyecto PlatformIO paso a paso", href: "/guias/sbom-platformio-esp32" },
  { titulo: "Cómo avisar de una vulnerabilidad explotada: 24 h, 72 h y 14 días", href: "/guias/cra-aviso-vulnerabilidades" },
  { titulo: "SECURE: ayuda de hasta 30.000 € para cumplir el CRA", href: "/guias/secure-cra-ayuda" },
];

export default function Home() {
  return (
    <main className="home-claro">
      <section className="home-hero">
        <div className="home-ancho">
          <h1 className="cinta-titulo">
            <span className="cinta" style={{ "--i": 0 } as React.CSSProperties}>Firmware, webs</span>
            <span className="cinta" style={{ "--i": 1 } as React.CSSProperties}>y agentes de IA</span>
            <span className="cinta" style={{ "--i": 2 } as React.CSSProperties}>que funcionan solos</span>
          </h1>

          <p className="home-entrada">
            Montamos aparatos con ESP32 y pantalla táctil, webs que se mantienen solas y agentes que
            hacen el trabajo repetitivo. Y ayudamos a quien fabrica aparatos conectados a prepararse
            para el Reglamento de Ciberresiliencia (CRA).
          </p>

          <div className="home-comando">
            <p>Revisa tu firmware ESP32 en un minuto:</p>
            <code>pip install mifsut-scan</code>
          </div>

          <div className="home-acciones">
            <Link href="/mifsut-scan" className="boton-tinta">Probar MIFSUT Scan</Link>
            <Link href="/cra" className="enlace-firme">¿Me afecta el CRA?</Link>
          </div>
        </div>
      </section>

      <section className="home-seccion">
        <div className="home-ancho">
          <h2>Herramientas gratuitas</h2>
          <ul className="filas">
            {HERRAMIENTAS.map((h) => (
              <li key={h.href} className="fila">
                <h3>{h.nombre}</h3>
                <p>{h.texto}</p>
                <Link href={h.href} className="enlace-firme">{h.accion}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-seccion">
        <div className="home-ancho">
          <h2>Proyectos en marcha</h2>
          <table className="tabla-proyectos">
            <thead>
              <tr>
                <th scope="col">Proyecto</th>
                <th scope="col">Qué hace</th>
                <th scope="col">Con qué</th>
              </tr>
            </thead>
            <tbody>
              {blueprints.map((bp) => (
                <tr key={bp.slug}>
                  <th scope="row">
                    <Link href={bp.href}>{bp.title}</Link>
                  </th>
                  <td>{RESUMEN[bp.slug] ?? bp.summary}</td>
                  <td className="tabla-con">{bp.tags.slice(0, 3).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="home-nota">
            <Link href="/blueprints" className="enlace-firme">Ver cómo está hecho cada proyecto</Link>
          </p>
        </div>
      </section>

      <section className="home-seccion">
        <div className="home-ancho home-dos">
          <div>
            <h2>Guías sobre el CRA</h2>
            <p className="home-sub">
              Escritas para fabricantes pequeños, con lo que hay que tener y en qué fecha.
            </p>
          </div>
          <ul className="lista-guias">
            {GUIAS.map((g) => (
              <li key={g.href}>
                <Link href={g.href}>{g.titulo}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-seccion home-cierre">
        <div className="home-ancho">
          <h2>¿Tienes un proyecto parecido?</h2>
          <p className="home-sub">
            Escríbenos a <a href="mailto:hola@mifsut.com">hola@mifsut.com</a> o cuéntanoslo en la{" "}
            <Link href="/colaboracion">página de colaboración</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
