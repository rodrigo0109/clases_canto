import { client } from "@/sanity/lib/client";
import { CONTACT_INFO_QUERY, TERMS_SECTION_QUERY } from "@/sanity/lib/queries";
import { ContactInfo, TermsSection } from "@/sanity/lib/types";
import { buildWaLink } from "@/lib/whatsapp";

// Used until the "Términos y Condiciones" document is created in Sanity Studio.
const FALLBACK_TERMS = [
  {
    title: "Pago mensual",
    fullWidth: true,
    paragraphs: [
      "El pago deberá realizarse en la primera clase de cada mes, salvo acuerdo previo.",
      "Los pagos realizados fuera de término tendrán un recargo del 15%.",
      "(La reprogramación de la primera clase del mes no modifica la fecha de vencimiento del pago).",
      "NO SE REALIZAN DEVOLUCIONES DE NINGÚN TIPO (PAGOS MENSUALES, SEÑAS, ETC)",
    ],
  },
  {
    title: "Aumentos",
    paragraphs: [
      "Los aranceles de las clases tendrán una actualización cada 3 meses. La misma será avisada con anticipación.",
    ],
  },
  {
    title: "Puntualidad",
    paragraphs: [
      "Las clases comienzan y finalizan en el horario acordado. Si el alumno llega tarde, la clase finalizará igualmente en el horario previsto, sin posibilidad de extender su duración.",
    ],
  },
  {
    title: "Ausencias sin aviso",
    paragraphs: [
      "Transcurridos 15 minutos desde el horario de inicio, sin comunicación previa, la clase se considerará cancelada y se tomará como dictada.",
    ],
  },
  {
    title: "Cancelaciones y reprogramaciones",
    paragraphs: [
      "Las cancelaciones deberán informarse con un mínimo de 48 horas de anticipación. De lo contrario, la clase se considerará tomada.",
      "Las clases reprogramadas deberán recuperarse dentro del mismo mes calendario y no podrán trasladarse ni descontarse del mes siguiente. Si se reprograma la última clase del mes, no podrá recuperarse.",
    ],
  },
  {
    title: "Reserva del horario",
    paragraphs: [
      "El horario queda reservado únicamente mientras los pagos se realicen dentro de los plazos establecidos. En caso contrario, el lugar podrá ser asignado a otro alumno.",
    ],
  },
  {
    title: "Enfermedad",
    paragraphs: [
      "En caso de enfermedad se apela a la buena fe de los alumnos de avisar con anticipación o ajustar la modalidad de la clase a virtual.",
    ],
  },
  {
    title: "Ingreso de acompañantes",
    fullWidth: true,
    paragraphs: [
      "Para preservar la privacidad y el buen desarrollo de las clases, el ingreso al establecimiento está reservado exclusivamente a los alumnos y a las personas previamente autorizadas por la docente. Por este motivo, no está permitido asistir con amigos, familiares, mascotas u otros acompañantes sin autorización previa.",
      "Excepción: los alumnos menores de edad podrán ingresar acompañados por uno de sus padres o tutores durante la primera clase. A partir del segundo encuentro, deberán asistir sin acompañantes.",
      "Agradecemos su comprensión y colaboración para mantener un espacio de trabajo cuidado y adecuado para el aprendizaje.",
    ],
  },
];

const AboutSectionOne = async () => {
  const [contactInfo, termsSection]: [ContactInfo | null, TermsSection | null] =
    await Promise.all([
      client.fetch(CONTACT_INFO_QUERY, {}, { next: { revalidate: 60 } }),
      client.fetch(TERMS_SECTION_QUERY, {}, { next: { revalidate: 60 } }),
    ]);

  const termsHeading = termsSection?.heading || "Términos y condiciones";
  const terms =
    termsSection?.terms && termsSection.terms.length > 0
      ? termsSection.terms
      : FALLBACK_TERMS;

  return (
    <section
      id="clases"
      className="border-b-2 border-eva-text/[0.22] bg-eva-bg"
    >
      <div className="relative flex min-h-[240px] items-start overflow-hidden border-b-2 border-eva-text/[0.22] bg-black px-4 py-10 sm:min-h-[320px] sm:px-8 sm:py-14">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/images/about/bg-clases.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0" />
        <div className="relative">
          <h6 className="mb-4 font-sequel text-sm font-semibold uppercase tracking-wide text-eva-accent-700">
            02 — Clases
          </h6>
          <h2 className="m-0 font-sequel text-5xl font-black text-eva-text sm:text-7xl md:text-8xl">
            Clases de canto
          </h2>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-6 px-4 py-12 sm:px-8 sm:py-16">
        <div>
          <h3 className="m-0 font-sequel text-3xl font-bold text-eva-text sm:text-4xl">
            Sesiones 1:1 / Packs
          </h3>
          <p className="m-0 mt-2 text-lg text-eva-neutral-400">
            Presenciales o virtuales
          </p>
        </div>
        <a
          href={buildWaLink(
            "Hola Eva, quiero información sobre las sesiones 1:1 y los packs de clases.",
            contactInfo?.whatsappNumber,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-full max-w-[360px] items-center justify-between bg-eva-accent px-4 py-4 text-sm font-semibold text-[#201e1d] transition-colors hover:bg-eva-accent-400"
        >
          <span>Escribíme por WhatsApp</span>
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>

      <div className="mx-auto max-w-[1280px] border-t-2 border-eva-text/[0.22] px-4 py-12 sm:px-8 sm:py-16">
        <h3 className="m-0 mb-8 font-sequel text-2xl font-bold text-eva-text sm:text-3xl">
          {termsHeading}
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((term) => (
            <div
              key={term.title}
              className={`flex flex-col gap-3 border border-eva-text/[0.22] bg-eva-surface p-6 ${
                term.fullWidth ? "sm:col-span-full" : ""
              }`}
            >
              <h4 className="m-0 font-sequel text-lg font-bold text-eva-accent-700">
                {term.title}
              </h4>
              <div className="flex flex-col gap-2 text-sm leading-relaxed text-eva-neutral-400">
                {term.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      paragraph === paragraph.toUpperCase() && paragraph.length > 20
                        ? "m-0 font-semibold text-eva-text"
                        : "m-0"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSectionOne;
