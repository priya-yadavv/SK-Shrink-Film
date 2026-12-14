import type {Metadata} from 'next';
import {Crumb,CTA,PhotoFrame} from '../components';
import FacilityVideo from './facility-video';
import styles from './about.module.css';

export const metadata:Metadata={title:'About Us',description:'Learn about SK Heat Shrink Sleeves, founded by Mr. Pritam Yadav, a PVC heat-shrink sleeve manufacturer in Bahadurgarh, Haryana.',...(process.env.NEXT_PUBLIC_SITE_URL?{alternates:{canonical:'/about'}}:{})};

export default function About(){return <main id="main" className={styles.page}>
 <section className={styles.intro}>
  <div className={`wrap ${styles.introInner}`}>
   <div className={styles.introCopy}><Crumb title="About Us"/><h1>About SK Heat Shrink Sleeves</h1><p className={styles.introLead}>A focused manufacturer of high-quality PVC Heat Shrink Sleeves.</p><span className={styles.rule} aria-hidden="true"/><p className={styles.introNote}>Reliable products. Consistent quality. Dependable service.</p></div>
  </div>
 </section>

 <section className={styles.profile} aria-labelledby="company-story">
  <div className={`wrap ${styles.profileGrid}`}>
   <div className={styles.story}>
    <h2 id="company-story">PVC sleeve manufacturing with a focus on dependable quality.</h2>
    <p>SK HEAT SHRINK SLEEVES, founded by Mr. Pritam Yadav, is a manufacturer specializing in high-quality PVC Heat Shrink Sleeves.</p>
    <p>We focus on delivering reliable, durable, and premium-finish shrink sleeves designed to meet the packaging requirements of various industries. Our commitment is to provide consistent quality, competitive solutions, and dependable service to our customers.</p>
    <div className={styles.founder}><span className={styles.founderLabel}>Founder</span><strong>Mr. Pritam Yadav</strong><span>SK Heat Shrink Sleeves</span></div>
   </div>
   <div className={styles.portrait}>
    <PhotoFrame src="/images/ceo.jpg" alt="Mr. Pritam Yadav, founder of SK Heat Shrink Sleeves" caption="Mr. Pritam Yadav · Founder"/>
   </div>
  </div>
 </section>

 <section className={styles.facilitySection} aria-labelledby="facility-video-heading">
  <div className={`wrap ${styles.facilitySectionInner}`}>
   <header className={styles.facilityHeading}>
    <h2 id="facility-video-heading">Inside Our Manufacturing Facility</h2>
    <p>A closer look at our manufacturing capabilities, infrastructure and production process.</p>
   </header>
   <div className={styles.facilityMedia}><FacilityVideo/></div>
  </div>
 </section>

 <section className={styles.presence} aria-labelledby="presence-heading">
  <div className={`wrap ${styles.presenceGrid}`}>
   <PhotoFrame src="/images/about-manufacturing-facility.jpeg" alt="SK Heat Shrink Sleeves manufacturing facility exterior in Bahadurgarh, Haryana" caption="SK Heat Shrink Sleeves · Bahadurgarh, Haryana"/>
   <div className={styles.presenceCopy}><h2 id="presence-heading">Our Manufacturing Facility</h2><p>SK Heat Shrink Sleeves operates from its manufacturing facility in Bahadurgarh, Haryana. Our facility is focused on manufacturing quality PVC heat-shrink sleeves to meet the packaging requirements of businesses and industrial customers.</p></div>
  </div>
 </section>
 <CTA/>
 </main>}
