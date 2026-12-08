'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './header.module.scss';
import { ButtonTag } from '../button';
import clsx from 'clsx';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import {
  FiArrowLeft,
  FiArrowRight,
  FiChevronDown,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import { ContentTag } from '../content';
import { Link } from '@/i18n/navigation';
import React from 'react';
import { useTranslations } from 'next-intl';
import { TranslateBoxTag } from '../translate-box';

function HeaderComponent() {
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [pathname, setPathname] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const { isMobile } = useBreakpoint();
  const t = useTranslations('Header');
  const isHomePage = /^\/(pt|en|es)?\/?$/.test(pathname);

  const menuItems = [
    { id: 'home', label: t('menuItems.home'), href: '/' },
    { id: 'about', label: t('menuItems.about'), href: '/about' },
    {
      id: 'services',
      label: t('menuItems.services.label'),
      href: '/service',
      subItems: [
        {
          id: '/service/gestao-de-custos-na-nuvem',
          label: t('menuItems.services.subMenu.service02'),
        },
        {
          id: '/service/infraestrutura-cloud',
          label: t('menuItems.services.subMenu.service01'),
        },
        {
          id: '/service/seguranca-e-governanca',
          label: t('menuItems.services.subMenu.service05'),
        },
        {
          id: '/service/dados-e-ia',
          label: t('menuItems.services.subMenu.service03'),
        },
        {
          id: '/service/ambiente-de-trabalho-moderno',
          label: t('menuItems.services.subMenu.service04'),
        },
        {
          id: '/service/inovacao-de-aplicacoes',
          label: t('menuItems.services.subMenu.service06'),
        },
      ],
    },
    {
      id: 'startups',
      label: t('menuItems.startup'),
      href: '/service/isv',
    },
    {
      id: 'blog',
      label: t('menuItems.blog.label'),
      href: '/blog',
      subItems: [
        { id: '/blog?tab=blog', label: t('menuItems.blog.subMenu.blog01') },
        { id: '/blog?tab=case', label: t('menuItems.blog.subMenu.blog02') },
        {
          id: '/blog?tab=rich_material',
          label: t('menuItems.blog.subMenu.blog03'),
        },
      ],
    },
    {
      id: 'partner',
      label: t('menuItems.partner.label'),
      href: '/partner/microsoft',
      subItems: [
        {
          id: '/partner/microsoft',
          label: t('menuItems.partner.subMenu.partner01'),
        },
      ],
    },
    {
      id: 'careers',
      label: t('menuItems.careers'),
      href: '/careers',
    },
    {
      id: 'contact',
      label: t('menuItems.contact'),
      href: '/contact',
    },
  ];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPathname(window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const homeHero = document.getElementById('home');
      const hasPassedHero = homeHero
        ? homeHero.getBoundingClientRect().bottom <= window.innerHeight
        : window.scrollY > 16;
      setIsScrolled(hasPassedHero);
      if (!isHomePage) return;
      let currentSection = '';

      for (const item of menuItems) {
        const section = document.getElementById(item.id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = item.id;
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname, isHomePage]);

  const handleClick = (item: (typeof menuItems)[number]) => {
    // se o item tiver submenu e estiver no mobile, abre o submenu
    if (isMobile && item.subItems) {
      setActiveSubMenu(item.id);
      return;
    }

    if (pathname === '/' && item.id === 'home') {
      scrollToSection(item.id);
    } else {
      window.location.href = item.href || '/';
      setMobileMenuOpen(false);
      setActiveSubMenu(null);
    }
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      const offset = 100;
      const top = section.offsetTop - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      setMobileMenuOpen(false);
      setActiveSubMenu(null);
    }
  };

  const isMenuItemActive = (id: string) => {
    if (pathname.startsWith('/service') && id === 'servicos') return true;
    if (pathname.startsWith('/blog') && id === 'blog') return true;
    if (pathname.startsWith('/partner') && id === 'partner') return true;
    if (pathname === '/') return activeSection === id;
    return false;
  };

  const renderMenuItems = () => (
    <ul className={styles.listMenu}>
      {menuItems.map(item => (
        <li key={item.id} className={clsx(styles.menuItem, styles.hoverGroup)}>
          <div className={styles.menuItemWrapper}>
            <ButtonTag
              label={item.label}
              icon={item.subItems && <FiChevronDown color={isHomePage && !isScrolled ? '#ffffff' : '#121212'} />}
              size={isMobile ? 'lg' : 'sm'}
              variant={isHomePage && !isScrolled ? 'tertiary' : 'inverse'}
              onClick={() => handleClick(item)}
              className={clsx(isMenuItemActive(item.id) && styles.activeMenu)}
            />
            {!isMobile && item.subItems && (
              <div className={styles.headerSubItems}>
                <ContentTag>
                  <ul className={styles.dropdownMenu}>
                    {item.subItems.map(sub => (
                      <li key={sub.id}>
                        <Link href={sub.id}>
                          <ButtonTag
                            label={sub.label}
                            size="sm"
                            variant="tertiary"
                            className={styles.subMenuItem}
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </ContentTag>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <header
      className={clsx(
        styles.header,
        isHomePage && styles.homeHeader,
        isHomePage && !isScrolled && styles.transparent,
        isScrolled && styles.scrolled
      )}
    >
      <div className={styles.topBar}>
        <TranslateBoxTag />
      </div>
      <div className={styles.headerContent}>
        <div className={styles.content}>
          <Link href="/" className={styles.logoHeader}>
            <Image
              src="/assets/png/teltec-logo.png"
              alt="Teltec"
              width={isMobile ? 100 : 135}
              height={isMobile ? 35 : 47}
            />
          </Link>

          {!isMobile && renderMenuItems()}

          {isMobile && (
            <div
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setActiveSubMenu(null);
              }}
              className={styles.circleOpenMenu}
            >
              <FiMenu color="#fafafa" size={30} />
            </div>
          )}
        </div>

        {/* Mobile menu */}
        {isMobile && mobileMenuOpen && (
          <div className={styles.mobileMenuOverlay} data-submenu={activeSubMenu !== null || undefined}>
            <div className={styles.headerMenuMobile}>
              {activeSubMenu != null ? (
                <div className={styles.circleCloseMenuGray}>
                  <FiArrowLeft
                    onClick={() => setActiveSubMenu(null)}
                    size={20}
                  />
                </div>
              ) : (
                <Image
                  src="/assets/png/teltec-logo.png"
                  alt="Teltec"
                  width={100}
                  height={35}
                  className={styles.logoHeader}
                />
              )}

              <div
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  setActiveSubMenu(null);
                }}
                className={styles.circleCloseMenu}
              >
                <FiX color="#fafafa" size={30} />
              </div>
            </div>
            {!activeSubMenu ? (
              <ul className={styles.mobileMenuContent}>
                <TranslateBoxTag />

                {menuItems.map(item => (
                  <li
                    key={item.id}
                    onClick={() => handleClick(item)}
                    className={styles.menuItemMobile}
                  >
                    <span>{item.label}</span>

                    <FiArrowRight size={20} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className={styles.mobileSubMenu}>
                <ul>
                  {menuItems
                    .find(m => m.id === activeSubMenu)
                    ?.subItems?.map(sub => (
                      <li
                        key={sub.id}
                        className={styles.menuItemMobile}
                        onClick={() => (window.location.href = sub.id)}
                      >
                        <span>{sub.label}</span>
                        <FiArrowRight size={20} />
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default React.memo(HeaderComponent);
