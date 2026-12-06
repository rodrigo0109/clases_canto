import VideosSection from "./index";
import { client } from "@/sanity/lib/client";
import { ACTIVE_VIDEOS_QUERY, VIDEOS_SECTION_QUERY } from "@/sanity/lib/queries";
import { Video, VideosSectionSettings } from "@/sanity/lib/types";

const VideosWrapper = async () => {
  const [videos, settings]: [Video[], VideosSectionSettings | null] =
    await Promise.all([
      client.fetch(ACTIVE_VIDEOS_QUERY, {}, { next: { revalidate: 60 } }),
      client.fetch(VIDEOS_SECTION_QUERY, {}, { next: { revalidate: 60 } }),
    ]);

  return (
    <VideosSection
      videos={videos}
      eyebrow={settings?.eyebrow}
      heading={settings?.heading}
    />
  );
};

export default VideosWrapper;
