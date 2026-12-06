import { client } from "@/sanity/lib/client";
import { PROFILE_SECTION_QUERY } from "@/sanity/lib/queries";
import { ProfileSection } from "@/sanity/lib/types";

const AboutSectionTwo = async () => {
  const profileSection: ProfileSection | null = await client.fetch(
    PROFILE_SECTION_QUERY,
    {},
    { next: { revalidate: 60 } },
  );

  // Fallback if no content in Sanity yet
  if (!profileSection) {
    return (
      <section
        id="sobre-mi"
        className="border-b-2 border-eva-text/[0.22] bg-eva-bg py-16"
      >
        <div className="container">
          <p className="text-eva-neutral-400">
            Configurá la sección &ldquo;Sobre mí&rdquo; en el Studio de Sanity.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="sobre-mi"
      className="border-b-2 border-eva-text/[0.22] bg-eva-bg"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div className="relative order-2 min-h-[560px] border-b-2 border-eva-text/[0.22] lg:order-1 lg:min-h-[520px] lg:border-b-0 lg:border-r-2">
          <div
            className="absolute inset-0 grayscale transition-[filter] duration-500 hover:grayscale-0"
            style={{
              backgroundImage: "url(/images/about/bg-about.jpeg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>

        <div className="order-1 mt-10 px-4 py-12 sm:px-8 sm:py-16 lg:order-2">
          <h6 className="mb-4 font-sequel text-sm font-semibold uppercase tracking-wide text-eva-accent-700">
            04 — Evangelina Pérez
          </h6>
          <h2 className="m-0 mb-8 font-sequel text-5xl font-black text-eva-accent-2 sm:text-6xl">
            {profileSection.heading}
          </h2>
          <div className="flex max-w-[62ch] flex-col gap-4 text-base leading-relaxed text-eva-text">
            {profileSection.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "m-0 text-lg font-semibold leading-snug sm:text-xl"
                    : "m-0"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionTwo;
