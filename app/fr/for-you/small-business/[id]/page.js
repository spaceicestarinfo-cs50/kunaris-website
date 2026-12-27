import {smallBusinessIds} from "../../../../seo-routes";
import {notFound} from "next/navigation";
import BusinessCategoryPage from "../../../../components/BusinessCategoryPage";
import {content} from "../../../../components/SmallBusinessPage";
import {seoMetadata} from "../../../../seo";
export function generateStaticParams(){return smallBusinessIds.map(id=>({id}))}
export async function generateMetadata({params}){const {id}=await params;if(!smallBusinessIds.includes(id))notFound();const item=content["fr"].examples[Number(id)-1];return item?seoMetadata("fr","/for-you/small-business/"+id,item[0]+" | Kunaris",item[1]):{}}
export default async function Page({params}){const {id}=await params;if(!smallBusinessIds.includes(id))notFound();return <BusinessCategoryPage locale="fr" id={id}/>;}
