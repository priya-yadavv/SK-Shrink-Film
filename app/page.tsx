import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight,Mail,MapPin,Phone} from 'lucide-react';
import HomeHero, {HomeExpertise,ProductShowcase} from './home-interactions';
import styles from './home.module.css';

export const metadata:Metadata={title:'PVC Heat-Shrink Sleeves in Haryana & Delhi NCR',description:'SK Heat Shrink Sleeves manufactures PVC heat-shrink sleeves in Bahadurgarh, Haryana.',...(process.env.NEXT_PUBLIC_SITE_URL?{alternates:{canonical:'/'}}:{})};

const products=[
 {name:'PVC Wiper Rod Sleeve',slug:'pvc-wiper-rod-sleeve',image:'/images/home-products/wiper-rod-sleeve.jpg',alt:'A wiper rod shown with a PVC sleeve roll',description:'PVC sleeve intended as an outer covering for wiper rods used in floor-cleaning tools.'},
 {name:'Floor Wiper Rod Sleeve',slug:'floor-wiper-rod-sleeve',image:'/images/home-products/assorted-pvc-sleeves.jpg',alt:'Colorful PVC sleeves arranged together',description:'PVC sleeve option for rods used in floor-wiper assemblies and cleaning-tool production.'},
 {name:'Mop Stick PVC Sleeve',slug:'mop-stick-pvc-sleeve',image:'/images/home-products/multicolor-pvc-sleeves.jpg',alt:'Yellow, white, and green PVC sleeves arranged in a stack',description:'Sleeve-format PVC material intended to cover mop sticks and related cleaning-tool handles.'},
 {name:'PVC Shrink Sleeve',slug:'pvc-shrink-sleeve',image:'/images/home-products/green-pvc-sleeve.jpg',alt:'Green PVC sleeve roll',description:'PVC shrink sleeve for product covering and packaging applications where a sleeve format is preferred.'},
 {name:'PVC Lamination Sleeve',slug:'pvc-lamination-sleeve',image:'/images/home-products/pvc-lamination-sleeve-color-rolls.jpeg',alt:'Colorful PVC sleeve rolls stacked in layers',description:'Sleeve-format PVC material for lamination-related covering applications and industrial use.'},
 {name:'PVC Heat Shrink Sleeve',slug:'pvc-heat-shrink-sleeve',image:'/images/home-products/pvc-heat-shrink-sleeve-rolls.jpeg',alt:'Colorful PVC sleeve rolls arranged in a tall stack',description:'PVC heat-shrink material placed around a compatible item and heated to form a closer covering.'},
];

export default function Home(){return <main id="main" className={styles.home}>
 <HomeHero/>
 <ProductShowcase products={products}/>
 <HomeExpertise/>
 <section className={`section ${styles.contactSection}`} aria-labelledby="home-contact-heading"><div className="wrap"><div className={styles.contactLayout}><div className={styles.contactHeading}><div className="eyebrow">Talk with our team</div><h2 id="home-contact-heading">A clear conversation starts with your application.</h2><p>Share your PVC sleeve or packaging requirement with SK Heat Shrink Sleeves. Our team is based in Bahadurgarh, Haryana.</p><Link className={`btn ${styles.contactButton}`} href="/contact">Contact Us <ArrowRight size={17}/></Link></div><div className={styles.contactDetails}><div className={styles.contactCompany}><strong>SK HEAT SHRINK SLEEVES</strong><span>Manufacturer of PVC heat-shrink sleeves</span></div><div className={styles.contactItem}><MapPin aria-hidden="true" size={19}/><div><span className={styles.contactLabel}>Factory address</span><a href="https://www.google.com/maps/search/?api=1&query=Plot+No.+260P%2C+Phase+1%2C+MIE+Part+A%2C+Bahadurgarh%2C+Jhajjar%2C+Haryana+124507" target="_blank" rel="noreferrer">Plot No. 260P, Phase 1, MIE Part A, Bahadurgarh, Jhajjar, Haryana – 124507</a></div></div><div className={styles.contactItem}><Phone aria-hidden="true" size={19}/><div><span className={styles.contactLabel}>Call our team</span><div className={styles.contactLinks}><a href="tel:+917374000034">+91 7374000034</a><a href="tel:+917374000044">+91 7374000044</a></div></div></div><div className={styles.contactItem}><Mail aria-hidden="true" size={19}/><div><span className={styles.contactLabel}>Email enquiries</span><a href="mailto:skshrinkfilm@gmail.com">skshrinkfilm@gmail.com</a></div></div></div></div></div></section>
 <section className={`section cta ${styles.finalCta}`}><div className="wrap"><div className={styles.ctaEyebrow}>SK Heat Shrink Sleeves · Bahadurgarh, Haryana</div><h2>Let’s discuss your PVC shrink sleeve requirements.</h2><p>Tell us about your product and intended application.</p><Link className="btn btn-light" href="/contact">Request a Quote <ArrowRight size={17}/></Link></div></section>
 </main>}
