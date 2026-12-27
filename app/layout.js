import { routeMetadata, organizationSchema } from "./seo";
export const metadata = routeMetadata("en", "");
import SiteEmailFooter from "./components/SiteEmailFooter";
import "./globals.css";
import { headers } from "next/headers";
export default async function RootLayout({children}) {
  const path = (await headers()).get("x-site-path") || "/";
  const isConnect = path === "/connect" || path === "/connect/";
  const lang = isConnect ? "zh-Hans" : path.startsWith("/fr/") || path === "/fr" ? "fr-CA" : path.startsWith("/zh/") || path === "/zh" ? "zh-Hans" : "en-CA";
  const showFooter = true;
  const locale = lang === "fr-CA" ? "fr" : lang === "zh-Hans" ? "zh" : "en";
  const isHome = ["/", "/fr", "/fr/", "/zh", "/zh/"].includes(path);
  return <html lang={lang}><body className={showFooter ? "kfHasFooter" : undefined}>{isHome && <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c")}}/>}{children}{showFooter && <SiteEmailFooter locale={locale} path={path}/>}</body></html>;
}
