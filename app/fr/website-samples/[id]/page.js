import WebsiteSamplePage from "../../../components/WebsiteSamplePage";
import {websiteSamples} from "../../../components/websiteSampleData";
export const dynamicParams=false;
export function generateStaticParams(){return websiteSamples.map(s=>({id:s.id}));}
export const metadata={robots:{index:false,follow:true}};
export default async function Page({params}){const {id}=await params;return <WebsiteSamplePage locale="fr" id={id}/>;}
