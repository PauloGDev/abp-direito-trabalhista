import { Menu, X } from "lucide-react";
import { useState } from "react";
import { appConfig } from "../../config/app.config";
import { BrandLogo } from "../ui/BrandLogo";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="ABP Advogados Associados, início da página">
          <BrandLogo />
        </a>
        <button
          type="button"
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-principal"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="menu-principal" className={open ? "nav open" : "nav"} aria-label="Navegação principal">
          {appConfig.navigation.map((item) => (
            <a key={item.to} href={item.to} onClick={close}>{item.label}</a>
          ))}
          <a className="light-button nav-button" href="#formulario" onClick={close}>Conte o seu caso</a>
        </nav>
      </div>
    </header>
  );
}
