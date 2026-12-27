import { routeMetadata } from "../../../../seo";
import FrenchCourseDetail from "../../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("fr", "/for-you/french/b1-pathway");
export default function Page() { return <FrenchCourseDetail locale="fr" course="b1-pathway"/>; }
