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
 <section className="knNetworkIntro"><p className="knEyebrow">KUNARIS CIRCLE · 坤瑞</p><h1>加入我们的合作网络</h1><h2>跨越山海，以文会友，以体育为媒。</h2><p>Kunaris 致力于推动中加文化、艺术与体育交流。我们期待结识来自不同领域的专业人士，共同探索海外演出、教学、文化展示及社区活动的合作机会。</p><p>欢迎留下您的信息，让未来的合作从一次相识开始。</p></section>
 <NetworkForm/>
 <footer className="knNetworkFoot">Kunaris Education &amp; Media Inc. · <a href="mailto:info@kunaris.ca">info@kunaris.ca</a></footer>
 </main>
}
