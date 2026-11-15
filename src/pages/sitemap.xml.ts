import sitemap from "@/app/sitemap";
import { sitemapResponse } from "@/lib/compat/routes";

export const GET = () => sitemapResponse(sitemap());
