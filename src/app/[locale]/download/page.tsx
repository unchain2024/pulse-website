import {getTranslations,setRequestLocale} from 'next-intl/server';
import {DownloadDirect} from '@/components/site/DownloadDirect';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {const {locale}=await params;const t=await getTranslations({locale,namespace:'site.download'});return {title:t('title')+' | Neuron'};}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;setRequestLocale(locale);return <div className="page on" data-page="download"><DownloadDirect/></div>}
