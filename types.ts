
export enum ServiceCategory {
  WEB = 'Desarrollo Web',
  MOBILE = 'Aplicaciones Móviles',
  AUTOMATION = 'Automatizaciones',
  DESIGN = 'Diseño Gráfico'
}

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  icon: string;
  features: string[];
  priceRange?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  tag: string;
  description: string;
}

export interface TechItem {
  name: string;
  icon: string;
  color: string;
}
