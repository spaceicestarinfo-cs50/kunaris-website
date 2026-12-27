import { routeMetadata } from "../../../seo";
import FrenchCourseDetail from "../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("en", "/for-you/french/small-group");
export default function Page() { return <FrenchCourseDetail locale="en" course="small-group"/>; }
