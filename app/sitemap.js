import { languages, localizedUrl, languageAlternates } from "./seo";
import { routes, smallBusinessIds } from "./seo-routes";

export default function sitemap() {
  // Only published, indexable pages; exclude unfinished membership pages,
  // the application form and fictional website design previews.
  const paths = [
    ...Object.keys(routes).filter((slug) => !routes[slug].noindex),
    ...smallBusinessIds.map((id) => "/for-you/small-business/" + id),
  ];
  return paths.flatMap((slug) => Object.keys(languages).map((locale) => ({
    url: localizedUrl(locale, slug),
    alternates: { languages: languageAlternates(slug) },
  })));
}
