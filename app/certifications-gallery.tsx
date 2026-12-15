'use client';

import Image from 'next/image';
import {useEffect,useState} from 'react';
import {ArrowUpRight,Download,X} from 'lucide-react';
import styles from './home.module.css';

const certificates=[
 {name:'GST Registration Certificate',kind:'Government registration',preview:'/certifications/gst-registration-preview.png',pdf:'/certifications/gst-registration-certificate.pdf'},
 {name:'ISO 9001:2015 Certificate',kind:'Quality management',preview:'/certifications/iso-9001-2015-preview.png',pdf:'/certifications/iso-9001-2015-certificate.pdf'},
 {name:'Udyam Registration Certificate',kind:'MSME registration',preview:'/certifications/udyam-registration-preview.png',pdf:'/certifications/udyam-registration-certificate.pdf'},
];

export default function CertificationsGallery(){
 const [active,setActive]=useState<(typeof certificates)[number]|null>(null);
 useEffect(()=>{
  if(!active)return;
  const onKeyDown=(event:KeyboardEvent)=>{if(event.key==='Escape')setActive(null)};
  const previousOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  window.addEventListener('keydown',onKeyDown);
  return()=>{document.body.style.overflow=previousOverflow;window.removeEventListener('keydown',onKeyDown)};
 },[active]);

 return <section className={`section ${styles.certificationsSection}`} aria-labelledby="certifications-heading">
  <div className="wrap">
   <div className={`section-head center ${styles.certificationsHeading}`}>
    <div className="eyebrow">SK Shrink Film</div>
    <h2 id="certifications-heading">Our Certifications</h2>
    <p>Quality, reliability and commitment backed by our certifications.</p>
   </div>
   <div className={styles.certificationsGrid}>
    {certificates.map(certificate=><button type="button" className={styles.certificateItem} key={certificate.name} onClick={()=>setActive(certificate)} aria-label={`Open ${certificate.name}`}>
     <span className={styles.certificatePreview}><Image src={certificate.preview} alt={certificate.name} width={780} height={1100} sizes="(max-width: 740px) 84vw, (max-width: 1000px) 42vw, 27vw"/></span>
     <span className={styles.certificateName}>{certificate.name}<ArrowUpRight size={16} aria-hidden="true"/></span>
     <span className={styles.certificateKind}>{certificate.kind}</span>
    </button>)}
   </div>
  </div>
  {active&&<div className={styles.certificateBackdrop} onMouseDown={event=>{if(event.target===event.currentTarget)setActive(null)}}>
   <div className={styles.certificateDialog} role="dialog" aria-modal="true" aria-labelledby="certificate-dialog-title">
    <div className={styles.certificateDialogHeader}><h2 id="certificate-dialog-title">{active.name}</h2><div className={styles.certificateDialogActions}><a href={active.pdf} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={16}/></a><a href={active.pdf} download><Download size={16}/> Download</a><button type="button" onClick={()=>setActive(null)} aria-label="Close certificate preview"><X size={21}/></button></div></div>
    <iframe className={styles.certificatePdf} src={`${active.pdf}#toolbar=1&navpanes=0&view=FitH`} title={`${active.name}, full document preview`}/>
   </div>
  </div>}
 </section>;
}
