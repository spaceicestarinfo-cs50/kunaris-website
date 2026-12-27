import {seoMetadata} from "../../../seo";
import WebsiteSamplePage from "../../../components/WebsiteSamplePage";
import {websiteSamples} from "../../../components/websiteSampleData";
export const dynamicParams=false;
export function generateStaticParams(){return websiteSamples.map(s=>({id:s.id}));}
export async function generateMetadata({params}){const {id}=await params;const sample=websiteSamples.find(s=>s.id===id);return seoMetadata("fr","/website-samples/"+id,(sample?.brand ?? "Kunaris")+" – Concept de site Web | Kunaris","Exemple fictif de site Web conçu par Kunaris; il ne s’agit pas d’une entreprise réelle.",{noindex:true});}
export default async function Page({params}){const {id}=await params;return <WebsiteSamplePage locale="fr" id={id}/>;}
