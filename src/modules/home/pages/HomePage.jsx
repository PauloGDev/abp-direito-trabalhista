import { ArrowRight, ArrowUpRight, Check, Clock3, MapPin } from "lucide-react";
import { templateConfig as site } from "../../../config/template.config";
import { TriageForm } from "../components/TriageForm";

const image = (name) => `${import.meta.env.BASE_URL}images/${name}`;

function CtaLink({ children, className = "light-button" }) {
  return <a className={className} href="#formulario">{children} <ArrowRight aria-hidden="true" /></a>;
}

function CheckList({ items }) {
  return (
    <ul className="check-list">
      {items.map((item) => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}
    </ul>
  );
}

export function HomePage() {
  const { professional, location, hero, recognition, myths, profile, about, process, evidence, faq, finalCta } = site;
  const identification = [site.displayName, professional.name, professional.oab, location.city].filter(Boolean).join(" · ");
  const mapQuery = encodeURIComponent(location.mapsQuery || location.address || "");

  return <>
    <section className="mono-hero" id="inicio" aria-labelledby="titulo-principal">
      <img
        className="mono-hero-image"
        src={image("hero-carteira-1200.webp")}
        srcSet={`${image("hero-carteira-800.webp")} 800w, ${image("hero-carteira-1200.webp")} 1200w`}
        sizes="100vw"
        width="1200"
        height="900"
        alt="Carteira de Trabalho e Previdência Social sobre um notebook"
        fetchpriority="high"
        decoding="async"
      />
      <div className="mono-hero-overlay" />
      <div className="container mono-hero-content">
        <span className="mono-kicker">{hero.kicker}</span>
        <h1 id="titulo-principal">{hero.title}</h1>
        <p>{hero.description}</p>
        <CtaLink className="cta-button">{hero.cta}</CtaLink>
        <p className="hero-identification">{identification}</p>
      </div>
      <div className="container hero-stats">
        {hero.highlights.map((item) => <div key={item}><Check aria-hidden="true" /><span>{item}</span></div>)}
      </div>
    </section>

    <section className="mono-section recognition-section" id="para-voce" aria-labelledby="titulo-para-voce">
      <div className="container split-grid">
        <div>
          <span className="mono-kicker">ISSO É PARA VOCÊ SE</span>
          <h2 id="titulo-para-voce">{recognition.title}</h2>
          <CheckList items={recognition.items} />
          <p className="highlight-note">{recognition.note}</p>
          <CtaLink>{recognition.cta}</CtaLink>
        </div>
        <img className="section-photo portrait" src={image("trabalhadora-escritorio.webp")} width="640" height="800" loading="lazy" decoding="async" alt="Trabalhadora sentada à mesa de trabalho, pensativa, com papéis à frente" />
      </div>
    </section>

    <section className="mono-section services-section" id="situacoes" aria-labelledby="titulo-situacoes">
      <div className="container">
        <div className="mono-heading">
          <div><span className="mono-kicker">O QUE PODE SER ANALISADO</span><h2 id="titulo-situacoes">Situações que o escritório analisa</h2></div>
          <p>Direitos trabalhistas do empregado, do trabalho sem carteira assinada às horas extras, ao acerto da demissão e ao FGTS.</p>
        </div>
        <div className="service-cards">
          {site.services.map((service, index) => (
            <article key={service.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="mono-section myths-section" id="mitos" aria-labelledby="titulo-mitos">
      <div className="container">
        <span className="mono-kicker">ANTES DE DESISTIR</span>
        <h2 id="titulo-mitos" className="section-title">{myths.title}</h2>
        <div className="myth-grid">
          {myths.items.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
        <p className="info-note">{myths.note}</p>
        <CtaLink>{myths.cta}</CtaLink>
      </div>
    </section>

    <section className="mono-section profile-section" id="perfil" aria-labelledby="titulo-perfil">
      <div className="container">
        <span className="mono-kicker">PARA QUEM FAZ SENTIDO</span>
        <h2 id="titulo-perfil" className="section-title">{profile.title}</h2>
        <CheckList items={profile.items} />
        <p className="highlight-note">{profile.note}</p>
      </div>
    </section>

    <section className="mono-section about-section" id="escritorio" aria-labelledby="titulo-escritorio">
      <div className="container about-grid">
        <img className="section-photo" src={image("justica-bandeira-brasil.webp")} width="1112" height="620" loading="lazy" decoding="async" alt="Estátua da Justiça com balança diante da bandeira do Brasil" />
        <div className="about-copy">
          <span className="mono-kicker">SOBRE O ESCRITÓRIO</span>
          <h2 id="titulo-escritorio">{about.title}</h2>
          <p>
            A {site.displayName}, com o {professional.name}{professional.oab ? `, ${professional.oab},` : ""} {professional.biography}
          </p>
          <p className="about-closing">{about.closing}</p>
        </div>
      </div>
    </section>

    <section className="mono-section process-section" id="como-funciona" aria-labelledby="titulo-como-funciona">
      <div className="container split-grid reverse">
        <div>
          <span className="mono-kicker">COMO FUNCIONA O ATENDIMENTO</span>
          <h2 id="titulo-como-funciona">{process.title}</h2>
          <ol className="steps">
            {process.steps.map((step, index) => <li key={step}><span aria-hidden="true">{index + 1}</span><p>{step}</p></li>)}
          </ol>
          <p className="info-note">{process.note}</p>
          <CtaLink>{process.cta}</CtaLink>
        </div>
        <img className="section-photo" src={image("aperto-de-maos.webp")} width="960" height="540" loading="lazy" decoding="async" alt="Duas pessoas trocam um aperto de mãos sobre uma mesa com documentos" />
      </div>
    </section>

    <section className="mono-section evidence-section" id="provas" aria-labelledby="titulo-provas">
      <div className="container split-grid">
        <div>
          <span className="mono-kicker">O QUE AJUDA A PROVAR</span>
          <h2 id="titulo-provas">{evidence.title}</h2>
          <CheckList items={evidence.items} />
          <p className="highlight-note">{evidence.note}</p>
          <p className="info-note">{evidence.warning}</p>
          <CtaLink>{evidence.cta}</CtaLink>
        </div>
        <img className="section-photo" src={image("documentos-mesa.webp")} width="960" height="641" loading="lazy" decoding="async" alt="Pessoas analisando documentos impressos sobre uma mesa de madeira" />
      </div>
    </section>

    <TriageForm />

    <section className="mono-section faq-section" id="duvidas" aria-labelledby="titulo-duvidas">
      <div className="container faq-wrap">
        <span className="mono-kicker">DÚVIDAS FREQUENTES</span>
        <h2 id="titulo-duvidas">{faq.title}</h2>
        <div className="faq-list">
          {faq.items.map((item, index) => (
            <details key={item.question}>
              <summary><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{item.question}</h3><i aria-hidden="true">+</i></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <section className="mono-contact" id="contato" aria-labelledby="titulo-contato">
      <div className="container final-cta">
        <span className="mono-kicker">PRIMEIRO PASSO</span>
        <h2 id="titulo-contato">{finalCta.title}</h2>
        <p>{finalCta.text}</p>
        <CtaLink className="cta-button dark">{finalCta.cta}</CtaLink>
      </div>
    </section>

    {location.address && (
      <section className="mono-location" id="localizacao" aria-labelledby="titulo-localizacao">
        <div className="container location-grid">
          <div className="location-copy">
            <span className="mono-kicker">LOCALIZAÇÃO</span>
            <h2 id="titulo-localizacao">{location.city}</h2>
            {location.regions && <p>{location.regions}</p>}
            <div className="location-info">
              <span><MapPin aria-hidden="true" /><span><small>ENDEREÇO</small><address>{location.address}</address></span></span>
              {location.hours && <span><Clock3 aria-hidden="true" /><span><small>ATENDIMENTO</small>{location.hours}</span></span>}
            </div>
            <a className="outline-button" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">Abrir rota no Google Maps <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="location-map"><iframe title={`Localização de ${site.displayName}`} src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </div>
      </section>
    )}
  </>;
}
