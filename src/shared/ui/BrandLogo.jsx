// Arte completa da marca enviada pelo cliente.
const logoSrc = `${import.meta.env.BASE_URL}images/logo-abp.png`;

export function BrandLogo({ className = "" }) {
  return (
    <span className={`brand-logo-mark ${className}`.trim()}>
      <img
        src={logoSrc}
        width="612"
        height="258"
        alt="ABP 40 anos — Aser Barros de Paula, Advogados Associados"
        decoding="async"
      />
    </span>
  );
}
