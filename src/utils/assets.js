import studentAvatar from '@/assets/images/student-avatar.png'
import competitionPoster from '@/assets/images/competition-poster.png'
import dashboardHero from '@/assets/images/dashboard-hero.png'
import dashboardCollaboration from '@/assets/images/dashboard-collaboration.png'
import dashboardDevice from '@/assets/images/dashboard-device.png'
import group7 from '@/assets/images/group-7.png'
import hackathonNusantara from '@/assets/images/hackathon-nusantara.svg'
import logo from '@/assets/logos/LOGO_SYNCHRO.png'
import logoOrange from '@/assets/logos/LOGO_SYNCHRO_ORANGE.png'
import logoMark from '@/assets/logos/synchro-logo.svg'
import logoMarkWhite from '@/assets/logos/synchro-logo-white.svg'
import placeholderPoster from '@/assets/placeholders/image-poster.svg'
import placeholderIllustration from '@/assets/placeholders/image-illustration.svg'
import placeholderIcon from '@/assets/placeholders/icon-placeholder.svg'

const iconModules = import.meta.glob('../assets/icons/*.svg', { eager: true, import: 'default' })
const specModules = import.meta.glob('../assets/icons/specs/*.svg', { eager: true, import: 'default' })

const iconByName = Object.fromEntries(
  Object.entries(iconModules).map(([path, url]) => [path.split('/').pop().replace('.svg', ''), url]),
)

export const specIcons = Object.fromEntries(
  Object.entries(specModules).map(([path, url]) => [path.split('/').pop().replace('spec-', '').replace('.svg', ''), url]),
)

export const assets = {
  studentAvatar,
  competitionPoster,
  dashboardHero,
  dashboardCollaboration,
  dashboardDevice,
  group7,
  hackathonNusantara,
  logo,
  logoOrange,
  logoMark,
  logoMarkWhite,
  placeholderPoster,
  placeholderIllustration,
  placeholderIcon,
  ...iconByName,
}

export function getIcon(name) {
  return assets[name] ?? placeholderIcon
}

export function getSpecIcon(specName) {
  const slugByName = {
    Teknologi: 'teknologi',
    Desain: 'desain',
    Bisnis: 'bisnis',
    Pemasaran: 'pemasaran',
    Riset: 'riset',
    Penulisan: 'penulisan',
    Multimedia: 'multimedia',
    Teknik: 'teknik',
    Manajemen: 'manajemen',
    Sains: 'sains',
    Kesehatan: 'kesehatan',
    Edukasi: 'edukasi',
    'Sosial & Humaniora': 'sosial',
    'Hukum & Kebijakan': 'hukum',
    'Lingkungan & Keberlanjutan': 'lingkungan',
  }
  return specIcons[slugByName[specName]] ?? placeholderIcon
}
