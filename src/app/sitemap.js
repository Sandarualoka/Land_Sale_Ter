import {site,links,ready} from '../config/site';
export default function sitemap(){return ready?links.map(([,path])=>({url:new URL(path,site.url).href})):[];}
