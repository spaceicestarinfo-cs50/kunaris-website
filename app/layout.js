import { seoMetadata } from "./seo";
export const metadata = seoMetadata("en", "", "Learn, Create & Connect | Kunaris Education & Media", "Explore language courses, digital media, websites, apps, branding, business training and creative collaborations with Kunaris Education & Media in Canada.");
import SiteEmailFooter from "./components/SiteEmailFooter";
import "./globals.css";
import { headers } from "next/headers";
export default async function RootLayout({children}) {
  const path = (await headers()).get("x-site-path") || "/";
  const isConnect = path === "/connect" || path === "/connect/";
  const lang = isConnect ? "zh-Hans" : path.startsWith("/fr/") || path === "/fr" ? "fr-CA" : path.startsWith("/zh/") || path === "/zh" ? "zh-Hans" : "en-CA";
  const showFooter = true;
  const locale = lang === "fr-CA" ? "fr" : lang === "zh-Hans" ? "zh" : "en";
  return <html lang={lang}><body className={showFooter ? "kfHasFooter" : undefined}>{children}{showFooter && <SiteEmailFooter locale={locale} path={path}/>}</body></html>;
}
