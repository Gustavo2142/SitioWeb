import type { Metadata } from "next";
import "./styles/not-found.css";

export const metadata: Metadata = {
  title: "Página no encontrada · GUX Studio",
};

export default function NotFound() {
  return (
    <>
      <header className="site-head">
        <a className="brand" href="/" aria-label="GUX Studio, volver al inicio">
          <strong>GUX</strong> Studio
        </a>
      </header>
      <main className="not-found">
        <span className="code">404</span>
        <h1>Esta página no está disponible.</h1>
        <p>
          El enlace que seguiste no existe o fue movido. Puedes volver a nuestra
          portada para conocer nuestros proyectos y servicios de diseño web.
        </p>
        <a className="quote" href="/">
          Volver al inicio <span aria-hidden="true">→</span>
        </a>
      </main>
    </>
  );
}
