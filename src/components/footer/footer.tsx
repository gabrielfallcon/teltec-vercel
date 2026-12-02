'use client';

import { Link } from '@/i18n/navigation';
import styles from './footer.module.scss';
import { ButtonTag } from '../button';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiChevronDown,
  FiChevronUp,
} from 'react-icons/fi';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

const socialLinks = {
  instagram: 'https://www.instagram.com/teltecdata/',
  linkedin: 'https://www.linkedin.com/company/teltec-data',
  whatsapp: 'https://wa.me/554891853696',
  youtube: 'https://www.youtube.com/@teltecdata',
};

export function redirectToSocial(media: keyof typeof socialLinks) {
  const url = socialLinks[media];
  if (url) window.open(url, '_blank');
}

function FooterComponent() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();
  const t = useTranslations('Footer');

  const scrollToSection = (id: string) => {
    if (window.location.pathname === '/') {
      // Já está na home → rola direto
      const section = document.getElementById(id);
      if (section) {
        const offset = 100;
        const top = section.offsetTop - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else {
      // Vai para a home e adiciona hash
      router.push(`/#${id}`);
    }
  };

  const toggleAccordion = (index: number) => {
    if (!isMobile) return;
    setOpenIndexes(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const accordionData = [
    {
      title: t('accordionData.TeltecData.title'),
      links: [
        { label: t('accordionData.TeltecData.links.home'), sectionId: 'home' },
        {
          label: t('accordionData.TeltecData.links.careers'),
          path: '/careers',
        },
        {
          label: t('accordionData.TeltecData.links.contact'),
          path: '/contact',
        },
        {
          label: t('accordionData.TeltecData.links.complaint'),
          path: 'https://www.contatoseguro.com.br/teltec',
          istarget: true,
        },
      ],
    },
    {
      title: t('accordionData.Services.title'),
      links: [
        {
          label: t('accordionData.Services.links.service02'),
          path: '/service/gestao-de-custos-na-nuvem',
        },
        {
          label: t('accordionData.Services.links.service01'),
          path: '/service/infraestrutura-cloud',
        },
        {
          label: t('accordionData.Services.links.service05'),
          path: '/service/seguranca-e-governanca',
        },
        {
          label: t('accordionData.Services.links.service03'),
          path: '/service/dados-e-ia',
        },
        {
          label: t('accordionData.Services.links.service04'),
          path: '/service/ambiente-de-trabalho-moderno',
        },
        {
          label: t('accordionData.Services.links.service06'),
          path: '/service/inovacao-de-aplicacoes',
        },
      ],
    },
    {
      title: t('accordionData.Startups.title'),

      links: [
        {
          label: t('accordionData.Startups.links.startup01'),
          path: '/service/isv',
        },
      ],
    },
    {
      title: t('accordionData.MundoData.title'),
      links: [
        {
          label: t('accordionData.MundoData.links.blog'),
          path: '/blog?tab=blog',
        },
        {
          label: t('accordionData.MundoData.links.cases'),
          path: '/blog?tab=cases',
        },
        {
          label: t('accordionData.MundoData.links.materials'),
          path: '/blog?tab=materials',
        },
      ],
    },
    {
      title: t('accordionData.Partners.title'),
      links: [
        {
          label: t('accordionData.Partners.links.microsoft'),
          path: '/partner/microsoft',
        },
      ],
    },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <footer className={styles.footer}>
      <svg className={styles.footerLink} viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0v35h290l48 25h180l42-25h270l45 25h180l45-25h100V0"/><circle cx="338" cy="60" r="4"/><circle cx="875" cy="60" r="4"/></svg>
      <div className={styles.footerContent}>
        <div className={styles.listLinkUtils}>
          {accordionData.map((section, index) => (
            <div key={index} className={styles.accordionItem}>
              <button
                className={styles.accordionHeader}
                onClick={() => toggleAccordion(index)}
              >
                <h3>{section.title}</h3>
                {isMobile &&
                  (openIndexes.includes(index) ? (
                    <FiChevronUp size={20} color="#fff" />
                  ) : (
                    <FiChevronDown size={20} color="#fff" />
                  ))}
              </button>
              <ul
                className={`${styles.accordionContent} ${
                  isMobile || openIndexes.includes(index) ? styles.open : ''
                }`}
              >
                {isMobile
                  ? openIndexes.length !== 0 &&
                    openIndexes.includes(index) &&
                    section.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        {link.sectionId ? (
                          <button
                            type="button"
                            onClick={() => scrollToSection(link.sectionId)}
                            className={styles.linkButton}
                          >
                            {link.label}
                          </button>
                        ) : (
                          <Link
                            target={link.istarget ? '_blank' : undefined}
                            href={link.path || ''}
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))
                  : section.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        {link.sectionId ? (
                          <button
                            type="button"
                            onClick={() => scrollToSection(link.sectionId)}
                            className={styles.linkButton}
                          >
                            {link.label}
                          </button>
                        ) : (
                          <Link
                            target={link.istarget ? '_blank' : undefined}
                            href={link.path || ''}
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.listContacts}>
          <div className={styles.itemContact}>
            <p>{t('address')}</p>
            <Link
              href="https://maps.google.com/?q=R. Henri Dunant, 873 – Chácara Santo Antônio, São Paulo"
              target="_blank"
              rel="noopener noreferrer"
            >
              R. Henri Dunant, 873 - Chácara Santo Antônio, São Paulo
              <FiArrowUpRight size={20} color="#fafafa" />
            </Link>
          </div>
          <div className={styles.itemContact}>
            <p>{t('contact')}</p>
            <Link
              href="mailto:contato@teltecdata.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              contato@teltecdata.com{' '}
              <FiArrowUpRight size={20} color="#fafafa" />
            </Link>
          </div>
          <div className={styles.itemContact}>
            <p>{t('dataProtectionOfficer')}</p>
            <Link
              href="mailto:dpo@teltecdata.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              dpo@teltecdata.com <FiArrowUpRight size={20} color="#fafafa" />
            </Link>
          </div>
          <div className={styles.itemContact}>
            <p>{t('phone')}</p>
            <Link
              href="tel:+551135086180"
              target="_blank"
              rel="noopener noreferrer"
            >
              (11) 3508-6180 <FiArrowUpRight size={20} color="#fafafa" />
            </Link>
          </div>
        </div>

        <div className={styles.copyright}>
          <Link target="_blank" href="/policy-security">
            {t('policy')}
          </Link>
          <div>
            <Link target="_blank" href="/policy-security">
              {t('privacy')}
            </Link>
            <Link
              target="_blank"
              href="https://teltecsolutions.com.br/politica-corporativa-de-seguranca-da-informacao.pdf?v=4"
            >
              {t('corporate')}
            </Link>
          </div>
        </div>

        <div className={styles.listButtons}>
          <ul>
            <li>
              <ButtonTag
                label=""
                size="sm"
                variant="inverse"
                icon={
                  <Image
                    alt="whatsapp"
                    src="/assets/png/whatsapp.png"
                    width={22}
                    height={22}
                  />
                }
                onClick={() => redirectToSocial('whatsapp')}
              />
            </li>
            <li>
              <ButtonTag
                label=""
                size="sm"
                variant="inverse"
                icon={
                  <Image
                    alt="linkedin"
                    src="/assets/png/linkedin.png"
                    width={22}
                    height={22}
                  />
                }
                onClick={() => redirectToSocial('linkedin')}
              />
            </li>
            <li>
              <ButtonTag
                label=""
                size="sm"
                variant="inverse"
                icon={
                  <Image
                    alt="youtube"
                    src="/assets/png/youtube.png"
                    width={22}
                    height={22}
                  />
                }
                onClick={() => redirectToSocial('youtube')}
              />
            </li>
            <li>
              <ButtonTag
                label=""
                size="sm"
                variant="inverse"
                icon={
                  <Image
                    alt="instagram"
                    src="/assets/png/instagram.png"
                    width={22}
                    height={22}
                  />
                }
                onClick={() => redirectToSocial('instagram')}
              />
            </li>
          </ul>

          <div className={styles.boxBackToUp}>
            {!isMobile && <span>{t('toBackTop')}</span>}
            <div className={styles.circleBtn} onClick={scrollToTop}>
              <FiArrowUp size={18} color="#121212" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterComponent;
