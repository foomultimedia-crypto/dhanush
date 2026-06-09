export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Residential' | 'Public' | 'Installation';
  status: 'Completed' | 'In Progress' | 'Concept';
  year: string;
  location: string;
  area: string;
  description: string;
  imageUrl: string;
  specifications: { label: string; value: string }[];
}

export interface ArchiveRecord {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  location: string;
  budget: string;
  message: string;
  date: string;
  status: string;
}
