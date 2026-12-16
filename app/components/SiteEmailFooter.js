"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const COPY = {
  en: [
    ["Business Services", "sales@kunaris.ca"],
    ["Language Courses", "courses@kunaris.ca"],
    ["Inquiries & Other", "info@kunaris.ca"],
  ],
  fr: [
    ["Services aux entreprises", "sales@kunaris.ca"],
    ["Cours de langues", "courses@kunaris.ca"],
    ["Renseignements et autres demandes", "info@kunaris.ca"],
  ],
  zh: [
    ["企业服务", "sales@kunaris.ca"],
    ["语言课程", "courses@kunaris.ca"],
    ["咨询及其他", "info@kunaris.ca"],
  ],
};

const OFFICE = {en:["Telephone","Office Address"],fr:["Téléphone","Adresse du bureau"],zh:["联系电话","办公地址"]};
export default function SiteEmailFooter(){
  const [target, setTarget] = useState(null);
  const [locale, setLocale] = useState("en");

  useEffect(() => {
    const parts = window.location.pathname.split("/").filter(Boolean);
    setLocale(parts[0] === "fr" ? "fr" : parts[0] === "zh" ? "zh" : "en");

    const brand = document.querySelector(".footerBrand");
    if (!brand) return;
    const textColumn = brand.querySelector(":scope > span, :scope > div") || brand;
    setTarget(textColumn);
  }, []);

  if (!target) return null;

  return createPortal(
    <div className="footerContactList" aria-label="Kunaris contact emails">
      {COPY[locale].map(([label, email]) => (
        <div className="footerContactRow" key={email}>
          <span>{label}</span>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      ))}
      <div style={{gridColumn:"1 / -1",whiteSpace:"normal",fontSize:12,lineHeight:1.65,marginTop:8,maxWidth:420}}>
        <div>{OFFICE[locale][0]}: <a href="tel:+15065010069">+1 (506) 501-0069</a></div>
        <div>{OFFICE[locale][1]}: <a href="https://www.google.com/maps/search/?api=1&query=12+avenue+Ben-Martin%2C+Saint-Basile%2C+NB+E7C+1E4%2C+Canada" target="_blank" rel="noopener noreferrer">Centre Maillet, Bureau 312, 12 avenue Ben-Martin, Saint-Basile, NB E7C 1E4, Canada</a></div>
      </div>
    </div>,
    target
  );
}
