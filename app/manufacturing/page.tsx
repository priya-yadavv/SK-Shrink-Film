import type {Metadata} from 'next';
import {Crumb,CTA,PhotoFrame} from '../components';
import PhotoImage from '../photo-image';
import styles from './manufacturing.module.css';

export const metadata:Metadata={title:'Manufacturing',description:'Learn about SK Shrink Film’s manufacturing focus on plain PVC heat-shrink sleeves at its Bahadurgarh, Haryana factory.',...(process.env.NEXT_PUBLIC_SITE_URL?{alternates:{canonical:'/manufacturing'}}:{})};

export default function Manufacturing(){return <main id="main">
 <section className="page-hero"><div className="wrap"><Crumb title="Manufacturing"/><h1>Plain PVC sleeve manufacturing.</h1><p className="lead">SK Shrink Film focuses on manufacturing plain PVC heat-shrink sleeves for packaging requirements.</p></div></section>
 <section className="section"><div className="wrap">
  <div className="manufacturing-intro"><div><h2>Discuss your packaging requirements.</h2></div><p>We welcome enquiries from businesses looking for plain PVC heat-shrink sleeves. Contact our team to discuss your intended application and request current product details.</p></div>

  <div className={styles.facilityStories}>
   <article className={styles.story}>
    <div className={styles.storyImage}><PhotoImage src="/images/factory-interior.jpeg" alt="Interior of the SK Shrink Film manufacturing facility, showing production and material areas" sizes="(max-width: 740px) 100vw, 54vw" imageClassName={styles.image}/></div>
    <div className={styles.storyCopy}><span className="eyebrow">Our facility</span><h2>Inside Our Manufacturing Facility</h2><p>Our manufacturing facility is designed to support organized production operations, with dedicated spaces for machinery, materials and finished products.</p></div>
   </article>
   <article className={`${styles.story} ${styles.reverse}`}>
    <div className={styles.storyImage}><PhotoImage src="/images/factory-production-machinery.jpeg" alt="Two PVC heat-shrink sleeve production machines on the factory floor" sizes="(max-width: 740px) 100vw, 54vw" imageClassName={styles.image}/></div>
    <div className={styles.storyCopy}><span className="eyebrow">Our production machinery</span><h2>Production &amp; Manufacturing</h2><p>Our production facility features specialized machinery used in the manufacturing of PVC heat-shrink sleeves.</p></div>
   </article>
   <article className={styles.story}>
    <div className={styles.storyImage}><PhotoImage src="/images/sk-shrink-film-factory-entrance.jpeg" alt="Exterior entrance of the SK Shrink Film factory with its company sign" sizes="(max-width: 740px) 100vw, 54vw" imageClassName={styles.image}/></div>
    <div className={styles.storyCopy}><span className="eyebrow">SK Shrink Film</span><h2>A Look Inside SK Shrink Film</h2><p>Our manufacturing facility reflects our commitment to production, operational processes and serving packaging requirements.</p></div>
   </article>
  </div>

  <div className="section-head gallery-heading"><h2>SK Shrink Film in Photographs</h2><p className="lead">A selection of machine, factory and product photographs supplied by SK Shrink Film.</p></div>
  <div className="facility-gallery">
   <PhotoFrame src="/images/pvc-heat-shrink-sleeves.jpg" alt="Coloured PVC heat-shrink sleeve rolls arranged in a product display" caption="Coloured PVC heat-shrink sleeve rolls"/>
   <PhotoFrame src="/images/pvc-heat-shrink-film.jpg" alt="Close-up of PVC sleeve rolls in multiple colours supplied by SK Shrink Film" caption="PVC sleeve rolls - close view"/>
   <PhotoFrame src="/images/pvc-cleaning-tool-sleeves.jpg" alt="PVC sleeve rolls arranged horizontally in several colours" caption="PVC sleeves arranged for product display"/>
  </div>
 </div></section>
 <CTA/>
 </main>}
