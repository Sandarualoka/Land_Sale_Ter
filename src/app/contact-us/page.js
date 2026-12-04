import {PageIntro} from '../../components/shared/Sections';
import Inquiry from '../../components/forms/Inquiry';
import {site,pageMeta} from '../../config/site';
export const metadata=pageMeta('Contact Us','Contact Verdant Lands to discuss land requirements and site visits in Sri Lanka.','/contact-us');
export default function Contact(){return <><PageIntro label="Start a conversation" title="Let's find your place." description="Tell us about your ideal location, budget and plans."/><section className="section wrap contact-grid"><div><h2>Get in touch.</h2><p>Share your requirements and preferred way to be contacted.</p><p>{site.location}</p>{site.email&&<p><a href={'mailto:'+site.email}>{site.email}</a></p>}{site.phone&&<p><a href={'tel:'+site.phone}>{site.phone}</a></p>}</div><Inquiry email={site.email} whatsapp={site.whatsapp}/></section></>}
