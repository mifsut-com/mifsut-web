import type { Metadata } from "next";
import Link from "next/link";
import FormularioLead from "@/components/herramientas/FormularioLead";

export const metadata: Metadata = {
  title: "MIFSUT Scan: SBOM y vulnerabilidades de tu firmware ESP32 para el CRA",
  description:
    "Herramienta libre: saca la lista de componentes (SBOM CycloneDX) de un proyecto PlatformIO/Arduino o ESP-IDF, con el núcleo de Espressif que va dentro, cruza las vulnerabilidades conocidas y prepara el informe para el expediente del CRA.",
  alternates: { canonical: "/mifsut-scan/" },
};

const QUE = [
  {
    t: "Lo que de verdad lleva tu firmware",
    c: "Lee platformio.ini y las versiones exactas que PlatformIO instaló en .pio/libdeps, con las librerías que traen otras librerías. Y lo que nadie mira: la plataforma espressif32 trae un arduino-esp32, que va sobre un ESP-IDF, que lleva su mbedTLS y su lwIP. También lee proyectos ESP-IDF (dependencies.lock) sin compilar y proyectos Zephyr y nRF Connect SDK (west.yml) con cada módulo en su revisión exacta. Y proyectos STM32Cube y bare-metal con las librerías copiadas dentro: lee la versión de FreeRTOS, lwIP, mbedTLS, FatFs, el HAL de ST y CMSIS de sus propias cabeceras, y la configuración del .ioc.",
  },
  {
    t: "Vulnerabilidades conocidas, sin ruido",
    c: "Cruza cada componente con el NVD, los avisos de seguridad de Espressif y OSV. Si el arreglo de una CVE ya está en tu versión (lo comprueba en el historial de git), la descarta con la prueba. Si tu rama de ESP-IDF ya no tiene soporte, te lo dice.",
  },
  {
    t: "Pruebas de «no nos afecta»",
    c: "Lee el firmware.map de tu compilación y cuenta cuántos bytes de cada parte del núcleo entran en el binario. Una CVE de Bluetooth en un equipo que enlaza 0 bytes de Bluetooth recibe la sugerencia «código no presente». Tú decides y lo apuntas en un fichero VEX.",
  },
  {
    t: "El papel para el expediente",
    c: "SBOM CycloneDX 1.5 con las decisiones dentro, e informe en español o inglés para la documentación técnica (anexo VII): componentes, núcleo, vulnerabilidades por decidir, decisiones con su justificación y lista CRA.",
  },
];

export default function MifsutScan() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-3">Herramienta libre · CRA</p>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          MIFSUT Scan: <span className="gradient-text">qué lleva tu firmware ESP32 y qué le afecta</span>
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Para fabricantes pequeños que hacen su firmware con PlatformIO, Arduino o ESP-IDF y tienen que cumplir el
          Reglamento de Ciberresiliencia. Código abierto (MIT), sin registro y sin enviar tu código a ningún sitio.
        </p>
        <p className="mt-4">
          <a
            href="https://github.com/mifsut-com/mifsut-scan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
          >
            Ver en GitHub
          </a>
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">Úsala en un minuto</h2>
        <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-neutral-300">
{`pip install mifsut-scan==3.4.0
mifsut-scan mi-proyecto --check \\
    -o sbom.cdx.json --report informe-cra.md --lang es`}
        </pre>
        <p className="text-neutral-400 leading-relaxed mt-4 mb-3">O en cada push, con GitHub Actions:</p>
        <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-neutral-300">
{`- uses: mifsut-com/mifsut-scan@v3
  with:
    fail-on: high      # falla si hay una vulnerabilidad alta sin decidir
    lang: es`}
        </pre>
      </section>

      <div className="space-y-8">
        {QUE.map((p) => (
          <section key={p.t}>
            <h2 className="text-xl font-semibold mb-2">{p.t}</h2>
            <p className="text-neutral-400 leading-relaxed">{p.c}</p>
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-xl border border-neutral-800 p-6">
        <h2 className="text-lg font-semibold mb-2">Un ejemplo de por qué importa el núcleo</h2>
        <p className="text-neutral-400 leading-relaxed">
          La plataforma oficial espressif32 6.x de PlatformIO trae arduino-esp32 2.0.17, sobre ESP-IDF 4.4.7, una rama
          que Espressif ya no mantiene. En 2026 se publicó CVE-2026-42854 (crítica): el <code>WebServer</code> de
          arduino-esp32 hasta la 3.3.7 reserva en la pila un búfer del tamaño que manda el cliente al subir un fichero.
          Cualquier equipo de la red puede tumbarlo, y la petición se procesa antes de pedir la contraseña. Si tu
          firmware usa <code>WebServer</code> (por ejemplo, para la actualización por OTA), te afecta, y en tu
          platformio.ini no aparece por ningún lado. MIFSUT Scan lo encuentra y te dice si ese código está enlazado.
        </p>
      </section>

      <section className="mt-12 rounded-xl border border-indigo-500/30 bg-indigo-500/[0.04] p-6">
        <h2 className="text-lg font-semibold mb-2">MIFSUT Vigilancia: tu firmware vigilado cada día (en preparación)</h2>
        <p className="text-neutral-400 leading-relaxed mb-4">
          La herramienta te da la foto de hoy. El CRA te pide vigilar cada versión publicada durante todo el periodo de
          soporte y avisar en 24 horas si una vulnerabilidad se está explotando. Estamos preparando un servicio que lo
          hace por ti cada día: aviso cuando salga algo que afecte a tus equipos, borrador de la decisión «afecta / no
          afecta» con su prueba e informe mensual para el expediente. Apúntate y te escribimos cuando abramos las
          primeras plazas de prueba.
        </p>
        <FormularioLead
          herramienta="vigilancia"
          boton="Apuntarme a la lista"
          campo={{ nombre: "producto", etiqueta: "¿Qué equipo fabricas? (opcional)", ejemplo: "Pasarela Modbus con ESP32-S3" }}
          hecho="Apuntado. Te escribiremos a ese correo cuando abramos las primeras plazas; nada más."
        />
      </section>

      <p className="mt-10 text-sm text-neutral-500 leading-relaxed">
        MIFSUT Scan es una ayuda para preparar las pruebas del expediente: la evaluación del producto sigue siendo tuya.
        Revisa el resultado antes de presentarlo. Paso a paso en la guía{" "}
        <Link href="/guias/sbom-platformio-esp32/" className="underline hover:text-white">
          SBOM de un proyecto PlatformIO
        </Link>
        ; más contexto en la guía{" "}
        <Link href="/guias/cra-firmware-esp32/" className="underline hover:text-white">
          CRA para firmware ESP32 y PLC
        </Link>
        .
      </p>
    </main>
  );
}
