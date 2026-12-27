import { routeMetadata } from "../../../../seo";
import FrenchCourseDetail from "../../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("zh", "/for-you/french/exam-preparation");
export default function Page() { return <FrenchCourseDetail locale="zh" course="exam-preparation"/>; }
