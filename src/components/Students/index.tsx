import StudentsSwiper from "./StudentsSwiper";
import { client } from "@/sanity/lib/client";
import {
  APPROVED_TESTIMONIALS_QUERY,
  SECTION_BACKGROUNDS_QUERY,
} from "@/sanity/lib/queries";
import { Testimonial, SectionBackgrounds } from "@/sanity/lib/types";

const Students = async () => {
  const [testimonials, backgrounds]: [
    Testimonial[],
    SectionBackgrounds | null,
  ] = await Promise.all([
    client.fetch(APPROVED_TESTIMONIALS_QUERY, {}, { next: { revalidate: 60 } }),
    client.fetch(SECTION_BACKGROUNDS_QUERY, {}, { next: { revalidate: 60 } }),
  ]);

  return (
    <section
      id="alumnos"
      className="border-b-2 border-eva-text/[0.22] bg-eva-bg"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 lg:grid-cols-2">
        <div className="flex min-h-[460px] flex-col justify-between gap-10 px-4 py-12 sm:px-8 sm:py-16">
          <div>
            <h6 className="mb-4 font-sequel text-sm font-semibold uppercase tracking-wide text-eva-accent-700">
              03 — Testimonios
            </h6>
            <h2 className="m-0 font-sequel text-5xl font-black text-eva-accent-2 sm:text-6xl">
              Mis alumnos
            </h2>
          </div>
          <StudentsSwiper testimonials={testimonials} />
        </div>

        <div className="relative min-h-[420px] border-t-2 border-eva-text/[0.22] lg:min-h-full lg:border-l-2 lg:border-t-0">
          {backgrounds?.studentsBackground && (
            <div
              className="absolute inset-0 grayscale transition-[filter] duration-500 hover:grayscale-0"
              style={{
                backgroundImage: `url(${backgrounds.studentsBackground})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Students;
