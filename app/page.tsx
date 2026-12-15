import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight,Mail,MapPin,Phone} from 'lucide-react';
import HomeHero, {CompanyGlimpse,HomeExpertise,ProductShowcase} from './home-interactions';
import CertificationsGallery from './certifications-gallery';
import styles from './home.module.css';

export const metadata:Metadata={title:'PVC Heat-Shrink Sleeves in Haryana & Delhi NCR',description:'SK Shrink Film manufactures PVC Heat Shrink Sleeves in Bahadurgarh, Haryana.',...(process.env.NEXT_PUBLIC_SITE_URL?{alternates:{canonical:'/'}}:{})};

const products=[
 {name:'PVC Wiper Rod Heat Shrink Sleeves',slug:'pvc-wiper-rod-sleeve',image:'/images/home-products/wiper-rod-sleeve.jpg',alt:'A wiper rod shown with a PVC Heat Shrink Sleeves roll',description:'PVC Heat Shrink Sleeves are intended as an outer covering for wiper rods used in floor-cleaning tools.'},
 {name:'Floor Wiper Rod Heat Shrink Sleeves',slug:'floor-wiper-rod-sleeve',image:'/images/home-products/assorted-pvc-sleeves.jpg',alt:'Colorful PVC Heat Shrink Sleeves arranged together',description:'PVC Heat Shrink Sleeves are an option for rods used in floor-wiper assemblies and cleaning-tool production.'},
 {name:'PVC Mop Stick Heat Shrink Sleeves',slug:'mop-stick-pvc-sleeve',image:'/images/home-products/multicolor-pvc-sleeves.jpg',alt:'Yellow, white, and green PVC Heat Shrink Sleeves arranged in a stack',description:'Sleeve-format PVC material intended to cover mop sticks and related cleaning-tool handles.'},
 {name:'PVC Heat Shrink Sleeves',slug:'pvc-shrink-sleeve',image:'/images/home-products/green-pvc-sleeve.jpg',alt:'Green PVC Heat Shrink Sleeves roll',description:'PVC Heat Shrink Sleeves for product covering and packaging applications where a sleeve format is preferred.'},
 {name:'PVC Lamination Heat Shrink Sleeves',slug:'pvc-lamination-sleeve',image:'/images/home-products/pvc-lamination-sleeve-color-rolls.jpeg',alt:'Colorful Rolls of PVC Heat Shrink Sleeves stacked in layers',description:'Sleeve-format PVC material for lamination-related covering applications and industrial use.'},
 {name:'PVC Heat Shrink Sleeves',slug:'pvc-heat-shrink-sleeve',image:'/images/home-products/pvc-heat-shrink-sleeve-rolls.jpeg',alt:'Colorful Rolls of PVC Heat Shrink Sleeves arranged in a tall stack',description:'PVC heat-shrink material placed around a compatible item and heated to form a closer covering.'},
];

export default function Home(){return <main id="main" className={styles.home}>
 <HomeHero/>
 <ProductShowcase products={products}/>
 <HomeExpertise/>
 <CompanyGlimpse/>
 <section className={`section ${styles.contactSection}`} aria-labelledby="home-contact-heading"><div className="wrap"><div className={styles.contactLayout}><div className={styles.contactHeading}><div className="eyebrow">Talk with our team</div><h2 id="home-contact-heading">A clear conversation starts with your application.</h2><p>Share your PVC Heat Shrink Sleeves or packaging requirement with SK Shrink Film. Our team is based in Bahadurgarh, Haryana.</p><Link className={`btn ${styles.contactButton}`} href="/contact">Contact Us <ArrowRight size={17}/></Link></div><div className={styles.contactDetails}><div className={styles.contactCompany}><strong>SK SHRINK FILM</strong><span>Manufacturer of PVC Heat Shrink Sleeves</span></div><div className={styles.contactItem}><MapPin aria-hidden="true" size={19}/><div><span className={styles.contactLabel}>Factory address</span><a href="https://www.google.com/maps/search/?api=1&query=Plot+No.+260P%2C+Phase+1%2C+MIE+Part+A%2C+Bahadurgarh%2C+Jhajjar%2C+Haryana+124507" target="_blank" rel="noreferrer">Plot No. 260P, Phase 1, MIE Part A, Bahadurgarh, Jhajjar, Haryana – 124507</a></div></div><div className={styles.contactItem}><Phone aria-hidden="true" size={19}/><div><span className={styles.contactLabel}>Call our team</span><div className={styles.contactLinks}><a href="tel:+917374000034">+91 7374000034</a><a href="tel:+917374000044">+91 7374000044</a></div></div></div><div className={styles.contactItem}><Mail aria-hidden="true" size={19}/><div><span className={styles.contactLabel}>Email enquiries</span><a href="mailto:skshrinkfilm@gmail.com">skshrinkfilm@gmail.com</a></div></div></div></div></div></section>
 <section className={`section cta ${styles.finalCta}`}><div className="wrap"><div className={styles.ctaEyebrow}>SK Shrink Film · Bahadurgarh, Haryana</div><h2>Let’s discuss your PVC Heat Shrink Sleeves requirements.</h2><p>Tell us about your product and intended application.</p><Link className="btn btn-light" href="/contact">Request a Quote <ArrowRight size={17}/></Link></div></section>
 <CertificationsGallery/>
 </main>}
