import NewsSection from "./index";
import { client } from "@/sanity/lib/client";
import { PUBLISHED_NEWS_QUERY } from "@/sanity/lib/queries";
import { NewsItem } from "@/sanity/lib/types";

const NewsWrapper = async () => {
  const newsItems: NewsItem[] = await client.fetch(
    PUBLISHED_NEWS_QUERY,
    {},
    { next: { revalidate: 60 } }
  );

  return <NewsSection newsItems={newsItems} />;
};

export default NewsWrapper;
