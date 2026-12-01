import { useEffect, useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

// Barra fixa no celular com o botão "Conte o seu caso"; some enquanto o formulário está na tela.
function StickyCta() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const form = document.getElementById("formulario");
    if (!form || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={hidden ? "sticky-cta is-hidden" : "sticky-cta"} aria-hidden={hidden}>
      <a className="cta-button" href="#formulario" tabIndex={hidden ? -1 : 0}>Conte o seu caso</a>
    </div>
  );
}

export function AppShell({ children }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
      <StickyCta />
    </div>
  );
}
