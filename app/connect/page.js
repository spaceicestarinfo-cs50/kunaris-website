import NetworkForm from "./NetworkForm";
import "./network.css";
export const metadata = {
 title: "加入我们的合作网络 | Kunaris 坤瑞",
 description: "中加文化、艺术与体育专业合作网络",
 alternates: { canonical: "https://kunaris.ca/connect" },
 robots: { index: false, follow: false }
};
export default function Page(){
 return <main className="knNetwork" lang="zh-Hans">
 <header className="knNetworkBrand"><a href="/zh"><img src="/kunaris-sphere.png" alt=""/><img src="/kunaris-wordmark.png" alt="Kunaris"/></a><a href="/zh/circle">返回 Kunaris Circle</a></header>
 <section className="knNetworkIntro"><p className="knEyebrow">Kunaris · 坤瑞</p><h1>加入我们的合作网络</h1><h2>跨越山海，以文会友，以体育为媒。</h2><p>Kunaris 致力于推动中加文化、艺术与体育交流。我们期待结识来自不同领域的专业人士，共同探索海外演出、教学、文化展示及社区活动的合作机会。</p><p>欢迎留下您的信息，让未来的合作从一次相识开始。</p></section>
 <NetworkForm/>
 <footer className="knNetworkFoot"><strong>Kunaris Education &amp; Media Inc.</strong><div>联系电话 / Telephone：<a href="tel:+15065010069">+1 (506) 501-0069</a></div><div>办公地址 / Office Address：<a href="https://www.google.com/maps/search/?api=1&query=12+avenue+Ben-Martin%2C+Saint-Basile%2C+NB+E7C+1E4%2C+Canada" target="_blank" rel="noopener noreferrer">Centre Maillet, Bureau 312, 12 avenue Ben-Martin, Saint-Basile, NB E7C 1E4, Canada</a></div><div>电子邮箱 / Email：<a href="mailto:info@kunaris.ca">info@kunaris.ca</a></div></footer>
 </main>
}
