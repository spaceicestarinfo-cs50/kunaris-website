export const runtime = "nodejs";
const labels={name:"姓名",country:"国家／地区",countryOther:"其他国家／地区",city:"城市",organization:"机构",role:"专业身份",fields:"专业领域",fieldsOther:"其他专业",bio:"简介及成就",interests:"合作意向",interestsOther:"其他合作",portfolio:"作品链接",email:"电子邮箱",wechat:"微信",phone:"电话",contactPreference:"优先联系方式"};
const limits={bio:2000,portfolio:1000,email:254,fields:500,interests:500};
const recent=new Map();
const reply=(status,success=false)=>Response.json({success},{status});
export async function POST(req){
 try{
  if(req.headers.get("origin")!==new URL(req.url).origin)return reply(403);
  const len=Number(req.headers.get("content-length"));if(!len||len>24000)return reply(413);
  const data=await req.formData();
  if(data.get("_honey"))return reply(400);
  const values={};for(const key of Object.keys(labels)){const parts=data.getAll(key);if(parts.some(v=>typeof v!=="string"))return reply(400);const value=parts.map(v=>v.trim()).filter(Boolean).join("、");if(value.length>(limits[key]||160))return reply(400);values[key]=value;}
  if(!["name","country","city","fields","interests","email"].every(k=>values[k])||data.get("consent")!=="on"||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))return reply(400);
  if((values.country==="其他国家／地区"&&!values.countryOther)||(data.getAll("fields").includes("其他")&&!values.fieldsOther)||(data.getAll("interests").includes("其他")&&!values.interestsOther))return reply(400);
  const now=Date.now();for(const [k,v] of recent)if(now-v.start>600000)recent.delete(k);
  const ip=req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||"unknown";const entry=recent.get(ip)||{start:now,count:0};if(entry.count>=5||recent.size>=10000)return reply(429);entry.count++;recent.set(ip,entry);
  if(!process.env.RESEND_API_KEY)return reply(503);
  const text=Object.entries(labels).map(([k,l])=>`${l}：${values[k]||"未填写"}`).join("\n")+"\n隐私同意：已同意专业联系用途及第三方邮件处理";
  const result=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:"Kunaris Network <network@kunaris.ca>",to:["info@kunaris.ca"],subject:"[Kunaris Professional Network] 新人才合作登记",reply_to:values.email,text}),signal:AbortSignal.timeout(12000)});
  if(!result.ok)return reply(502);const sent=await result.json();return sent.id?reply(200,true):reply(502);
 }catch{return reply(500);}
}
