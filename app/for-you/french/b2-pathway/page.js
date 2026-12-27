import { routeMetadata } from "../../../seo";
import FrenchCourseDetail from "../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("en", "/for-you/french/b2-pathway");
export default function Page() { return <FrenchCourseDetail locale="en" course="b2-pathway"/>; }
