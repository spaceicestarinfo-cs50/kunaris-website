import { routeMetadata } from "../../../../seo";
import FrenchCourseDetail from "../../../../components/FrenchCourseDetail";
export const metadata = routeMetadata("zh", "/for-you/french/small-group");
export default function Page() { return <FrenchCourseDetail locale="zh" course="small-group"/>; }
