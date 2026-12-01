// Logo oficial (monograma "ABP" recriado sem fundo a partir do arquivo enviado pelo cliente)
// com a legenda "Advogados Associados" em texto, para leitura e indexação do nome completo.
const logoSrc = `${import.meta.env.BASE_URL}images/logo-abp-240.png`;

export function BrandLogo({ className = "" }) {
  return (
    <span className={`brand-logo-mark ${className}`.trim()}>
      <img src={logoSrc} width="240" height="159" alt="ABP" decoding="async" />
      <span className="brand-caption">Advogados Associados</span>
    </span>
  );
}
