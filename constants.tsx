
import { Service, ServiceCategory, Project, TechItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Desarrollo Web',
    category: ServiceCategory.WEB,
    icon: 'code',
    description: 'Sitios web corporativos, tiendas online y landing pages optimizadas para velocidad y SEO.',
    features: ['E-commerce', 'Landing Pages', 'CMS a medida'],
    priceRange: 'S/ 1,200'
  },
  {
    id: 'graphic-design',
    title: 'Diseño Gráfico',
    category: ServiceCategory.DESIGN,
    icon: 'palette',
    description: 'Identidad visual impactante. Desde logotipos hasta material publicitario para redes sociales.',
    features: ['Branding', 'Flyers Digitales', 'UI/UX Kits'],
    priceRange: 'S/ 450'
  },
  {
    id: 'mobile-apps',
    title: 'Apps Móviles',
    category: ServiceCategory.MOBILE,
    icon: 'smartphone',
    description: 'Aplicaciones nativas e híbridas diseñadas para ofrecer la mejor experiencia de usuario.',
    features: ['iOS & Android', 'Progressive Web Apps', 'Mantenimiento'],
    priceRange: 'S/ 2,500'
  },
  {
    id: 'automation',
    title: 'Automatización',
    category: ServiceCategory.AUTOMATION,
    icon: 'smart_toy',
    description: 'Optimizamos tus procesos de negocio con bots inteligentes, integraciones CRM y flujos automáticos.',
    features: ['Chatbots WhatsApp', 'CRM Integrations', 'Email Auto'],
    priceRange: 'S/ 850'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Tienda de Moda Huaraz',
    category: 'Desarrollo Web',
    tag: 'E-commerce',
    imageUrl: 'https://picsum.photos/seed/web1/800/600',
    description: 'Plataforma completa de comercio electrónico con pasarela de pagos integrada.'
  },
  {
    id: '2',
    title: 'App de Inventario Logístico',
    category: 'Software',
    tag: 'SaaS',
    imageUrl: 'https://picsum.photos/seed/app1/800/600',
    description: 'Aplicación móvil para el control de stock en almacenes con escaneo de código.'
  },
  {
    id: '3',
    title: 'Landing Corporativa',
    category: 'Web',
    tag: 'Landing Page',
    imageUrl: 'https://picsum.photos/seed/web2/800/600',
    description: 'Diseño minimalista de alto impacto para consultora financiera.'
  },
  {
    id: '4',
    title: 'Sistema de Reservas',
    category: 'Automatización',
    tag: 'Booking',
    imageUrl: 'https://picsum.photos/seed/auto1/800/600',
    description: 'Automatización para clínica dental: agenda online y recordatorios.'
  },
  {
    id: '5',
    title: 'Flyer Promocional Evento',
    category: 'Diseño',
    tag: 'Branding',
    imageUrl: 'https://picsum.photos/seed/design1/800/600',
    description: 'Campaña gráfica para lanzamiento de producto en redes sociales.'
  },
  {
    id: '6',
    title: 'Portal Educativo',
    category: 'Web',
    tag: 'LMS',
    imageUrl: 'https://picsum.photos/seed/web3/800/600',
    description: 'Plataforma de cursos online con gestión de usuarios y certificados.'
  }
];

export const TECH_STACK: TechItem[] = [
  { name: 'HTML5', icon: 'html', color: 'text-orange-500' },
  { name: 'JavaScript', icon: 'javascript', color: 'text-yellow-400' },
  { name: 'React', icon: 'data_object', color: 'text-cyan-400' },
  { name: 'Node.js', icon: 'terminal', color: 'text-green-500' },
  { name: 'Python', icon: 'code', color: 'text-indigo-400' },
  { name: 'AWS', icon: 'cloud', color: 'text-orange-400' },
  { name: 'Figma', icon: 'draw', color: 'text-pink-400' }
];
