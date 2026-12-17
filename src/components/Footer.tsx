import Link from 'next/link';
import React from 'react';
import { siteDetails } from '@/data/siteDetails';
import { footerDetails } from '@/data/footer';
import { getPlatformIconByName } from '@/utils';
import Image from "next/image";
import CookiePreferencesButton from "./CookiePreferencesButton";
const Footer: React.FC = () => {
    return (
        <footer className="bg-hero-background text-foreground py-10">
            <div className="max-w-7xl w-full mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
                <div>
                    <Link href="/" className="flex items-center gap-2">
                        

            <Image
              src="/images/logo.png"
              alt="PaletDepo Logo"
              width={64}
              height={64}
              priority
              className="min-w-fit"
            />

                        <span className="manrope text-xl font-semibold">
                            {siteDetails.siteName}
                        </span>
                    </Link>
                    <p className="mt-3.5 text-foreground-accent">
                        {footerDetails.subheading}
                    </p>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-4">Linkler</h4>
                    <ul className="text-foreground-accent">
                        {footerDetails.quickLinks.map(link => (
                            <li key={link.text}>
                                {/* Telefonda dokunma alanı 44 piksel; geniş ekranda satır aralığı eskisiyle aynı */}
                                <Link href={link.url} className="inline-block py-2 md:py-1 hover:text-foreground">{link.text}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-4">İletişim</h4>

                    {footerDetails.email && <a href={`mailto:${footerDetails.email}`}  className="block py-2 md:py-0 text-foreground-accent hover:text-foreground">E-posta: {footerDetails.email}</a>}

                    {footerDetails.telephone && <a href={`tel:${footerDetails.telephone.replace(/\s+/g, "")}`} className="block py-2 md:py-0 text-foreground-accent hover:text-foreground">Telefon: {footerDetails.telephone}</a>}
                    {footerDetails.address && <p className="py-2 md:py-0 text-foreground-accent">Adres: {footerDetails.address}</p>}
                    
                    {footerDetails.socials && (
                        <div className="mt-2.5 -ml-2.5 flex items-center flex-wrap">
                            {Object.keys(footerDetails.socials).map(platformName => {
                                if (platformName && footerDetails.socials[platformName]) {
                                    return (
                                        <a
                                            href={footerDetails.socials[platformName]}
                                            key={platformName}
                                            aria-label={`Memnun Depo ${platformName}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex h-11 w-11 items-center justify-center hover:text-foreground"
                                        >
                                            {getPlatformIconByName(platformName)}
                                        </a>
                                    )
                                }
                            })}
                        </div>
                    )}
                </div>
            </div>
            <div className="mt-8 md:text-center text-foreground-accent px-6">
            <p>
                Copyright &copy; {new Date().getFullYear()} {siteDetails.siteName}.  Tüm hakları saklıdır.
            </p>
            <p><strong>
            Memnun Depo Nakliyat Lojistik San. ve Tic. LTD. ŞTİ. markasıdır.</strong></p>
            <p className="mt-3 text-base">
                <Link href="/gizlilik-politikasi" className="inline-block py-2.5 md:py-0 underline underline-offset-2 hover:text-foreground">Gizlilik Politikası</Link>
                <span aria-hidden="true"> · </span>
                <CookiePreferencesButton />
            </p>
            </div>
        </footer>
    );
};

export default Footer;
