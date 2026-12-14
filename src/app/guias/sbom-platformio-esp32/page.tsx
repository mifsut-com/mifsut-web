import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SBOM de un proyecto PlatformIO / ESP32 paso a paso (para el CRA)",
  description:
    "Cómo sacar la lista de componentes (SBOM CycloneDX) de tu firmware ESP32 con PlatformIO o Arduino, incluido el núcleo de Espressif que PlatformIO no te enseña, y cómo leerla para el Reglamento de Ciberresiliencia.",
  alternates: { canonical: "/guias/sbom-platformio-esp32/" },
};

const SALIDA = `9 components (0 transitive), 2 not pinned: ArduinoJson, Adafruit BME280 Library
note: [esp32dev] ESP-IDF 4.4.7 is END OF LIFE for Espressif: no more security fixes on that branch`;

const INI = `[env]
platform = espressif32@6.9.0
framework = arduino

[env:esp32dev]
board = esp32dev
lib_deps =
    knolleary/PubSubClient@2.8.0
    bblanchon/ArduinoJson@^7.0.0
    adafruit/Adafruit BME280 Library`;

export default function Guia() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-3">Guía · CRA</p>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          SBOM de un proyecto PlatformIO: <span className="gradient-text">lo que lleva tu firmware de verdad</span>
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed">
          El CRA te pide una lista de componentes en formato que lea una máquina. En un ESP32 con PlatformIO, la lista
          que tú escribes (<code>lib_deps</code>) es solo una parte. Aquí tienes cómo sacar la lista completa en cinco
          minutos y cómo leerla.
        </p>
      </header>

      <div className="space-y-10">
        <section>
          <h2 className="text-xl font-semibold mb-3">1. Por qué tu platformio.ini no basta</h2>
          <p className="text-neutral-400 leading-relaxed mb-3">
            Mira este proyecto, tal cual lo escribiría cualquiera:
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-neutral-300">
            {INI}
          </pre>
          <p className="text-neutral-400 leading-relaxed mt-3">
            Parece que lleva tres librerías. En realidad lleva además la plataforma <code>espressif32</code>, que trae
            un <code>arduino-esp32</code>, que va sobre un <code>ESP-IDF</code>, que incluye su propio{" "}
            <code>mbedTLS</code> y su <code>lwIP</code>. Ahí es donde están casi todas las vulnerabilidades con número
            CVE de un firmware ESP32, y no aparecen en ninguna línea de tu fichero. Las librerías de Arduino rara vez
            tienen CVE; el núcleo sí.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">2. Sacar la lista</h2>
          <p className="text-neutral-400 leading-relaxed mb-3">
            PlatformIO no genera un SBOM por sí solo (hay una petición abierta en su repositorio desde hace tiempo).
            Para ESP-IDF puro existe <code>esp-idf-sbom</code>, de Espressif. Para PlatformIO y Arduino puedes usar{" "}
            <Link href="/fw-sbom/" className="underline hover:text-white">fw-sbom</Link>, que es libre (MIT), solo
            necesita Python 3 y no envía tu código a ningún sitio:
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-neutral-300">
{`git clone https://github.com/mifsut-com/fw-sbom
python3 fw-sbom/fw_sbom.py mi-proyecto -o sbom.cdx.json`}
          </pre>
          <p className="text-neutral-400 leading-relaxed mt-3 mb-3">
            Con el proyecto de arriba, esto es lo que dice de verdad:
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-neutral-300">
            {SALIDA}
          </pre>
          <p className="text-neutral-400 leading-relaxed mt-3">
            Nueve componentes, no tres: las tres librerías más <code>espressif32</code> 6.9.0, <code>arduino-esp32</code>{" "}
            2.0.17, <code>esp-idf</code> 4.4.7, <code>mbedtls</code> 2.28.7 y <code>lwip</code> 2.1.2. El resultado es
            un fichero CycloneDX 1.5, un formato que aceptan las herramientas habituales.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">3. Leer lo que avisa</h2>
          <ul className="list-disc pl-6 space-y-2 text-neutral-400 leading-relaxed">
            <li>
              <strong className="text-neutral-200">«2 not pinned»:</strong> dos librerías sin versión exacta. Con{" "}
              <code>^7.0.0</code> o sin nada, la versión que acabas llevando depende del día en que alguien compile.
              Para el CRA tienes que saber qué hay en cada versión que vendes. Fíjalas (<code>@7.4.3</code>) y usa{" "}
              <code>--strict</code> para que falle la compilación si se te escapa alguna.
            </li>
            <li>
              <strong className="text-neutral-200">«ESP-IDF 4.4.7 is END OF LIFE»:</strong> la rama 4.4 de Espressif ya
              no recibe arreglos de seguridad. No es una vulnerabilidad en sí, pero es lo que te explicará un auditor:
              si sale una nueva, nadie la corregirá en tu rama. Hay que pasar a una rama con soporte o documentar cómo
              te proteges.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">4. Añadir las vulnerabilidades (y no ahogarte en ellas)</h2>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-neutral-300">
{`python3 fw-sbom/fw_sbom.py mi-proyecto --check \\
    -o sbom.cdx.json --report informe-cra.md --lang es`}
          </pre>
          <p className="text-neutral-400 leading-relaxed mt-3 mb-3">
            Con <code>--check</code> cruza cada componente con el NVD, los avisos de Espressif y OSV. Una lista cruda de
            CVE no sirve: casi todas hablan de partes del núcleo que tu firmware ni siquiera contiene. Para eso hay dos
            ayudas:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-neutral-400 leading-relaxed">
            <li>
              Si el arreglo de la CVE ya está en tu versión (lo comprueba en el historial de git), la descarta y dice por
              qué.
            </li>
            <li>
              Si compilaste, lee el <code>firmware.map</code> y cuenta los bytes de cada parte del núcleo que entran en
              el binario. Una CVE de Bluetooth en un firmware que enlaza 0 bytes de Bluetooth recibe la{" "}
              <em>sugerencia</em> «código no presente». La decisión la tomas tú.
            </li>
          </ul>
          <p className="text-neutral-400 leading-relaxed mt-3">
            Tus decisiones («esta no me afecta, y por esto») se guardan en un fichero{" "}
            <code>fw-sbom.vex.json</code> junto a <code>platformio.ini</code> y pasan al SBOM. Así el expediente técnico
            lleva la lista y el razonamiento, no solo la lista.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">5. Hacerlo en cada cambio</h2>
          <p className="text-neutral-400 leading-relaxed mb-3">
            Un SBOM de hace un año no vale: el CRA te pide mantenerlo durante todo el periodo de soporte. Lo más barato es
            ponerlo en la integración continua:
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-neutral-300">
{`- uses: mifsut-com/fw-sbom@v2
  with:
    fail-on: high
    lang: es`}
          </pre>
          <p className="text-neutral-400 leading-relaxed mt-3">
            Guarda el SBOM de cada versión que publiques: es la prueba de qué llevaba cada una.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Qué no hace</h2>
          <p className="text-neutral-400 leading-relaxed">
            El mapa de enlazado dice qué hay en el binario, no qué se ejecuta. Los rangos de versiones del NVD a veces
            están mal en ramas de mantenimiento, por eso cada hallazgo empieza «por decidir» y no «grave» o «ignorable».
            Ayuda a montar las pruebas del expediente; la evaluación del producto sigue siendo tuya. Para el resto de obligaciones (avisos en 24 horas,
            contacto de seguridad, actualizaciones) mira la{" "}
            <Link href="/guias/cra-firmware-esp32/" className="underline hover:text-white">guía de CRA para firmware</Link>{" "}
            y la de{" "}
            <Link href="/guias/cra-aviso-vulnerabilidades/" className="underline hover:text-white">avisar de una vulnerabilidad explotada</Link>.
          </p>
        </section>
      </div>

      <p className="mt-10 text-sm text-neutral-500 leading-relaxed">
        Esto es orientación técnica, no asesoramiento jurídico. Contrasta los puntos dudosos con el{" "}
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
