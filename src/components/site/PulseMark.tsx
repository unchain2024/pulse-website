/** Neuron app icon (green rounded square with the white mark). */
export function PulseMark({className=''}:{className?:string}){return <img className={`pulse-brand-mark ${className}`} src="/assets/neuron-icon.svg" width={28} height={28} alt="" aria-hidden="true"/>;}

/** Full Neuron logo: black mark + "Neuron" wordmark, 107.6×26.33 as in the header and footer. */
export function PulseLogo({className='',alt=''}:{className?:string;alt?:string}){return <img className={`pulse-lockup ${className}`} src="/assets/neuron-logo.svg" width={108} height={26} alt={alt}/>;}
