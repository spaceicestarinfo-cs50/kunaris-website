"use client";
import SiteHeader from "../components/SiteHeader";
import ExperienceSection from "../components/ExperienceSection";
import SelectedProjects from "../components/SelectedProjects";
import HomeServices from "../components/HomeServices";
const Arrow=()=> <span className="menuArrow" aria-hidden="true">→</span>;
export default function Home(){return <main><SiteHeader locale="zh"/>
<div className="shell"><section className="hero zhHero"><div className="heroCopy"><p className="eyebrow zhMotto">以人为本 · 以创意为翼 · 向美好而行</p><h1 className="zhHeroTitle"><span data-text="启于学">启于学</span><span data-text="成于创">成于创</span><em data-text="连于心">连于心</em></h1><h2>以教育、文化体育交流与创意，连接更广阔的世界。</h2><p>探索语言与互动学习，了解国际文化艺术及体育交流，并通过数字技术与创意服务实现更多可能。</p><a className="cta" href="#services">探索 Kunaris <Arrow/></a></div><div className="heroVisual"><span className="glow"></span><img src="/kunaris-sphere.png" alt="Kunaris"/><i>Ideas for a<br/>brighter tomorrow</i></div></section>
<HomeServices locale="zh"/></div>
<SelectedProjects locale="zh"/>
<ExperienceSection locale="zh"/>
<section className="homeCollab"><div className="shell homeCollabInner"><div><p className="eyebrow">合作共创 · COLLABORATE WITH KUNARIS</p><h2>好故事，值得被更多人看见。</h2><p>我们正在寻找有故事的本地企业、社区组织、教育机构及文旅伙伴，共同探索人物采访、本地故事、文化与目的地内容的拍摄与创作。</p><a href="/zh/projects#collaborate">了解合作方式 →</a></div><aside><span>人物</span><i>·</i><span>地方</span><i>·</i><span>文化</span><i>·</i><span>故事</span><small>PEOPLE · PLACES · CULTURE · STORIES</small></aside></div></section>
<section className="storyFinal"><img className="storyArtwork" src="/our-story-final.png" alt="以教育扎根，以创意展翅"/><span className="storySphereCover" aria-hidden="true"><img src="/kunaris-sphere.png" alt=""/></span></section>
<section className="zhHomePhilosophy shell" aria-label="品牌理念">
  <p className="zhPhilosophyName"><span>KUNARIS · 坤瑞</span></p>
  <p className="zhPhilosophyMotto">以坤立基，以瑞启程，以翼致远。</p>
  <p className="zhPhilosophyValues"><span>厚德载物</span><span className="zhPhilosophyDot">·</span><span>连接世界</span><span className="zhPhilosophyDot">·</span><span>共创未来</span></p>
</section>
<section className="values shell"><div><b>教育</b><span>积累知识，也拓宽眼界</span></div><div><b>创意</b><span>让想法落地，让表达发生</span></div><div><b>连接</b><span>让人与人、人与机会彼此靠近</span></div><div><b>向美好而行</b><span>走向更开放、更包容的未来</span></div></section>
<section className="circle shell"><div><p className="eyebrow">即将推出</p><h2>Kunaris Circle</h2></div><p>未来汇集学习内容、会员权益、专属内容与社区互动的空间。</p><span>Coming soon</span></section>
<footer><div className="footerBrand"><img className="footerSphere" src="/kunaris-sphere.png" alt=""/><span><img className="footerWordmark" src="/kunaris-wordmark.png" alt="Kunaris"/><b>Kunaris Education &amp; Media Inc.</b><small>People · Ideas · A Brighter Tomorrow</small></span></div><div className="footerLinks"><a href="/zh/for-you">个人服务</a><a href="/zh/for-business">企业服务</a><a href="/zh/projects">项目与社区</a><a href="/zh/circle">Kunaris Circle</a></div><div className="footerLinks"><a href="/zh/about">关于我们</a><a href="/zh/contact">联系我们</a></div><div className="legal"><b>中文⌄</b><small><a href="/zh/privacy">隐私政策</a> &nbsp;|&nbsp; <a href="/zh/terms">使用条款</a></small><small>© {new Date().getFullYear()} Kunaris Education &amp; Media Inc.</small></div></footer></main>}
