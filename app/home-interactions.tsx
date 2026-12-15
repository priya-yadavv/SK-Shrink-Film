'use client';

import {useRef,useState,type PointerEvent as ReactPointerEvent,type ReactNode} from 'react';
import Link from 'next/link';
import {ArrowRight,ArrowUpRight,Cog,Factory,Layers3,ShieldCheck,UsersRound} from 'lucide-react';
import {MotionConfig,motion,useMotionValue,useReducedMotion,useScroll,useSpring,useTransform} from 'motion/react';
import PhotoImage from './photo-image';
import styles from './home.module.css';

type HomeProduct={name:string;slug:string;image:string;alt:string;description:string};

function MagneticLink({href,children,className}:{href:string;children:ReactNode;className:string}){
 const x=useMotionValue(0);
 const y=useMotionValue(0);
 const springX=useSpring(x,{stiffness:230,damping:19,mass:.22});
 const springY=useSpring(y,{stiffness:230,damping:19,mass:.22});
 function trackPointer(event:ReactPointerEvent<HTMLDivElement>){
  if(event.pointerType!=='mouse')return;
  const bounds=event.currentTarget.getBoundingClientRect();
  x.set((event.clientX-bounds.left-bounds.width/2)*.1);
  y.set((event.clientY-bounds.top-bounds.height/2)*.12);
 }
 function reset(){x.set(0);y.set(0)}
 return <motion.div className={styles.magneticWrap} style={{x:springX,y:springY}} onPointerMove={trackPointer} onPointerLeave={reset} whileHover={{scale:1.025}} whileTap={{scale:.98}}><Link className={className} href={href}>{children}</Link></motion.div>;
}

export default function HomeHero(){
 const heroRef=useRef<HTMLElement>(null);
 const prefersReducedMotion=useReducedMotion();
 const {scrollYProgress}=useScroll({target:heroRef,offset:['start start','end start']});
 const backgroundY=useTransform(scrollYProgress,[0,1],prefersReducedMotion?[0,0]:[0,70]);
 const x=useMotionValue(0);
 const y=useMotionValue(0);
 const rotateY=useSpring(x,{stiffness:100,damping:18,mass:.35});
 const rotateX=useSpring(y,{stiffness:100,damping:18,mass:.35});
 function tiltPanel(event:ReactPointerEvent<HTMLDivElement>){
  if(event.pointerType!=='mouse'||prefersReducedMotion)return;
  const bounds=event.currentTarget.getBoundingClientRect();
  const px=(event.clientX-bounds.left)/bounds.width-.5;
  const py=(event.clientY-bounds.top)/bounds.height-.5;
  x.set(px*5.5);
  y.set(py*-4.5);
 }
 function resetPanel(){x.set(0);y.set(0)}

 return <MotionConfig reducedMotion="user">
  <motion.section ref={heroRef} className={styles.hero} aria-labelledby="home-hero-heading">
   <motion.div className={styles.heroBackdrop} style={{y:backgroundY}}><PhotoImage className={styles.heroBackdropImage} imageClassName={styles.heroBackdropPhoto} src="/images/pvc-machine-floor.jpg" alt="machinery for manufacturing PVC Heat Shrink Sleeves inside the SK Shrink Film facility" priority sizes="100vw"/></motion.div>
   <div className={styles.heroScrim}/>
   <div className={`wrap ${styles.heroGrid}`}>
    <div className={styles.heroCopy}>
     <motion.div className={styles.heroEyebrow} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.55,ease:[.2,.75,.25,1]}}><span className={styles.eyebrowMark}/><span>PVC Heat Shrink Sleeves manufacturing</span></motion.div>
     <motion.h1 id="home-hero-heading" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.72,delay:.08,ease:[.2,.75,.25,1]}}>Precision Manufacturing.<br/><span>Superior Shrink Solutions.</span></motion.h1>
     <motion.p className={styles.heroLead} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.18,ease:[.2,.75,.25,1]}}>SK Shrink Film specializes in PVC Heat Shrink Sleeves and film, with manufacturing focused on packaging and cleaning-tool applications.</motion.p>
     <motion.div className={styles.heroActions} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.55,delay:.28,ease:[.2,.75,.25,1]}}>
      <MagneticLink href="#home-products" className={styles.primaryButton}>Explore Products <ArrowRight size={17}/></MagneticLink>
      <MagneticLink href="/contact" className={styles.secondaryButton}>Contact Us <ArrowUpRight size={17}/></MagneticLink>
     </motion.div>
     <motion.div className={styles.heroFootnote} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.6,delay:.48}}><span className={styles.heroFootnoteRule}/>Bahadurgarh, Haryana</motion.div>
    </div>
    <motion.div className={styles.heroVisual} style={{rotateX,rotateY}} onPointerMove={tiltPanel} onPointerLeave={resetPanel} initial={{opacity:0,x:24,scale:.985}} animate={{opacity:1,x:0,scale:1}} transition={{duration:.8,delay:.16,ease:[.2,.75,.25,1]}}>
     <div className={styles.heroProductImage}><PhotoImage className={styles.heroProductFrame} imageClassName={styles.heroProductPhoto} src="/images/home-products/assorted-pvc-sleeves.jpg" alt="PVC Heat Shrink Sleeves arranged together in multiple colors" sizes="(max-width: 740px) 100vw, 48vw" priority/></div>
     <div className={styles.heroVisualShade}/>
     <div className={styles.heroVisualTag}><span className={styles.tagDot}/>manufacturing of PVC Heat Shrink Sleeves</div>
     <div className={styles.heroVisualCaption}><span>SK SHRINK FILM</span><strong>Made for your application.</strong></div>
     <motion.div className={styles.heroOrbit} aria-hidden="true" animate={prefersReducedMotion?undefined:{rotate:360}} transition={{duration:38,repeat:Infinity,ease:'linear'}}><span/><span/><span/></motion.div>
     <div className={styles.heroCoordinates} aria-hidden="true"><span>INDUSTRIAL</span><span>APPLICATIONS</span></div>
    </motion.div>
   </div>
   <div className={styles.heroBottomRule} aria-hidden="true"><i/><span>PRECISION · MATERIAL · APPLICATION</span></div>
  </motion.section>
 </MotionConfig>;
}

export function ProductShowcase({products}:{products:HomeProduct[]}){
 const [hoveredProduct,setHoveredProduct]=useState<string|null>(null);
 const [selectedProduct,setSelectedProduct]=useState<string|null>(null);
 const activeProduct=hoveredProduct??selectedProduct;
 return <MotionConfig reducedMotion="user">
  <motion.section className={`section ${styles.productsSection}`} id="home-products" aria-labelledby="home-products-heading" initial="hidden" whileInView="visible" viewport={{once:true,amount:.08}}>
   <div className="wrap">
    <motion.div className={styles.productsHeading} variants={{hidden:{opacity:0,y:18},visible:{opacity:1,y:0,transition:{duration:.55,ease:[.2,.75,.25,1]}}}}>
     <div><h2 id="home-products-heading">Our Products</h2></div>
    </motion.div>
    <div className={styles.productGrid}>
     {products.map((product,index)=>{const isActive=activeProduct===product.slug;return <motion.article key={product.slug} className={styles.productCard} initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true,amount:.16}} transition={{opacity:{duration:.5,delay:index*.055,ease:[.2,.75,.25,1]},y:{type:'spring',stiffness:280,damping:24},borderColor:{duration:.25},boxShadow:{duration:.25}}} animate={isActive?{y:-6,borderColor:'#b9cee4',boxShadow:'0 22px 46px rgba(21,47,77,.16)'}:{y:0,borderColor:'#e0e6ed',boxShadow:'0 6px 22px rgba(28,53,83,.04)'}} onHoverStart={()=>{setSelectedProduct(null);setHoveredProduct(product.slug)}} onHoverEnd={()=>setHoveredProduct(null)} onPointerDown={(event)=>{if(event.pointerType!=='mouse'){setHoveredProduct(null);setSelectedProduct(product.slug)}}}>
      <Link className={styles.productCardLink} href={`/products#product-${product.slug}`} aria-label={`View ${product.name} product details`}>
       <div className={styles.productImageWrap}><motion.div className={styles.productImageMotion} animate={isActive?{y:[0,-10,0,10,0]}:{y:0}} transition={isActive?{duration:1.35,repeat:Infinity,ease:'easeInOut'}:{type:'spring',stiffness:240,damping:24}}><PhotoImage className={styles.productImageFrame} imageClassName={styles.productImage} src={product.image} alt={product.alt} sizes="(max-width: 740px) 90vw, (max-width: 980px) 22vw, 16vw"/></motion.div></div>
       <div className={styles.productCardCopy}><h3>{product.name}</h3><p>{product.description}</p><span className={styles.productDetails}>Explore More <motion.span className={styles.productArrow} animate={isActive?{x:[0,4,0]}:{x:0}} transition={isActive?{duration:1.05,repeat:Infinity,ease:'easeInOut'}:{type:'spring',stiffness:260,damping:24}}><ArrowRight size={16}/></motion.span></span></div>
      </Link>
     </motion.article>})}
    </div>
    <div className={styles.productFooter}><span>Product fit and application can be discussed with our team.</span><Link href="/products">View all products <ArrowRight size={16}/></Link></div>
   </div>
  </motion.section>
 </MotionConfig>;
}

const expertise=[
 {icon:Factory,title:'PVC Heat Shrink Sleeves specialization',text:'Focused manufacturing of PVC Heat Shrink Sleeves and film for customer applications.'},
 {icon:Layers3,title:'Application-led products',text:'Sleeve options for packaging and cleaning-tool products, including rods and handles.'},
 {icon:ShieldCheck,title:'Quality-minded process',text:'Careful attention to product quality and consistency throughout manufacturing.'},
 {icon:UsersRound,title:'Customer-focused support',text:'A direct conversation about intended use helps us share relevant product details.'},
];

export function HomeExpertise(){
 const sectionRef=useRef<HTMLElement>(null);
 const prefersReducedMotion=useReducedMotion();
 const {scrollYProgress}=useScroll({target:sectionRef,offset:['start end','end start']});
 const imageY=useTransform(scrollYProgress,[0,1],prefersReducedMotion?[0,0]:[24,-24]);
 return <MotionConfig reducedMotion="user">
  <motion.section ref={sectionRef} className={styles.expertiseSection} aria-labelledby="home-expertise-heading" initial="hidden" whileInView="visible" viewport={{once:true,amount:.12}}>
   <div className={`wrap ${styles.expertiseGrid}`}>
    <motion.div className={styles.expertisePhoto} variants={{hidden:{opacity:0,x:-18},visible:{opacity:1,x:0,transition:{duration:.65,ease:[.2,.75,.25,1]}}}}>
     <motion.div className={styles.expertisePhotoInner} style={{y:imageY}}><PhotoImage className={styles.expertisePhotoFrame} imageClassName={styles.expertisePhotoImage} src="/images/factory-production-machinery.jpeg" alt="machinery for manufacturing PVC Heat Shrink Sleeves at the SK Shrink Film facility" sizes="(max-width: 740px) 100vw, 48vw"/></motion.div>
     <div className={styles.expertisePhotoLabel}><span>MANUFACTURING</span><strong>Bahadurgarh, Haryana</strong></div>
     <motion.div className={styles.expertiseSeal} aria-hidden="true" animate={prefersReducedMotion?undefined:{rotate:-360}} transition={{duration:46,repeat:Infinity,ease:'linear'}}><Cog size={29} strokeWidth={1.2}/><span>PROCESS<br/>FOCUSED</span></motion.div>
    </motion.div>
    <div className={styles.expertiseCopy}>
     <motion.div variants={{hidden:{opacity:0,y:16},visible:{opacity:1,y:0,transition:{duration:.55}}}}><div className="eyebrow">Manufacturing expertise</div><h2 id="home-expertise-heading">A focused approach to PVC Heat Shrink Sleeves manufacturing.</h2><p className={styles.expertiseIntro}>From PVC Heat Shrink Sleeves manufacturing to customer-specific application discussions, our work is centered on the material and the product it needs to serve.</p></motion.div>
     <div className={styles.expertiseList}>{expertise.map((item,index)=>{const Icon=item.icon;return <motion.article key={item.title} className={styles.expertiseItem} variants={{hidden:{opacity:0,y:14},visible:{opacity:1,y:0,transition:{duration:.45,delay:.07*index}}}}><span className={styles.expertiseIcon}><Icon size={19} strokeWidth={1.7}/></span><div><h3>{item.title}</h3><p>{item.text}</p></div></motion.article>})}</div>
    </div>
   </div>
  </motion.section>
 </MotionConfig>;
}

const companyHighlights=[
 {title:'Nature of Business',detail:'Manufacturer & Supplier'},
 {title:'Number of Employees',detail:'6–20 Employees'},
 {title:'Year of Establishment',detail:'2026'},
 {title:'Market Covered',detail:'Pan India'},
 {title:'Name of CEO',detail:'Mr. Pritom Yadav'},
];

function GlimpseIllustration({index}:{index:number}){
 const artClass=[styles.factoryArt,styles.peopleArt,styles.calendarArt,styles.globeArt,styles.ceoArt][index];
 if(index===0)return <svg className={`${styles.glimpseIllustration} ${artClass}`} viewBox="0 0 180 120" fill="none" aria-hidden="true">
  <path d="M20 91V53l35 18V51l35 20V35h53v56H20Z" fill="#edf5ff" stroke="var(--deep)" strokeWidth="3" strokeLinejoin="round"/>
  <path d="M90 35V19h42v16M101 19V9h12v10" stroke="var(--blue)" strokeWidth="3" strokeLinejoin="round"/>
  <path d="M29 83V72h13v11m9 0V72h13v11m39 0V55h12v28m12 0V55h12v28" stroke="var(--blue)" strokeWidth="2.5"/>
  <path d="M18 98h143" stroke="var(--deep)" strokeWidth="3" strokeLinecap="round"/>
  <g className={styles.factoryGear}><circle cx="146" cy="91" r="11" fill="#fff" stroke="var(--blue)" strokeWidth="2.5"/><path d="M146 83v16m-8-8h16m-13-5 10 10m0-10-10 10" stroke="var(--blue)" strokeWidth="2"/></g>
  <path d="M13 105h154" stroke="var(--deep)" strokeWidth="3" strokeLinecap="round"/><circle cx="31" cy="105" r="5" fill="#fff" stroke="var(--blue)" strokeWidth="2"/><circle cx="151" cy="105" r="5" fill="#fff" stroke="var(--blue)" strokeWidth="2"/>
  <g className={styles.factoryPackage}><rect x="73" y="88" width="17" height="14" rx="2" fill="#a8ccff" stroke="var(--deep)" strokeWidth="2"/><path d="M81.5 89v12" stroke="#fff" strokeWidth="1.5"/></g>
 </svg>;
 if(index===1)return <svg className={`${styles.glimpseIllustration} ${artClass}`} viewBox="0 0 180 120" fill="none" aria-hidden="true">
  <path d="M22 108v-4c0-16 10-26 25-26s25 10 25 26v4M65 108v-7c0-18 10-29 25-29s25 11 25 29v7m-1 0v-4c0-16 10-26 25-26s25 10 25 26v4" fill="#edf5ff" stroke="var(--deep)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  <g className={styles.personLeft}><circle cx="47" cy="44" r="15" fill="#a8ccff" stroke="var(--deep)" strokeWidth="3"/><path d="M28 74c3-10 10-15 19-15 7 0 13 3 17 9" stroke="var(--blue)" strokeWidth="3" strokeLinecap="round"/></g>
  <g className={styles.personCenter}><circle cx="90" cy="33" r="17" fill="#dcecff" stroke="var(--deep)" strokeWidth="3"/><path d="M72 66c4-10 10-15 18-15s15 5 19 15" stroke="var(--blue)" strokeWidth="3" strokeLinecap="round"/></g>
  <g className={styles.personRight}><circle cx="133" cy="44" r="15" fill="#a8ccff" stroke="var(--deep)" strokeWidth="3"/><path d="M116 68c4-6 10-9 17-9 9 0 16 5 19 15" stroke="var(--blue)" strokeWidth="3" strokeLinecap="round"/></g>
 </svg>;
 if(index===2)return <svg className={`${styles.glimpseIllustration} ${artClass}`} viewBox="0 0 180 120" fill="none" aria-hidden="true">
  <rect x="42" y="18" width="96" height="91" rx="9" fill="#fff" stroke="var(--deep)" strokeWidth="3"/>
  <path d="M43 42h94" stroke="var(--deep)" strokeWidth="3"/><path d="M66 11v17m48-17v17" stroke="var(--blue)" strokeWidth="5" strokeLinecap="round"/>
  <path d="M57 56h16m13 0h16m13 0h10M57 72h16m13 0h16m13 0h10M57 88h16m13 0h16m13 0h10" stroke="#a8ccff" strokeWidth="5" strokeLinecap="round"/>
  <text x="90" y="103" textAnchor="middle" fill="var(--deep)" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="700">2026</text>
  <g className={styles.calendarPage}><path d="M47 44h86v13H47z" fill="#dcecff"/><path d="M48 45h83v11H48z" fill="#a8ccff"/></g>
 </svg>;
 if(index===3)return <svg className={`${styles.glimpseIllustration} ${artClass}`} viewBox="0 0 180 120" fill="none" aria-hidden="true">
  <circle cx="90" cy="60" r="46" fill="#edf5ff" stroke="var(--deep)" strokeWidth="3"/>
  <path d="M44 60h92M90 14c15 13 23 29 23 46s-8 33-23 46M90 14C75 27 67 43 67 60s8 33 23 46" stroke="var(--blue)" strokeWidth="2.4" strokeLinecap="round"/>
  <path d="M52 39c12 8 25 12 38 12s26-4 38-12M52 81c12-8 25-12 38-12s26 4 38 12" stroke="#82b3ff" strokeWidth="2" strokeLinecap="round"/>
  <g className={styles.globeMeridians}><ellipse cx="90" cy="60" rx="14" ry="45" stroke="var(--deep)" strokeWidth="1.8" strokeDasharray="4 5" opacity=".75"/></g>
  <path d="M28 97c20 11 42 16 62 16s42-5 62-16" stroke="#a8ccff" strokeWidth="2" strokeLinecap="round"/>
 </svg>;
 return <svg className={`${styles.glimpseIllustration} ${artClass}`} viewBox="0 0 180 120" fill="none" aria-hidden="true">
  <path d="M37 110v-9c0-18 14-31 32-31h43c18 0 31 13 31 31v9" fill="#edf5ff" stroke="var(--deep)" strokeWidth="3" strokeLinecap="round"/>
  <path d="m66 76 25 24 24-24m-36 34 12-20 12 20" stroke="var(--blue)" strokeWidth="2.5" strokeLinejoin="round"/>
  <g className={styles.ceoHead}><path d="M62 43c-2-17 8-31 27-31 18 0 29 13 27 31-1 13-8 22-18 27l-9 2-10-3c-10-5-16-14-17-26Z" fill="#dcecff" stroke="var(--deep)" strokeWidth="3" strokeLinejoin="round"/>
  <path d="M62 39c2-19 12-29 27-29 13 0 22 7 26 19-7-3-12-8-15-13-8 9-19 14-38 13" fill="#a8ccff" stroke="var(--deep)" strokeWidth="3" strokeLinejoin="round"/>
  <path d="M74 43h7m15 0h7m-15 4v7m-6 7c4 3 9 3 13 0" stroke="var(--deep)" strokeWidth="2" strokeLinecap="round"/></g>
  <path d="M57 100h67" stroke="#82b3ff" strokeWidth="2.5" strokeLinecap="round"/>
  <path d="M86 76h8v20h-8z" fill="#a8ccff" stroke="var(--deep)" strokeWidth="2"/>
 </svg>;
}

export function CompanyGlimpse(){
 return <section className={styles.glimpseSection} aria-labelledby="company-glimpse-heading">
  <div className={`wrap ${styles.glimpseWrap}`}>
   <div className={styles.glimpseHeading}><span className={styles.glimpseEyebrow}>SK Shrink Film</span><h2 id="company-glimpse-heading">Glimpse of Our Company</h2></div>
   <div className={styles.glimpseGrid}>
    {companyHighlights.map(({title,detail},index)=><article className={styles.glimpseItem} key={title}>
     <span className={styles.glimpseArtWrap} aria-hidden="true"><GlimpseIllustration index={index}/></span>
     <h3>{title}</h3><p>{detail}</p>
    </article>)}
   </div>
  </div>
 </section>;
}
