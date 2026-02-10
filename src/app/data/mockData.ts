export interface NewsItem {
  id: string;
  title: string;
  description: string;
  subject: string;
  sourceType: 'Journal' | 'E-book' | 'Podcast' | 'Database';
  urgency: 'High' | 'Medium' | 'Low';
  publishDate: string;
  doi?: string;
  author?: string;
  image?: string;
}

export interface TrendingTopic {
  topic: string;
  count: number;
  trend: number[];
}

export const mockNewsItems: NewsItem[] = [
  {
    id: '1',
    title: 'Advances in Quantum Computing: A Comprehensive Review',
    description: 'This groundbreaking paper explores recent developments in quantum error correction and their implications for scalable quantum computers.',
    subject: 'STEM',
    sourceType: 'Journal',
    urgency: 'High',
    publishDate: '2026-02-09',
    doi: '10.1038/s41586-026-03456-7',
    author: 'Chen, L., Anderson, M.',
  },
  {
    id: '2',
    title: 'Digital Humanities: Mapping Medieval Trade Routes',
    description: 'An innovative approach to understanding historical commerce patterns using GIS technology and archival data analysis.',
    subject: 'Humanities',
    sourceType: 'E-book',
    urgency: 'Medium',
    publishDate: '2026-02-08',
    author: 'Rodriguez, S.',
  },
  {
    id: '3',
    title: 'Climate Change and Marine Biodiversity',
    description: 'New research reveals alarming trends in ocean acidification and its impact on coral reef ecosystems worldwide.',
    subject: 'STEM',
    sourceType: 'Journal',
    urgency: 'High',
    publishDate: '2026-02-07',
    doi: '10.1126/science.abg1234',
    author: 'Thompson, K., Lee, J.',
  },
  {
    id: '4',
    title: 'The Future of Academic Publishing: Open Access Models',
    description: 'A discussion on sustainable funding models for open access journals and their impact on scholarly communication.',
    subject: 'Social Sciences',
    sourceType: 'Podcast',
    urgency: 'Low',
    publishDate: '2026-02-06',
    author: 'Academic Insights Podcast',
  },
  {
    id: '5',
    title: 'Machine Learning in Medical Diagnostics',
    description: 'This study presents a novel deep learning framework for early detection of cardiovascular diseases using routine blood tests.',
    subject: 'STEM',
    sourceType: 'Journal',
    urgency: 'High',
    publishDate: '2026-02-05',
    doi: '10.1016/j.cell.2026.01.023',
    author: 'Patel, R., Williams, A.',
  },
  {
    id: '6',
    title: 'Postcolonial Literature and Identity Formation',
    description: 'An exploration of how contemporary African authors navigate themes of cultural identity and globalization in their works.',
    subject: 'Humanities',
    sourceType: 'E-book',
    urgency: 'Medium',
    publishDate: '2026-02-04',
    author: 'Okonkwo, C.',
  },
  {
    id: '7',
    title: 'Sustainable Urban Development: Case Studies',
    description: 'Comprehensive analysis of successful smart city initiatives in Copenhagen, Singapore, and Barcelona.',
    subject: 'Social Sciences',
    sourceType: 'Journal',
    urgency: 'Medium',
    publishDate: '2026-02-03',
    doi: '10.1080/13549839.2026.1876543',
    author: 'Nielsen, E., Tan, M.',
  },
  {
    id: '8',
    title: 'Neuroscience of Learning and Memory',
    description: 'Latest findings on neuroplasticity and its applications in educational psychology and cognitive training programs.',
    subject: 'STEM',
    sourceType: 'Database',
    urgency: 'High',
    publishDate: '2026-02-02',
    author: 'Garcia, M.',
  },
  {
    id: '9',
    title: 'Renaissance Art: New Attribution Studies',
    description: 'Recent technological advances in art authentication reveal previously unknown works by Old Masters.',
    subject: 'Humanities',
    sourceType: 'Journal',
    urgency: 'Low',
    publishDate: '2026-02-01',
    doi: '10.1111/artb.12789',
    author: 'Bernini, F.',
  },
  {
    id: '10',
    title: 'Blockchain Technology in Supply Chain Management',
    description: 'Practical applications of distributed ledger technology for improving transparency and efficiency in global logistics.',
    subject: 'STEM',
    sourceType: 'E-book',
    urgency: 'Medium',
    publishDate: '2026-01-31',
    author: 'Kumar, A., Zhang, W.',
  },
  {
    id: '11',
    title: 'Indigenous Knowledge Systems in Environmental Conservation',
    description: 'How traditional ecological knowledge can inform modern conservation strategies and biodiversity protection.',
    subject: 'Social Sciences',
    sourceType: 'Journal',
    urgency: 'High',
    publishDate: '2026-01-30',
    doi: '10.1016/j.ecoser.2026.01.012',
    author: 'Running Bear, T.',
  },
  {
    id: '12',
    title: 'Quantum Cryptography and Cybersecurity',
    description: 'Exploring the potential of quantum key distribution for creating unhackable communication networks.',
    subject: 'STEM',
    sourceType: 'Podcast',
    urgency: 'Medium',
    publishDate: '2026-01-29',
    author: 'TechTalk Weekly',
  },
];

export const trendingTopics: TrendingTopic[] = [
  {
    topic: 'Quantum Computing',
    count: 47,
    trend: [12, 18, 25, 31, 39, 42, 47],
  },
  {
    topic: 'Climate Change',
    count: 43,
    trend: [28, 32, 35, 37, 39, 41, 43],
  },
  {
    topic: 'Machine Learning',
    count: 38,
    trend: [15, 19, 23, 28, 32, 35, 38],
  },
  {
    topic: 'Open Access',
    count: 29,
    trend: [18, 20, 22, 24, 26, 28, 29],
  },
  {
    topic: 'Digital Humanities',
    count: 24,
    trend: [10, 13, 16, 18, 20, 22, 24],
  },
  {
    topic: 'Neuroscience',
    count: 22,
    trend: [14, 15, 17, 18, 19, 21, 22],
  },
];

export const subjects = ['All Subjects', 'STEM', 'Humanities', 'Social Sciences'];
export const sourceTypes = ['All Types', 'Journal', 'E-book', 'Podcast', 'Database'];
export const urgencyLevels = ['All Urgency', 'High', 'Medium', 'Low'];
