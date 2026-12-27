import { routeMetadata } from "../../../seo";
import FrenchCourseDetail from "../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("en", "/for-you/french/exam-preparation");
export default function Page() { return <FrenchCourseDetail locale="en" course="exam-preparation"/>; }
