import './site-footer.css';

const copy = {
 en: {address:'Office Address', phone:'Telephone', email:'Email', labels:['Business Services','Language Courses','General Inquiries','Billing & Invoices'], motto:'Education gives us roots. Creativity gives us wings.', nav:['For You','For Your Business','Projects & Community','Kunaris Circle','About','Contact'], privacy:'Privacy Policy', terms:'Terms of Use', language:'Language'},
 fr: {address:'Adresse du bureau', phone:'Téléphone', email:'Courriel', labels:['Services aux entreprises','Cours de langues','Renseignements généraux','Facturation et factures'], motto:'L’éducation nous donne des racines. La créativité nous donne des ailes.', nav:['Pour vous','Pour les entreprises','Projets et communauté','Kunaris Circle','À propos','Contact'], privacy:'Confidentialité', terms:'Conditions d’utilisation', language:'Langue'},
 zh: {address:'办公地址', phone:'联系电话', email:'电子邮箱', labels:['企业服务','语言课程','咨询及其他','账单及发票'], motto:'以教育扎根，以创意展翅。', nav:['个人服务','企业服务','项目与社区','Kunaris Circle','关于我们','联系我们'], privacy:'隐私政策', terms:'使用条款', language:'语言'}
};
const routes=['/for-you','/for-business','/projects','/circle','/about','/contact'];
const emails=['hx.wen@kunaris.ca','courses@kunaris.ca','info@kunaris.ca','accounting@kunaris.ca'];
const map='https://www.google.com/maps/search/?api=1&query=12+avenue+Ben-Martin%2C+Saint-Basile%2C+NB+E7C+1E4%2C+Canada';
function Icon({type}) {return <svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{type==='pin'?<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>:type==='mail'?<><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></>:<path d="M7 3 4 4c-4 3 1 11 5 15s11 5 12 1l-1-3-5-2-2 2c-3-1-5-3-6-6l2-2-2-6Z"/>}</svg>}
export default function SiteEmailFooter({locale='en',path='/'}) {
 const t=copy[locale]||copy.en, prefix=locale==='en'?'':'/'+locale;
 // Switch to localized home rather than guessing whether a deep translated route exists.
 return <footer className="kunarisFooter" lang={locale==='zh'?'zh-Hans':locale}>
  <div className="kfTop">
   <div className="kfBrand"><a href={prefix||'/'}><img src="/kunaris-wordmark.png" alt="Kunaris"/></a>{locale==='zh'&&<strong className="kfChinese">Kunaris · 坤瑞</strong>}<strong>Kunaris Education &amp; Media Inc.</strong><p>{t.motto}</p></div>
   <div className="kfOffice"><div className="kfDetail"><Icon type="pin"/><div><h2>{t.address}</h2><a href={map} target="_blank" rel="noopener noreferrer">Centre Maillet, Bureau 312<br/>12 avenue Ben-Martin<br/>Saint-Basile, NB E7C 1E4, Canada</a></div></div><div className="kfDetail"><Icon type="phone"/><div><h2>{t.phone}</h2><a href="tel:+15065010069">+1 (506) 501-0069</a></div></div></div>
   <div className="kfEmail"><div className="kfDetail"><Icon type="mail"/><h2>{t.email}</h2></div><div className="kfEmailRows">{emails.map((email,i)=><div key={email}><span>{t.labels[i]}:</span><a href={'mailto:'+email}>{email}</a></div>)}</div></div>
  </div>
  <div className="kfWave" aria-hidden="true"/>
  <div className="kfBottom"><div className="kfNav" role="navigation" aria-label={locale==='zh'?'页脚导航':locale==='fr'?'Navigation de pied de page':'Footer navigation'}>{routes.map((route,i)=><a key={route} href={prefix+route}>{t.nav[i]}</a>)}</div><div className="kfMeta"><div className="kfLanguages" aria-label={t.language}>{[['en','EN','/'],['fr','FR','/fr'],['zh','中文','/zh']].map(([code,label,home])=><a key={code} href={home} aria-current={code===locale?'true':undefined}>{label}</a>)}</div><div className="kfLegal"><a href={prefix+'/privacy'}>{t.privacy}</a><span>·</span><a href={prefix+'/terms'}>{t.terms}</a></div><small>© {new Date().getFullYear()} Kunaris Education &amp; Media Inc.</small></div></div>
 </footer>;
}
