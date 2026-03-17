export type UserRole = 'client' | 'architect' | 'contractor' | 'supplier';
export type ProjectStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';
export type BidStatus = 'pending' | 'accepted' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  company?: string;
  location: string;
  phone: string;
  bio: string;
  rating: number;
  reviewCount: number;
  completedProjects: number;
  memberSince: string;
  verified: boolean;
  specializations?: string[];
  portfolio?: PortfolioItem[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  category: string;
  year: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  clientId: string;
  clientName: string;
  clientAvatar: string;
  category: string;
  budget: { min: number; max: number };
  location: string;
  deadline: string;
  status: ProjectStatus;
  createdAt: string;
  skills: string[];
  bidsCount: number;
  views: number;
  image: string;
}

export interface Bid {
  id: string;
  projectId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userRole: UserRole;
  userRating: number;
  amount: number;
  duration: string;
  proposal: string;
  status: BidStatus;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantRole: UserRole;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Supplier {
  id: string;
  name: string;
  logo: string;
  category: string;
  description: string;
  location: string;
  rating: number;
  reviewCount: number;
  products: string[];
  verified: boolean;
  minOrder: string;
  deliveryTime: string;
}

export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  rating: number;
  comment: string;
  projectTitle: string;
  date: string;
}

export const users: User[] = [
  {
    id: '1',
    name: 'Robert Chen',
    email: 'robert@buildcorp.com',
    role: 'client',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    company: 'BuildCorp Developers',
    location: 'New York, NY',
    phone: '+1 555 123 4567',
    bio: 'Real estate developer with 15+ years of experience in commercial and residential projects.',
    rating: 4.8,
    reviewCount: 24,
    completedProjects: 18,
    memberSince: '2022-03-15',
    verified: true,
  },
  {
    id: '2',
    name: 'Sarah Mitchell',
    email: 'sarah@arcdesign.com',
    role: 'architect',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    company: 'Arc Design Studio',
    location: 'Los Angeles, CA',
    phone: '+1 555 234 5678',
    bio: 'Award-winning architect specializing in sustainable design and modern residential projects.',
    rating: 4.9,
    reviewCount: 47,
    completedProjects: 32,
    memberSince: '2021-08-20',
    verified: true,
    specializations: ['Residential', 'Sustainable Design', 'Interior Architecture', 'Urban Planning'],
    portfolio: [
      { id: '1', title: 'Modern Villa', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600', category: 'Residential', year: '2025' },
      { id: '2', title: 'Urban Office Complex', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600', category: 'Commercial', year: '2024' },
      { id: '3', title: 'Eco-Friendly Home', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', category: 'Residential', year: '2024' },
    ],
  },
  {
    id: '3',
    name: 'Michael Torres',
    email: 'michael@torresconstruction.com',
    role: 'contractor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    company: 'Torres Construction LLC',
    location: 'Chicago, IL',
    phone: '+1 555 345 6789',
    bio: 'General contractor with expertise in large-scale commercial construction and renovation projects.',
    rating: 4.7,
    reviewCount: 89,
    completedProjects: 56,
    memberSince: '2020-11-10',
    verified: true,
    specializations: ['Commercial Construction', 'Renovation', 'Project Management', 'Green Building'],
    portfolio: [
      { id: '1', title: 'Shopping Mall Renovation', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600', category: 'Commercial', year: '2025' },
      { id: '2', title: 'Luxury Apartments', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600', category: 'Residential', year: '2024' },
    ],
  },
  {
    id: '4',
    name: 'Emma Williams',
    email: 'emma@premiumsupply.com',
    role: 'supplier',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    company: 'Premium Building Supply',
    location: 'Houston, TX',
    phone: '+1 555 456 7890',
    bio: 'Leading supplier of premium construction materials with nationwide delivery.',
    rating: 4.6,
    reviewCount: 156,
    completedProjects: 0,
    memberSince: '2019-05-22',
    verified: true,
    specializations: ['Lumber', 'Steel', 'Concrete', 'Finishing Materials'],
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Modern Office Building Design',
    description: 'Looking for an experienced architect to design a 10-story modern office building in downtown. The project requires sustainable design elements, LEED certification compliance, and innovative workspace solutions. Must include parking structure and green spaces.',
    clientId: '1',
    clientName: 'Robert Chen',
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    category: 'Architecture',
    budget: { min: 150000, max: 250000 },
    location: 'New York, NY',
    deadline: '2026-06-30',
    status: 'open',
    createdAt: '2026-03-10',
    skills: ['Architecture', 'CAD', 'LEED Certification', '3D Modeling', 'Urban Planning'],
    bidsCount: 12,
    views: 234,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
  },
  {
    id: '2',
    title: 'Residential Complex Construction',
    description: 'Need a reliable general contractor for building a 50-unit residential complex. The project includes 3 buildings, underground parking, swimming pool, and community amenities. Looking for contractors with experience in multi-family construction.',
    clientId: '1',
    clientName: 'Robert Chen',
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    category: 'Construction',
    budget: { min: 5000000, max: 8000000 },
    location: 'Miami, FL',
    deadline: '2027-12-31',
    status: 'open',
    createdAt: '2026-03-08',
    skills: ['General Contracting', 'Project Management', 'Multi-family', 'Concrete Work'],
    bidsCount: 8,
    views: 456,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
  },
  {
    id: '3',
    title: 'Historic Building Renovation',
    description: 'Seeking contractor for restoration and renovation of a 100-year-old historic building. Must have experience with heritage preservation, period-appropriate materials, and working with historical commissions.',
    clientId: '1',
    clientName: 'Robert Chen',
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    category: 'Renovation',
    budget: { min: 800000, max: 1200000 },
    location: 'Boston, MA',
    deadline: '2026-09-15',
    status: 'in_progress',
    createdAt: '2026-02-20',
    skills: ['Historic Preservation', 'Renovation', 'Masonry', 'Custom Millwork'],
    bidsCount: 15,
    views: 678,
    image: 'https://images.unsplash.com/photo-1577495508326-19a1b3cf65b7?w=800',
  },
  {
    id: '4',
    title: 'Eco-Friendly Home Design',
    description: 'Looking for an architect to design a sustainable, energy-efficient family home. Requirements include solar integration, rainwater harvesting, passive cooling, and sustainable materials throughout.',
    clientId: '1',
    clientName: 'Robert Chen',
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    category: 'Architecture',
    budget: { min: 50000, max: 80000 },
    location: 'Portland, OR',
    deadline: '2026-05-01',
    status: 'open',
    createdAt: '2026-03-12',
    skills: ['Sustainable Design', 'Residential Architecture', 'Energy Modeling', 'Green Building'],
    bidsCount: 23,
    views: 345,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
  },
  {
    id: '5',
    title: 'Shopping Center Interior Fit-Out',
    description: 'Require contractor for complete interior fit-out of a new shopping center. Project includes 45 retail spaces, food court, common areas, and parking structure finishing.',
    clientId: '1',
    clientName: 'Robert Chen',
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    category: 'Interior',
    budget: { min: 2000000, max: 3500000 },
    location: 'Dallas, TX',
    deadline: '2026-11-30',
    status: 'open',
    createdAt: '2026-03-05',
    skills: ['Interior Construction', 'Retail Fit-Out', 'MEP Coordination', 'Project Management'],
    bidsCount: 6,
    views: 189,
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800',
  },
];

export const bids: Bid[] = [
  {
    id: '1',
    projectId: '1',
    userId: '2',
    userName: 'Sarah Mitchell',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    userRole: 'architect',
    userRating: 4.9,
    amount: 185000,
    duration: '6 months',
    proposal: 'I am excited to submit my proposal for this modern office building design. With over 12 years of experience in commercial architecture and 5 LEED-certified projects under my belt, I am confident in delivering an innovative, sustainable design that exceeds your expectations.',
    status: 'pending',
    createdAt: '2026-03-11',
  },
  {
    id: '2',
    projectId: '1',
    userId: '3',
    userName: 'Michael Torres',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    userRole: 'contractor',
    userRating: 4.7,
    amount: 195000,
    duration: '5 months',
    proposal: 'Our firm has completed over 20 similar commercial projects in the New York area. We bring a team of experienced designers and engineers who specialize in creating efficient, modern workspaces.',
    status: 'pending',
    createdAt: '2026-03-12',
  },
];

export const conversations: Conversation[] = [
  {
    id: '1',
    participantId: '2',
    participantName: 'Sarah Mitchell',
    participantAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    participantRole: 'architect',
    lastMessage: 'I have updated the preliminary designs based on your feedback.',
    lastMessageTime: '2026-03-16T14:30:00',
    unreadCount: 2,
  },
  {
    id: '2',
    participantId: '3',
    participantName: 'Michael Torres',
    participantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    participantRole: 'contractor',
    lastMessage: 'The site inspection is scheduled for tomorrow at 10 AM.',
    lastMessageTime: '2026-03-16T10:15:00',
    unreadCount: 0,
  },
  {
    id: '3',
    participantId: '4',
    participantName: 'Emma Williams',
    participantAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    participantRole: 'supplier',
    lastMessage: 'Your material quote is ready. Please review the attached document.',
    lastMessageTime: '2026-03-15T16:45:00',
    unreadCount: 1,
  },
];

export const messages: Message[] = [
  { id: '1', senderId: '1', receiverId: '2', content: 'Hi Sarah, I reviewed your portfolio and I am impressed with your work.', timestamp: '2026-03-16T09:00:00', read: true },
  { id: '2', senderId: '2', receiverId: '1', content: 'Thank you Robert! I am very interested in your office building project.', timestamp: '2026-03-16T09:15:00', read: true },
  { id: '3', senderId: '1', receiverId: '2', content: 'Great! Can you share some preliminary design concepts?', timestamp: '2026-03-16T09:30:00', read: true },
  { id: '4', senderId: '2', receiverId: '1', content: 'Absolutely! I will prepare some sketches and send them over by tomorrow.', timestamp: '2026-03-16T10:00:00', read: true },
  { id: '5', senderId: '2', receiverId: '1', content: 'I have updated the preliminary designs based on your feedback.', timestamp: '2026-03-16T14:30:00', read: false },
];

export const suppliers: Supplier[] = [
  {
    id: '1',
    name: 'Premium Building Supply',
    logo: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200',
    category: 'Building Materials',
    description: 'Leading supplier of premium construction materials including lumber, steel, and concrete products.',
    location: 'Houston, TX',
    rating: 4.8,
    reviewCount: 234,
    products: ['Lumber', 'Steel Beams', 'Concrete Mix', 'Roofing Materials'],
    verified: true,
    minOrder: '$500',
    deliveryTime: '2-5 business days',
  },
  {
    id: '2',
    name: 'Elite Electrical Supply',
    logo: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=200',
    category: 'Electrical',
    description: 'Complete electrical supply solutions for commercial and residential construction projects.',
    location: 'Phoenix, AZ',
    rating: 4.6,
    reviewCount: 156,
    products: ['Wiring', 'Panels', 'Lighting', 'Smart Home Systems'],
    verified: true,
    minOrder: '$250',
    deliveryTime: '1-3 business days',
  },
  {
    id: '3',
    name: 'ProPlumb Wholesale',
    logo: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=200',
    category: 'Plumbing',
    description: 'Wholesale plumbing supplies for contractors. Full range of pipes, fixtures, and fittings.',
    location: 'Denver, CO',
    rating: 4.7,
    reviewCount: 189,
    products: ['Pipes', 'Fixtures', 'Water Heaters', 'Valves'],
    verified: true,
    minOrder: '$300',
    deliveryTime: '2-4 business days',
  },
  {
    id: '4',
    name: 'GreenBuild Materials',
    logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200',
    category: 'Sustainable Materials',
    description: 'Eco-friendly and sustainable building materials for green construction projects.',
    location: 'Portland, OR',
    rating: 4.9,
    reviewCount: 98,
    products: ['Bamboo Flooring', 'Recycled Insulation', 'Solar Panels', 'Green Roofing'],
    verified: true,
    minOrder: '$1000',
    deliveryTime: '5-7 business days',
  },
];

export const reviews: Review[] = [
  {
    id: '1',
    authorId: '1',
    authorName: 'Robert Chen',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    rating: 5,
    comment: 'Sarah delivered exceptional work on our office building design. Her attention to detail and creative solutions exceeded our expectations.',
    projectTitle: 'Modern Office Building',
    date: '2025-12-15',
  },
  {
    id: '2',
    authorId: '1',
    authorName: 'Robert Chen',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    rating: 5,
    comment: 'Professional, responsive, and delivered ahead of schedule. Highly recommend for any architectural project.',
    projectTitle: 'Residential Complex',
    date: '2025-08-20',
  },
];

export const categories = [
  'Architecture',
  'Construction',
  'Renovation',
  'Interior',
  'Landscaping',
  'Electrical',
  'Plumbing',
  'HVAC',
];

export const stats = {
  totalProjects: 2847,
  activeContractors: 1523,
  completedProjects: 8934,
  totalValue: 2500000000,
  registeredUsers: 15600,
  averageRating: 4.7,
};
