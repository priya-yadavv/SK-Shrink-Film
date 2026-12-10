import type {Metadata} from 'next';
import Link from 'next/link';
import {Brush, PaintbrushVertical, ArrowRight, MessageCircle} from 'lucide-react';
import {Crumb,CTA} from '../components';
import PhotoImage from '../photo-image';
import MoreProductsCarousel from './more-products-carousel';

export const metadata:Metadata={title:'PVC Shrink Sleeves & Film Products',description:'Explore SK Shrink Film PVC heat-shrink sleeves, PVC heat-shrink film, and PVC sleeves for floor wiper rods and mop sticks. Request product details or a quote.',...(process.env.NEXT_PUBLIC_SITE_URL?{alternates:{canonical:'/products'}}:{})};

type Product={name:string;image:string;alt:string;objectPosition:string;description:string;fit?:'contain'};
const products:Product[]=[
 {name:'PVC Wiper Rod Sleeve',image:'/images/new-products/pvc-wiper-rod-sleeve.jpeg',alt:'PVC sleeve roll shown with a wiper rod',objectPosition:'center',fit:'contain',description:'PVC sleeve material for wiper rod applications. Share your rod dimensions with our team to discuss a suitable specification.'},
 {name:'Floor Wiper Rod Sleeve',image:'/images/new-products/floor-wiper-rod-sleeve.jpeg',alt:'Assorted PVC sleeves arranged upright for floor wiper rod applications',objectPosition:'center',description:'A PVC sleeve option for floor wiper rods. Contact us to discuss sizes and colors for your application.'},
 {name:'Mop Stick PVC Sleeve',image:'/images/new-products/mop-stick-pvc-sleeve.jpeg',alt:'Assorted colored PVC sleeves arranged in stacks',objectPosition:'center',description:'PVC sleeve material for mop-stick applications, with product details available on request.'},
 {name:'PVC Shrink Sleeve',image:'/images/new-products/pvc-shrink-sleeve.jpeg',alt:'Multiple colored PVC shrink sleeves arranged together',objectPosition:'center',description:'A plain PVC shrink sleeve option for compatible product and packaging requirements.'},
 {name:'Wiper Handle Sleeve',image:'/images/new-products/wiper-handle-sleeve.jpeg',alt:'Black PVC sleeve roll for handle covering applications',objectPosition:'center',description:'PVC sleeve material for wiper handles. Share the required handle dimensions to discuss a suitable fit.'},
 {name:'Floor Cleaning Rod Sleeve',image:'/images/new-products/floor-cleaning-rod-sleeve.jpeg',alt:'Blue PVC sleeve roll for floor cleaning rod applications',objectPosition:'center',description:'A PVC sleeve option for floor-cleaning rods, with specifications discussed around your requirements.'},
 {name:'PVC Lamination Sleeve',image:'/images/new-products/pvc-lamination-sleeve.jpeg',alt:'Turquoise PVC sleeve roll for lamination and covering applications',objectPosition:'center',description:'PVC sleeve material for lamination and covering applications. Contact our team for product details.'},
 {name:'Mop Handle Shrink Sleeve',image:'/images/new-products/mop-handle-shrink-sleeve.jpeg',alt:'Green PVC sleeve roll for mop handle applications',objectPosition:'center',description:'A shrink sleeve option for mop handles. Share the handle dimensions when requesting product information.'},
 {name:'Wiper Stick PVC Sleeve',image:'/images/new-products/wiper-stick-pvc-sleeve.jpeg',alt:'Blue PVC sleeve roll for wiper stick applications',objectPosition:'center',description:'PVC sleeve material for wiper sticks, with suitable sizing confirmed for your application.'},
 {name:'PVC Wiper Pipe Sleeve',image:'/images/new-products/pvc-wiper-pipe-sleeve.jpeg',alt:'Grey PVC sleeve roll for wiper pipe applications',objectPosition:'center',description:'A PVC sleeve option for wiper pipes. Contact us with the required diameter and length.'},
 {name:'Plain PVC Sleeve for Wiper Rods',image:'/images/new-products/plain-pvc-sleeve-wiper-rods.jpeg',alt:'Plain white PVC sleeve roll for wiper rods',objectPosition:'center',description:'A plain-finish PVC sleeve for wiper rods. Ask our team about dimensions for your requirement.'},
 {name:'Lining PVC Sleeve for Mop Sticks',image:'/images/new-products/lining-pvc-sleeve-mop-sticks.jpeg',alt:'Grey PVC sleeve roll for mop-stick lining applications',objectPosition:'center',description:'PVC lining sleeve material for mop sticks, with product details available on request.'},
 {name:'PVC Wiper Rod Sleeve',image:'/images/new-products/pvc-wiper-rod-sleeve-variant.jpeg',alt:'Black PVC sleeve roll, an alternative wiper rod sleeve option',objectPosition:'center',description:'An alternative PVC wiper rod sleeve option. Contact our team to discuss the size and color you need.'},
];

const productMessage=(name:string)=>`Hello SK Shrink Film, I am interested in ${name}. Please share the product details and quotation.`;

export default function Products(){return <main id="main">
 <section className="page-hero"><div className="wrap"><Crumb title="Products"/><h1>PVC sleeves and shrink film for business packaging.</h1><p className="lead">Explore our product categories and contact our team for current details, availability, and a quote for your application.</p></div></section>
 <section className="section catalogue-section"><div className="wrap">
  {products.map((product,index)=><article className="catalogue-item" key={`${product.name}-${index}`} id={`product-${product.name.toLowerCase().replaceAll(' ','-')}-${index+1}`}>
   <figure className="catalogue-media"><div className="catalogue-main-image"><PhotoImage className="catalogue-photo-frame" imageClassName={`catalogue-photo${product.fit==='contain'?' catalogue-photo-contain':''}`} src={product.image} alt={product.alt} sizes="(max-width: 740px) 100vw, 48vw" objectPosition={product.objectPosition}/></div></figure>
   <div className="catalogue-copy"><h2>{product.name}</h2><p className="catalogue-description">{product.description}</p><div className="catalogue-actions"><Link className="btn" href={`/contact?product=${encodeURIComponent(product.name)}`}>Request a Quote <ArrowRight size={16}/></Link><a className="btn btn-whatsapp" href={`https://wa.me/917374000034?text=${encodeURIComponent(productMessage(product.name))}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Enquiry</a></div></div>
  </article>)}
 </div></section>
 <section className="section more-products-section"><div className="wrap"><div className="section-head"><h2>More Products</h2></div><MoreProductsCarousel/></div></section>
 <section className="section section-soft applications-section"><div className="wrap"><div className="section-head"><div className="eyebrow">Where our products may be used</div><h2>Packaging and cleaning-tool applications</h2><p className="lead">Discuss your product and intended application with our team to confirm the right option.</p></div><div className="application-grid">
  <article className="application-detail"><div className="application-icon"><PaintbrushVertical size={23} strokeWidth={1.7}/></div><h3>Floor Wiper Rods</h3><p>PVC sleeves for floor wiper rod applications.</p></article>
  <article className="application-detail"><div className="application-icon"><Brush size={23} strokeWidth={1.7}/></div><h3>Mop Sticks and Handles</h3><p>PVC sleeves for mop sticks and other cleaning-tool handles.</p></article>
 </div></div></section>
 <CTA title="Need details for your product application?"/>
 </main>}
