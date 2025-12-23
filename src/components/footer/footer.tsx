'use client';

import Link from 'next/link';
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

const accordionData = [
  {
    title: 'Teltec Data',
    links: [
      { label: 'Início', sectionId: 'home' },
      { label: 'Quem somos', path: '/about' },
      { label: 'Carreiras', path: '/careers' },
      { label: 'Fale conosco', path: '/contact' },
    ],
  },
  {
    title: 'Serviços',
    links: [
      {
        label: 'Gestão de Custos na Nuvem',
        path: '/service/gestao-de-custos-na-nuvem',
      },
      { label: 'Infraestrutura Cloud', path: '/service/infraestrutura-cloud' },
      {
        label: 'Segurança e Governança',
        path: '/service/seguranca-e-governanca',
      },
      { label: 'Dados e IA', path: '/service/dados-e-ia' },
      {
        label: 'Ambiente de Trabalho Moderno',
        path: '/service/ambiente-de-trabalho-moderno',
      },
      {
        label: 'Inovação de Aplicações',
        path: '/service/inovacao-de-aplicacoes',
      },
    ],
  },
  {
    title: 'Startup',
    links: [{ label: 'ISV', path: '/service/isv' }],
  },
  {
    title: 'Mundo Data',
    links: [
      { label: 'Blog', path: '/blog?tab=blog' },
      { label: 'Cases', path: '/blog?tab=cases' },
      { label: 'Materiais ricos', path: '/blog?tab=materials' },
    ],
  },
  {
    title: 'Parceiros',
    links: [{ label: 'Microsoft', path: '/partner/microsoft' }],
  },
];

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
                          <Link href={link.path || ''}>{link.label}</Link>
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
                          <Link href={link.path || ''}>{link.label}</Link>
                        )}
                      </li>
                    ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.listContacts}>
          <div className={styles.itemContact}>
            <p>Endereço</p>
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
            <p>Contato</p>
            <Link
              href="mailto:contato@teltecdata.com.br"
              target="_blank"
              rel="noopener noreferrer"
            >
              contato@teltecdata.com.br{' '}
              <FiArrowUpRight size={20} color="#fafafa" />
            </Link>
          </div>
          <div className={styles.itemContact}>
            <p>Data Protection Officer</p>
            <Link
              href="mailto:dpo@teltecdata.com.br"
              target="_blank"
              rel="noopener noreferrer"
            >
              dpo@teltecdata.com.br <FiArrowUpRight size={20} color="#fafafa" />
            </Link>
          </div>
          <div className={styles.itemContact}>
            <p>Telefone</p>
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
            © 2025 Teltec Data 2025. Todos os direitos reservados.
          </Link>
          <div>
            <Link target="_blank" href="/policy-security">
              Política de Privacidade
            </Link>
            <Link
              target="_blank"
              href="https://teltecsolutions.com.br/politica-corporativa-de-seguranca-da-informacao.pdf?v=4"
            >
              Política Corporativa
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
            {!isMobile && <span>Voltar ao topo</span>}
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
