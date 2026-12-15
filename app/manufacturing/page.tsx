import type {Metadata} from 'next';
import {Crumb,CTA,PhotoFrame} from '../components';
import PhotoImage from '../photo-image';
import styles from './manufacturing.module.css';

export const metadata:Metadata={title:'Manufacturing',description:'Learn about SK Shrink Film’s manufacturing focus on plain PVC Heat Shrink Sleeves at its Bahadurgarh, Haryana factory.',...(process.env.NEXT_PUBLIC_SITE_URL?{alternates:{canonical:'/manufacturing'}}:{})};

export default function Manufacturing(){return <main id="main">
 <section className="page-hero"><div className="wrap"><Crumb title="Manufacturing"/><h1>Manufacturing of Plain PVC Heat Shrink Sleeves.</h1><p className="lead">SK Shrink Film focuses on manufacturing plain PVC Heat Shrink Sleeves for packaging requirements.</p></div></section>
 <section className="section"><div className="wrap">
  <div className="manufacturing-intro"><div><h2>Discuss your packaging requirements.</h2></div><p>We welcome enquiries from businesses looking for plain PVC Heat Shrink Sleeves. Contact our team to discuss your intended application and request current product details.</p></div>

  <div className={styles.facilityStories}>
   <article className={styles.story}>
    <div className={styles.storyImage}><PhotoImage src="/images/factory-interior.jpeg" alt="Interior of the SK Shrink Film manufacturing facility, showing production and material areas" sizes="(max-width: 740px) 100vw, 54vw" imageClassName={styles.image}/></div>
    <div className={styles.storyCopy}><span className="eyebrow">Our facility</span><h2>Inside Our Manufacturing Facility</h2><p>Our manufacturing facility is designed to support organized production operations, with dedicated spaces for machinery, materials and finished products.</p></div>
   </article>
   <article className={`${styles.story} ${styles.reverse}`}>
    <div className={styles.storyImage}><PhotoImage src="/images/factory-production-machinery.jpeg" alt="Two machines used to manufacture PVC Heat Shrink Sleeves on the factory floor" sizes="(max-width: 740px) 100vw, 54vw" imageClassName={styles.image}/></div>
    <div className={styles.storyCopy}><span className="eyebrow">Our production machinery</span><h2>Production &amp; Manufacturing</h2><p>Our production facility features specialized machinery used in the manufacturing of PVC Heat Shrink Sleeves.</p></div>
   </article>
   <article className={styles.story}>
    <div className={styles.storyImage}><PhotoImage src="/images/sk-shrink-film-factory-entrance.jpeg" alt="Exterior entrance of the SK Shrink Film factory with its company sign" sizes="(max-width: 740px) 100vw, 54vw" imageClassName={styles.image}/></div>
    <div className={styles.storyCopy}><span className="eyebrow">SK Shrink Film</span><h2>A Look Inside SK Shrink Film</h2><p>Our manufacturing facility reflects our commitment to production, operational processes and serving packaging requirements.</p></div>
   </article>
  </div>

  <div className="section-head gallery-heading"><h2>SK Shrink Film in Photographs</h2><p className="lead">A selection of machine, factory and product photographs supplied by SK Shrink Film.</p></div>
  <div className="facility-gallery">
   <PhotoFrame src="/images/pvc-heat-shrink-sleeves.jpg" alt="Rolls of Coloured PVC Heat Shrink Sleeves arranged in a product display" caption="Rolls of Coloured PVC Heat Shrink Sleeves"/>
   <PhotoFrame src="/images/pvc-heat-shrink-film.jpg" alt="Close-up of Rolls of PVC Heat Shrink Sleeves in multiple colours supplied by SK Shrink Film" caption="Rolls of PVC Heat Shrink Sleeves - close view"/>
   <PhotoFrame src="/images/pvc-cleaning-tool-sleeves.jpg" alt="Rolls of PVC Heat Shrink Sleeves arranged horizontally in several colours" caption="PVC Heat Shrink Sleeves arranged for product display"/>
  </div>
 </div></section>
 <CTA/>
 </main>}
