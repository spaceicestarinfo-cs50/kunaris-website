"use client";
import {useState,useRef} from "react";
const fields=["传统音乐及乐器","舞蹈及表演艺术","书法及绘画","非物质文化遗产","民间艺术及传统手工艺","乒乓球","中华武术","太极拳及传统养生","其他体育项目","其他"];
const interests=["海外演出","短期教学及大师班","文化艺术展览","国际体育交流","社区推广活动","线上教学及交流","长期项目合作","其他"];
function Tags({title,options,name}){
 const [selected,setSelected]=useState([]);
 return <fieldset className="knTags"><legend>{title} *</legend><small>可多选</small><div>{options.map(v=><label key={v}><input type="checkbox" name={name} value={v} checked={selected.includes(v)} onChange={e=>setSelected(old=>e.target.checked?[...old,v]:old.filter(x=>x!==v))}/><span>{v}</span></label>)}</div>{selected.includes("其他")&&<label className="knField">请注明<input name={name+"Other"} maxLength={120} required/></label>}</fieldset>
}
function Field({label,name,type="text",required=false,maxLength=160}){return <label className="knField">{label}{required?" *":"（选填）"}<input name={name} type={type} required={required} maxLength={maxLength} autoComplete="off"/></label>}
export default function NetworkForm(){
 const [country,setCountry]=useState("");
 const [status,setStatus]=useState("idle");
 const busy=useRef(false);
 async function submit(e){
  e.preventDefault(); if(busy.current)return;
  const data=new FormData(e.currentTarget);
  if(!data.getAll("fields").length||!data.getAll("interests").length){setStatus("missing");return;}
  if(!String(data.get("name")||"").trim()||!String(data.get("city")||"").trim()){setStatus("missing");return;}
  if(data.get("_honey"))return;
  const labels={name:"姓名",country:"国家／地区",countryOther:"其他国家／地区",city:"城市",organization:"机构",role:"专业身份",fields:"专业领域",fieldsOther:"其他专业",bio:"简介及成就",interests:"合作意向",interestsOther:"其他合作",portfolio:"作品链接",email:"电子邮箱",wechat:"微信",phone:"电话",contactPreference:"优先联系方式"};
  const payload=new FormData();
  for(const [key,label] of Object.entries(labels)){const value=data.getAll(key).map(v=>String(v).trim()).filter(Boolean).join("、");if(value)payload.set(label,value);}
  payload.set("隐私同意","已同意专业联系用途及第三方表单处理");
  payload.set("_subject","[Kunaris Professional Network] 新人才合作登记");payload.set("_template","table");payload.set("_captcha","false");payload.set("_honey","");
  busy.current=true;setStatus("sending");
  try{const response=await fetch("https://formsubmit.co/ajax/info@kunaris.ca",{method:"POST",body:payload,headers:{Accept:"application/json"}});const result=await response.json();if(!response.ok||!(result.success===true||result.success==="true"))throw Error("submission failed");setStatus("sent");}catch{setStatus("error");}finally{busy.current=false;}
 }
 if(status==="sent")return <section className="knForm knSuccess" role="status"><h2>感谢您与 Kunaris 建立联系！</h2><p>我们已收到您的登记提交，期待未来有机会与您交流合作。</p><a href="/zh/circle">返回 Kunaris Circle</a></section>;

 return <form className="knForm" onSubmit={submit} autoComplete="off">
 <div hidden aria-hidden="true"><input name="_honey" tabIndex={-1} autoComplete="off"/></div><fieldset className="knAll" disabled={status==="sending"}>
 <section><h2><span>01</span> 基本信息</h2><div className="knGrid"><Field label="姓名" name="name" required/><label className="knField">所在国家／地区 *<select required value={country} onChange={e=>setCountry(e.target.value)} name="country"><option value="">请选择</option>{["中国大陆","中国香港","中国澳门","中国台湾","加拿大","美国","其他国家／地区"].map(v=><option key={v}>{v}</option>)}</select></label>{country==="其他国家／地区"&&<Field label="请注明国家／地区" name="countryOther" required/>}<Field label="所在城市" name="city" required/><Field label="工作单位／所属机构" name="organization"/></div><label className="knField">专业身份（选填）<select name="role"><option value="">请选择</option>{["艺术家","教练员","运动员","教师","非遗传承人","机构代表","其他"].map(v=><option key={v}>{v}</option>)}</select></label></section>
 <section><h2><span>02</span> 专业背景与合作意向</h2><Tags title="专业领域" options={fields} name="fields"/><label className="knField">个人简介及专业成就（选填）<textarea name="bio" rows={4} maxLength={2000} placeholder="简单介绍您的专业背景、经历及代表性成就"/></label><Tags title="感兴趣的合作方式" options={interests} name="interests"/><Field label="个人主页／作品／视频链接" name="portfolio" type="url" maxLength={1000}/></section>
 <section><h2><span>03</span> 联系方式</h2><div className="knGrid"><Field label="电子邮箱" name="email" type="email" required maxLength={254}/><Field label="微信号" name="wechat"/><Field label="联系电话" name="phone" type="tel"/><label className="knField">优先联系方式（选填）<select name="contactPreference"><option value="">请选择</option><option>电子邮箱</option><option>微信</option><option>电话</option></select></label></div></section>
 <label className="knConsent"><input type="checkbox" required name="consent"/><span>我已阅读<a href="/zh/privacy" target="_blank" rel="noopener noreferrer">《隐私政策》</a>，并同意 Kunaris 为建立专业联系及探索潜在合作机会保存和使用我的登记信息。资料将通过 FormSubmit 第三方服务传送至 Kunaris 企业邮箱，可能在加拿大境外处理；请勿填写身份证件号码等敏感资料。</span></label>
 <p className="knDisclaimer">本表单仅用于建立专业联系及探索潜在合作机会。提交信息不代表正式邀请、聘用或合作承诺。您可通过 <a href="mailto:info@kunaris.ca">info@kunaris.ca</a> 申请查阅、更正或删除资料。</p>
 </fieldset>{status==="missing"&&<p role="alert">请填写姓名、城市，并至少选择一项专业领域及合作意向。</p>}{status==="error"&&<p role="alert">暂时无法确认提交成功，请稍后重试或联系 info@kunaris.ca。</p>}<button className="knSubmit" type="submit" disabled={status==="sending"}>{status==="sending"?"正在提交…":"建立联系"}</button>
 </form>
}
