"use client";
import SiteHeader from "./components/SiteHeader";
import ExperienceSection from "./components/ExperienceSection";


import SelectedProjects from "./components/SelectedProjects";
import HomeServices from "./components/HomeServices";
const Arrow=()=> <span className="menuArrow" aria-hidden="true">→</span>;

export default function Home(){
 return <main>
<SiteHeader />

<div className="shell">
<section className="hero">
 <div className="heroCopy">
  <p className="eyebrow">PEOPLE · IDEAS · A BRIGHTER TOMORROW</p>
  <h1><span>Learn.</span><span>Create.</span><em>Connect.</em></h1>
  <h2>Education, cultural and sports exchange, and creative solutions for a more connected world.</h2>
  <p>Explore languages and interactive learning, discover cultural and sports exchange opportunities, or bring your ideas to life with digital and creative services.</p>
  <a className="cta" href="#services">Discover Kunaris <Arrow/></a>
 </div>
 <div className="heroVisual"><span className="glow"></span><img src="/kunaris-sphere.png" alt="Kunaris sphere"/><i>Ideas for a<br/>brighter tomorrow</i></div>
</section>

<HomeServices locale="en"/>
</div>

<SelectedProjects locale="en"/>
<ExperienceSection locale="en"/>

<section id="about" className="storyFinal">
  <img
    className="storyArtwork"
    src="/our-story-final.png"
    alt="Our Story — Education gives us roots. Creativity gives us wings. 以教育扎根，以创意展翅。 From a deeper world to a brighter tomorrow."
  />
  <span className="storySphereCover" aria-hidden="true">
    <img src="/kunaris-sphere.png" alt="" />
  </span>
</section>

<section className="values shell">
 <div><b>Education</b><span>Build knowledge, open minds</span></div>
 <div><b>Creativity</b><span>Turn ideas into real impact</span></div>
 <div><b>Community</b><span>Connect people, create opportunities</span></div>
 <div><b>A Brighter Tomorrow</b><span>For a more open and inclusive world</span></div>
</section>

<section id="circle" className="circle shell"><div><p className="eyebrow">COMING NEXT</p><h2>Kunaris Circle</h2></div><p>A future space for learning, exclusive content, member benefits and community.</p><span>Coming soon</span></section>

<footer>
 <div className="footerBrand"><img className="footerSphere" src="/kunaris-sphere.png" alt=""/><span><img className="footerWordmark" src="/kunaris-wordmark.png" alt="Kunaris"/><b>Kunaris Education &amp; Media Inc.</b><small>People · Ideas · A Brighter Tomorrow</small></span></div>
 <div className="footerLinks"><a href="/for-you">For You</a><a href="/for-business">For Your Business</a><a href="/projects">Projects &amp; Community</a><a href="/circle">Kunaris Circle</a></div>
 <div className="footerLinks"><a href="/about">About</a><a href="/contact">Contact</a></div>
 <div className="legal"><b>EN⌄</b><small><a href="/privacy">Privacy Policy</a> &nbsp;|&nbsp; <a href="/terms">Terms of Use</a></small><small>© {new Date().getFullYear()} Kunaris Education &amp; Media Inc.</small></div>
</footer>
</main>}
