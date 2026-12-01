import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { templateConfig as site, whatsappUrl } from "../../../config/template.config";

// Formulário de triagem: uma pergunta por tela, contato na última etapa.
// Nada é enviado a servidores, ao Meta ou a ferramentas de medição. Para quem está dentro do perfil,
// as respostas viram uma mensagem pronta para o WhatsApp do escritório; as ferramentas de medição
// recebem apenas o aviso de que houve um contato (evento sem dados).

const STILL_WORKING = "Ainda trabalho lá";

const STEPS = [
  {
    id: "situacoes",
    type: "multi",
    legend: "O que aconteceu no seu trabalho?",
    hint: "Pode marcar mais de uma opção.",
    options: [
      "Trabalhei sem carteira assinada",
      "Fiz horas extras sem receber",
      "Saí sem receber o acerto completo",
      "O FGTS não foi depositado",
      "Recebia parte do salário por fora",
      "Trabalhava com insalubridade ou perigo sem adicional",
      "Tive acidente ou doença por causa do trabalho",
      "Outro",
    ],
  },
  {
    id: "registro",
    type: "single",
    legend: "Como era o seu registro na carteira?",
    options: ["Carteira assinada", "Nunca foi assinada", "Foi assinada só depois de um tempo", "Fui contratado como MEI ou PJ", "Sou servidor concursado"],
  },
  {
    id: "vinculo",
    type: "single",
    legend: "Você ainda trabalha lá?",
    options: ["Sim", "Saí há menos de 1 ano", "Saí entre 1 e 2 anos", "Saí há mais de 2 anos"],
  },
  {
    id: "termino",
    type: "single",
    legend: "Como o trabalho terminou?",
    options: ["Fui mandado embora", "Pedi demissão", "Fui demitido por justa causa", "Fiz acordo com a empresa"],
    skip: (answers) => answers.vinculo === "Sim",
  },
  {
    id: "tempo",
    type: "single",
    legend: "Por quanto tempo trabalhou lá?",
    options: ["Menos de 3 meses", "De 3 meses a 1 ano", "De 1 a 3 anos", "Mais de 3 anos"],
  },
  {
    id: "provas",
    type: "multi",
    legend: "O que você tem para mostrar o que aconteceu?",
    hint: "Pode marcar mais de uma opção.",
    exclusive: "Nada guardado",
    options: ["Carteira ou holerites", "Termo de rescisão", "Mensagens", "Comprovantes de pagamento", "Fotos", "Colegas que podem confirmar", "Nada guardado"],
  },
  { id: "contato", type: "contact", legend: "Última etapa: como a equipe fala com você?" },
];

const UFS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];
const DDDS = new Set([11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99]);
const PERIODS = ["Manhã", "Tarde", "Noite"];

const EMPTY = { situacoes: [], registro: "", vinculo: "", termino: "", tempo: "", provas: [], nome: "", cidade: "", uf: "", whatsapp: "", horario: "", consentimento: false };

function phoneDigits(value) {
  let digits = String(value).replace(/\D/g, "");
  if (digits.length > 11 && digits.startsWith("55")) digits = digits.slice(2);
  return digits.slice(0, 11);
}

function maskPhone(value) {
  const d = phoneDigits(value);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validPhone(value) {
  const d = phoneDigits(value);
  return d.length === 11 && DDDS.has(Number(d.slice(0, 2))) && d[2] === "9";
}

function validateStep(step, answers) {
  const errors = {};
  if (step.type === "multi" && !answers[step.id].length) errors[step.id] = "Marque pelo menos uma opção.";
  if (step.type === "single" && !answers[step.id]) errors[step.id] = "Escolha uma opção.";
  if (step.type === "contact") {
    const nome = answers.nome.trim();
    if (nome.length < 3 || !/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/.test(nome)) errors.nome = "Informe o seu nome, usando apenas letras.";
    if (answers.cidade.trim().length < 2) errors.cidade = "Informe a cidade onde você mora.";
    if (!answers.uf) errors.uf = "Escolha o estado.";
    if (!validPhone(answers.whatsapp)) errors.whatsapp = "Informe um celular com DDD e 9 dígitos, por exemplo (11) 98765-4321.";
    if (!answers.horario) errors.horario = "Escolha o melhor horário.";
    if (!answers.consentimento) errors.consentimento = "Para enviar, é preciso marcar a autorização.";
  }
  return errors;
}

function isOutOfProfile(answers) {
  return answers.registro === "Sou servidor concursado" || answers.vinculo === "Saí há mais de 2 anos";
}

function buildMessage(answers) {
  return [
    site.contact.whatsappMessage,
    "",
    `Nome: ${answers.nome.trim()}`,
    `Cidade/UF: ${answers.cidade.trim()}/${answers.uf}`,
    `WhatsApp: ${maskPhone(answers.whatsapp)}`,
    `Melhor horário: ${answers.horario}`,
    "",
    `O que aconteceu: ${answers.situacoes.join("; ")}`,
    `Registro na carteira: ${answers.registro}`,
    `Ainda trabalha lá: ${answers.vinculo}`,
    `Como terminou: ${answers.termino}`,
    `Tempo de trabalho: ${answers.tempo}`,
    `O que tem para mostrar: ${answers.provas.join("; ")}`,
  ].join("\n");
}

function trackLead() {
  // Apenas o aviso de contato, sem nenhuma resposta do formulário.
  if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: "lead_formulario_triagem" });
  if (typeof window.fbq === "function") window.fbq("track", "Lead");
}

function FieldError({ id, message }) {
  if (!message) return null;
  return <p className="field-error" id={id} role="alert">{message}</p>;
}

export function TriageForm() {
  const [answers, setAnswers] = useState(EMPTY);
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const headingRef = useRef(null);
  const moved = useRef(false);

  const steps = STEPS.filter((step) => !step.skip?.(answers));
  const step = steps[Math.min(stepIndex, steps.length - 1)];
  const progress = Math.round(((stepIndex + 1) / steps.length) * 100);
  const waUrl = result?.status === "ok" ? whatsappUrl(result.message) : "#formulario";
  const whatsappReady = waUrl.startsWith("https://");

  useEffect(() => {
    if (!moved.current) return;
    headingRef.current?.focus();
  }, [stepIndex, result]);

  const update = (field, value) => {
    setAnswers((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const toggle = (field, option, exclusive) => {
    const current = answers[field];
    let next = current.includes(option) ? current.filter((item) => item !== option) : [...current, option];
    if (exclusive && option === exclusive && next.includes(exclusive)) next = [exclusive];
    else if (exclusive) next = next.filter((item) => item !== exclusive || option === exclusive);
    update(field, next);
  };

  const chooseSingle = (field, option) => {
    if (field === "vinculo") {
      setAnswers((current) => ({ ...current, vinculo: option, termino: option === "Sim" ? STILL_WORKING : current.termino === STILL_WORKING ? "" : current.termino }));
      setErrors((current) => ({ ...current, vinculo: undefined }));
      return;
    }
    update(field, option);
  };

  const goTo = (index) => {
    moved.current = true;
    setErrors({});
    setStepIndex(index);
  };

  const next = () => {
    const stepErrors = validateStep(step, answers);
    if (Object.keys(stepErrors).length) {
      setErrors(stepErrors);
      return;
    }
    if (stepIndex < steps.length - 1) goTo(stepIndex + 1);
  };

  const submit = (event) => {
    event.preventDefault();
    if (step.type !== "contact") {
      next();
      return;
    }
    const stepErrors = validateStep(step, answers);
    if (Object.keys(stepErrors).length) {
      setErrors(stepErrors);
      return;
    }
    moved.current = true;
    if (isOutOfProfile(answers)) {
      setResult({ status: "fora" });
      return;
    }
    const message = buildMessage(answers);
    const url = whatsappUrl(message);
    trackLead();
    setResult({ status: "ok", message });
    if (url.startsWith("https://")) window.open(url, "_blank", "noopener");
  };

  const restart = () => {
    moved.current = true;
    setAnswers(EMPTY);
    setErrors({});
    setResult(null);
    setStepIndex(0);
  };

  const errorProps = (field) => (errors[field] ? { "aria-invalid": true, "aria-describedby": `erro-${field}` } : {});

  return (
    <section className="mono-section form-section" id="formulario" aria-labelledby="titulo-formulario">
      <div className="container form-wrap">
        <div className="form-intro">
          <span className="mono-kicker">FORMULÁRIO DE TRIAGEM</span>
          <h2 id="titulo-formulario">{site.form.title}</h2>
          <p>{site.form.intro}</p>
          <p className="form-time">Leva cerca de 2 minutos. Os documentos não devem ser enviados por aqui.</p>
        </div>

        <div className="form-card">
          {result ? (
            <div className="form-result" aria-live="polite">
              {result.status === "ok" ? <>
                <h3 ref={headingRef} tabIndex={-1}>Obrigado! Suas respostas estão prontas.</h3>
                {whatsappReady ? <>
                  <p>Abrimos o WhatsApp do escritório com as suas respostas. Se ele não abriu, toque no botão abaixo e envie a mensagem.</p>
                  <a className="cta-button" href={waUrl} target="_blank" rel="noopener noreferrer">Continuar no WhatsApp <ArrowUpRight aria-hidden="true" /></a>
                </> : (
                  <p className="info-note">O WhatsApp oficial do escritório ainda está sendo configurado. Esta página não deve ser publicada até que o número seja informado.</p>
                )}
                <p className="form-small">{site.process.note}</p>
              </> : <>
                <h3 ref={headingRef} tabIndex={-1}>Obrigado por responder.</h3>
                <p>{site.form.outOfProfileMessage}</p>
              </>}
              <button type="button" className="text-button" onClick={restart}>Responder novamente</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="form-progress">
                <span>Etapa {stepIndex + 1} de {steps.length}</span>
                <div className="progress-track" aria-hidden="true"><div style={{ width: `${progress}%` }} /></div>
              </div>

              <fieldset>
                <legend ref={headingRef} tabIndex={-1}>{step.legend}</legend>
                {step.hint && <p className="form-hint">{step.hint}</p>}

                {step.type === "multi" && (
                  <div className="option-grid" role="group" {...errorProps(step.id)}>
                    {step.options.map((option) => (
                      <label key={option} className={answers[step.id].includes(option) ? "option selected" : "option"}>
                        <input type="checkbox" name={step.id} value={option} checked={answers[step.id].includes(option)} onChange={() => toggle(step.id, option, step.exclusive)} />
                        <span className="option-mark" aria-hidden="true"><Check /></span>
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                )}

                {step.type === "single" && (
                  <div className="option-grid" role="radiogroup" {...errorProps(step.id)}>
                    {step.options.map((option) => (
                      <label key={option} className={answers[step.id] === option ? "option selected" : "option"}>
                        <input type="radio" name={step.id} value={option} checked={answers[step.id] === option} onChange={() => chooseSingle(step.id, option)} />
                        <span className="option-mark radio" aria-hidden="true" />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                )}

                {step.type === "contact" && (
                  <div className="contact-fields">
                    <label className="field">
                      <span>Nome</span>
                      <input type="text" name="nome" autoComplete="name" maxLength={80} placeholder="Seu nome" value={answers.nome} onChange={(e) => update("nome", e.target.value)} {...errorProps("nome")} />
                      <FieldError id="erro-nome" message={errors.nome} />
                    </label>
                    <div className="field-row">
                      <label className="field">
                        <span>Cidade</span>
                        <input type="text" name="cidade" autoComplete="address-level2" maxLength={60} placeholder="Ex.: Campinas" value={answers.cidade} onChange={(e) => update("cidade", e.target.value)} {...errorProps("cidade")} />
                        <FieldError id="erro-cidade" message={errors.cidade} />
                      </label>
                      <label className="field uf">
                        <span>Estado</span>
                        <select name="uf" autoComplete="address-level1" value={answers.uf} onChange={(e) => update("uf", e.target.value)} {...errorProps("uf")}>
                          <option value="">UF</option>
                          {UFS.map((uf) => <option key={uf} value={uf}>{uf}</option>)}
                        </select>
                        <FieldError id="erro-uf" message={errors.uf} />
                      </label>
                    </div>
                    <label className="field">
                      <span>WhatsApp com DDD</span>
                      <input type="tel" name="whatsapp" inputMode="numeric" autoComplete="tel-national" maxLength={15} placeholder="(11) 98765-4321" value={answers.whatsapp} onChange={(e) => update("whatsapp", maskPhone(e.target.value))} {...errorProps("whatsapp")} />
                      <FieldError id="erro-whatsapp" message={errors.whatsapp} />
                    </label>
                    <div className="field" role="radiogroup" aria-labelledby="rotulo-horario" {...errorProps("horario")}>
                      <span id="rotulo-horario">Melhor horário para contato</span>
                      <div className="period-options">
                        {PERIODS.map((period) => (
                          <label key={period} className={answers.horario === period ? "option compact selected" : "option compact"}>
                            <input type="radio" name="horario" value={period} checked={answers.horario === period} onChange={() => update("horario", period)} />
                            <span className="option-mark radio" aria-hidden="true" />
                            <span>{period}</span>
                          </label>
                        ))}
                      </div>
                      <FieldError id="erro-horario" message={errors.horario} />
                    </div>
                    <p className="form-small">{site.form.privacyNotice}</p>
                    <label className="consent">
                      <input type="checkbox" name="consentimento" checked={answers.consentimento} onChange={(e) => update("consentimento", e.target.checked)} {...errorProps("consentimento")} />
                      <span>{site.form.consent}</span>
                    </label>
                    <FieldError id="erro-consentimento" message={errors.consentimento} />
                  </div>
                )}

                {step.type !== "contact" && <FieldError id={`erro-${step.id}`} message={errors[step.id]} />}
              </fieldset>

              <div className="form-actions">
                {stepIndex > 0 && <button type="button" className="text-button" onClick={() => goTo(stepIndex - 1)}><ArrowLeft aria-hidden="true" /> Voltar</button>}
                {step.type === "contact"
                  ? <button type="submit" className="cta-button">Enviar respostas <ArrowRight aria-hidden="true" /></button>
                  : <button type="button" className="cta-button" onClick={next}>Continuar <ArrowRight aria-hidden="true" /></button>}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
