import { routeMetadata } from "../../../../seo";
import FrenchCourseDetail from "../../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("fr", "/for-you/french/small-group");
export default function Page() { return <FrenchCourseDetail locale="fr" course="small-group"/>; }
