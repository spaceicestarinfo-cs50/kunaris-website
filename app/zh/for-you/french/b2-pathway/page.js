import { routeMetadata } from "../../../../seo";
import FrenchCourseDetail from "../../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("zh", "/for-you/french/b2-pathway");
export default function Page() { return <FrenchCourseDetail locale="zh" course="b2-pathway"/>; }
