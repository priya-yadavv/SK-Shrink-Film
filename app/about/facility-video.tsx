'use client';

import {useRef,useState} from 'react';
import {Play} from 'lucide-react';
import styles from './about.module.css';

export default function FacilityVideo(){
 const videoRef=useRef<HTMLVideoElement>(null);
 const [playing,setPlaying]=useState(false);

 function startPlayback(){
  const video=videoRef.current;
  if(video) void video.play().catch(()=>setPlaying(false));
 }

 return <div className={styles.videoPlayer}>
  <video ref={videoRef} className={styles.facilityVideo} width={1440} height={810} poster="/videos/IMG_6585-poster.jpg" controls playsInline preload="none" aria-label="SK Heat Shrink Sleeves manufacturing facility video" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)}>
   <source src="/videos/IMG_6585.mp4" type="video/mp4"/>
   Your browser does not support embedded video playback.
  </video>
  {!playing&&<button type="button" className={styles.videoPlayButton} onClick={startPlayback} aria-label="Play the SK Heat Shrink Sleeves manufacturing facility video"><Play size={27} fill="currentColor" strokeWidth={1.5}/></button>}
 </div>;
}
