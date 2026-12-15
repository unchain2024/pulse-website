import {getTranslations,setRequestLocale} from 'next-intl/server';
import {ContactForm} from '@/components/site/ContactForm';
import {inter} from '@/components/site/homepage/font';
import hp from '@/components/site/homepage/Homepage.module.css';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {const {locale}=await params;const t=await getTranslations({locale,namespace:'site.contact'});return {title:t('title')+' | Neuron'};}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;setRequestLocale(locale);return <div className={`page on hp ${inter.variable} ${hp.root}`} data-page="contact"><ContactForm/></div>}
