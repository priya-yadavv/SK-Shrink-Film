import Image from 'next/image';

type PhotoImageProps={
 src:string;
 alt:string;
 sizes:string;
 className?:string;
 imageClassName?:string;
 priority?:boolean;
 objectPosition?:string;
};

export default function PhotoImage({src,alt,sizes,className='',imageClassName='',priority=false,objectPosition='center'}:PhotoImageProps){
 return <span className={`photo-image ${className}`}>
  <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={imageClassName} style={{objectPosition}}/>
 </span>;
}
