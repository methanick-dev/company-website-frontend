export interface TeamMember {
  id: string
  name: string
  role: string
  email: string
  phone?: string
  avatar?: string
  bio?: string
  skills: string[]
  social?: {
    linkedin?: string
    github?: string
    twitter?: string
  }
  status: 'available' | 'busy' | 'offline'
}

export const teamData: TeamMember[] = [
  {
    id: '1',
    name: 'สมชาย ใจดี',
    role: 'Tech Lead',
    email: 'somchai@mathadev.com',
    phone: '+66-081-234-5678',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=somchai',
    bio: 'Full-stack developer มีประสบการณ์ 10+ ปี ด้าน React และ Node.js',
    skills: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
    social: {
      linkedin: 'https://linkedin.com/in/somchai',
      github: 'https://github.com/somchai'
    },
    status: 'available'
  },
  {
    id: '2',
    name: 'สุนี ไชยวงศ์',
    role: 'Senior Frontend Developer',
    email: 'sunee@mathadev.com',
    phone: '+66-082-345-6789',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunee',
    bio: 'เชี่ยวชาญด้าน UI/UX และ React มีความรักในการสร้าง component ที่ยืดหยุ่น',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    social: {
      linkedin: 'https://linkedin.com/in/sunee',
      github: 'https://github.com/sunee'
    },
    status: 'available'
  },
  {
    id: '3',
    name: 'วิชัย พัฒน์สุข',
    role: 'Backend Developer',
    email: 'wichai@mathadev.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wichai',
    bio: 'Backend specialist ผู้เชี่ยวชาญ NestJS และ PostgreSQL',
    skills: ['NestJS', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL'],
    social: {
      linkedin: 'https://linkedin.com/in/wichai',
      github: 'https://github.com/wichai'
    },
    status: 'busy'
  },
  {
    id: '4',
    name: 'นภา วงศ์ไทย',
    role: 'UI/UX Designer',
    email: 'napa@mathadev.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=napa',
    bio: 'Designer ที่รักในการสร้างประสบการณ์ที่ดีให้ผู้ใช้งาน',
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    social: {
      linkedin: 'https://linkedin.com/in/napa',
      twitter: 'https://twitter.com/napa'
    },
    status: 'available'
  },
  {
    id: '5',
    name: 'ธนา โสภาคล',
    role: 'DevOps Engineer',
    email: 'thana@mathadev.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=thana',
    bio: 'DevOps specialist ด้าน CI/CD และ Cloud Infrastructure',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
    social: {
      linkedin: 'https://linkedin.com/in/thana',
      github: 'https://github.com/thana'
    },
    status: 'offline'
  }
]