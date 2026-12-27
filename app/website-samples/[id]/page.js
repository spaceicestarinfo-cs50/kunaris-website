import {seoMetadata} from "../../seo";
import WebsiteSamplePage from "../../components/WebsiteSamplePage";
import {websiteSamples} from "../../components/websiteSampleData";
export const dynamicParams=false;
export function generateStaticParams(){return websiteSamples.map(s=>({id:s.id}));}
export async function generateMetadata({params}){const {id}=await params;const sample=websiteSamples.find(s=>s.id===id);return seoMetadata("en","/website-samples/"+id,(sample?.brand ?? "Kunaris")+" – Website design concept | Kunaris","A fictional website design preview by Kunaris; not a real business.",{noindex:true});}
export default async function Page({params}){const {id}=await params;return <WebsiteSamplePage locale="en" id={id}/>;}
