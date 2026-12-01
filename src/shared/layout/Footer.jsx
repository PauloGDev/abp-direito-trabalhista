import { templateConfig as site } from "../../config/template.config";
import { BrandLogo } from "../ui/BrandLogo";

export function Footer() {
  const { professional, location } = site;
  const identification = [site.displayName, professional.name, professional.oab].filter(Boolean).join(" | ");
  const address = [location.address, location.city].filter(Boolean).join(", ");
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-logo">
          <BrandLogo className="footer-brand" />
          <p>{identification}</p>
          {address && <address>{address}</address>}
          {site.contact.phone && <p>WhatsApp oficial: {site.phoneLabel}</p>}
        </div>
        <nav aria-label="Navegação do rodapé">
          <b>NAVEGAÇÃO</b>
          <a href="#situacoes">Situações analisadas</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#escritorio">O escritório</a>
          <a href="#duvidas">Perguntas frequentes</a>
        </nav>
        <div>
          <b>ATENDIMENTO</b>
          <a href="#formulario">Conte o seu caso</a>
          <span>Pelo WhatsApp e por videochamada</span>
          {site.contact.email && <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.displayName}.</span>
        <span>Este material tem caráter meramente informativo e não constitui publicidade profissional nos termos do Provimento nº 205/2021 do CFOAB. As informações aqui veiculadas não garantem resultados específicos.</span>
      </div>
      <a className="developed-by" href="https://somos4juris.com.br/" target="_blank" rel="noopener noreferrer">Desenvolvido por 4Juris</a>
    </footer>
  );
}
