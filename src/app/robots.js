import {site,ready} from '../config/site';
export default function robots(){return {rules:{userAgent:'*',allow:'/'},...(ready?{sitemap:new URL('/sitemap.xml',site.url).href}:{})};}
