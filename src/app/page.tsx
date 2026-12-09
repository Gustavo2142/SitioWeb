import SiteScripts from "./components/SiteScripts";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://gux-studio.pages.dev/#website",
      url: "https://gux-studio.pages.dev/",
      name: "GUX Studio",
      description:
        "Estudio de diseño y desarrollo web a medida para negocios y marcas en Chile.",
      inLanguage: "es-CL",
      dateModified: "2026-11-27",
      author: {
        "@type": "Organization",
        name: "GUX Studio",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://gux-studio.pages.dev/#organization",
      name: "GUX Studio",
      url: "https://gux-studio.pages.dev/",
      logo: "https://gux-studio.pages.dev/assets/gux.png",
      image: "https://gux-studio.pages.dev/assets/ambar.webp",
      description:
        "Servicios de diseño y desarrollo web a medida, landing pages, rediseño de sitios y asistentes comerciales 24/7 para WhatsApp e Instagram en Chile.",
      telephone: "+56961624983",
      email: "guxstudio.chile@gmail.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Santiago",
        addressRegion: "Región Metropolitana",
        addressCountry: "CL",
      },
      areaServed: {
        "@type": "Country",
        name: "Chile",
      },
      sameAs: [
        "https://www.instagram.com/gux.web/",
        "https://wa.me/56961624983",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Planes y Servicios de GUX Studio",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Landing Esencial",
            description:
              "Una página a medida de hasta 5 secciones con WhatsApp, formulario y configuración para Google.",
            price: "220000",
            priceCurrency: "CLP",
            url: "https://gux-studio.pages.dev/#precios",
            itemOffered: { "@type": "Service", name: "Landing Esencial" },
          },
          {
            "@type": "Offer",
            name: "Web para captar clientes",
            description:
              "Sitio editable de hasta 5 páginas con asistente 24/7 integrado y optimizado para celular.",
            price: "450000",
            priceCurrency: "CLP",
            url: "https://gux-studio.pages.dev/#precios",
            itemOffered: {
              "@type": "Service",
              name: "Web para captar clientes",
            },
          },
          {
            "@type": "Offer",
            name: "Web + atención para equipos",
            description:
              "Sitio de hasta 6 páginas con bandeja compartida y asistente para 1 a 2 personas.",
            price: "790000",
            priceCurrency: "CLP",
            url: "https://gux-studio.pages.dev/#precios",
            itemOffered: {
              "@type": "Service",
              name: "Web + atención para equipos",
            },
          },
          {
            "@type": "Offer",
            name: "Tienda Online",
            description:
              "Tienda autoadministrable con WooCommerce, Webpay Plus o Mercado Pago y carrito.",
            price: "650000",
            priceCurrency: "CLP",
            url: "https://gux-studio.pages.dev/#precios",
            itemOffered: { "@type": "Service", name: "Tienda Online" },
          },
          {
            "@type": "Offer",
            name: "Asistente IA 24/7",
            description:
              "Asistente conectado a WhatsApp, Instagram DM o chat web para calificar clientes 24/7.",
            price: "290000",
            priceCurrency: "CLP",
            url: "https://gux-studio.pages.dev/#precios",
            itemOffered: { "@type": "Service", name: "Asistente IA 24/7" },
          },
          {
            "@type": "Offer",
            name: "Atención por WhatsApp, Instagram y web",
            description:
              "Web corporativa y bandeja compartida multi-agente con asistente en tres canales.",
            price: "1150000",
            priceCurrency: "CLP",
            url: "https://gux-studio.pages.dev/#precios",
            itemOffered: {
              "@type": "Service",
              name: "Atención por WhatsApp, Instagram y web",
            },
          },
        ],
      },
      workExample: [
        {
          "@type": "CreativeWork",
          genre: "Concepto de diseño web",
          name: "Línea Estudio",
          description:
            "Sitio web editorial para estudio de arquitectura interior.",
        },
        {
          "@type": "CreativeWork",
          genre: "Concepto de diseño web",
          name: "Sala Ritmo",
          description:
            "Landing page interactiva para sala de música en vivo.",
        },
        {
          "@type": "CreativeWork",
          genre: "Concepto de diseño web",
          name: "Refugio Austral",
          description:
            "Sitio web turístico para alojamiento en el sur de Chile.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://gux-studio.pages.dev/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Qué necesito para empezar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cuéntanos qué ofrece tu negocio, a quién quieres llegar y qué esperas que hagan las personas al entrar a tu web. Con eso definimos qué páginas necesitas y qué materiales conviene preparar.",
          },
        },
        {
          "@type": "Question",
          name: "¿Pueden renovar mi sitio actual?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sí. Revisamos juntos el diseño, el contenido y la navegación para decidir qué conservar y qué mejorar.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo cotizo un sitio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Escríbenos por WhatsApp al +56 9 6162 4983 o por Instagram a @gux.web con una descripción de tu proyecto. La cotización se prepara según el alcance, las páginas y las funciones que necesites.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo funciona el asistente comercial 24/7?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Se conecta a tu WhatsApp e Instagram para responder en segundos con la información real de tu negocio, calificar qué necesita cada cliente y enviarte un resumen listo para cerrar la venta.",
          },
        },
        {
          "@type": "Question",
          name: "¿El asistente tiene costos mensuales de WhatsApp o Inteligencia Artificial?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "La configuración se paga una vez. Meta no cobra los mensajes de servicio de WhatsApp; solo pueden tener costo los mensajes iniciados por tu empresa (como recordatorios o avisos) y el consumo del proveedor de IA, los cuales te detallamos antes de contratar. Si el plan incluye bandeja compartida, el primer mes de servidor está incluido; luego requiere mantener un servidor activo.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto demora un proyecto y qué incluye?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Landing Esencial toma de 4 a 6 días hábiles, Web para captar clientes de 7 a 10 días hábiles y las soluciones con tienda o bandeja compartida desde 10 días hábiles. Confirmamos la fecha de inicio al definir el alcance y los materiales. Todos incluyen diseño a medida, adaptación móvil, certificado SSL (HTTPS), optimización de velocidad y configuración base para aparecer en Google.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-head">
        <a className="brand" href="#inicio" aria-label="GUX Studio, inicio">
          <strong>GUX</strong> Studio
        </a>
        <nav aria-label="Navegación principal">
          <a href="#proyectos" id="nav-proyectos">
            Proyectos
          </a>
          <a href="#servicios">Servicios</a>
          <a href="#proceso">Cómo trabajamos</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#precios">Planes</a>
          <a href="#contacto">Contacto ↗</a>
        </nav>
        <details className="mobile-menu">
          <summary>Menú</summary>
          <nav aria-label="Navegación móvil">
            <a href="#proyectos" id="nav-proyectos-m">
              Proyectos
            </a>
            <a href="#servicios">Servicios</a>
            <a href="#proceso">Cómo trabajamos</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#precios">Planes</a>
            <a href="#contacto">Contacto ↗</a>
          </nav>
        </details>
      </header>

      <main id="contenido">
        <section id="inicio" aria-label="Apertura y portafolio interactivo">
          <h1 className="visually-hidden">
            GUX Studio · Diseño de sitios web a medida y asistentes comerciales
            24/7 en Chile
          </h1>
          <div id="proyectos">
            <div id="world" />
            <div
              id="portfolio-fallback"
              className="section-pad portfolio-fallback"
            >
              <h2 className="section-title">Diseñamos sitios web a medida.</h2>
              <p>
                Conoce tres conceptos de diseño para distintos tipos de negocio.
              </p>
              <a
                className="quote"
                href="https://wa.me/56961624983?text=Hola%2C%20quiero%20cotizar%20un%20sitio%20web%20con%20GUX%20Studio"
              >
                Cotizar por WhatsApp
              </a>
              <div className="portfolio-fallback-grid">
                <article>
                  <img
                    src="/assets/estudio.webp"
                    alt="Captura de la portada de Línea Estudio"
                    width={1344}
                    height={752}
                    loading="lazy"
                  />
                  <h3>Línea Estudio</h3>
                  <p>
                    Concepto de diseño para mostrar proyectos de arquitectura
                    interior y facilitar las consultas.
                  </p>
                </article>
                <article>
                  <img
                    src="/assets/ritmo.webp"
                    alt="Captura de la portada de Sala Ritmo"
                    width={1344}
                    height={752}
                    loading="lazy"
                  />
                  <h3>Sala Ritmo</h3>
                  <p>
                    Concepto de diseño para encontrar la programación de una
                    sala de música en vivo.
                  </p>
                </article>
                <article>
                  <img
                    src="/assets/austral.webp"
                    alt="Captura de la portada de Refugio Austral"
                    width={1344}
                    height={752}
                    loading="lazy"
                  />
                  <h3>Refugio Austral</h3>
                  <p>
                    Concepto de diseño para conocer un alojamiento y consultar
                    su disponibilidad desde el celular.
                  </p>
                </article>
              </div>
            </div>
          </div>
          <div hidden aria-hidden="true">
            <article className="project linea">
              <div className="project-art">
                <img
                  src="/assets/estudio.webp"
                  alt="Portafolio Línea Estudio, arquitectura interior"
                  width={1344}
                  height={752}
                />
                <div className="project-top">
                  <strong>Línea Estudio</strong>
                  <span>Estudio · Proyectos · Contacto</span>
                </div>
                <div className="project-copy">
                  <small>Arquitectura interior</small>
                  <p>
                    La forma
                    <br />
                    de habitar.
                  </p>
                  <span>Conoce el estudio ↗</span>
                </div>
              </div>
            </article>
            <article className="project ritmo">
              <div className="project-art">
                <img
                  src="/assets/ritmo.webp"
                  alt="Landing page Sala Ritmo, música en vivo"
                  width={1344}
                  height={752}
                />
                <div className="project-top">
                  <strong>Sala Ritmo</strong>
                  <span>Agenda · La sala</span>
                </div>
                <div className="project-copy">
                  <small>Música en vivo</small>
                  <p>
                    Suena
                    <br />
                    la noche.
                  </p>
                  <span>Ver programación ↗</span>
                </div>
              </div>
            </article>
            <article className="project austral">
              <div className="project-art">
                <img
                  src="/assets/austral.webp"
                  alt="Sitio web turístico Refugio Austral en el sur de Chile"
                  width={1344}
                  height={752}
                />
                <div className="project-top">
                  <strong>Refugio Austral</strong>
                  <span>El refugio · Consultas</span>
                </div>
                <div className="project-copy">
                  <small>Sur de Chile</small>
                  <p>
                    A orillas
                    <br />
                    del bosque.
                  </p>
                  <span>Consultar disponibilidad ↗</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          className="demos section-pad"
          id="demos"
          aria-labelledby="demos-title"
        >
          <div className="demos-header">
            <div>
              <span className="about-eyebrow">Demos en vivo</span>
              <h2 id="demos-title" className="section-title">
                Pruébalas navegando
              </h2>
            </div>
            <p className="demos-lead">
              Sitios completos de muestra para recorrer desde computador o
              celular antes de cotizar el tuyo.
            </p>
          </div>
          <div className="demos-grid">
            <article className="demo-card">
              <a
                className="demo-thumb"
                href="https://beautiva-chile.pages.dev/"
                target="_blank"
                rel="noopener"
                aria-label="Abrir demo en vivo de Beautiva Chile"
              >
                <img
                  src="/assets/demo-beautiva.webp"
                  alt="Vista previa del sitio demo Beautiva Chile, clínica de medicina estética"
                  width={960}
                  height={540}
                  loading="lazy"
                />
              </a>
              <div className="demo-body">
                <span className="pricing-badge">
                  Salud y Estética · Demo navegable
                </span>
                <h3>Beautiva Chile</h3>
                <p>
                  Sitio multipágina para clínica estética en Santiago con
                  servicios, equipo médico, blog y agendamiento.
                </p>
                <a
                  className="demo-cta"
                  href="https://beautiva-chile.pages.dev/"
                  target="_blank"
                  rel="noopener"
                >
                  Abrir demo <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
            <article className="demo-card">
              <a
                className="demo-thumb"
                href="https://cafe-jacaranda.pages.dev/"
                target="_blank"
                rel="noopener"
                aria-label="Abrir demo en vivo de Café Jacarandá"
              >
                <img
                  src="/assets/demo-jacaranda.webp"
                  alt="Vista previa del sitio demo Café Jacarandá, cafetería de especialidad"
                  width={960}
                  height={540}
                  loading="lazy"
                />
              </a>
              <div className="demo-body">
                <span className="pricing-badge">
                  Gastronomía · Demo navegable
                </span>
                <h3>Café Jacarandá</h3>
                <p>
                  Carta interactiva con mesa giratoria al hacer scroll, opciones
                  de pedido, acompañamientos y bolsa.
                </p>
                <a
                  className="demo-cta"
                  href="https://cafe-jacaranda.pages.dev/"
                  target="_blank"
                  rel="noopener"
                >
                  Abrir demo <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
            <article className="demo-card">
              <a
                className="demo-thumb"
                href="https://casa-burger.pages.dev/"
                target="_blank"
                rel="noopener"
                aria-label="Abrir demo en vivo de Casa Burger"
              >
                <img
                  src="/assets/demo-casa-burger.webp"
                  alt="Vista previa del sitio demo Casa Burger, hamburguesería artesanal"
                  width={960}
                  height={540}
                  loading="lazy"
                />
              </a>
              <div className="demo-body">
                <span className="pricing-badge">
                  Hamburguesería · Demo navegable
                </span>
                <h3>Casa Burger</h3>
                <p>
                  Carta editorial con armado visual de producto, categorías de
                  menú, agregados, jugos y bebidas.
                </p>
                <a
                  className="demo-cta"
                  href="https://casa-burger.pages.dev/"
                  target="_blank"
                  rel="noopener"
                >
                  Abrir demo <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        <section
          className="services section-pad"
          id="servicios"
          aria-labelledby="services-title"
        >
          <div className="services-heading">
            <h2 id="services-title" className="section-title">
              Servicios
            </h2>
            <p>
              Sitios pensados para convertir visitas en consultas y asistentes
              que responden por ti incluso fuera de horario.
            </p>
          </div>
          <dl className="service-list" id="service-fallback">
            <div>
              <dt>Sitios web para empresas</dt>
              <dd>
                Presenta tu negocio, muestra tus trabajos y reúne tus servicios
                en un solo lugar para que tus clientes puedan cotizar contigo.
              </dd>
            </div>
            <div>
              <dt>Páginas para campañas y promociones</dt>
              <dd>
                Lleva a quienes ven tu anuncio a una página dedicada a tu
                oferta, con un botón para reservar, escribirte o pedir una
                cotización.
              </dd>
            </div>
            <div>
              <dt>Rediseño de sitios web</dt>
              <dd>
                Si ya tienes un sitio, revisamos qué vale la pena conservar y
                renovamos el diseño para que sea más fácil recorrerlo desde el
                celular.
              </dd>
            </div>
            <div>
              <dt>Asistente Comercial 24/7 (WhatsApp e Instagram)</dt>
              <dd>
                Automatiza la atención de tus clientes todo el día, califica
                prospectos al instante y deriva las cotizaciones listas para
                cerrar.
              </dd>
            </div>
          </dl>
          <div className="services-interactive" hidden>
            <div className="service-navigation">
              <div
                className="service-tabs"
                role="tablist"
                aria-label="Tipos de sitio web"
                aria-orientation="vertical"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-empresa"
                  aria-controls="panel-empresa"
                  aria-selected="true"
                >
                  Sitios para empresas <span aria-hidden="true">↗</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-campana"
                  aria-controls="panel-campana"
                  aria-selected="false"
                  tabIndex={-1}
                >
                  Landing pages <span aria-hidden="true">↗</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-rediseno"
                  aria-controls="panel-rediseno"
                  aria-selected="false"
                  tabIndex={-1}
                >
                  Rediseño web · Antes y después{" "}
                  <span aria-hidden="true">↗</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-asistente"
                  aria-controls="panel-asistente"
                  aria-selected="false"
                  tabIndex={-1}
                >
                  Asistente Comercial 24/7 <span aria-hidden="true">↗</span>
                </button>
              </div>
              <button
                type="button"
                className="service-rotation"
                aria-label="Pausar rotación de servicios"
              >
                <span aria-hidden="true">Ⅱ</span> <span>Pausar</span>
              </button>
            </div>
            <div className="service-panels">
              <section
                id="panel-empresa"
                role="tabpanel"
                aria-labelledby="tab-empresa"
                tabIndex={0}
              >
                <div
                  className="service-preview svc-frame svc-corp"
                  aria-hidden="true"
                >
                  <div className="svc-chrome">
                    <span className="svc-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="svc-url">tuempresa.cl</span>
                    <span className="svc-tag">Sitio corporativo</span>
                  </div>
                  <div className="svc-body">
                    <div className="svc-nav svc-anim svc-d1">
                      <strong>Línea Estudio</strong>
                      <div className="svc-nav-links">
                        <span>Inicio</span>
                        <span>Servicios</span>
                        <span>Proyectos</span>
                        <span className="svc-cta">Cotizar ↗</span>
                      </div>
                    </div>
                    <div className="svc-corp-hero svc-anim svc-d2">
                      <div>
                        <div className="svc-eyebrow">
                          Arquitectura &amp; Diseño
                        </div>
                        <h3>Tu negocio, en un solo lugar.</h3>
                        <p>
                          Presenta lo que haces, muestra tu experiencia y recibe
                          solicitudes directas.
                        </p>
                        <span className="svc-cta">Cotizar proyecto ↗</span>
                      </div>
                      <div className="svc-photo">
                        <img
                          src="/assets/estudio.webp"
                          width={1344}
                          height={752}
                          loading="lazy"
                          alt="Ejemplo de sitio web corporativo para estudio de arquitectura"
                        />
                        <span>Portafolio real</span>
                      </div>
                    </div>
                    <div className="svc-cards svc-anim svc-d3">
                      <div className="svc-card">
                        <b>Servicios</b>
                        <span>Explicados con claridad</span>
                      </div>
                      <div className="svc-card">
                        <b>Proyectos</b>
                        <span>Galería y casos de éxito</span>
                      </div>
                      <div className="svc-card">
                        <b>Contacto</b>
                        <span>WhatsApp y formulario</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p>
                  Reúne tus servicios y proyectos en un solo sitio para que tus
                  clientes conozcan tu negocio y puedan cotizar contigo.
                </p>
              </section>
              <section
                id="panel-campana"
                role="tabpanel"
                aria-labelledby="tab-campana"
                tabIndex={0}
                hidden
              >
                <div
                  className="service-preview svc-frame svc-landing"
                  aria-hidden="true"
                >
                  <div className="svc-chrome">
                    <span className="svc-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="svc-url">oferta.tunegocio.cl</span>
                    <span className="svc-tag">Anuncio → Conversión</span>
                  </div>
                  <div className="svc-body">
                    <div className="svc-nav svc-anim svc-d1">
                      <strong>Sala Ritmo</strong>
                      <div className="svc-nav-links">
                        <span>★ 4.9 · Sin distracciones</span>
                      </div>
                    </div>
                    <div className="svc-landing-main">
                      <div className="svc-anim svc-d2">
                        <div className="svc-eyebrow">Página de campaña</div>
                        <h3>Una oferta clara, directo a la venta.</h3>
                        <div className="svc-landing-checks">
                          <span>
                            <b>✓</b> Sin menús que desvíen la atención
                          </span>
                          <span>
                            <b>✓</b> Diseñada para tráfico de anuncios
                          </span>
                        </div>
                        <span className="svc-cta">Reservar ahora ↗</span>
                      </div>
                      <div className="svc-landing-card svc-anim svc-d3">
                        <div className="svc-photo">
                          <img
                            src="/assets/ritmo.webp"
                            width={1344}
                            height={752}
                            loading="lazy"
                            alt="Ejemplo de landing page enfocada en conversión para campañas"
                          />
                          <span>Cupos limitados</span>
                        </div>
                        <div className="svc-landing-stat">
                          <span>Meta / Google Ads</span>
                          <strong>1 clic → WhatsApp</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p>
                  Dedica una página a tu oferta o campaña y guía a quienes
                  llegan desde un anuncio a reservar, escribirte o cotizar.
                </p>
              </section>
              <section
                id="panel-rediseno"
                role="tabpanel"
                aria-labelledby="tab-rediseno"
                hidden
              >
                <div className="comparison">
                  <div className="comparison-old" aria-hidden="true">
                    <strong>Refugio Austral</strong>
                    <div className="comparison-old-body">
                      <img
                        src="/assets/austral.webp"
                        width={1344}
                        height={752}
                        loading="lazy"
                        alt="Diseño web para Refugio Austral"
                      />
                      <div>
                        <b>Bienvenidos al refugio</b>
                        <p>Alojamiento en el sur de Chile.</p>
                        <span>Más información</span>
                      </div>
                    </div>
                  </div>
                  <div
                    className="service-preview comparison-new austral"
                    data-preview="austral"
                    aria-hidden="true"
                  />
                  <span className="comparison-label before" aria-hidden="true">
                    Antes
                  </span>
                  <span className="comparison-label after" aria-hidden="true">
                    Después
                  </span>
                  <div className="comparison-divider" aria-hidden="true">
                    <span>↔</span>
                  </div>
                </div>
                <label className="comparison-control">
                  Comparar antes y después
                  <input
                    type="range"
                    min={0}
                    max={100}
                    defaultValue={50}
                    aria-valuetext="50 % antes, 50 % después"
                  />
                </label>
                <p>
                  Arrastra el control para ver cómo el nuevo diseño da
                  protagonismo al paisaje y hace más fácil consultar
                  disponibilidad.
                </p>
              </section>
              <section
                id="panel-asistente"
                role="tabpanel"
                aria-labelledby="tab-asistente"
                tabIndex={0}
                hidden
              >
                <div
                  className="service-preview assistant-demo"
                  aria-hidden="true"
                >
                  <div className="assistant-head">
                    <div className="assistant-channels">
                      <i /> En línea 24/7 <span>WhatsApp</span>{" "}
                      <span>Instagram DM</span>
                    </div>
                    <span className="assistant-badge">Hora agendada</span>
                  </div>
                  <div className="assistant-chat">
                    <div className="assistant-msg is-user assistant-m1">
                      Hola, ¿tienen hora disponible para mañana en la tarde?
                    </div>
                    <span className="assistant-typing">
                      <i />
                      <i />
                      <i />
                    </span>
                    <div className="assistant-msg is-bot assistant-m2">
                      ¡Hola! Tengo cupos mañana a las 16:30 y 18:00. ¿Cuál te
                      acomoda mejor?
                    </div>
                    <div className="assistant-msg is-user assistant-m3">
                      A las 16:30, a nombre de Camila Pérez.
                    </div>
                    <span className="assistant-typing assistant-typing-2">
                      <i />
                      <i />
                      <i />
                    </span>
                    <div className="assistant-msg is-bot assistant-m4">
                      ¡Listo Camila! Tu hora quedó reservada para mañana a las
                      16:30.
                      <small>✓ Reserva confirmada · Recordatorio activado</small>
                    </div>
                  </div>
                  <div className="assistant-foot" aria-hidden="true">
                    <span>⚡ Respuesta promedio: &lt; 2s</span>
                    <span>Resumen enviado a tu WhatsApp / bandeja</span>
                  </div>
                </div>
                <p>
                  Responde consultas al instante en WhatsApp e Instagram las 24
                  horas, agenda horas automáticamente y te envía los datos
                  listos.
                </p>
                <div className="assistant-panel-cta">
                  <button
                    type="button"
                    className="assistant-try-btn"
                    data-open-chat
                  >
                    Probar asistente en vivo ↗
                  </button>
                </div>
              </section>
            </div>
          </div>
        </section>

        <section
          className="process section-pad"
          id="proceso"
          aria-labelledby="process-title"
        >
          <h2 id="process-title" className="section-title">
            Cómo trabajamos
          </h2>
          <ol className="process-steps">
            <li>
              <div className="step-visual brief-visual" aria-hidden="true">
                <div>¿Qué quieres que logre tu sitio?</div>
                <span className="brief-typing">
                  <i />
                  <i />
                  <i />
                </span>
                <div>Que mis clientes puedan cotizar.</div>
              </div>
              <h3>Conversamos</h3>
              <p>
                Nos cuentas qué haces, a quién quieres llegar y qué necesitas
                que las personas puedan hacer en tu sitio.
              </p>
            </li>
            <li>
              <div className="step-visual wireframe-visual" aria-hidden="true">
                <div className="wf-bar">
                  <span className="wf-dots">
                    <b />
                    <b />
                    <b />
                  </span>
                  <span className="wf-tag">Propuesta · v1</span>
                </div>
                <div className="wireframe">
                  <i />
                  <i />
                  <i />
                  <i>
                    <span>Cotizar ↗</span>
                  </i>
                  <i>
                    <span className="wf-chip">✓ Aprobado</span>
                  </i>
                  <div className="wf-select">
                    <b />
                    <b />
                    <b />
                    <b />
                  </div>
                </div>
                <div className="wf-cursor">
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                    <path
                      d="M1 1l4.5 13 2.1-5.2L13 6.5 1 1Z"
                      fill="var(--lime)"
                      stroke="#171a10"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>GUX</span>
                </div>
              </div>
              <h3>Diseñamos</h3>
              <p>
                Ordenamos el contenido y te mostramos una propuesta navegable
                para que revisemos juntos el diseño.
              </p>
            </li>
            <li>
              <div
                className="step-visual launch-visual austral"
                aria-hidden="true"
              >
                <div className="launch-desktop" data-preview="austral" />
                <div className="launch-draft">
                  <div className="wireframe">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <div className="launch-phone">
                  <img
                    src="/assets/austral.webp"
                    width={1344}
                    height={752}
                    alt="Refugio Austral visualización en móvil"
                    loading="lazy"
                  />
                  <span>Refugio Austral</span>
                  <strong>
                    A orillas
                    <br />
                    del bosque.
                  </strong>
                </div>
              </div>
              <h3>Publicamos</h3>
              <p>
                Desarrollamos el sitio, lo probamos en computador y celular, y
                coordinamos contigo su publicación.
              </p>
            </li>
          </ol>
        </section>

        <section
          className="about section-pad"
          id="nosotros"
          aria-labelledby="about-title"
        >
          <div className="about-grid">
            <div className="about-lead">
              <span className="about-eyebrow">
                Sobre GUX Studio · Santiago, Chile
              </span>
              <h2 id="about-title" className="section-title">
                Diseño a medida,
                <br />
                trato directo.
              </h2>
              <p>
                Somos un estudio digital independiente en Santiago de Chile
                enfocado en pymes, marcas y servicios locales. Diseñamos sitios
                web rápidos y asistentes comerciales 24/7 sin plantillas
                genéricas ni intermediarios: trabajas directo con quien diseña,
                programa y deja funcionando tu canal de ventas.
              </p>
              <div className="about-meta">
                <span>Atención a todo Chile</span>
                <span>Propuesta navegable antes de publicar</span>
                <span>Dominio y accesos 100% a tu nombre</span>
              </div>
            </div>
            <div className="about-pillars">
              <div className="about-pillar">
                <strong>Trato directo de principio a fin</strong>
                <p>
                  Conversas directo por WhatsApp con quien diseña y programa tu
                  sitio, sin ejecutivos intermedios.
                </p>
              </div>
              <div className="about-pillar">
                <strong>Carga rápida en cualquier celular</strong>
                <p>
                  Construida sin plantillas pesadas que frenan la página, para
                  que tus clientes vean tu oferta al instante y no cierren antes
                  de cotizar.
                </p>
              </div>
              <div className="about-pillar">
                <strong>Pensado para convertir</strong>
                <p>
                  Cada sitio y asistente IA se arma con la información real de
                  tu negocio para filtrar curiosos y entregar cotizaciones
                  listas.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="pricing section-pad"
          id="precios"
          aria-labelledby="pricing-title"
        >
          <div className="pricing-heading">
            <h2 id="pricing-title" className="section-title">
              Planes y paquetes
            </h2>
            <p>
              Elige según lo que necesita tu negocio. Puedes partir con una
              página para una oferta, una web para atraer consultas o una web
              con atención compartida.
            </p>
          </div>

          <div className="pricing-tabs-wrapper">
            <div
              className="pricing-tabs"
              role="tablist"
              aria-label="Categorías de paquetes comerciales"
            >
              <button
                type="button"
                role="tab"
                id="ptab-web"
                aria-controls="ppanel-web"
                aria-selected="true"
                tabIndex={0}
              >
                Planes principales
              </button>
              <button
                type="button"
                role="tab"
                id="ptab-ia"
                aria-controls="ppanel-ia"
                aria-selected="false"
                tabIndex={-1}
              >
                Soluciones específicas
              </button>
            </div>
          </div>

          <div
            className="pricing-panel"
            id="ppanel-web"
            role="tabpanel"
            aria-labelledby="ptab-web"
            tabIndex={0}
          >
            <div className="pricing-grid">
              <article className="pricing-card">
                <div className="pricing-card-top">
                  <span className="pricing-badge">Una oferta o campaña</span>
                  <h3>Landing Esencial</h3>
                  <p className="pricing-desc">
                    Presenta una oferta, explica por qué elegirte y recibe
                    consultas desde WhatsApp o un formulario.
                  </p>
                  <div className="pricing-price-wrap">
                    <span className="pricing-price">$220.000</span>
                    <span className="pricing-currency">
                      CLP · Puesta en marcha
                    </span>
                  </div>
                  <div className="pricing-delivery">
                    <span className="pricing-dot" />
                    <span>
                      Entrega: <strong>4 a 6 días hábiles</strong>
                    </span>
                  </div>
                </div>
                <ul className="pricing-features">
                  <li>
                    <strong>Una página a medida</strong> de hasta 5 secciones
                    para un servicio, oferta o campaña
                  </li>
                  <li>Botón directo a WhatsApp y formulario de contacto</li>
                  <li>
                    Certificado SSL y configuración del dominio. El registro y
                    la renovación del .cl se detallan en la cotización
                  </li>
                  <li>Diseño móvil y optimización de carga</li>
                  <li>
                    Configuración base para aparecer en Google, Google Analytics
                    y Píxel de Meta con acceso a tus cuentas para medir visitas
                    y campañas
                  </li>
                </ul>
                <a
                  className="pricing-cta"
                  href="https://wa.me/56961624983?text=Hola%20GUX%20Studio%2C%20me%20gustar%C3%ADa%20cotizar%20Landing%20Esencial%20(%24220.000%20CLP)."
                  target="_blank"
                  rel="noopener"
                >
                  Cotizar Landing Esencial <span aria-hidden="true">↗</span>
                </a>
              </article>

              <article className="pricing-card is-featured">
                <div className="pricing-card-top">
                  <span className="pricing-badge is-featured-badge">
                    Recomendado para pymes
                  </span>
                  <h3>Web para captar clientes</h3>
                  <p className="pricing-desc">
                    Para pymes de servicios que necesitan explicar lo que
                    ofrecen y recibir consultas con el contexto necesario para
                    responder.
                  </p>
                  <div className="pricing-price-wrap">
                    <span className="pricing-price">$450.000</span>
                    <span className="pricing-currency">
                      CLP · Puesta en marcha
                    </span>
                  </div>
                  <div className="pricing-delivery">
                    <span className="pricing-dot" />
                    <span>
                      Entrega: <strong>7 a 10 días hábiles</strong>
                    </span>
                  </div>
                </div>
                <ul className="pricing-features">
                  <li>
                    <strong>Hasta 5 páginas editables</strong> para presentar tu
                    negocio, tus servicios y cómo contactarte
                  </li>
                  <li>
                    <strong>Asistente en tu web, disponible 24/7</strong>,
                    configurado con la información de tu negocio
                  </li>
                  <li>
                    El asistente recoge datos de la consulta y dirige al cliente
                    a tu WhatsApp para continuar
                  </li>
                  <li>
                    Configuración para aparecer en Google en tu comuna o ciudad,
                    certificado SSL y configuración del dominio. El registro y
                    la renovación del .cl se detallan en la cotización
                  </li>
                  <li>Diseño a medida optimizado para móvil y carga rápida</li>
                </ul>
                <a
                  className="pricing-cta is-featured-cta"
                  href="https://wa.me/56961624983?text=Hola%20GUX%20Studio%2C%20me%20gustar%C3%ADa%20cotizar%20Web%20para%20captar%20clientes%20(%24450.000%20CLP)."
                  target="_blank"
                  rel="noopener"
                >
                  Cotizar esta web <span aria-hidden="true">↗</span>
                </a>
              </article>

              <article className="pricing-card">
                <div className="pricing-card-top">
                  <span className="pricing-badge">
                    Para equipos de atención
                  </span>
                  <h3>Web + atención para equipos</h3>
                  <p className="pricing-desc">
                    Para negocios que necesitan repartir consultas entre 1 o 2
                    personas y retomar la conversación donde la dejó el
                    asistente.
                  </p>
                  <div className="pricing-price-wrap">
                    <span className="pricing-price">$790.000</span>
                    <span className="pricing-currency">
                      CLP · Puesta en marcha
                    </span>
                  </div>
                  <div className="pricing-subnote">
                    Primer mes de servidor y soporte incluido. Continuidad con
                    GUX Studio por $25.000 CLP al mes, si la contratas.
                  </div>
                  <div className="pricing-delivery">
                    <span className="pricing-dot" />
                    <span>
                      Entrega: <strong>10 a 14 días hábiles</strong>
                    </span>
                  </div>
                </div>
                <ul className="pricing-features">
                  <li>Sitio a medida de hasta 6 páginas</li>
                  <li>
                    <strong>Bandeja compartida</strong> con asistente para la
                    web y WhatsApp o Instagram
                  </li>
                  <li>
                    Acceso y configuración inicial para{" "}
                    <strong>1 a 2 personas</strong>
                  </li>
                  <li>
                    Derivación del asistente a una persona, etiquetas y
                    respuestas rápidas
                  </li>
                  <li>
                    Guía breve de puesta en marcha para que tu equipo sepa cómo
                    tomar y responder consultas
                  </li>
                </ul>
                <a
                  className="pricing-cta"
                  href="https://wa.me/56961624983?text=Hola%20GUX%20Studio%2C%20me%20gustar%C3%ADa%20cotizar%20Web%20%2B%20atenci%C3%B3n%20para%20equipos%20(%24790.000%20CLP)."
                  target="_blank"
                  rel="noopener"
                >
                  Cotizar web para equipos <span aria-hidden="true">↗</span>
                </a>
              </article>
            </div>
          </div>

          <div
            className="pricing-panel"
            id="ppanel-ia"
            role="tabpanel"
            aria-labelledby="ptab-ia"
            tabIndex={0}
            hidden
          >
            <div className="pricing-grid">
              <article className="pricing-card">
                <div className="pricing-card-top">
                  <span className="pricing-badge">Ventas Online</span>
                  <h3>Tienda Online</h3>
                  <p className="pricing-desc">
                    Para negocios que venden productos físicos y necesitan
                    carrito, stock y pagos con tarjeta automáticos.
                  </p>
                  <div className="pricing-price-wrap">
                    <span className="pricing-price">$650.000</span>
                    <span className="pricing-currency">
                      CLP · Puesta en marcha
                    </span>
                  </div>
                  <div className="pricing-delivery">
                    <span className="pricing-dot" />
                    <span>
                      Entrega: <strong>10 a 15 días hábiles</strong>
                    </span>
                  </div>
                </div>
                <ul className="pricing-features">
                  <li>
                    Tienda autoadministrable (WooCommerce optimizado, hasta 30
                    productos cargados)
                  </li>
                  <li>
                    Pasarela de pago <strong>Webpay Plus o Mercado Pago</strong>{" "}
                    integrada
                  </li>
                  <li>
                    Carrito, cálculo de costo de envíos y checkout seguro
                  </li>
                  <li>
                    Correos automáticos de pedido para el cliente y tu equipo
                  </li>
                  <li>
                    Certificado SSL y optimización de velocidad. Confirmamos el
                    registro y la renovación del dominio <strong>.cl</strong> en
                    la cotización
                  </li>
                </ul>
                <a
                  className="pricing-cta"
                  href="https://wa.me/56961624983?text=Hola%20GUX%20Studio%2C%20me%20interesa%20contratar%20el%20plan%20Tienda%20Online%20(%24650.000%20CLP)"
                  target="_blank"
                  rel="noopener"
                >
                  Elegir Tienda Online <span aria-hidden="true">↗</span>
                </a>
              </article>

              <article className="pricing-card">
                <div className="pricing-card-top">
                  <span className="pricing-badge">Solo Asistente IA</span>
                  <h3>Asistente IA 24/7</h3>
                  <p className="pricing-desc">
                    Para negocios que ya tienen web o atienden por WhatsApp e
                    Instagram y solo quieren automatizar respuestas y calificar
                    prospectos.
                  </p>
                  <div className="pricing-price-wrap">
                    <span className="pricing-price">$290.000</span>
                    <span className="pricing-currency">
                      CLP · Puesta en marcha
                    </span>
                  </div>
                  <div className="pricing-subnote">
                    Los mensajes de servicio de WhatsApp son gratuitos. Los
                    avisos iniciados por tu empresa y el consumo de IA se cobran
                    aparte según uso.
                  </div>
                  <div className="pricing-delivery">
                    <span className="pricing-dot" />
                    <span>
                      Entrega: <strong>3 a 5 días hábiles</strong>
                    </span>
                  </div>
                </div>
                <ul className="pricing-features">
                  <li>
                    Configuración del bot con la información real y servicios de
                    tu negocio
                  </li>
                  <li>
                    Conexión oficial a{" "}
                    <strong>
                      WhatsApp, Instagram DM o chat integrado en tu web actual
                    </strong>
                  </li>
                  <li>
                    Calificación de clientes (captura nombre, rubro y
                    requerimiento)
                  </li>
                  <li>
                    Alerta inmediata con resumen del prospecto a tu WhatsApp o
                    correo
                  </li>
                </ul>
                <a
                  className="pricing-cta"
                  href="https://wa.me/56961624983?text=Hola%20GUX%20Studio%2C%20me%20interesa%20contratar%20el%20plan%20Asistente%20IA%2024%2F7%20(%24290.000%20CLP)"
                  target="_blank"
                  rel="noopener"
                >
                  Cotizar el asistente <span aria-hidden="true">↗</span>
                </a>
              </article>

              <article className="pricing-card">
                <div className="pricing-card-top">
                  <span className="pricing-badge">
                    Atención en tres canales
                  </span>
                  <h3>Atención por WhatsApp, Instagram y web</h3>
                  <p className="pricing-desc">
                    Para empresas con alto volumen de consultas que necesitan
                    coordinar WhatsApp, Instagram y la web en un solo lugar.
                  </p>
                  <div className="pricing-price-wrap">
                    <span className="pricing-price">$1.150.000</span>
                    <span className="pricing-currency">
                      CLP · Puesta en marcha
                    </span>
                  </div>
                  <div className="pricing-subnote">
                    Primer mes de servidor y soporte incluido. Continuidad con
                    GUX Studio por $35.000 CLP al mes, si la contratas.
                  </div>
                  <div className="pricing-delivery">
                    <span className="pricing-dot" />
                    <span>
                      Entrega: <strong>15 a 20 días hábiles</strong>
                    </span>
                  </div>
                </div>
                <ul className="pricing-features">
                  <li>Web corporativa a medida y páginas de campaña</li>
                  <li>
                    <strong>Asistente y bandeja compartida</strong> para
                    WhatsApp, Instagram y la web
                  </li>
                  <li>
                    Bandeja compartida multi-agente (hasta 5 ejecutivos,
                    horarios y reglas de derivación)
                  </li>
                  <li>
                    Conexión con tu planilla o sistema de clientes (CRM),
                    notificaciones y reportes según el alcance acordado
                  </li>
                  <li>
                    Servidor dedicado de alta disponibilidad para tu operación
                  </li>
                </ul>
                <a
                  className="pricing-cta"
                  href="https://wa.me/56961624983?text=Hola%20GUX%20Studio%2C%20me%20gustar%C3%ADa%20cotizar%20Atenci%C3%B3n%20por%20WhatsApp%2C%20Instagram%20y%20web%20(%241.150.000%20CLP)."
                  target="_blank"
                  rel="noopener"
                >
                  Cotizar atención en tres canales{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            </div>
          </div>

          <section className="quote-guide" aria-labelledby="quote-title">
            <div className="quote-header">
              <div className="quote-intro">
                <span className="about-eyebrow">
                  Transparencia · Sin letra chica
                </span>
                <h3 id="quote-title">Qué incluye tu cotización</h3>
                <p>
                  Acordamos el alcance y el precio total antes de empezar. Pagas{" "}
                  <strong>50% al inicio y 50% contra entrega.</strong> Te
                  respondemos el mismo día por WhatsApp, sin compromiso.
                </p>
              </div>
              <button
                type="button"
                className="quote quote-alt quote-chat-cta"
                data-open-chat
              >
                Ayúdame a elegir un plan <span aria-hidden="true">↗</span>
              </button>
            </div>
            <div className="quote-topics">
              <article className="quote-card">
                <span className="quote-num" aria-hidden="true">
                  01
                </span>
                <h4>Precio y costos recurrentes</h4>
                <p>
                  Detallamos el total a pagar, si corresponde IVA y los costos
                  de dominio, alojamiento y mantenimiento. Si usas un asistente,
                  los mensajes iniciados por tu empresa (recordatorios o avisos)
                  y el consumo de IA pueden tener cargos por uso.
                </p>
              </article>
              <article className="quote-card">
                <span className="quote-num" aria-hidden="true">
                  02
                </span>
                <h4>Materiales, revisiones y accesos</h4>
                <p>
                  Acordamos qué materiales aportas, qué prepara GUX y cuántas
                  rondas de cambios incluye tu plan. También indicamos a nombre
                  de quién quedan el dominio y las cuentas, y qué accesos
                  recibes para editar la web.
                </p>
              </article>
              <article className="quote-card">
                <span className="quote-num" aria-hidden="true">
                  03
                </span>
                <h4>Asistente 24/7 y seguimiento</h4>
                <p>
                  Si alguien escribe fuera de horario, el asistente responde al
                  instante, pide sus datos clave y te deja la conversación lista
                  para retomar por WhatsApp o en la bandeja compartida. Si tu
                  plan incluye bandeja multi-agente, el primer mes de servidor
                  va incluido y luego puedes continuar con mantención mensual o
                  servidor propio.
                </p>
              </article>
              <article className="quote-card">
                <span className="quote-num" aria-hidden="true">
                  04
                </span>
                <h4>Servicios adicionales</h4>
                <p>
                  Puedes sumar redacción de textos, otra página de campaña, un
                  canal de atención adicional o una revisión de medición con
                  guía de uso.
                </p>
                <a
                  className="quote-card-link"
                  href="https://wa.me/56961624983?text=Hola%20GUX%20Studio%2C%20quisiera%20cotizar%20un%20servicio%20adicional."
                  target="_blank"
                  rel="noopener"
                >
                  Cotizar adicionales por WhatsApp{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            </div>
          </section>
        </section>

        <section
          className="questions section-pad"
          id="preguntas"
          aria-labelledby="questions-title"
        >
          <h2 className="section-title" id="questions-title">
            Preguntas frecuentes
          </h2>
          <div className="question-list">
            <details>
              <summary>¿Qué necesito para empezar?</summary>
              <p>
                Cuéntanos qué ofrece tu negocio, a quién quieres llegar y qué
                esperas que hagan las personas al entrar a tu web. Con eso
                podemos definir qué páginas necesitas y qué materiales conviene
                preparar.
              </p>
            </details>
            <details>
              <summary>¿Pueden renovar mi sitio actual?</summary>
              <p>
                Sí. Revisamos juntos el diseño, el contenido y la navegación
                para decidir qué conservar y qué mejorar.
              </p>
            </details>
            <details>
              <summary>¿Cómo cotizo un sitio?</summary>
              <p>
                Escríbenos por WhatsApp al +56 9 6162 4983 o por Instagram a
                @gux.web con una descripción de tu proyecto. La cotización se
                prepara según el alcance, las páginas y las funciones que
                necesites.
              </p>
            </details>
            <details>
              <summary>¿Cómo funciona el asistente comercial 24/7?</summary>
              <p>
                Se conecta a tu WhatsApp e Instagram para responder en segundos
                con la información real de tu negocio, calificar qué necesita
                cada cliente y enviarte un resumen listo para cerrar la venta.
              </p>
            </details>
            <details>
              <summary>
                ¿El asistente tiene costos mensuales de WhatsApp o Inteligencia
                Artificial?
              </summary>
              <p>
                La configuración se paga una vez. Meta no cobra los mensajes de
                servicio de WhatsApp; solo pueden tener costo los mensajes
                iniciados por tu empresa (como recordatorios o avisos) y el
                consumo del proveedor de IA, los cuales te detallamos antes de
                contratar. Si el plan incluye bandeja compartida, el primer mes
                de servidor está incluido; luego requiere mantener un servidor
                activo.
              </p>
            </details>
            <details>
              <summary>¿Cuánto demora un proyecto y qué incluye?</summary>
              <p>
                Landing Esencial toma de 4 a 6 días hábiles, Web para captar
                clientes de 7 a 10 días hábiles y las soluciones con tienda o
                bandeja compartida desde 10 días hábiles. Confirmamos la fecha
                de inicio al definir el alcance y los materiales. Todos incluyen
                diseño a medida, adaptación móvil, certificado SSL (HTTPS),
                optimización de velocidad y configuración base para aparecer en
                Google.
              </p>
            </details>
          </div>
        </section>

        <section
          className="contact-block section-pad"
          id="contacto"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title">
            Hablemos de
            <br />
            <em>tu sitio web.</em>
          </h2>
          <div>
            <p>
              Cuéntanos de tu negocio y del sitio que tienes en mente.
              Respondemos el mismo día por WhatsApp para conversar sobre tu
              proyecto.
            </p>
            <div className="hero-actions contact-actions">
              <a
                className="quote"
                href="https://wa.me/56961624983?text=Hola%2C%20quiero%20cotizar%20un%20sitio%20web%20con%20GUX%20Studio"
                target="_blank"
                rel="noopener"
              >
                Escribir por WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                className="quote quote-alt"
                href="https://www.instagram.com/gux.web/"
                target="_blank"
                rel="noopener"
              >
                Instagram @gux.web <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="contact-meta">
              <small>
                <span>Santiago de Chile</span>
                <span className="contact-sep" aria-hidden="true">
                  {" "}
                  ·{" "}
                </span>
                <span>
                  Teléfono/WhatsApp:{" "}
                  <a href="tel:+56961624983">+56 9 6162 4983</a>
                </span>
                <span className="contact-sep" aria-hidden="true">
                  {" "}
                  ·{" "}
                </span>
                <span>
                  Correo:{" "}
                  <a href="mailto:guxstudio.chile@gmail.com">
                    guxstudio.chile@gmail.com
                  </a>
                </span>
              </small>
            </p>
            <details id="privacidad" className="contact-privacy">
              <summary>Política de privacidad y uso de datos</summary>
              <p>
                Usamos los datos que nos compartes para responder tu consulta,
                preparar una cotización y dar seguimiento a tu proyecto. El chat
                utiliza inteligencia artificial para ayudarte. Evita compartir
                contraseñas, datos bancarios o información sensible. Si quieres
                consultar o solicitar la eliminación de tus datos, escríbenos a{" "}
                <a href="mailto:guxstudio.chile@gmail.com">
                  guxstudio.chile@gmail.com
                </a>
                .
              </p>
            </details>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-main">
          <a className="brand" href="#inicio">
            <strong>GUX</strong> Studio
          </a>
          <nav
            className="site-footer-nav"
            aria-label="Navegación del pie de página"
          >
            <a href="#servicios">Servicios</a>
            <a href="#proyectos" id="footer-proyectos">
              Proyectos
            </a>
            <a href="#precios">Planes</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a className="site-footer-top" href="#inicio">
            Volver arriba <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="site-footer-meta">
          <small className="footer-legal">
            © 2026 GUX Studio · Todos los derechos reservados.
          </small>
          <div className="site-footer-links">
            <a href="#privacidad">Privacidad</a>
            <a
              href="https://www.instagram.com/gux.web/"
              target="_blank"
              rel="noopener"
            >
              Instagram <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </footer>

      <button id="gux-chat-fab" className="gux-fab" type="button">
        <i />
        <span>Chatea con GUX IA</span>
      </button>
      <aside
        id="gux-chat-drawer"
        className="gux-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Asistente Comercial GUX Studio"
        hidden
      >
        <div className="gux-drawer-head">
          <div className="gux-drawer-title">
            <i />
            <div>
              <div>Asistente GUX 24/7</div>
              <div className="gux-drawer-sub">
                Demo real con IA · Respuesta al instante
              </div>
            </div>
          </div>
          <button
            id="gux-chat-close"
            className="gux-drawer-close"
            type="button"
            aria-label="Cerrar chat"
          >
            ✕
          </button>
        </div>
        <div className="gux-chat-scroll">
          <div
            id="gux-chat-msgs"
            className="gux-drawer-msgs"
            aria-live="polite"
            aria-relevant="additions"
          />
          <div id="gux-chat-chips" className="gux-chips">
            <button
              className="gux-chip"
              type="button"
              data-prompt="Hola, quiero cotizar un sitio web para mi empresa"
            >
              Cotizar sitio web
            </button>
            <button
              className="gux-chip"
              type="button"
              data-prompt="Necesito una landing page para campañas"
            >
              Landing campañas
            </button>
            <button
              className="gux-chip"
              type="button"
              data-prompt="¿Cómo funciona el asistente 24/7 para WhatsApp e Instagram?"
            >
              Info Asistente 24/7
            </button>
          </div>
        </div>
        <p className="chat-privacy-note" id="chat-privacy-note">
          Usamos IA para responder. Evita enviar datos sensibles.{" "}
          <a href="#privacidad">Privacidad</a>
        </p>
        <form id="gux-chat-form" className="gux-drawer-form">
          <label
            htmlFor="gux-chat-input"
            className="gux-drawer-label visually-hidden"
          >
            Escribe tu mensaje para el asistente
          </label>
          <div className="gux-drawer-row">
            <input
              id="gux-chat-input"
              aria-describedby="chat-privacy-note"
              className="gux-drawer-input"
              type="text"
              maxLength={600}
              enterKeyHint="send"
              placeholder="Cuéntame sobre tu proyecto..."
              autoComplete="off"
              required
            />
            <button id="gux-chat-send" className="gux-drawer-send" type="submit">
              Enviar
            </button>
          </div>
          <div className="gux-drawer-wa">
            <span>¿Prefieres hablar directo?</span>
            <a
              href="https://wa.me/56961624983?text=Hola%2C%20vengo%20desde%20el%20asistente%20web%20de%20GUX%20Studio"
              target="_blank"
              rel="noopener"
            >
              Seguir en WhatsApp ↗
            </a>
          </div>
        </form>
      </aside>

      <SiteScripts />
    </>
  );
}
