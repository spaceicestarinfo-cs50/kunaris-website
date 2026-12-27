import {seoMetadata} from "../../../seo";
import WebsiteSamplePage from "../../../components/WebsiteSamplePage";
import {websiteSamples} from "../../../components/websiteSampleData";
export const dynamicParams=false;
export function generateStaticParams(){return websiteSamples.map(s=>({id:s.id}));}
export async function generateMetadata({params}){const {id}=await params;const sample=websiteSamples.find(s=>s.id===id);return seoMetadata("zh","/website-samples/"+id,(sample?.brand ?? "Kunaris")+" – 网站设计示例 | Kunaris","坤瑞制作的虚构网站设计示例，不代表真实商家。",{noindex:true});}
export default async function Page({params}){const {id}=await params;return <WebsiteSamplePage locale="zh" id={id}/>;}
