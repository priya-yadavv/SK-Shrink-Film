import type {Metadata} from 'next';
import Link from 'next/link';
import {Brush, PackageOpen, Cylinder, PaintbrushVertical, ArrowRight, MessageCircle} from 'lucide-react';
import {Crumb,CTA} from '../components';
import PhotoImage from '../photo-image';
import MoreProductsCarousel from './more-products-carousel';

export const metadata:Metadata={title:'PVC Shrink Sleeves & Film Products',description:'Explore SK Shrink Film PVC heat-shrink sleeves, PVC heat-shrink film, and PVC sleeves for floor wiper rods and mop sticks. Request product details or a quote.',...(process.env.NEXT_PUBLIC_SITE_URL?{alternates:{canonical:'/products'}}:{})};

type Product={name:string;image:string;alt:string;objectPosition:string;description:string;applications:string[];fit?:'contain'};
const products:Product[]=[
 {name:'PVC Heat Shrink Sleeves',image:'/images/pvc-heat-shrink-sleeves.jpg',alt:'White PVC heat-shrink sleeve rolls arranged in rows at the SK Shrink Film manufacturing facility',objectPosition:'58% 64%',description:'SK Shrink Film offers PVC heat-shrink sleeves designed for packaging applications. These sleeves shrink around compatible products when heat is applied, providing a neat and close-fitting finish. They are suitable for businesses looking for practical shrink-sleeve packaging solutions.',applications:['Bottle and container packaging for suitable products']},
 {name:'PVC Heat Shrink Film',image:'/images/pvc-heat-shrink-film.jpg',alt:'Close-up of PVC sleeve rolls in multiple colours supplied by SK Shrink Film',objectPosition:'center',description:'Our PVC heat-shrink film is designed for wrapping and packaging suitable products. When heat is applied, the film shrinks to fit the shape of the product, helping create a clean and compact packaging finish. Contact us to discuss your packaging requirements.',applications:['General packaging applications for suitable products']},
 {name:'PVC Sleeves for Floor Wiper Rods and Mop Sticks',image:'/images/pvc-cleaning-tool-sleeves.jpg',alt:'PVC sleeve rolls arranged horizontally in several colours',objectPosition:'center',description:'SK Shrink Film provides PVC sleeves for applications involving floor wiper rods and mop sticks. These sleeves serve as an outer covering for cleaning-tool handles, helping provide a neat and finished appearance. Contact our team for product details and availability.',applications:['Floor wiper rods','Mop sticks and cleaning-tool handles']},
 {name:'PVC Capacitor Sleeves',image:'/images/pvc-capacitor-sleeves-branded.webp',alt:'SK Shrink Film branded sleeves applied to capacitors',objectPosition:'center',fit:'contain',description:'Branded PVC sleeves for capacitor applications. Contact our team for product details and availability.',applications:['Capacitor sleeve applications']},
];

const productMessage=(name:string)=>`Hello SK Shrink Film, I am interested in ${name}. Please share the product details and quotation.`;

export default function Products(){return <main id="main">
 <section className="page-hero"><div className="wrap"><Crumb title="Products"/><h1>PVC sleeves and shrink film for business packaging.</h1><p className="lead">Explore our product categories and contact our team for current details, availability, and a quote for your application.</p></div></section>
 <section className="section catalogue-section"><div className="wrap">
  {products.map(product=><article className="catalogue-item" key={product.name} id={`product-${product.name.toLowerCase().replaceAll(' ','-')}`}>
   <figure className="catalogue-media"><div className="catalogue-main-image"><PhotoImage className="catalogue-photo-frame" imageClassName={`catalogue-photo${product.fit==='contain'?' catalogue-photo-contain':''}`} src={product.image} alt={product.alt} sizes="(max-width: 740px) 100vw, 48vw" objectPosition={product.objectPosition}/></div></figure>
   <div className="catalogue-copy"><h2>{product.name}</h2><p className="catalogue-description">{product.description}</p><div className="catalogue-applications"><h3>Applications</h3><ul>{product.applications.map(application=><li key={application}>{application}</li>)}</ul></div><div className="catalogue-actions"><Link className="btn" href={`/contact?product=${encodeURIComponent(product.name)}`}>Request a Quote <ArrowRight size={16}/></Link><a className="btn btn-whatsapp" href={`https://wa.me/917374000034?text=${encodeURIComponent(productMessage(product.name))}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Enquiry</a></div></div>
  </article>)}
 </div></section>
 <section className="section more-products-section"><div className="wrap"><div className="section-head"><h2>More Products</h2></div><MoreProductsCarousel/></div></section>
 <section className="section section-soft applications-section"><div className="wrap"><div className="section-head"><div className="eyebrow">Where our products may be used</div><h2>Packaging and cleaning-tool applications</h2><p className="lead">Discuss your product and intended application with our team to confirm the right option.</p></div><div className="application-grid">
  <article className="application-detail"><div className="application-icon"><Cylinder size={23} strokeWidth={1.7}/></div><h3>Bottles and Containers</h3><p>Suitable PVC shrink sleeves for bottle and container packaging.</p></article>
  <article className="application-detail"><div className="application-icon"><PackageOpen size={23} strokeWidth={1.7}/></div><h3>General Packaging</h3><p>Suitable PVC heat-shrink film for wrapping and packaging applications.</p></article>
  <article className="application-detail"><div className="application-icon"><PaintbrushVertical size={23} strokeWidth={1.7}/></div><h3>Floor Wiper Rods</h3><p>PVC sleeves for floor wiper rod applications.</p></article>
  <article className="application-detail"><div className="application-icon"><Brush size={23} strokeWidth={1.7}/></div><h3>Mop Sticks and Handles</h3><p>PVC sleeves for mop sticks and other cleaning-tool handles.</p></article>
 </div></div></section>
 <CTA title="Need details for your product application?"/>
 </main>}
