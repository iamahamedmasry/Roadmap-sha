export interface BlogPost {
  id: number;
  title: string;
  date: string;
  category: string;
  img: string;
  excerpt?: string;
  content?: string;
}

export const blogs: BlogPost[] = [
  { id: 1, title: 'Landing USD Remote Jobs from SL', date: '2024.01.12', category: 'Career', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=800&fit=crop', excerpt: 'Practical steps to get remote, dollar-paying roles while living in Sri Lanka.', content: 'Full post content for Landing USD Remote Jobs from SL (placeholder).' },
  { id: 2, title: 'Top 5 Tech Companies in Orion City', date: '2024.01.05', category: 'Tech', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop', excerpt: 'An inside look at the fastest hiring tech firms and how to stand out.', content: 'Full post content for Top 5 Tech Companies in Orion City (placeholder).' },
  { id: 3, title: 'CIMA vs CA Sri Lanka: Best for you?', date: '2023.12.28', category: 'Commerce', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=800&fit=crop', excerpt: 'Comparing costs, outcomes and career paths for two major accounting tracks.', content: 'Full post content for CIMA vs CA Sri Lanka (placeholder).' },
  { id: 4, title: 'Mastering LinkedIn for Lankan Devs', date: '2023.12.15', category: 'Strategy', img: 'https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=1200&h=800&fit=crop', excerpt: 'A short guide to optimizing your profile and networking to get interviews.', content: 'Full post content for Mastering LinkedIn (placeholder).' },
  { id: 5, title: 'OET Exam Guide for Nurses', date: '2023.12.01', category: 'Medicine', img: 'https://images.unsplash.com/photo-1505751172177-51ad1859f1e2?w=1200&h=800&fit=crop', excerpt: 'Everything nurses need to know about OET preparation and test day.', content: 'Full post content for OET Exam Guide (placeholder).' },
  { id: 6, title: 'Future of Agri-Tech in Jaffna', date: '2023.11.20', category: 'Agri', img: 'https://images.unsplash.com/photo-1495539406979-bf61750d38ad?w=1200&h=800&fit=crop', excerpt: 'How agri-tech startups are reshaping regional agriculture.', content: 'Full post content for Future of Agri-Tech (placeholder).' }
];
