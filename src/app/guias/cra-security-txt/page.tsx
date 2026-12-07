import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CRA: security.txt y política de divulgación para un fabricante pequeño",
  description:
    "El CRA te pide una política de divulgación coordinada y un punto de contacto para vulnerabilidades. Cómo hacerlo con un fichero security.txt de 6 líneas, y plantillas descargables.",
  alternates: { canonical: "/guias/cra-security-txt/" },
};

const CAMPOS = [
  ["Contact", "Sí", "Dónde te escriben: mailto: o una dirección web. Puedes poner varios."],
  ["Expires", "Sí", "Fecha en que el fichero caduca. Pon como mucho un año; así nadie confía en un contacto abandonado."],
  ["Canonical", "Recomendado", "La dirección exacta donde vive el fichero. Evita copias falsas."],
  ["Policy", "Recomendado", "Enlace a tu política de divulgación (qué prometes y qué pides)."],
  ["Preferred-Languages", "Opcional", "Idiomas en los que atiendes: es, en."],
  ["Encryption", "Opcional", "Tu clave pública, si quieres recibir informes cifrados."],
];

const PASOS = [
  {
    t: "Qué pide el CRA",
    c: [
      "El Reglamento de Ciberresiliencia (UE 2024/2847) exige al fabricante, en su anexo I parte II, tener una política de divulgación coordinada de vulnerabilidades y dar una dirección de contacto para recibir informes. Debe haberlos antes de vender el producto en la UE.",
      "No dice «usa security.txt». Pero es la forma más barata y más reconocida de cumplir las dos cosas a la vez: un fichero de texto en tu web que dice a quién escribir y dónde está tu política.",
    ],
  },
  {
    t: "Dónde se publica",
    c: [
      "En la dirección https://tu-dominio/.well-known/security.txt, por HTTPS y como texto plano en UTF-8. El estándar es el RFC 9116. Si tu web es estática, basta con crear la carpeta .well-known y dejar allí el fichero.",
      "Si tus equipos no tienen web propia, usa la del fabricante. Lo importante es que quien encuentre un fallo en tu producto sepa dónde buscar. Conviene que el manual y la etiqueta del producto digan el dominio.",
    ],
  },
  {
    t: "Un buzón que alguien lee",
    c: [
      "Crea una dirección específica, tipo seguridad@tu-dominio, y que reenvíe a dos personas. Las 24 horas del aviso de vulnerabilidad explotada empiezan a contar cuando tu equipo se entera, no cuando abres el correo del lunes.",
      "Prueba el buzón una vez al trimestre: manda un mensaje y mira quién lo recibe.",
    ],
  },
  {
    t: "La política: corta y cumplible",
    c: [
      "Una página basta. Debe decir cómo avisar, en cuánto tiempo respondes, qué haces con el informe, y qué esperas de quien avisa (no tocar datos ajenos, darte un plazo antes de publicar).",
      "Promete solo lo que puedas cumplir. Una política que dice «respondemos en 24 horas» y no lo cumple es peor que una que dice «en 3 días laborables» y lo cumple.",
      "Incluye una frase de buena fe: no emprenderás acciones legales contra quien siga la política. Anima a que avisen en vez de callar.",
    ],
  },
  {
    t: "Errores típicos",
    c: [
      "Dejar el fichero caducar: con Expires pasado, muchos escáneres lo dan por inválido.",
      "Poner un buzón que no existe o que rebota.",
      "Publicar el fichero solo en HTTP, o con un tipo de contenido que no sea texto plano.",
      "Copiar una política de una gran empresa con plazos que tu equipo de una o dos personas no puede cumplir.",
    ],
  },
];

const EJEMPLO = `Contact: mailto:seguridad@tu-dominio.com
Expires: 2027-12-31T23:59:59.000Z
Preferred-Languages: es, en
Canonical: https://tu-dominio.com/.well-known/security.txt
Policy: https://tu-dominio.com/seguridad/politica`;

export default function Guia() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-3">Guía · CRA</p>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          security.txt y política de divulgación: <span className="gradient-text">la parte del CRA que se hace en una tarde</span>
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Para fabricantes pequeños con producto conectado. Un fichero de cinco líneas y una página de política
          cubren dos obligaciones del CRA. Aquí las plantillas y los fallos más comunes.
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">El fichero, línea a línea</h2>
        <pre className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-900 p-4 text-sm text-neutral-200 mb-4">
          {EJEMPLO}
        </pre>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-neutral-300 border border-neutral-800">
            <thead className="bg-neutral-900 text-neutral-400">
              <tr>
                <th className="p-3">Campo</th>
                <th className="p-3">¿Obligatorio?</th>
                <th className="p-3">Para qué sirve</th>
              </tr>
            </thead>
            <tbody>
              {CAMPOS.map((r) => (
                <tr key={r[0]} className="border-t border-neutral-800 align-top">
                  <td className="p-3 font-mono">{r[0]}</td>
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
        <h2 className="text-lg font-semibold mb-2">Plantillas descargables</h2>
        <ul className="text-neutral-400 leading-relaxed space-y-1 mb-4">
          <li>
            <a href="/plantillas/security.txt" className="underline hover:text-white" download>
              security.txt (RFC 9116)
            </a>
          </li>
          <li>
            <a href="/plantillas/politica-divulgacion.md" className="underline hover:text-white" download>
              Política de divulgación (.md)
            </a>
          </li>
        </ul>
        <p className="text-neutral-400 leading-relaxed">
          Siguiente paso: prepara el{" "}
          <Link href="/guias/cra-aviso-vulnerabilidades/" className="underline hover:text-white">
            aviso de vulnerabilidad explotada
          </Link>
          . ¿No sabes si el CRA te aplica?{" "}
          <Link href="/cra/" className="underline hover:text-white">
            Usa el clasificador gratuito
          </Link>
          .
        </p>
      </section>

      <p className="mt-10 text-sm text-neutral-500 leading-relaxed">
        Orientación, no asesoramiento jurídico. Contrasta con el{" "}
        <a
          href="https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024R2847"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white"
        >
          texto oficial en EUR-Lex
        </a>{" "}
        y con el{" "}
        <a href="https://www.rfc-editor.org/rfc/rfc9116" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
          RFC 9116
        </a>
        .
      </p>
    </main>
  );
}
