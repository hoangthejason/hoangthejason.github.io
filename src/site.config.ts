export const SITE = {
  title: 'Minh-Hoang Nguyen',
  description: 'Minh-Hoang Nguyen · Computer Science at HCMUT. Research, projects and writing on Vietnamese NLP, multimodal retrieval and machine learning.',
  url: 'https://hoangthejason.github.io',
  author: 'Minh-Hoang Nguyen',
  locale: 'en-US',
  ogImage: '/social-card.png'
} as const;

export const ARCHIVE_NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/courses', label: 'Courses' },
  { href: '/research', label: 'Research' },
  { href: '/papers', label: 'Papers' },
  { href: '/datasets', label: 'Datasets' },
  { href: '/tags', label: 'Tags' },
  { href: '/about', label: 'About' }
] as const;

export const COLLECTION_LABELS = {
  blog: 'Blog',
  courses: 'Course Note',
  research: 'Research Note',
  papers: 'Paper Note',
  datasets: 'Dataset Note'
} as const;

export const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/research', label: 'Research' },
  { href: '/#projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/courses', label: 'Courses' },
  { href: '/cv/', label: 'CV' }
] as const;
