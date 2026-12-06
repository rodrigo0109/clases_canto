import { client } from "@/sanity/lib/client";
import { CONTACT_INFO_QUERY } from "@/sanity/lib/queries";
import { ContactInfo } from "@/sanity/lib/types";
import { buildWaLink } from "@/lib/whatsapp";

const FALLBACK = {
  whatsappNumber: "5491154568278",
  instagramUrl: "https://www.instagram.com/evaestudiodecanto/",
  spotifyUrl: "https://open.spotify.com/intl-es/artist/4CZvNtm3l5iShetGlKbz7s",
};

const Contact = async () => {
  const contactInfo: ContactInfo | null = await client.fetch(
    CONTACT_INFO_QUERY,
    {},
    { next: { revalidate: 60 } },
  );

  const whatsappNumber = contactInfo?.whatsappNumber || FALLBACK.whatsappNumber;
  const instagramUrl = contactInfo?.instagramUrl || FALLBACK.instagramUrl;
  const spotifyUrl = contactInfo?.spotifyUrl || FALLBACK.spotifyUrl;
  const instagramHandle = instagramUrl
    .replace(/^https?:\/\/(www\.)?instagram\.com\//, "@")
    .replace(/\/$/, "");

  return (
    <section
      id="musica"
      className="border-b-2 border-eva-text/[0.22] bg-eva-bg"
    >
      <div className="mx-auto max-w-[1280px] px-4 pb-8 pt-12 sm:px-8 sm:pt-16">
        <h6 className="mb-4 font-sequel text-sm font-semibold uppercase tracking-wide text-eva-accent-700">
          05 — Escuchame
        </h6>
        <h2 className="m-0 font-sequel text-5xl font-black text-eva-accent-2 sm:text-6xl">
          Mi música y redes
        </h2>
      </div>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 border-t-2 border-eva-text/[0.22] sm:grid-cols-3">
        <a
          href={spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[220px] flex-col gap-4 px-4 py-8 sm:px-8"
        >
          <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-white p-6">
            <img
              src={
                contactInfo?.spotifyArtwork || "/images/contact/bg-spotify.jpeg"
              }
              alt="Spotify"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <div className="text-xs uppercase tracking-wide text-eva-neutral-500">
                Spotify
              </div>
              <div className="text-2xl font-extrabold text-eva-text">
                Escuchar
              </div>
            </div>
            <span className="font-extrabold text-eva-accent">→</span>
          </div>
        </a>

        <a
          href={buildWaLink(
            "Hola Eva, quiero reservar una clase de canto.",
            whatsappNumber,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[220px] flex-col justify-between gap-4 border-t-2 border-eva-text/[0.22] px-4 py-8 sm:border-l-2 sm:border-t-0 sm:px-8"
        >
          <div className="flex aspect-square w-full items-center justify-center bg-white p-6">
            <img
              src={contactInfo?.whatsappQr || "/images/contact/wpp.jpeg"}
              alt="Código QR de WhatsApp"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <div className="text-xs uppercase tracking-wide text-eva-neutral-500">
                WhatsApp
              </div>
              <div className="text-2xl font-extrabold text-eva-text">
                Escribíme
              </div>
            </div>
            <span className="font-extrabold text-eva-accent">→</span>
          </div>
        </a>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[220px] flex-col justify-between gap-4 border-t-2 border-eva-text/[0.22] px-4 py-8 sm:border-l-2 sm:border-t-0 sm:px-8"
        >
          <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-white p-6">
            <img
              src={contactInfo?.instagramQr || "/images/contact/ig.png"}
              alt="Código QR de Instagram"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="flex items-baseline justify-between gap-3 overflow-hidden">
            <div className="min-w-0">
              <div className="text-xs uppercase tracking-wide text-eva-neutral-500">
                Instagram
              </div>
              <div className="overflow-hidden text-ellipsis text-2xl font-extrabold text-eva-text">
                {instagramHandle}
              </div>
            </div>
            <span className="font-extrabold text-eva-accent">→</span>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Contact;
