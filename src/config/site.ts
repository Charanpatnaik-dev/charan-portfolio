import heroWorkspaceImg from '../assets/images/hero_studio_desk_1797643184415.jpg';
import aboutWorkspaceImg from '../assets/images/about_workspace_detail_1797643184252.jpg';

/**
 * Centralized portfolio configuration.
 * Update personal contact details and links here.
 * Empty strings render as honest placeholders (no fake links/details).
 */

export interface SocialLinkConfig {
  label: string;
  url: string;
  /** lucide icon name hint handled in component */
  key: 'github' | 'linkedin' | 'instagram' | 'x' | 'whatsapp' | 'email';
}

export const SITE_CONFIG = {
  brand: {
    primary: 'CHARAN',
    secondary: 'PATNAIK',
    fullName: 'Charan Patnaik',
    role: 'Independent Freelance Web Developer & Digital Solutions Builder',
    tagline: 'Thoughtful websites and digital solutions for businesses that want to grow.',
    shortTagline: 'Digital experiences, built with intent.',
  },
  availability: {
    isAvailable: true,
    label: 'Available for projects',
  },
  contact: {
    email: 'charanpatnaik.work@gmail.com',
    /** Digits only with country code */
    whatsappNumber: '917842426635',
    whatsappDisplay: '+91 78424 26635',
    /** Prefilled WhatsApp message */
    whatsappMessage: "Hi Charan, I'd like to discuss a project.",
    emailPlaceholder: 'Email coming soon',
    whatsappPlaceholder: 'WhatsApp coming soon',
  },
  socials: [
    { label: 'GitHub', url: 'https://github.com/Charanpatnaik-dev', key: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/charan-patnaik-pakki-b60474392/', key: 'linkedin' },
    { label: 'Instagram', url: 'https://www.instagram.com/charanpatnaik.dev/', key: 'instagram' },
  ] as SocialLinkConfig[],
  media: {
    heroWorkspace: heroWorkspaceImg,
    aboutWorkspace: aboutWorkspaceImg,
    aboutPortrait: '',
  },
} as const;

export function getWhatsAppUrl(): string {
  const num = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, '');
  if (!num) return '';
  const text = encodeURIComponent(SITE_CONFIG.contact.whatsappMessage);
  return `https://wa.me/${num}?text=${text}`;
}
