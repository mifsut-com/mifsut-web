"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const ENLACES = [
  { href: "/mifsut-scan", texto: "MIFSUT Scan" },
  { href: "/cra", texto: "Clasificador CRA" },
  { href: "/dmarc", texto: "Comprobador DMARC" },
  { href: "/blueprints", texto: "Proyectos" },
  { href: "/sobre-mi", texto: "Sobre MIFSUT" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  // La portada estrena el diseño claro; el resto de páginas sigue en oscuro hasta pasarlas.
  const claro = usePathname() === "/";

  const cabecera = claro
    ? "sticky top-0 z-50 border-b border-[#cdd4db] bg-[#eef1f3]/95 backdrop-blur"
    : "sticky top-0 z-50 border-b border-white/5 backdrop-blur-xl bg-[#0f0f12]/80";
  const enlace = claro ? "text-[#18212d] hover:text-[#1f4fbf]" : "text-neutral-400 hover:text-white";
  const boton = claro
    ? "bg-[#18212d] hover:bg-[#2a3646] text-[#eef1f3]"
    : "bg-indigo-600 hover:bg-indigo-500 text-white";

  return (
    <header className={cabecera}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="MIFSUT, inicio">
          {claro ? (
            <span className="marca-cinta text-lg">MIFSUT</span>
          ) : (
            <span className="font-bold text-lg tracking-tight gradient-text">MIFSUT</span>
          )}
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          {ENLACES.map((e) => (
            <Link key={e.href} href={e.href} className={`${enlace} transition`}>{e.texto}</Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/colaboracion" className={`text-sm px-4 py-2 rounded-md font-medium transition ${boton}`}>
            Colaborar
          </Link>
        </div>

        <button
          className={`md:hidden p-2 ${claro ? "text-[#18212d]" : "text-neutral-400"}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className={`md:hidden border-t px-6 py-4 flex flex-col gap-4 text-sm ${claro ? "border-[#cdd4db] bg-[#eef1f3]" : "border-white/5 bg-[#0f0f12]"}`}>
          {ENLACES.map((e) => (
            <Link key={e.href} href={e.href} onClick={() => setOpen(false)} className={enlace}>{e.texto}</Link>
          ))}
          <Link href="/colaboracion" onClick={() => setOpen(false)} className={`mt-2 text-center px-4 py-2 rounded-md font-medium ${boton}`}>
            Colaborar
          </Link>
        </div>
      )}
    </header>
  );
}
