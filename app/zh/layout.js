import { routeMetadata } from "../seo";
export const metadata = routeMetadata("zh", "");
export default function ZhLayout({ children }) {
  return <div className="zhPage">{children}</div>;
}
