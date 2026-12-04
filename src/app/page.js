import HomeMotion from '../components/home/HomeMotion';
import Hero from '../components/home/Hero';
import Vision from '../components/home/Vision';
import ProjectShowcase from '../components/home/ProjectShowcase';
import {Services,CTA} from '../components/shared/Sections';
import {site,ready,pageMeta} from '../config/site';
export const metadata=pageMeta('Land for Sale in Sri Lanka','Explore residential and investment land opportunities, property guidance and site visits in Sri Lanka.','/');
export default function Home(){const schema={'@context':'https://schema.org','@type':'Organization',name:site.name,url:site.url,...(site.email?{email:site.email}:{}),...(site.phone?{telephone:site.phone}:{})};return <>{ready&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>}<HomeMotion><Hero/><Vision/><ProjectShowcase/><section className="section wrap home-services"><div className="section-heading" data-reveal><div><span className="eyebrow">04 / Here to guide you</span><h2>From dream<br/>to <em>destination.</em></h2></div><p>Thoughtful support for every step of your land buying journey.</p></div><Services/></section><CTA/></HomeMotion></>}
