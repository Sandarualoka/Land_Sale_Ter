import {Services,PageIntro,CTA} from '../../components/shared/Sections';
import {pageMeta} from '../../config/site';
export const metadata=pageMeta('Land Sales & Property Services','Explore land sales guidance, site visits and purchase support in Sri Lanka.','/our-services');
export default function Page(){return <><PageIntro label="How we can help" title="A clearer path to ownership." description="Explore our approach to finding land and making informed property decisions."/><section className="section wrap"><h2>Our property services</h2><Services/></section><CTA/></>}
