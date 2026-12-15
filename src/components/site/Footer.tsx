import {PulseLogo} from './PulseMark';
import Link from 'next/link';
import {useTranslations,useLocale} from 'next-intl';
import s from './Footer.module.css';
export function Footer(){const t=useTranslations('site.footer'),locale=useLocale();
 const links=(items:string[][])=>items.map(([key,path])=><li key={key}>{t.rich(key,{a:c=><Link href={`/${locale}/${path}`}>{c}</Link>})}</li>);
 return <footer className={s.footer}><div className="wrap"><div className={s.top}><div className={s.brand}><Link href={`/${locale}`} className="pulse-logo"><PulseLogo alt="Neuron"/></Link><p>{t('tagline')}</p><a href="https://www.the-unchain.com/" className={s.by}>BY UNCHAIN ↗</a></div><nav className={s.columns}><div><h4>{t('resources')}</h4><ul>{links([['helpCenter','help'],['security','security'],['contactUs','contact']])}</ul></div><div><h4>{t('company')}</h4><ul><li><a href="https://www.the-unchain.com/">UNCHAIN ↗</a></li></ul></div></nav></div><div className={s.bottom}><span>{t('unchainInc2026')}</span><ul>{links([['terms','terms'],['privacy','privacy'],['subprocessors','subprocessors'],['externalTransmission','external-transmission']])}</ul></div></div></footer>
}
