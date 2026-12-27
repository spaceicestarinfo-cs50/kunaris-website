import { routeMetadata } from "../../../../seo";
import FrenchCourseDetail from "../../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("fr", "/for-you/french/exam-preparation");
export default function Page() { return <FrenchCourseDetail locale="fr" course="exam-preparation"/>; }
