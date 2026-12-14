/** Pulse symbol alone (green mark from the 2026-12 brand, Figma "Website · Draft 3"). */
export function PulseMark({className=''}:{className?:string}){return <img className={`pulse-brand-mark ${className}`} src="/assets/pulse-mark.svg" width={28} height={28} alt="" aria-hidden="true"/>;}

/** Full Pulse logo: green mark + "pulse" wordmark, 100×36.585 as in the Figma header and footer. */
export function PulseLogo({className='',alt=''}:{className?:string;alt?:string}){return <img className={`pulse-lockup ${className}`} src="/assets/pulse-lockup.svg" width={100} height={36.585} alt={alt}/>;}
