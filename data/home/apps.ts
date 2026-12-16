export interface DevelopedApp {
  readonly id: string;
  readonly name: string;
  readonly href: string;
  readonly host: string;
  readonly iconSrc: string;
  readonly iconSurface?: 'light' | 'dark';
  readonly iconFit?: 'cover' | 'contain';
  readonly iconPadding?: 'none' | 'sm' | 'md';
  readonly status?: string;
}

export interface AppBrandGroup {
  readonly id: string;
  readonly label: string;
  readonly logoSrc: string;
  readonly logoAlt: string;
  readonly logoKind?: 'mark' | 'wordmark';
  readonly orbitDirection?: 'normal' | 'reverse';
  readonly orbitRotation?: number;
  readonly apps: readonly DevelopedApp[];
}

export const developedAppGroups: readonly AppBrandGroup[] = [
  {
    id: 'arxenova-social',
    label: 'ARXENOVA SOCIAL',
    logoSrc: '/arxenovasocial-logo.webp',
    logoAlt: 'Arxenova Social',
    logoKind: 'mark',
    orbitDirection: 'normal',
    orbitRotation: -8,
    apps: [
      {
        id: 'arxenova-games',
        name: 'Games',
        href: 'https://play.arxenovasocial.com',
        host: 'play.arxenovasocial.com',
        iconSrc: '/images/apps/play-arxenova.webp',
        iconSurface: 'dark',
        iconFit: 'contain',
        iconPadding: 'sm',
      },
      {
        id: 'arxenova-journal',
        name: 'Journal',
        href: 'https://unspoken.arxenovasocial.com',
        host: 'unspoken.arxenovasocial.com',
        iconSrc: '/images/apps/unspoken.svg',
        iconSurface: 'dark',
        iconFit: 'contain',
        iconPadding: 'md',
      },
    ],
  },
  {
    id: 'pln-indonesia-power',
    label: 'PLN INDONESIA POWER',
    logoSrc: '/images/clients/PLN-INDONESIAPOWER-LOGO.png',
    logoAlt: 'PLN Indonesia Power',
    logoKind: 'wordmark',
    orbitDirection: 'reverse',
    orbitRotation: 7,
    apps: [
      {
        id: 'pln-absensi',
        name: 'Absensi',
        href: 'https://absensi.pltgucilegon.com/',
        host: 'absensi.pltgucilegon.com',
        iconSrc: '/images/apps/absensi-default.svg',
        iconSurface: 'dark',
        iconFit: 'contain',
        iconPadding: 'md',
        status: 'Coming soon',
      },
      {
        id: 'pln-tos',
        name: 'TOS',
        href: 'https://tos.pltgucilegon.com/login',
        host: 'tos.pltgucilegon.com',
        iconSrc: '/images/apps/pln-tos-logo.webp',
        iconSurface: 'dark',
        iconFit: 'cover',
        iconPadding: 'none',
      },
      {
        id: 'pln-aditya',
        name: 'Aditya',
        href: 'https://aditya.pltgucilegon.com/',
        host: 'aditya.pltgucilegon.com',
        iconSrc: '/images/apps/aditya-logo.webp',
        iconSurface: 'light',
        iconFit: 'contain',
        iconPadding: 'sm',
      },
      {
        id: 'pln-form',
        name: 'Form',
        href: 'https://form.pltgucilegon.com',
        host: 'form.pltgucilegon.com',
        iconSrc: '/images/apps/form-pltgu.webp',
        iconSurface: 'dark',
        iconFit: 'cover',
        iconPadding: 'none',
      },
    ],
  },
];
