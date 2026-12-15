'use client';

import {useRef,useState,type PointerEvent as ReactPointerEvent,type ReactNode} from 'react';
import Link from 'next/link';
import {ArrowRight,ArrowUpRight,CalendarDays,Cog,Factory,Globe2,Layers3,ShieldCheck,UsersRound,UserRound} from 'lucide-react';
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
 {icon:Factory,title:'Nature of Business',detail:'Manufacturer & Supplier'},
 {icon:UsersRound,title:'Number of Employees',detail:'6–20 Employees'},
 {icon:CalendarDays,title:'Year of Establishment',detail:'2026'},
 {icon:Globe2,title:'Market Covered',detail:'Pan India'},
 {icon:UserRound,title:'Name of CEO',detail:'Mr. Pritom Yadav'},
];

export function CompanyGlimpse(){
 return <section className={styles.glimpseSection} aria-labelledby="company-glimpse-heading">
  <div className={`wrap ${styles.glimpseWrap}`}>
   <div className={styles.glimpseHeading}><span className={styles.glimpseEyebrow}>SK Shrink Film</span><h2 id="company-glimpse-heading">Glimpse of Our Company</h2></div>
   <div className={styles.glimpseGrid}>
    {companyHighlights.map(({icon:Icon,title,detail},index)=><article className={styles.glimpseItem} key={title}>
     <span className={`${styles.glimpseIcon} ${styles[`glimpseMotion${index+1}`]}`} aria-hidden="true">
      {index===1?<svg className={styles.glimpsePeople} viewBox="0 0 72 56" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><g className={styles.glimpsePeopleLeft}><circle cx="16" cy="15" r="5"/><path d="M6 43v-3c0-6 4-10 10-10 3 0 5.5 1 7.2 3"/></g><g className={styles.glimpsePeopleCenter}><circle cx="36" cy="12" r="6"/><path d="M23 44v-4c0-7 5-12 13-12s13 5 13 12v4"/></g><g className={styles.glimpsePeopleRight}><circle cx="56" cy="15" r="5"/><path d="M66 43v-3c0-6-4-10-10-10-3 0-5.5 1-7.2 3"/></g></svg>:<Icon size={46} strokeWidth={1.45}/>}<i/></span>
     <h3>{title}</h3><p>{detail}</p>
    </article>)}
   </div>
  </div>
 </section>;
}
