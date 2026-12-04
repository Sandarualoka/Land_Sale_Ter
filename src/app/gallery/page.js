import {Projects,PageIntro,CTA} from '../../components/shared/Sections';
import {pageMeta} from '../../config/site';
export const metadata=pageMeta('Land Gallery','Explore landscape concepts and inquire about available land in Sri Lanka.','/gallery');
export default function Gallery(){return <><PageIntro label="Explore the possibilities" title="Our land gallery." description="Illustrative landscape concepts. Contact us for verified available properties, prices and locations."/><section className="section wrap"><h2>Explore our concepts</h2><Projects/></section><CTA/></>}
