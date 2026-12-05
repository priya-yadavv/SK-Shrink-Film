'use client';

import {useState} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
import PhotoImage from '../photo-image';

const images=[
 {src:'/images/pvc-sleeve-rolls-assorted-close.jpeg',alt:'Assorted coloured PVC shrink film rolls'},
 {src:'/images/pvc-sleeve-floor-wiper-rod.jpeg',alt:'PVC shrink sleeve rolls with a floor wiper rod'},
 {src:'/images/pvc-sleeve-rolls-stacked-colours.jpeg',alt:'Stacked coloured PVC shrink film rolls'},
 {src:'/images/pvc-sleeve-rolls-assorted-stacked.jpeg',alt:'Additional assorted PVC shrink film rolls'},
 {src:'/images/more-products-wiper-rod-assorted-sleeves.jpeg',alt:'Floor wiper rod displayed with assorted PVC sleeve rolls'},
 {src:'/images/more-products-blue-sleeve-roll.jpeg',alt:'Blue PVC sleeve roll'},
 {src:'/images/more-products-white-sleeve-roll.jpeg',alt:'White PVC sleeve roll'},
 {src:'/images/more-products-orange-sleeve-roll.jpeg',alt:'Orange PVC sleeve roll'},
 {src:'/images/more-products-green-sleeve-roll.jpeg',alt:'Green PVC sleeve roll'},
];

export default function MoreProductsCarousel(){
 const [slide,setSlide]=useState(1);
 const [animated,setAnimated]=useState(true);
 const slides=[images[images.length-1],...images,images[0]];
 const selected=(slide-1+images.length)%images.length;

 function finishTransition(){
  if(slide===0||slide===slides.length-1){
   setAnimated(false);
   setSlide(slide===0?images.length:1);
   requestAnimationFrame(()=>requestAnimationFrame(()=>setAnimated(true)));
  }
 }
 function goTo(index:number){setAnimated(true);setSlide(index+1)}

 return <div className="more-products-carousel" role="region" aria-roledescription="carousel" aria-label="More products">
  <div className="more-products-viewport">
   <div className="more-products-track" style={{transform:`translateX(-${slide*100}%)`,transition:animated?'transform 420ms ease':'none'}} onTransitionEnd={finishTransition}>
    {slides.map((image,index)=><div className="more-products-slide" key={`${image.src}-${index}`} aria-hidden={index!==slide}>
     <PhotoImage className="more-products-image-frame" imageClassName="more-products-image" src={image.src} alt={image.alt} sizes="(max-width: 740px) 100vw, 80vw"/>
    </div>)}
   </div>
   <button className="more-products-arrow more-products-arrow-left" type="button" aria-label="Previous photograph" onClick={()=>{setAnimated(true);setSlide(slide-1)}}><ChevronLeft size={24}/></button>
   <button className="more-products-arrow more-products-arrow-right" type="button" aria-label="Next photograph" onClick={()=>{setAnimated(true);setSlide(slide+1)}}><ChevronRight size={24}/></button>
  </div>
  <div className="more-products-dots" aria-label="Choose a photograph">
   {images.map((image,index)=><button key={image.src} type="button" className={`more-products-dot${selected===index?' is-active':''}`} aria-label={`Show photograph ${index+1} of ${images.length}`} aria-current={selected===index?'true':undefined} onClick={()=>goTo(index)}/>) }
  </div>
 </div>;
}
