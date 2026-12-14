// src/app/sitemap.ts
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://mifsut.com";
  const pages = [
    "/",
    "/blueprints/",
    "/sobre-mi/",
    "/colaboracion/",
    "/cra/",
    "/dmarc/",
    "/mifsut-scan/",
    "/guias/cra-firmware-esp32/",
    "/guias/laboratorio-ot-docker/",
    "/guias/secure-cra-ayuda/",
    "/guias/cra-aviso-vulnerabilidades/",
    "/guias/cra-security-txt/",
    "/guias/sbom-platformio-esp32/",
    "/live/",
    "/privacidad/",
    "/terminos/",
    "/blueprints/tresycuarto/",
    "/blueprints/lamevaescola/",
    "/blueprints/elmeuinstitut/",
    "/blueprints/waveshare-weather-station/",
    "/blueprints/riego-controller/",
    "/blueprints/ubuntu-corp-iso/",
  ];
  return pages.map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
