import { client } from "@/sanity/lib/client";
import { CONTACT_INFO_QUERY } from "@/sanity/lib/queries";
import { ContactInfo } from "@/sanity/lib/types";
import { buildWaLink } from "@/lib/whatsapp";

const FALLBACK = {
  whatsappNumber: "5491154568278",
  instagramUrl: "https://www.instagram.com/evaestudiodecanto/",
};

const ClosingCta = async () => {
  const contactInfo: ContactInfo | null = await client.fetch(
    CONTACT_INFO_QUERY,
    {},
    { next: { revalidate: 60 } },
  );

  const whatsappNumber = contactInfo?.whatsappNumber || FALLBACK.whatsappNumber;
  const instagramUrl = contactInfo?.instagramUrl || FALLBACK.instagramUrl;
  const instagramHandle = instagramUrl
    .replace(/^https?:\/\/(www\.)?instagram\.com\//, "@")
    .replace(/\/$/, "");

  return (
    <footer className="bg-eva-accent text-[#201e1d]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 pb-8 pt-12 sm:px-8 sm:pt-16">
        <h2 className="m-0 max-w-[12ch] font-sequel text-5xl font-black leading-[0.95] tracking-tight text-[#201e1d] sm:text-7xl md:text-8xl">
          Tu voz necesita sonar mejor o necesita más libertad?
        </h2>
        <a
          href={buildWaLink(
            "Hola Eva, quiero reservar una clase de canto.",
            whatsappNumber,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full max-w-[360px] items-center justify-between bg-[#2a0f0c] px-4 py-4 text-sm font-semibold text-eva-accent-700 transition-colors hover:bg-black"
        >
          <span>Reservar una clase</span>
          <span>→</span>
        </a>
        <div className="flex flex-wrap justify-between gap-3 border-t-2 border-[#201e1d] pt-4 text-sm">
          <span className="font-extrabold">EVA — Estudio de canto</span>
          <span>{instagramHandle}</span>
        </div>
      </div>
    </footer>
  );
};

export default ClosingCta;
