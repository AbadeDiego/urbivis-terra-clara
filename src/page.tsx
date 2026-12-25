import { renderToStaticMarkup } from "react-dom/server";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Menu,
  X,
  Pause,
  Play,
  Layers,
  Plus,
  ChevronsLeftRight,
  ScanLine,
  MapPinned,
  ListChecks,
  Files,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { title, description, origin, whatsapp, message } from "./config";

const nav = [
  ["solucao", "Solução"],
  ["como-funciona", "Como funciona"],
  ["beneficios", "Benefícios"],
  ["duvidas", "Dúvidas"],
];
const slides = [
  {
    img: "cidade",
    alt: "Vista aérea de uma cidade brasileira ao entardecer, com um conjunto de casas em destaque",
    first: "Sua cidade,",
    accent: "lote a lote.",
    copy: "O Urbivis usa imagens de satélite para criar ou atualizar o cadastro imobiliário da sua prefeitura.",
  },
  {
    img: "bairro-aereo",
    alt: "Casas com telhados de cerâmica ao longo de uma rua arborizada",
    first: "A cidade muda.",
    accent: "E o cadastro?",
    copy: "Compare os registros da prefeitura com imagens recentes e descubra quais imóveis precisam de revisão.",
  },
  {
    img: "quadras-cadastro",
    alt: "Vista vertical de uma quadra residencial com os limites dos terrenos destacados",
    first: "Do zero ao",
    accent: "mapa de lotes.",
    copy: "Ainda não há um mapa dos imóveis? O Urbivis desenha os limites de cada lote e organiza a primeira base digital.",
  },
];
const cases = [
  {
    name: "Ampliação",
    img: "ampliacao",
    alt: "Casa com uma faixa de telhas mais novas na lateral direita",
    base: "M135 59L306 61L304 232L134 230Z",
    mark: "M306 68L368 78L367 225L304 231Z",
    note: "A cobertura nova ultrapassa o contorno registrado. A equipe confere a área construída.",
  },
  {
    name: "Nova construção",
    img: "construcao",
    alt: "Casa pequena em terreno murado",
    base: "M145 45L339 46L363 229L99 232Z",
    mark: "M231 63L323 61L331 147L221 150Z",
    note: "O terreno consta como vazio. A imagem mostra uma construção que merece vistoria.",
  },
  {
    name: "Piscina",
    img: "piscina",
    alt: "Piscina retangular à direita de um telhado",
    base: "M53 40L452 36L466 278L49 283Z",
    mark: "M276 88H324V225H276Z",
    note: "Uma piscina aparece no quintal. A equipe verifica se falta registrar essa benfeitoria.",
  },
  {
    name: "Demolição",
    img: "demolicao",
    alt: "Vestígios de fundação em um terreno entre duas casas",
    base: "M150 33L319 36L353 246L129 246Z",
    mark: "M185 88L297 87L316 212L185 202Z",
    note: "O cadastro indica uma casa. Os vestígios da fundação sugerem que ela foi demolida.",
  },
];
const steps = [
  [
    "Ponto de partida",
    "A prefeitura envia o cadastro disponível ou indica a área que precisa mapear.",
  ],
  ["Mapeamento", "Comparamos os registros com imagens de satélite ou desenhamos os lotes do zero."],
  ["Pontos de revisão", "A equipe recebe um mapa com os imóveis que precisam de conferência."],
  ["Validação municipal", "A prefeitura verifica cada caso e decide o que atualizar no sistema."],
];
const benefits = [
  [ListChecks, "Vistorias prioritárias", "Comece pelos imóveis com sinais de mudança."],
  [Files, "Cadastro integrado", "Receba arquivos para o sistema que a prefeitura já usa."],
  [MapPinned, "Planejamento urbano", "Veja onde surgem novas construções no município."],
] as const;
const faq = [
  [
    "Funciona sem um mapa cadastral?",
    "Sim. O Urbivis delimita os lotes em imagens de satélite para construir a primeira base digital do município.",
  ],
  [
    "É preciso trocar o sistema da prefeitura?",
    "Não. A equipe combina com a prefeitura o formato dos arquivos para integrar os dados ao sistema atual.",
  ],
  [
    "O Urbivis altera o valor do IPTU?",
    "O Urbivis aponta diferenças nos imóveis. A plataforma não define alíquotas nem altera cobranças automaticamente.",
  ],
  [
    "Quem aprova uma alteração no cadastro?",
    "A equipe municipal analisa as imagens, verifica a documentação e decide se precisa de vistoria antes de atualizar o registro.",
  ],
  [
    "Quanto tempo leva para receber os dados?",
    "O prazo depende da área, da qualidade das imagens e da base disponível. A equipe propõe um cronograma após avaliar esses itens.",
  ],
];
function Logo() {
  return (
    <a href="#inicio" className="logo" aria-label="Urbivis, início">
      <svg viewBox="0 0 40 42" aria-hidden="true">
        <path
          d="M5 6v20a15 12 0 0 0 30 0V17"
          fill="none"
          stroke="currentColor"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <circle cx="35" cy="5.5" r="4.1" fill="var(--mint)" />
      </svg>
      Urbivis
    </a>
  );
}
function Contact({
  kind = "",
  label = "Falar com a equipe",
  text = message,
}: {
  kind?: string;
  label?: string;
  text?: string;
}) {
  return (
    <a
      className={"pill " + kind}
      target="_blank"
      rel="noopener noreferrer"
      href={whatsapp + encodeURIComponent(text)}
      aria-label={label + " pelo WhatsApp"}
    >
      {kind === "float" ? (
        <MessageCircle />
      ) : (
        <>
          {label}
          <ArrowUpRight size={19} />
        </>
      )}
    </a>
  );
}
function Header() {
  return (
    <header>
      <div className="wrap bar">
        <Logo />
        <Contact kind="top" label="Fale conosco" />
        <button
          className="menu"
          aria-controls="menu"
          aria-label="Menu de navegação"
          aria-expanded="false"
        >
          <Menu />
          <X />
        </button>
        <nav id="menu" aria-label="Principal">
          {nav.map(([id, label]) => (
            <a href={"#" + id} key={id}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
function Blocks() {
  return (
    <svg className="blocks" aria-hidden="true" viewBox="0 0 480 320">
      <path d="M6 27L474 25V294L5 291ZM6 158L474 156M77 27V292M143 26V292M213 26L216 293M279 26L281 293M345 25L347 294M407 25L409 294" />
      <path className="selected" d="M279 26H345L346 157H280Z" />
    </svg>
  );
}
function Cover({ i }: { i: number }) {
  const slide = slides[i]!;
  return (
    <div className={"frame frame-" + i} aria-hidden={i !== 0}>
      <div className="scene">
        <picture>
          <source
            media="(max-aspect-ratio: 4/5)"
            type="image/avif"
            srcSet={"@photo/" + slide.img + "-sm.avif"}
          />
          <source media="(max-aspect-ratio: 4/5)" srcSet={"@photo/" + slide.img + "-sm.webp"} />
          <source type="image/avif" srcSet={"@photo/" + slide.img + ".avif"} />
          <img
            fetchPriority={i === 0 ? "high" : "low"}
            src={"@photo/" + slide.img + ".webp"}
            alt={slide.alt}
          />
        </picture>
        {i === 0 && (
          <>
            <svg className="parcel" viewBox="0 0 1923 818" aria-hidden="true">
              <path
                className="neighbors"
                d="M1271 516L1479 466L1547 506L1343 566ZM1404 601L1616 538L1715 573L1483 648ZM1483 648L1715 573L1869 609L1583 704Z"
              />
              <path d="M1343 566L1547 506L1616 538L1404 601Z" />
              {[
                [1343, 566],
                [1547, 506],
                [1616, 538],
                [1404, 601],
              ].map(([cx, cy]) => (
                <circle key={cx} cx={cx} cy={cy} r="4" />
              ))}
            </svg>
            <span className="tag" aria-hidden="true">
              <Layers size={16} />
              Lote mapeado
            </span>
          </>
        )}
        {i === 2 && <Blocks />}
      </div>
    </div>
  );
}
function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      aria-label="Destaques do Urbivis"
      aria-roledescription="carrossel"
    >
      <div className="art">
        <Cover i={0} />
        {[1, 2].map((i) => (
          <template key={i}>
            <Cover i={i} />
          </template>
        ))}
      </div>
      <div className="wrap stage">
        <div className="intro">
          <h1 className="eyebrow">
            Inteligência territorial
            <span className="sr"> para o cadastro imobiliário das prefeituras</span>
          </h1>
          <div className="headlines" aria-live="off">
            {slides.map(({ first, accent, copy }, i) => (
              <div key={i} aria-hidden={i !== 0} className="panel">
                <p className={i === 0 ? "lead" : "headline"}>
                  {first}
                  <br />
                  <em>{accent}</em>
                </p>
                <p className="summary">{copy}</p>
              </div>
            ))}
          </div>
          <div className="actions">
            <Contact
              label="Agendar demonstração"
              text="Olá! Gostaria de agendar uma demonstração do Urbivis para a minha prefeitura. Como podemos combinar um horário?"
            />
            <a className="more" href="#solucao">
              Explorar solução <ArrowDown size={18} />
            </a>
          </div>
        </div>
        <div className="controls">
          <div className="progress">
            <span className="index">01</span>
            {slides.map(({ first, accent }, i) => (
              <button
                key={i}
                aria-label={"Destaque " + (i + 1) + ", " + first + " " + accent}
                aria-current={i === 0}
              >
                <span />
              </button>
            ))}
            <span>03</span>
            <button className="pause" aria-label="Pausar carrossel">
              <Pause size={15} fill="currentColor" />
              <Play size={15} fill="currentColor" />
            </button>
          </div>
          <div className="arrows">
            <button aria-label="Destaque anterior">
              <ArrowLeft />
            </button>
            <button aria-label="Próximo destaque">
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
function Demo() {
  return (
    <section id="solucao" className="wrap pad">
      <div className="section-head reveal">
        <div>
          <p className="eyebrow">A solução</p>
          <h2>
            O que mudou <em>no lote?</em>
          </h2>
        </div>
        <p>
          Uma obra pode passar anos fora do cadastro. Compare a imagem aérea com as marcações do
          Urbivis.
        </p>
      </div>
      <div className="compare reveal">
        <div className="chooser" role="group" aria-label="Tipo de mudança">
          {cases.map((c, i) => (
            <button key={c.img} aria-pressed={i === 0}>
              <small>0{i + 1}</small>
              {c.name}
              <ChevronRight />
            </button>
          ))}
        </div>
        <div className="viewer">
          <div className="screen">
            {cases.map((c, i) => (
              <div className="sample" hidden={i !== 0} key={c.img}>
                <template>
                  <picture>
                    <source type="image/avif" srcSet={"@photo/" + c.img + ".avif"} />
                    <img
                      width="960"
                      height="640"
                      alt={c.alt}
                      loading="lazy"
                      src={"@photo/" + c.img + ".webp"}
                    />
                  </picture>
                </template>
                <svg aria-hidden="true" viewBox="0 0 480 320">
                  <path d={c.base} />
                  <path
                    className="selected"
                    d={c.mark}
                    strokeDasharray={i === 3 ? "6 4" : undefined}
                  />
                </svg>
              </div>
            ))}
            <span className="side left">Imagem aérea</span>
            <span className="side right">Análise</span>
            <span className="handle">
              <ChevronsLeftRight />
            </span>
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="32"
              aria-label="Porcentagem da foto sem marcações"
              aria-describedby="tip"
            />
          </div>
          <div className="caption" id="tip">
            <span>Arraste para comparar</span>
            <span>Exemplo ilustrativo</span>
          </div>
        </div>
        <div className="notes" aria-live="polite">
          {cases.map((c, i) => (
            <p key={c.img} hidden={i !== 0}>
              {c.note}
            </p>
          ))}
          <div className="key">
            <span>Referência cadastral</span>
            <span>Área a conferir</span>
          </div>
        </div>
      </div>
    </section>
  );
}
function Process() {
  return (
    <section id="como-funciona" className="dark pad">
      <div className="wrap process reveal">
        <div>
          <p className="eyebrow">Como funciona</p>
          <h2>
            Da imagem <br />
            <em>ao cadastro.</em>
          </h2>
          <div className="steps">
            {steps.map(([label, body], i) => (
              <details key={i} name="passos" open={i === 0}>
                <summary>
                  <small>0{i + 1}</small>
                  {label}
                  <Plus />
                </summary>
                <p>{body}</p>
              </details>
            ))}
          </div>
        </div>
        <figure data-step="0">
          <template>
            <picture>
              <source srcSet="@photo/quadras-cadastro.avif" type="image/avif" />
              <img
                src="@photo/quadras-cadastro.webp"
                loading="lazy"
                width="1200"
                height="800"
                alt="Quadra com duas fileiras de lotes residenciais vista de cima"
              />
            </picture>
          </template>
          <Blocks />
          <figcaption>
            <ScanLine size={20} />
            <span>Imagem de referência</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
function Benefits() {
  return (
    <section id="beneficios" className="pad">
      <div className="wrap reveal">
        <p className="eyebrow">Benefícios</p>
        <h2>
          Mais clareza para <em>decidir.</em>
        </h2>
        <div className="benefits">
          {benefits.map(([Icon, name, text]) => (
            <article key={name}>
              <Icon size={33} strokeWidth={1.6} />
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Faq() {
  return (
    <section className="wrap pad faq reveal" id="duvidas">
      <div>
        <p className="eyebrow">Dúvidas frequentes</p>
        <h2>
          Antes de <br />
          começar.
        </h2>
      </div>
      <div>
        {faq.map(([q, a], i) => (
          <details key={i} name="duvidas">
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
function Footer() {
  return (
    <div className="dark">
      <section className="closing">
        <template>
          <picture>
            <source
              media="(max-width: 620px)"
              type="image/avif"
              srcSet="@photo/bairro-aereo-sm.avif"
            />
            <source media="(max-width: 620px)" srcSet="@photo/bairro-aereo-sm.webp" />
            <source type="image/avif" srcSet="@photo/bairro-aereo.avif" />
            <img alt="" loading="lazy" width="1536" height="1024" src="@photo/bairro-aereo.webp" />
          </picture>
        </template>
        <div className="wrap reveal">
          <h2>
            Vamos mapear <br />
            <em>seu município?</em>
          </h2>
          <p>Escolha o que sua prefeitura precisa e fale pelo WhatsApp.</p>
          <div className="contact-options">
            <Contact
              label="Atualizar cadastro"
              text="Olá! Minha prefeitura já tem um cadastro imobiliário. Quero conversar sobre a revisão dos imóveis com o Urbivis."
            />
            <Contact
              kind="outline"
              label="Criar nova base"
              text="Olá! Minha prefeitura precisa criar a primeira base digital de lotes. Gostaria de saber como começar com o Urbivis."
            />
          </div>
        </div>
      </section>
      <footer className="wrap">
        <Logo />
        <a href={whatsapp + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">
          WhatsApp <ArrowRight size={16} />
        </a>
        <a href="#inicio">
          Voltar ao topo <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
export function render() {
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={origin} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Urbivis" />
      <meta property="og:url" content={origin} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={origin + "urbivis.jpg"} />
      <meta property="og:image:alt" content={slides[0]!.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={origin + "urbivis.jpg"} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Urbivis",
            inLanguage: "pt-BR",
            url: origin,
            description,
            about: {
              "@type": "Service",
              name: "Urbivis",
              serviceType: "Mapeamento e atualização do cadastro imobiliário municipal",
              areaServed: "Brasil",
              image: origin + "urbivis.jpg",
            },
          }),
        }}
      />
    </>,
  );
  const body = renderToStaticMarkup(
    <>
      <a className="skip" href="#solucao">
        Ir para a solução
      </a>
      <Header />
      <main>
        <Hero />
        <Demo />
        <Process />
        <Benefits />
        <Faq />
      </main>
      <Footer />
      <Contact kind="float" label="Fale conosco" />
    </>,
  );
  return { head, body };
}
