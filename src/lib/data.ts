import { ImagePlaceholder, PlaceHolderImages } from './placeholder-images';
import type { LucideIcon } from 'lucide-react';
import { Building2, DraftingCompass, Home, ClipboardList } from 'lucide-react';

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

export function getImage(id: string): ImagePlaceholder | undefined {
  return imageMap.get(id);
}

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: number;
  location: string;
  description: string;
  details: string;
  featuredImage: string;
  images: string[];
};

export const projects: Project[] = [
  {
    slug: 'modern-villa',
    title: 'Modern Villa',
    category: 'Residential',
    year: 2023,
    location: 'Malibu, California',
    description: 'A stunning synthesis of contemporary design and natural beauty, this villa overlooks the Pacific Ocean.',
    details: 'The Modern Villa project was conceived as a tranquil retreat that maximizes ocean views while maintaining privacy. Key features include an open-plan living space, floor-to-ceiling glass walls, and a seamless transition between indoor and outdoor areas. Sustainable materials and energy-efficient systems were core to the design, including a green roof and solar panel integration.',
    featuredImage: 'project-1-featured',
    images: ['project-1-img-1', 'project-1-img-2', 'project-1-img-3'],
  },
  {
    slug: 'urban-loft-conversion',
    title: 'Urban Loft Conversion',
    category: 'Renovation',
    year: 2022,
    location: 'Brooklyn, New York',
    description: 'Transforming a historic warehouse into a series of chic, light-filled residential lofts.',
    details: 'This project involved the adaptive reuse of a 19th-century warehouse. The design philosophy was to honor the building\'s industrial heritage by preserving elements like exposed brick walls and original timber beams, while introducing modern comforts and high-end finishes. Each loft features a unique layout, double-height ceilings, and large factory windows that flood the spaces with natural light.',
    featuredImage: 'project-2-featured',
    images: ['project-2-img-1', 'project-2-img-2', 'project-2-img-3'],
  },
  {
    slug: 'sentinel-eco-tower',
    title: 'Sentinel Eco-Tower',
    category: 'Commercial',
    year: 2024,
    location: 'Singapore',
    description: 'A visionary high-rise that integrates sustainable technology with a bold, futuristic aesthetic.',
    details: 'The Sentinel Eco-Tower is a landmark mixed-use development designed for the future. It incorporates vertical gardens, a rainwater harvesting system, and a facade with photovoltaic cells that generate a significant portion of the building\'s energy. The design features a unique twisting form that optimizes sun exposure and natural ventilation, reducing the need for artificial lighting and air conditioning.',
    featuredImage: 'project-3-featured',
    images: ['project-3-img-1', 'project-3-img-2', 'project-3-img-3'],
  },
];

export type Service = {
  title: string;
  Icon: LucideIcon;
  description: string;
};

export const services: Service[] = [
  {
    title: 'Architectural Design',
    Icon: Building2,
    description: 'From initial concept to final construction documents, we provide comprehensive design services for projects of all scales.'
  },
  {
    title: 'Interior Design',
    Icon: Home,
    description: 'Crafting beautiful and functional interior spaces that reflect your personality and lifestyle, ensuring a cohesive design.'
  },
  {
    title: 'Master Planning',
    Icon: DraftingCompass,
    description: 'Strategic planning and urban design for large-scale developments, creating vibrant and sustainable communities.'
  },
  {
    title: 'Construction Management',
    Icon: ClipboardList,
    description: 'Overseeing the construction process to ensure your project is built to the highest standards, on time and within budget.'
  }
];

export const about = {
  name: "Amritesh Gupta",
  title: "Principal Architect",
  bio: "With over 15 years of experience in architecture and urban design, Amritesh founded AstraCoder with a vision to create spaces that are not only aesthetically pleasing but also deeply connected to their environment and the people who inhabit them. Amritesh holds a Master of Architecture from Harvard University's Graduate School of Design and has led award-winning projects across the globe.",
  philosophy: "Our design philosophy is rooted in a belief that architecture can and should be a force for positive change. We prioritize sustainability, innovation, and a collaborative process. We listen closely to our clients to understand their dreams and needs, translating them into built forms that are both poetic and practical. Every line drawn is a step towards a more thoughtful, beautiful, and sustainable world.",
  imageId: "about-portrait"
}
