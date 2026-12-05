import type {MetadataRoute} from 'next';
const paths=['','/about','/products','/manufacturing','/contact','/privacy-policy'];
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL;if(!base)return [];return paths.map(path=>({url:`${base}${path}`,lastModified:new Date(),changeFrequency:path===''?'weekly':'monthly',priority:path===''?1:.7}))}
